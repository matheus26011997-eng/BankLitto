// ===== Login Page - BankLitto =====
document.addEventListener('DOMContentLoaded', () => {
  redirectIfLoggedIn();

  const form = document.getElementById('loginForm');
  const btnLogin = document.getElementById('btnLogin');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    if (!email || !senha) {
      showAlert('Preencha todos os campos.');
      return;
    }

    btnLogin.disabled = true;
    btnLogin.innerHTML = '<span class="spinner"></span> Entrando...';

    try {
      const data = await apiRequest('/auth/login', 'POST', { email, senha });
      salvarLogin(data.token, data.usuario);
      window.location.href = '/pages/dashboard.html';
    } catch (error) {
      showAlert(error.message);
      btnLogin.disabled = false;
      btnLogin.textContent = 'Entrar';
    }
  });
});
