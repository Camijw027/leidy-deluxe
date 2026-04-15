const fs = require('fs/promises');

const { databaseFilePath } = require('../config/database');

async function readDatabase() {
  const rawContent = await fs.readFile(databaseFilePath, 'utf8');
  return JSON.parse(rawContent);
}

async function writeDatabase(data) {
  await fs.writeFile(databaseFilePath, JSON.stringify(data, null, 2));
}

async function findAll() {
  const database = await readDatabase();
  return [...database.clientas].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function findById(id) {
  const database = await readDatabase();
  return database.clientas.find((clienta) => clienta._id === id) || null;
}

async function findByTelefono(telefono) {
  const database = await readDatabase();
  return database.clientas.find((clienta) => clienta.telefono === telefono) || null;
}

async function create(clienta) {
  const database = await readDatabase();
  database.clientas.push(clienta);
  await writeDatabase(database);
  return clienta;
}

async function update(id, updatedClienta) {
  const database = await readDatabase();
  const index = database.clientas.findIndex((clienta) => clienta._id === id);

  if (index === -1) {
    return null;
  }

  database.clientas[index] = updatedClienta;
  await writeDatabase(database);
  return updatedClienta;
}

async function deleteById(id) {
  const database = await readDatabase();
  const index = database.clientas.findIndex((clienta) => clienta._id === id);

  if (index === -1) {
    return null;
  }

  const [deletedClienta] = database.clientas.splice(index, 1);
  await writeDatabase(database);
  return deletedClienta;
}

module.exports = {
  findAll,
  findById,
  findByTelefono,
  create,
  update,
  deleteById,
};
