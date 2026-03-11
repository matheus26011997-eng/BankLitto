const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tipo: {
    type: String,
    enum: ['deposito', 'saque', 'transferencia_enviada', 'transferencia_recebida'],
    required: true
  },
  valor: {
    type: Number,
    required: [true, 'Valor é obrigatório'],
    min: [0.01, 'Valor mínimo é R$ 0,01']
  },
  descricao: {
    type: String,
    default: ''
  },
  destinatario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  saldoApos: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Transaction', transactionSchema);
