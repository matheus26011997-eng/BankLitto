const User = require('../models/User');
const Transaction = require('../models/Transaction');

// POST /api/transacoes/deposito
const deposito = async (req, res) => {
  try {
    const { valor, descricao } = req.body;
    const usuario = await User.findById(req.usuario._id);

    usuario.conta.saldo += valor;
    await usuario.save();

    const transacao = await Transaction.create({
      usuario: usuario._id,
      tipo: 'deposito',
      valor,
      descricao: descricao || 'Depósito',
      saldoApos: usuario.conta.saldo
    });

    res.status(201).json({
      mensagem: `Depósito de R$ ${valor.toFixed(2)} realizado com sucesso!`,
      transacao,
      saldoAtual: usuario.conta.saldo
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao realizar depósito.' });
  }
};

// POST /api/transacoes/saque
const saque = async (req, res) => {
  try {
    const { valor, descricao } = req.body;
    const usuario = await User.findById(req.usuario._id);

    if (usuario.conta.saldo < valor) {
      return res.status(400).json({ erro: 'Saldo insuficiente.' });
    }

    usuario.conta.saldo -= valor;
    await usuario.save();

    const transacao = await Transaction.create({
      usuario: usuario._id,
      tipo: 'saque',
      valor,
      descricao: descricao || 'Saque',
      saldoApos: usuario.conta.saldo
    });

    res.status(201).json({
      mensagem: `Saque de R$ ${valor.toFixed(2)} realizado com sucesso!`,
      transacao,
      saldoAtual: usuario.conta.saldo
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao realizar saque.' });
  }
};

// POST /api/transacoes/transferencia
const transferencia = async (req, res) => {
  try {
    const { valor, contaDestino, descricao } = req.body;
    const remetente = await User.findById(req.usuario._id);

    if (remetente.conta.saldo < valor) {
      return res.status(400).json({ erro: 'Saldo insuficiente.' });
    }

    const destinatario = await User.findOne({ 'conta.numero': contaDestino });
    if (!destinatario) {
      return res.status(404).json({ erro: 'Conta de destino não encontrada.' });
    }

    if (destinatario._id.toString() === remetente._id.toString()) {
      return res.status(400).json({ erro: 'Não é possível transferir para a própria conta.' });
    }

    // Debitar do remetente
    remetente.conta.saldo -= valor;
    await remetente.save();

    // Creditar no destinatário
    destinatario.conta.saldo += valor;
    await destinatario.save();

    // Registrar transação do remetente
    await Transaction.create({
      usuario: remetente._id,
      tipo: 'transferencia_enviada',
      valor,
      descricao: descricao || `Transferência para ${destinatario.nome}`,
      destinatario: destinatario._id,
      saldoApos: remetente.conta.saldo
    });

    // Registrar transação do destinatário
    await Transaction.create({
      usuario: destinatario._id,
      tipo: 'transferencia_recebida',
      valor,
      descricao: `Transferência recebida de ${remetente.nome}`,
      destinatario: remetente._id,
      saldoApos: destinatario.conta.saldo
    });

    res.status(201).json({
      mensagem: `Transferência de R$ ${valor.toFixed(2)} realizada com sucesso!`,
      saldoAtual: remetente.conta.saldo
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao realizar transferência.' });
  }
};

// GET /api/transacoes/extrato
const extrato = async (req, res) => {
  try {
    const { pagina = 1, limite = 20 } = req.query;

    const transacoes = await Transaction.find({ usuario: req.usuario._id })
      .sort({ createdAt: -1 })
      .limit(Number(limite))
      .skip((Number(pagina) - 1) * Number(limite))
      .populate('destinatario', 'nome conta.numero');

    const total = await Transaction.countDocuments({ usuario: req.usuario._id });

    res.json({
      transacoes,
      paginaAtual: Number(pagina),
      totalPaginas: Math.ceil(total / Number(limite)),
      totalTransacoes: total
    });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao buscar extrato.' });
  }
};

module.exports = { deposito, saque, transferencia, extrato };
