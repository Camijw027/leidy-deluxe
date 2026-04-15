const clientaService = require('../services/clienta.service');

async function listClientas(_req, res, next) {
  try {
    const clientas = await clientaService.getAllClientas();
    res.status(200).json(clientas);
  } catch (error) {
    next(error);
  }
}

async function getClientaById(req, res, next) {
  try {
    const clienta = await clientaService.getClientaById(req.params.id);
    res.status(200).json(clienta);
  } catch (error) {
    next(error);
  }
}

async function createClienta(req, res, next) {
  try {
    const createdClienta = await clientaService.createClienta(req.body);
    res.status(201).json(createdClienta);
  } catch (error) {
    next(error);
  }
}

async function loginClienta(req, res, next) {
  try {
    const response = await clientaService.loginClienta(req.body);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}

async function updateClienta(req, res, next) {
  try {
    const updatedClienta = await clientaService.updateClienta(req.params.id, req.body);
    res.status(200).json(updatedClienta);
  } catch (error) {
    next(error);
  }
}

async function updateClientaPassword(req, res, next) {
  try {
    const response = await clientaService.updateClientaPassword(req.params.id, req.body.password);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}

async function deleteClienta(req, res, next) {
  try {
    await clientaService.deleteClienta(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listClientas,
  getClientaById,
  createClienta,
  loginClienta,
  updateClienta,
  updateClientaPassword,
  deleteClienta,
};
