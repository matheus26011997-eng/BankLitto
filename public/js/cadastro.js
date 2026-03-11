// ===== Cadastro Page - BankLitto =====
document.addEventListener('DOMContentLoaded', () => {
  redirectIfLoggedIn();

  const form = document.getElementById('cadastroForm');
  const btnCadastro = document.getElementById('btnCadastro');

  // Aplicar máscaras
  const cpfInput = document.getElementById('cpf');
  const telefoneInput = document.getElementById('telefone');
  const cepInput = document.getElementById('cep');

  cpfInput.addEventListener('input', () => mascaraCPF(cpfInput));
  telefoneInput.addEventListener('input', () => mascaraTelefone(telefoneInput));
  cepInput.addEventListener('input', () => mascaraCEP(cepInput));

  // Buscar endereço pelo CEP (ViaCEP)
  cepInput.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          document.getElementById('rua').value = data.logradouro || '';
          document.getElementById('bairro').value = data.bairro || '';
          document.getElementById('cidade').value = data.localidade || '';
          document.getElementById('estado').value = data.uf || '';
        }
      } catch (error) {
        // Silenciar erro - usuário pode preencher manualmente
      }
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const dados = {
      nome: document.getElementById('nome').value.trim(),
      email: document.getElementById('email').value.trim(),
      cpf: document.getElementById('cpf').value.trim(),
      senha: document.getElementById('senha').value,
      telefone: document.getElementById('telefone').value.trim(),
      dataNascimento: document.getElementById('dataNascimento').value,
      endereco: {
        cep: document.getElementById('cep').value.trim(),
        rua: document.getElementById('rua').value.trim(),
        numero: document.getElementById('numero').value.trim(),
        complemento: document.getElementById('complemento').value.trim(),
        bairro: document.getElementById('bairro').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
        estado: document.getElementById('estado').value.trim()
      }
    };

    // Validações básicas
    if (!dados.nome || !dados.email || !dados.cpf || !dados.senha || !dados.telefone || !dados.dataNascimento) {
      showAlert('Preencha todos os campos obrigatórios.');
      return;
    }

    if (dados.senha.length < 6) {
      showAlert('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    btnCadastro.disabled = true;
    btnCadastro.innerHTML = '<span class="spinner"></span> Criando conta...';

    try {
      const data = await apiRequest('/auth/cadastro', 'POST', dados);
      salvarLogin(data.token, data.usuario);
      window.location.href = '/pages/dashboard.html';
    } catch (error) {
      showAlert(error.message);
      btnCadastro.disabled = false;
      btnCadastro.textContent = 'Criar minha conta';
    }
  });
});
