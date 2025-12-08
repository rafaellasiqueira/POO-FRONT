const idDoador = localStorage.getItem("idDoador");
const container = document.getElementById('doacoes-container');

function formatarData(dataString) {
    if (!dataString) return '-';
    const partes = dataString.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function criarCardDoacao(doacao) {
    const card = document.createElement('div');
    card.className = 'doacao-card';

    // Verifica se a doação pode ser excluída
    const statusBloqueado = ['ENTREGUE', 'EM_ANDAMENTO', 'CANCELADA'];
    const podeExcluir = !statusBloqueado.includes(doacao.status);

    // Cria o botão de excluir apenas se permitido
    const botaoExcluir = podeExcluir
        ? `<button onclick="excluirDoacao(${doacao.id})">Excluir</button>`
        : '';

    // Pega email e telefone da instituição (se existir)
    const email = doacao.pedido?.instituicao?.email || '-';
    const telefone = doacao.pedido?.instituicao?.telefone || '-';

    card.innerHTML = `
        <h3>${doacao.tipoDoacao || '-'}</h3>
        <p><strong>Quantidade:</strong> ${doacao.quantidade || '-'}</p>
        <p><strong>Data da entrega:</strong> ${formatarData(doacao.data)}</p>
        <p><strong>Status:</strong> ${doacao.status?.replace('_', ' ') || '-'}</p>
        <p><strong>Observações:</strong> ${doacao.observacoes || '-'}</p>
        <p><strong>Email da instituição:</strong> ${email}</p>
        <p><strong>Telefone da instituição:</strong> ${telefone}</p>
        ${botaoExcluir}
    `;
    container.appendChild(card);
}


function carregarDoacoes() {
    if (!idDoador) {
        container.innerHTML = '<p>Erro: usuário não está logado.</p>';
        return;
    }

    fetch(`http://localhost:8080/doacao/list/${idDoador}`)
        .then(response => {
            if (!response.ok) throw new Error("Erro ao buscar doações");
            return response.json();
        })
        .then(doacoes => {
            container.innerHTML = '';
            if (!doacoes || doacoes.length === 0) {
                container.innerHTML = '<p>Nenhuma doação encontrada.</p>';
                return;
            }

            doacoes.sort((a, b) => (a.tipoDoacao || '').localeCompare(b.tipoDoacao || ''));
            doacoes.forEach(criarCardDoacao);
        })
        .catch(error => {
            container.innerHTML = `<p>Erro ao carregar doações: ${error.message}</p>`;
            console.error(error);
        });
}

function excluirDoacao(idDoacao) {
    if (!confirm("Deseja realmente excluir esta doação?")) return;

    fetch(`http://localhost:8080/doacao/delete/${idDoacao}`, {
        method: "DELETE"
    })
    .then(res => {
        if (res.status === 204) {
            alert("Doação excluída com sucesso!");
            carregarDoacoes();
        } else {
            alert("Erro ao excluir a doação.");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Erro ao excluir a doação.");
    });
}

document.addEventListener('DOMContentLoaded', carregarDoacoes);
