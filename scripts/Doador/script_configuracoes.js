const idDoador = localStorage.getItem("idDoador");

document.getElementById('atualizar-btn').addEventListener('click', () => {
    window.location.href = '../../Doador/Atualizar_conta/updatedoador.html';
});

document.getElementById('sair-btn').addEventListener('click', () => {
    alert('Sessão encerrada!');
    window.location.href = '../../Doador/Login/index.html';
});

