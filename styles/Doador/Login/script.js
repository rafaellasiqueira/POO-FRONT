// Seleciona os elementos
const loginBtn = document.getElementById('btn-login');
const cadastroBtn = document.getElementById('btn-cadastro');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const errorMsg = document.getElementById('error-msg');

// EVENTO DO BOTÃO LOGIN
loginBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if (!email || !senha) {
        errorMsg.textContent = 'Por favor, preencha todos os campos!';
        return;
    }

    fetch('http://localhost:8080/doador/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, senha })
    })
    .then(response => {
        if (!response.ok) throw new Error('Falha ao fazer login!');
        return response.json();
    })
    .then(data => {

        // SALVA O ID DO DOADOR PARA USAR NA HOME
        localStorage.setItem("idDoador", data.id);

        // REDIRECIONA PARA A HOME
        window.location.href = "../Home/home.html";
    })
    .catch(error => {
        console.error('Erro no login:', error);
        errorMsg.textContent = 'Email ou senha incorretos!';
    });
});

// EVENTO DO BOTÃO CADASTRAR
cadastroBtn.addEventListener('click', () => {
    window.location.href = "../Cadastro/cadastro.html";
});
