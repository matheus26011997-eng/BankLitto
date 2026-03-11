// ===== Dashboard Page - BankLitto =====
document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth()) return;

  loadUserData();
  loadExtrato();

  // Logout
  document.getElementById('btnLogout').addEventListener('click', logout);

  // Forms
  document.getElementById('depositoForm').addEventListener('submit', handleDeposito);
  document.getElementById('saqueForm').addEventListener('submit', handleSaque);
  document.getElementById('transferenciaForm').addEventListener('submit', handleTransferencia);
});

// Carregar dados do usuário
async function loadUserData() {
  try {
    const data = await apiRequest('/auth/perfil');
    const usuario = data.usuario;

    // Atualizar localStorage
    localStorage.setItem('banklitto_usuario', JSON.stringify(usuario));

    // Atualizar UI
    const primeiroNome = usuario.nome.split(' ')[0];
    document.getElementById('greeting').textContent = `Olá, ${primeiroNome}!`;
    document.getElementById('navUserName').textContent = usuario.nome;
    document.getElementById('saldo').textContent = formatarMoeda(usuario.conta.saldo);
    document.getElementById('agencia').textContent = usuario.conta.agencia;
    document.getElementById('numeroConta').textContent = usuario.conta.numero;
    document.getElementById('tipoConta').textContent =
      usuario.conta.tipo === 'corrente' ? 'Corrente' : 'Poupança';
  } catch (error) {
    if (error.message.includes('Token') || error.message.includes('Acesso')) {
      logout();
    }
    showAlert(error.message);
  }
}

// Carregar extrato
async function loadExtrato() {
  try {
    const data = await apiRequest('/transacoes/extrato?limite=10');
    renderTransactions(data.transacoes);
  } catch (error) {
    console.error('Erro ao carregar extrato:', error);
  }
}

// Renderizar transações
function renderTransactions(transacoes) {
  const lista = document.getElementById('transactionsList');

  if (!transacoes || transacoes.length === 0) {
    lista.innerHTML = `
      <li class="empty-state">
        <div class="empty-state-icon">📋</div>
        <p>Nenhuma transação ainda</p>
        <p style="font-size: 0.8rem; margin-top: 4px;">Faça um depósito para começar!</p>
      </li>
    `;
    return;
  }

  lista.innerHTML = transacoes.map(t => {
    const isPositive = t.tipo === 'deposito' || t.tipo === 'transferencia_recebida';
    const iconClass = isPositive ? 'in' : 'out';
    const amountClass = isPositive ? 'positive' : 'negative';
    const sign = isPositive ? '+' : '-';

    const icons = {
      deposito: '💰',
      saque: '🏧',
      transferencia_enviada: '📤',
      transferencia_recebida: '📥'
    };

    const labels = {
      deposito: 'Depósito',
      saque: 'Saque',
      transferencia_enviada: 'Transferência enviada',
      transferencia_recebida: 'Transferência recebida'
    };

    return `
      <li class="transaction-item">
        <div class="transaction-info">
          <div class="transaction-icon ${iconClass}">${icons[t.tipo]}</div>
          <div class="transaction-details">
            <h4>${t.descricao || labels[t.tipo]}</h4>
            <span>${formatarData(t.createdAt)}</span>
          </div>
        </div>
        <div class="transaction-amount ${amountClass}">
          ${sign} ${formatarMoeda(t.valor)}
        </div>
      </li>
    `;
  }).join('');
}

// Modal handlers
function openModal(tipo) {
  const modal = document.getElementById(`modal${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(tipo) {
  const modal = document.getElementById(`modal${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`);
  if (modal) {
    modal.classList.remove('active');
  }
}

// Fechar modal ao clicar fora
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

// Depósito
async function handleDeposito(e) {
  e.preventDefault();
  const valor = parseFloat(document.getElementById('valorDeposito').value);
  const descricao = document.getElementById('descDeposito').value;

  if (!valor || valor <= 0) {
    showAlert('Informe um valor válido.');
    return;
  }

  try {
    const data = await apiRequest('/transacoes/deposito', 'POST', { valor, descricao });
    showAlert(data.mensagem, 'success');
    closeModal('deposito');
    document.getElementById('depositoForm').reset();
    loadUserData();
    loadExtrato();
  } catch (error) {
    showAlert(error.message);
  }
}

// Saque
async function handleSaque(e) {
  e.preventDefault();
  const valor = parseFloat(document.getElementById('valorSaque').value);
  const descricao = document.getElementById('descSaque').value;

  if (!valor || valor <= 0) {
    showAlert('Informe um valor válido.');
    return;
  }

  try {
    const data = await apiRequest('/transacoes/saque', 'POST', { valor, descricao });
    showAlert(data.mensagem, 'success');
    closeModal('saque');
    document.getElementById('saqueForm').reset();
    loadUserData();
    loadExtrato();
  } catch (error) {
    showAlert(error.message);
  }
}

// Transferência
async function handleTransferencia(e) {
  e.preventDefault();
  const contaDestino = document.getElementById('contaDestino').value.trim();
  const valor = parseFloat(document.getElementById('valorTransferencia').value);
  const descricao = document.getElementById('descTransferencia').value;

  if (!contaDestino) {
    showAlert('Informe o número da conta destino.');
    return;
  }

  if (!valor || valor <= 0) {
    showAlert('Informe um valor válido.');
    return;
  }

  try {
    const data = await apiRequest('/transacoes/transferencia', 'POST', { contaDestino, valor, descricao });
    showAlert(data.mensagem, 'success');
    closeModal('transferencia');
    document.getElementById('transferenciaForm').reset();
    loadUserData();
    loadExtrato();
  } catch (error) {
    showAlert(error.message);
  }
}
