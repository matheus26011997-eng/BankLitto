// ===== API Helper - BankLitto =====
const API_URL = window.location.origin + '/api';

// Fazer requisição para a API
async function apiRequest(endpoint, method = 'GET', body = null) {
  const config = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  // Adicionar token se existir
  const token = localStorage.getItem('banklitto_token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  // Adicionar body se existir
  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.erro || data.erros?.join(', ') || 'Erro desconhecido');
    }

    return data;
  } catch (error) {
    if (error.message === 'Failed to fetch') {
      throw new Error('Erro de conexão com o servidor.');
    }
    throw error;
  }
}

// Salvar dados de login
function salvarLogin(token, usuario) {
  localStorage.setItem('banklitto_token', token);
  localStorage.setItem('banklitto_usuario', JSON.stringify(usuario));
}

// Obter usuário logado
function getUsuario() {
  const data = localStorage.getItem('banklitto_usuario');
  return data ? JSON.parse(data) : null;
}

// Verificar se está logado
function estaLogado() {
  return !!localStorage.getItem('banklitto_token');
}

// Logout
function logout() {
  localStorage.removeItem('banklitto_token');
  localStorage.removeItem('banklitto_usuario');
  window.location.href = '/pages/login.html';
}

// Redirecionar se não logado
function requireAuth() {
  if (!estaLogado()) {
    window.location.href = '/pages/login.html';
    return false;
  }
  return true;
}

// Redirecionar se já logado
function redirectIfLoggedIn() {
  if (estaLogado()) {
    window.location.href = '/pages/dashboard.html';
  }
}

// Mostrar alerta
function showAlert(message, type = 'error') {
  const alertBox = document.getElementById('alertBox');
  if (alertBox) {
    alertBox.className = `alert alert-${type} show`;
    alertBox.textContent = message;

    if (type === 'success') {
      setTimeout(() => {
        alertBox.className = 'alert';
      }, 4000);
    }
  }
}

// Formatar moeda
function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);
}

// Formatar data
function formatarData(data) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(data));
}

// Máscara de CPF
function mascaraCPF(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  input.value = value;
}

// Máscara de telefone
function mascaraTelefone(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length > 11) value = value.slice(0, 11);
  if (value.length > 6) {
    value = value.replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3');
  } else if (value.length > 2) {
    value = value.replace(/(\d{2})(\d+)/, '($1) $2');
  }
  input.value = value;
}

// Máscara de CEP
function mascaraCEP(input) {
  let value = input.value.replace(/\D/g, '');
  if (value.length > 8) value = value.slice(0, 8);
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  input.value = value;
}
