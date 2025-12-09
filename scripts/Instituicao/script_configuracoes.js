const idDoador = localStorage.getItem("idDoador");

document.getElementById('atualizar-btn').addEventListener('click', () => {
    window.location.href = '../../Instituicao/Atualizar_conta/updateinstituicao.html';
});

document.getElementById('sair-btn').addEventListener('click', () => {
    alert('Sessão encerrada!');
    window.location.href = '../../Instituicao/Login/index.html';
});

