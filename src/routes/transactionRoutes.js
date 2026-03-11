const express = require('express');
const router = express.Router();
const { deposito, saque, transferencia, extrato } = require('../controllers/transactionController');
const auth = require('../middlewares/auth');
const { validarTransacao } = require('../middlewares/validators');

router.post('/deposito', auth, validarTransacao, deposito);
router.post('/saque', auth, validarTransacao, saque);
router.post('/transferencia', auth, validarTransacao, transferencia);
router.get('/extrato', auth, extrato);

module.exports = router;
