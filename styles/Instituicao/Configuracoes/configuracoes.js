const idDoador = localStorage.getItem("idDoador");

// BOTÃO ATUALIZAR → leva para página de atualização
document.getElementById('atualizar-btn').addEventListener('click', () => {
    window.location.href = '../Atualizar_conta/atualizar.html';
});

// BOTÃO SAIR → encerra sessão
document.getElementById('sair-btn').addEventListener('click', () => {
    alert('Sessão encerrada!');
    window.location.href = '../Login/index.html';
});

