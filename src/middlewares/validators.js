const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ erros: errors.array().map(e => e.msg) });
  }
  next();
};

const validarCadastro = [
  body('nome')
    .trim()
    .notEmpty().withMessage('Nome é obrigatório')
    .isLength({ min: 3 }).withMessage('Nome deve ter pelo menos 3 caracteres'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido'),
  body('cpf')
    .trim()
    .notEmpty().withMessage('CPF é obrigatório')
    .matches(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/).withMessage('CPF deve estar no formato 000.000.000-00'),
  body('senha')
    .notEmpty().withMessage('Senha é obrigatória')
    .isLength({ min: 6 }).withMessage('Senha deve ter pelo menos 6 caracteres'),
  body('telefone')
    .trim()
    .notEmpty().withMessage('Telefone é obrigatório')
    .matches(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/).withMessage('Telefone deve estar no formato (00) 00000-0000'),
  body('dataNascimento')
    .notEmpty().withMessage('Data de nascimento é obrigatória')
    .isISO8601().withMessage('Data de nascimento inválida'),
  body('endereco.rua').trim().notEmpty().withMessage('Rua é obrigatória'),
  body('endereco.numero').trim().notEmpty().withMessage('Número é obrigatório'),
  body('endereco.bairro').trim().notEmpty().withMessage('Bairro é obrigatório'),
  body('endereco.cidade').trim().notEmpty().withMessage('Cidade é obrigatória'),
  body('endereco.estado').trim().notEmpty().withMessage('Estado é obrigatório'),
  body('endereco.cep').trim().notEmpty().withMessage('CEP é obrigatório'),
  handleValidationErrors
];

const validarLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email é obrigatório')
    .isEmail().withMessage('Email inválido'),
  body('senha')
    .notEmpty().withMessage('Senha é obrigatória'),
  handleValidationErrors
];

const validarTransacao = [
  body('valor')
    .notEmpty().withMessage('Valor é obrigatório')
    .isFloat({ min: 0.01 }).withMessage('Valor mínimo é R$ 0,01'),
  handleValidationErrors
];

module.exports = {
  validarCadastro,
  validarLogin,
  validarTransacao
};
