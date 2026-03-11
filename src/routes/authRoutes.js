const express = require('express');
const router = express.Router();
const { cadastro, login, perfil, atualizarPerfil } = require('../controllers/authController');
const auth = require('../middlewares/auth');
const { validarCadastro, validarLogin } = require('../middlewares/validators');

router.post('/cadastro', validarCadastro, cadastro);
router.post('/login', validarLogin, login);
router.get('/perfil', auth, perfil);
router.put('/perfil', auth, atualizarPerfil);

module.exports = router;
