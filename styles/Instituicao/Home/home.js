// ------------------------
// ELEMENTOS DO DOM
// ------------------------
const modal = document.getElementById('modalPedido');
const btnCriarPedido = document.getElementById('btnCriarPedido');
const fecharModal = document.getElementById('fecharModal');
const btnSalvarPedido = document.getElementById('btnSalvarPedido');
const listaPedidos = document.getElementById('lista-pedidos');
const msg = document.getElementById('msg');
const enderecoInput = document.getElementById('enderecoInstituicao');

const instituicaoId = localStorage.getItem("idInstituicao");

// ------------------------
// EVENTOS
// ------------------------
btnCriarPedido.addEventListener('click', abrirModal);
fecharModal.addEventListener('click', fecharModalFunc);

// ------------------------
// FUNÇÕES AUXILIARES
// ------------------------
function abrirModal() {
    // Buscar dados da instituição
    fetch(`http://localhost:8080/instituicao/${instituicaoId}`)
        .then(res => res.json())
        .then(inst => {
            document.getElementById('emailInstituicao').value = inst.email || '';
            document.getElementById('telefoneInstituicao').value = inst.telefone || '';

            const end = inst.endereco || {};
            enderecoInput.value = `${end.rua || ''}, ${end.numero || ''}${end.complemento ? ' - ' + end.complemento : ''}, ${end.bairro || ''}, ${end.cidade || ''} - ${end.estado || ''}, CEP: ${end.cep || ''}`;
        })
        .catch(() => {
            document.getElementById('emailInstituicao').value = '';
            document.getElementById('telefoneInstituicao').value = '';
            enderecoInput.value = '';
        });

    modal.style.display = 'flex';
    msg.textContent = '';

    // Reset botão para criar
    btnSalvarPedido.textContent = 'Salvar Pedido';
    btnSalvarPedido.onclick = criarPedido;

    limparFormulario(false); // limpar apenas campos do pedido
}

function fecharModalFunc() {
    modal.style.display = 'none';
    limparFormulario();
}

function limparFormulario(full = true) {
    document.getElementById('tipoItem').value = '';
    document.getElementById('quantidade').value = '';
    document.getElementById('descricao').value = '';
    msg.textContent = '';

    if(full) {
        enderecoInput.value = '';
        document.getElementById('emailInstituicao').value = '';
        document.getElementById('telefoneInstituicao').value = '';
    }
}

// ------------------------
// CRIAR PEDIDO
// ------------------------
function criarPedido() {
    const tipoItem = document.getElementById('tipoItem').value;
    const quantidade = document.getElementById('quantidade').value.trim();
    const descricao = document.getElementById('descricao').value.trim();

    if (!tipoItem || !quantidade || !descricao) {
        msg.textContent = 'Preencha todos os campos!';
        msg.style.color = 'red';
        return;
    }

    const pedido = {
        tipoItem,
        quantidade: parseInt(quantidade),
        descricao,
        instituicao: { id: instituicaoId }
    };

    fetch('http://localhost:8080/pedido/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido)
    })
    .then(res => res.json())
    .then(novoPedido => {
        fecharModalFunc();
        atualizarOuCriarCard(novoPedido);
    })
    .catch(() => {
        msg.textContent = 'Erro ao criar pedido.';
        msg.style.color = 'red';
    });
}

// ------------------------
// LISTAR PEDIDOS
// ------------------------
function listarPedidos() {
    fetch('http://localhost:8080/pedido/listInstituicao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: instituicaoId })
    })
    .then(res => res.json())
    .then(pedidos => {
        listaPedidos.innerHTML = '';
        if (!pedidos || pedidos.length === 0) {
            listaPedidos.innerHTML = `<p class="sem-pedidos">Nenhum pedido encontrado. Crie um novo pedido para começar.</p>`;
            return;
        }

        pedidos.forEach(p => atualizarOuCriarCard(p));
    })
    .catch(() => {
        listaPedidos.innerHTML = `<p style="text-align:center; color:red;">Erro ao carregar pedidos.</p>`;
    });
}

