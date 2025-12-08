const listaPedidos = document.getElementById("lista-pedidos");
const modal = document.getElementById("modalDoacao");
const fecharModal = document.getElementById("fecharModal");
const msg = document.getElementById("msg");
let pedidoSelecionado = null;

// =======================
// 1️⃣ CARREGAR PEDIDOS
// =======================
function carregarPedidos() {
    fetch("http://localhost:8080/pedido/listall")
        .then(res => res.json())
        .then(pedidos => {
            listaPedidos.innerHTML = "";

            pedidos.forEach(p => {
                const inst = p.instituicao;
                const end = inst?.endereco;

                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <h3>${inst?.nome || "Instituição não informada"}</h3>
                    <p><strong>Tipo do item:</strong> ${p.tipoItem}</p>
                    <p><strong>Quantidade:</strong> ${p.quantidade}</p>
                    <p><strong>Descrição:</strong> ${p.descricao}</p>
                    <p><strong>Email:</strong> ${inst?.email || ""}</p>
                    <p><strong>Telefone:</strong> ${inst?.telefone || ""}</p>
                    <p><strong>Endereço:</strong> ${end?.rua || ""}, ${end?.numero || ""} - ${end?.bairro || ""}, ${end?.cidade || ""} - ${end?.estado || ""}, CEP: ${end?.cep || ""}</p>
                    <button onclick="abrirModal(${p.id})">Doar</button>
                `;

                listaPedidos.appendChild(card);
            });
        })
        .catch(err => console.error(err));
}

carregarPedidos();

// =======================
// 2️⃣ ABRIR MODAL
// =======================
function abrirModal(idPedido) {
    pedidoSelecionado = idPedido;

    fetch(`http://localhost:8080/pedido/list/${idPedido}`)
        .then(res => res.json())
        .then(p => {
            const inst = p.instituicao;
            const end = inst?.endereco;

            document.getElementById("modalTipoItem").textContent = p.tipoItem || "Não informado";
            document.getElementById("modalQuantidade").textContent = p.quantidade || "Não informado";
            document.getElementById("modalDescricao").textContent = p.descricao || "Não informado";

            document.getElementById("modalEndereco").textContent = `${end?.rua || ""}, ${end?.numero || ""} - ${end?.bairro || ""}, ${end?.cidade || ""} - ${end?.estado || ""}, CEP: ${end?.cep || ""}`;

            // NOVOS CAMPOS: EMAIL E TELEFONE DA INSTITUIÇÃO
            let infoEmailTelefone = document.getElementById("modalEmailTelefone");
            if (!infoEmailTelefone) {
                infoEmailTelefone = document.createElement("p");
                infoEmailTelefone.id = "modalEmailTelefone";
                document.getElementById("infoPedido").appendChild(infoEmailTelefone);
            }
            infoEmailTelefone.innerHTML = `<strong>Email:</strong> ${inst?.email || "Não informado"} | <strong>Telefone:</strong> ${inst?.telefone || "Não informado"}`;

            modal.style.display = "flex";
        })
        .catch(err => {
            console.error("Erro ao carregar pedido:", err);
            document.getElementById("modalTipoItem").textContent = "Não informado";
        });
}

// FECHAR MODAL
fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
    msg.textContent = "";
    document.getElementById("tipoDoacao").value = "";
    document.getElementById("quantidadeDoacao").value = "";
    document.getElementById("dataDoacao").value = "";
    document.getElementById("observacoesDoacao").value = "";
});

// =======================
// 3️⃣ REGISTRAR DOAÇÃO
// =======================
document.getElementById("btnConfirmarDoacao").addEventListener("click", () => {
    const tipoDoacao = document.getElementById("tipoDoacao").value;
    const quantidade = parseInt(document.getElementById("quantidadeDoacao").value);
    const data = document.getElementById("dataDoacao").value;
    const observacoes = document.getElementById("observacoesDoacao").value;

    if (!tipoDoacao) { alert("Selecione o tipo de doação!"); return; }
    if (!quantidade || quantidade <= 0) { alert("Informe uma quantidade válida!"); return; }
    if (!data) { alert("Informe a data da doação!"); return; }

    const idDoador = localStorage.getItem("idDoador");
    if (!idDoador) { alert("Erro: Doador não encontrado no login!"); return; }

    const body = {
        tipoDoacao,
        quantidade,
        data,
        observacoes,
        pedido: { id: pedidoSelecionado },
        doador: { id: parseInt(idDoador) } // converter para número se backend espera number
    };

    fetch("http://localhost:8080/doacao/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    })
    .then(res => {
        if (!res.ok) return res.json().then(err => { throw err; });
        return res.json();
    })
    .then(() => {
        msg.textContent = "Doação registrada com sucesso!";
        msg.style.color = "green";

        setTimeout(() => {
            modal.style.display = "none";
            document.getElementById("tipoDoacao").value = "";
            document.getElementById("quantidadeDoacao").value = "";
            document.getElementById("dataDoacao").value = "";
            document.getElementById("observacoesDoacao").value = "";
            msg.textContent = "";
        }, 1500);
    })
    .catch(err => {
        console.error("Erro ao registrar doação:", err);
        msg.textContent = "Erro ao registrar doação!";
        msg.style.color = "red";
    });
});
