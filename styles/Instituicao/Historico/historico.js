const instituicaoId = localStorage.getItem("idInstituicao");
const container = document.getElementById('doacoes-container');

// Formata a data para dd/mm/yyyy
function formatarData(dataString) {
    if (!dataString) return '-';
    const partes = dataString.split('-'); // yyyy-mm-dd
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function criarCardDoacao(doacao) {
    const card = document.createElement('div');
    card.className = 'doacao-card';

    // Dropdown para alterar status
    const statusOptions = ['PENDENTE', 'EM_ANDAMENTO', 'ENTREGUE', 'CANCELADA'];
    let statusDropdown = `<select class="status-select" onchange="alterarStatus(${doacao.id}, this.value)">`;
    statusOptions.forEach(status => {
        const selected = doacao.status === status ? 'selected' : '';
        statusDropdown += `<option value="${status}" ${selected}>${status.replace('_', ' ')}</option>`;
    });
    statusDropdown += `</select>`;

    // Pega informações do doador
    const nomeDoador = doacao.doador?.nome || '-';
    const emailDoador = doacao.doador?.email || '-';
    const telefoneDoador = doacao.doador?.telefone || '-';

    // Card com informações da doação (pedido removido)
    card.innerHTML = `
        <h3>${doacao.tipoDoacao || '-'}</h3>
        <p><strong>Quantidade:</strong> ${doacao.quantidade || '-'}</p>
        <p><strong>Data de entrega:</strong> ${formatarData(doacao.data)}</p>
        <p><strong>Status:</strong> ${statusDropdown}</p>
        <p><strong>Observações:</strong> ${doacao.observacoes || '-'}</p>
        <p><strong>Doador:</strong> ${nomeDoador}</p>
        <p><strong>Email do doador:</strong> ${emailDoador}</p>
        <p><strong>Telefone do doador:</strong> ${telefoneDoador}</p>
    `;

    container.appendChild(card);
}

// Carrega as doações da instituição
function carregarDoacoes() {
    if (!instituicaoId) {
        container.innerHTML = '<p>Erro: instituição não está logada.</p>';
        return;
    }

    fetch(`http://localhost:8080/doacao/listInstituicao/${instituicaoId}`)
        .then(res => {
            if (!res.ok) throw new Error("Erro ao buscar doações");
            return res.json();
        })
        .then(doacoes => {
            container.innerHTML = '';
            if (!doacoes || doacoes.length === 0) {
                container.innerHTML = '<p>Nenhuma doação recebida.</p>';
                return;
            }

            // Ordena pelo tipo de doação
            doacoes.sort((a, b) => (a.tipoDoacao || '').localeCompare(b.tipoDoacao || ''));
            doacoes.forEach(criarCardDoacao);
        })
        .catch(err => {
            container.innerHTML = `<p>Erro ao carregar doações: ${err.message}</p>`;
            console.error(err);
        });
}

// Função para alterar status da doação
function alterarStatus(idDoacao, novoStatus) {
    fetch(`http://localhost:8080/doacao/updateStatus/${idDoacao}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: novoStatus })
    })
    .then(res => {
        if (res.ok) {
            alert("Status atualizado com sucesso!");
            carregarDoacoes();
        } else {
            res.json().then(data => alert(data.message || "Erro ao atualizar status."));
        }
    })
    .catch(err => {
        console.error(err);
        alert("Erro ao atualizar status.");
    });
}

// Executa quando a página carrega
document.addEventListener('DOMContentLoaded', carregarDoacoes);
