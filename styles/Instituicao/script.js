// Seleciona os elementos corretos
const loginBtn = document.querySelector('.login-container button');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const errorMsg = document.getElementById('error-msg');

loginBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    if (!email || !senha) {
        errorMsg.textContent = 'Por favor, preencha todos os campos!';
        return;
    }

    fetch('http://localhost:8080/instituicao/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include', // se precisar de cookies/sessão
        body: JSON.stringify({ email, senha }) // usa os campos corretos
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Falha na requisição!');
        }
        return response.json();
    })
    .then(data => {
        console.log('Login sucesso:', data);
        // aqui você pode redirecionar
        // window.location.href = '/dashboard';
    })
    .catch(error => {
        console.error('Erro no login:', error);
        errorMsg.textContent = 'Email ou senha incorretos!';
    });
});
