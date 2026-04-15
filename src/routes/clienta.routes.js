const express = require('../../frontend/node_modules/express');

const clientaController = require('../controllers/clienta.controller');
const { validateObjectId } = require('../middlewares/validateObjectId.middleware');

const router = express.Router();

router.get('/', clientaController.listClientas);
router.get('/:id', validateObjectId, clientaController.getClientaById);
router.post('/', clientaController.createClienta);
router.post('/login', clientaController.loginClienta);
router.put('/:id', validateObjectId, clientaController.updateClienta);
router.put('/:id/password', validateObjectId, clientaController.updateClientaPassword);
router.delete('/:id', validateObjectId, clientaController.deleteClienta);

module.exports = router;
