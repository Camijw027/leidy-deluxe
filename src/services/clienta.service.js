const { randomUUID } = require('crypto');

const clientaRepository = require('../repositories/clienta.repository');
const { hashPassword, verifyPassword } = require('../utils/password');
const { sanitizeClienta } = require('../models/clienta.model');

function createHttpError(statusCode, message, details) {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (details) {
    error.details = details;
  }
  return error;
}

function normalizeTelefono(rawTelefono) {
  return String(rawTelefono ?? '').replace(/\D/g, '');
}

function normalizeClientaPayload(payload, options = {}) {
  const normalized = {
    nombre: String(payload.nombre ?? '').trim(),
    edad: Number(payload.edad),
    telefono: normalizeTelefono(payload.telefono),
    tecnicaFavorita: String(payload.tecnicaFavorita ?? '').trim(),
  };

  if (options.includePassword) {
    normalized.password = String(payload.password ?? '');
  }

  return normalized;
}

function validateClientaPayload(payload, options = {}) {
  const errors = [];

  if (payload.nombre.length < 2) {
    errors.push('El nombre debe tener al menos 2 caracteres.');
  }

  if (!Number.isInteger(payload.edad) || payload.edad < 0 || payload.edad > 120) {
    errors.push('La edad debe ser un numero entero entre 0 y 120.');
  }

  if (payload.telefono.length < 7 || payload.telefono.length > 15) {
    errors.push('El telefono debe tener entre 7 y 15 digitos.');
  }

  if (payload.tecnicaFavorita.length < 2) {
    errors.push('La tecnica favorita debe tener al menos 2 caracteres.');
  }

  if (options.requirePassword && payload.password.length < 6) {
    errors.push('La contrasena debe tener al menos 6 caracteres.');
  }

  if (errors.length > 0) {
    throw createHttpError(400, 'Datos invalidos', errors);
  }
}

async function ensureTelefonoAvailable(telefono, clientaId) {
  const existingClienta = await clientaRepository.findByTelefono(telefono);

  if (existingClienta && existingClienta._id !== String(clientaId || '')) {
    throw createHttpError(409, 'El telefono ya existe.');
  }
}

async function getAllClientas() {
  const clientas = await clientaRepository.findAll();
  return clientas.map(sanitizeClienta);
}

async function getClientaById(id) {
  const clienta = await clientaRepository.findById(id);

  if (!clienta) {
    throw createHttpError(404, 'Clienta no encontrada.');
  }

  return sanitizeClienta(clienta);
}

async function createClienta(payload) {
  const normalizedPayload = normalizeClientaPayload(payload, { includePassword: true });
  validateClientaPayload(normalizedPayload, { requirePassword: true });

  await ensureTelefonoAvailable(normalizedPayload.telefono);

  const timestamp = new Date().toISOString();
  const passwordHash = await hashPassword(normalizedPayload.password);

  const clienta = await clientaRepository.create({
    _id: randomUUID(),
    nombre: normalizedPayload.nombre,
    edad: normalizedPayload.edad,
    telefono: normalizedPayload.telefono,
    tecnicaFavorita: normalizedPayload.tecnicaFavorita,
    passwordHash,
    createdAt: timestamp,
    updatedAt: timestamp,
  });

  return sanitizeClienta(clienta);
}

async function loginClienta(payload) {
  const telefono = normalizeTelefono(payload.telefono);
  const password = String(payload.password ?? '');

  if (telefono.length < 7 || telefono.length > 15 || password.length < 6) {
    throw createHttpError(400, 'Telefono o contrasena invalidos.');
  }

  const clienta = await clientaRepository.findByTelefono(telefono);

  if (!clienta) {
    throw createHttpError(401, 'Credenciales invalidas.');
  }

  const isValidPassword = await verifyPassword(password, clienta.passwordHash);

  if (!isValidPassword) {
    throw createHttpError(401, 'Credenciales invalidas.');
  }

  return {
    ok: true,
    message: `Bienvenida de nuevo, ${clienta.nombre}.`,
    clienta: sanitizeClienta(clienta),
  };
}

async function updateClienta(id, payload) {
  const normalizedPayload = normalizeClientaPayload(payload);
  validateClientaPayload(normalizedPayload);
  await ensureTelefonoAvailable(normalizedPayload.telefono, id);
  const existingClienta = await clientaRepository.findById(id);

  if (!existingClienta) {
    throw createHttpError(404, 'Clienta no encontrada.');
  }

  const updatedClienta = await clientaRepository.update(id, {
    ...existingClienta,
    nombre: normalizedPayload.nombre,
    edad: normalizedPayload.edad,
    telefono: normalizedPayload.telefono,
    tecnicaFavorita: normalizedPayload.tecnicaFavorita,
    updatedAt: new Date().toISOString(),
  });

  return sanitizeClienta(updatedClienta);
}

async function updateClientaPassword(id, password) {
  if (String(password ?? '').length < 6) {
    throw createHttpError(400, 'La contrasena debe tener al menos 6 caracteres.');
  }

  const existingClienta = await clientaRepository.findById(id);

  if (!existingClienta) {
    throw createHttpError(404, 'Clienta no encontrada.');
  }

  await clientaRepository.update(id, {
    ...existingClienta,
    passwordHash: await hashPassword(password),
    updatedAt: new Date().toISOString(),
  });

  return { ok: true };
}

async function deleteClienta(id) {
  const deletedClienta = await clientaRepository.deleteById(id);

  if (!deletedClienta) {
    throw createHttpError(404, 'Clienta no encontrada.');
  }
}

module.exports = {
  getAllClientas,
  getClientaById,
  createClienta,
  loginClienta,
  updateClienta,
  updateClientaPassword,
  deleteClienta,
};