// ------------------------
// FUNÇÃO AUXILIAR PARA CRIAR/ATUALIZAR CARD
// ------------------------
function atualizarOuCriarCard(p) {
    const inst = p.instituicao;
    const end = inst?.endereco;

    let card = document.getElementById(`pedido-${p.id}`);
    if (!card) {
        card = document.createElement('div');
        card.classList.add('pedido-card');
        card.id = `pedido-${p.id}`;
        listaPedidos.appendChild(card);
    }

    card.innerHTML = `
        <p><strong>Tipo:</strong> ${p.tipoItem}</p>
        <p><strong>Quantidade:</strong> ${p.quantidade}</p>
        <p><strong>Descrição:</strong> ${p.descricao}</p>
        <p><strong>Email:</strong> ${inst?.email || ''}</p>
        <p><strong>Telefone:</strong> ${inst?.telefone || ''}</p>
        <p><strong>Endereço:</strong> ${end?.rua || ''}, ${end?.numero || ''}${end?.complemento ? ' - ' + end.complemento : ''}, ${end?.bairro || ''}, ${end?.cidade || ''} - ${end?.estado || ''}, CEP: ${end?.cep || ''}</p>
        <div class="card-buttons">
            <button class="btn-editar" data-id="${p.id}">Editar</button>
            <button class="btn-excluir" data-id="${p.id}">Excluir</button>
        </div>
    `;

    card.querySelector('.btn-excluir').onclick = () => excluirPedido(p.id);
    card.querySelector('.btn-editar').onclick = () => abrirModalParaEditar(p.id);
}

// ------------------------
// EXCLUIR PEDIDO
// ------------------------
function excluirPedido(id) {
    if(confirm('Deseja realmente excluir este pedido?')) {
        fetch(`http://localhost:8080/pedido/delete/${id}`, { method: 'DELETE' })
            .then(() => {
                const card = document.getElementById(`pedido-${id}`);
                if(card) card.remove();
            })
            .catch(err => console.error(err));
    }
}

// ------------------------
// EDITAR PEDIDO
// ------------------------
function abrirModalParaEditar(id) {
    fetch(`http://localhost:8080/pedido/list/${id}`)
        .then(res => res.json())
        .then(pedido => {
            modal.style.display = 'flex';
            document.getElementById('tipoItem').value = pedido.tipoItem;
            document.getElementById('quantidade').value = pedido.quantidade;
            document.getElementById('descricao').value = pedido.descricao;

            // Preencher email e telefone
            document.getElementById('emailInstituicao').value = pedido.instituicao?.email || '';
            document.getElementById('telefoneInstituicao').value = pedido.instituicao?.telefone || '';

            const end = pedido.instituicao?.endereco || {};
            enderecoInput.value = `${end.rua || ''}, ${end.numero || ''}${end.complemento ? ' - ' + end.complemento : ''}, ${end.bairro || ''}, ${end.cidade || ''} - ${end.estado || ''}, CEP: ${end.cep || ''}`;

            btnSalvarPedido.textContent = 'Atualizar Pedido';
            btnSalvarPedido.onclick = () => atualizarPedido(id);
        })
        .catch(err => console.error(err));
}

function atualizarPedido(id) {
    const tipoItem = document.getElementById('tipoItem').value;
    const quantidade = parseInt(document.getElementById('quantidade').value.trim());
    const descricao = document.getElementById('descricao').value.trim();

    if(!tipoItem || !quantidade || !descricao) {
        msg.textContent = 'Preencha todos os campos!';
        msg.style.color = 'red';
        return;
    }

    const pedidoAtualizado = { id, tipoItem, quantidade, descricao, instituicao: { id: instituicaoId } };

    fetch(`http://localhost:8080/pedido/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedidoAtualizado)
    })
    .then(res => res.json())
    .then(pedido => {
        fecharModalFunc();
        btnSalvarPedido.textContent = 'Salvar Pedido';
        atualizarOuCriarCard(pedido);
    })
    .catch(() => {
        msg.textContent = 'Erro ao atualizar pedido.';
        msg.style.color = 'red';
    });
}

// ------------------------
// INICIALIZAÇÃO
// ------------------------
listarPedidos();
