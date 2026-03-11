const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// POST /api/auth/cadastro
const cadastro = async (req, res) => {
  try {
    const { nome, email, cpf, senha, telefone, dataNascimento, endereco } = req.body;

    // Verificar se email já existe
    const emailExiste = await User.findOne({ email });
    if (emailExiste) {
      return res.status(400).json({ erro: 'Este email já está cadastrado.' });
    }

    // Verificar se CPF já existe
    const cpfExiste = await User.findOne({ cpf });
    if (cpfExiste) {
      return res.status(400).json({ erro: 'Este CPF já está cadastrado.' });
    }

    // Criar usuário
    const usuario = await User.create({
      nome,
      email,
      cpf,
      senha,
      telefone,
      dataNascimento,
      endereco
    });

    const token = generateToken(usuario._id);

    res.status(201).json({
      mensagem: 'Conta criada com sucesso!',
      token,
      usuario
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ erro: 'Email ou CPF já cadastrado.' });
    }
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    const usuario = await User.findOne({ email }).select('+senha');
    if (!usuario) {
      return res.status(401).json({ erro: 'Email ou senha inválidos.' });
    }

    const senhaCorreta = await usuario.compararSenha(senha);
    if (!senhaCorreta) {
      return res.status(401).json({ erro: 'Email ou senha inválidos.' });
    }

    if (!usuario.ativo) {
      return res.status(403).json({ erro: 'Conta desativada. Entre em contato com o suporte.' });
    }

    const token = generateToken(usuario._id);

    res.json({
      mensagem: 'Login realizado com sucesso!',
      token,
      usuario
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
};

// GET /api/auth/perfil
const perfil = async (req, res) => {
  try {
    res.json({ usuario: req.usuario });
  } catch (error) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
};

// PUT /api/auth/perfil
const atualizarPerfil = async (req, res) => {
  try {
    const camposPermitidos = ['nome', 'telefone', 'endereco'];
    const atualizacoes = {};

    for (const campo of camposPermitidos) {
      if (req.body[campo] !== undefined) {
        atualizacoes[campo] = req.body[campo];
      }
    }

    const usuario = await User.findByIdAndUpdate(
      req.usuario._id,
      atualizacoes,
      { new: true, runValidators: true }
    );

    res.json({
      mensagem: 'Perfil atualizado com sucesso!',
      usuario
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro interno do servidor.' });
  }
};

module.exports = { cadastro, login, perfil, atualizarPerfil };
