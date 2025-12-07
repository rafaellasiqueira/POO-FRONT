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

    // Buscar o pedido pelo ID para preencher o modal
    fetch(`http://localhost:8080/pedido/list/${idPedido}`)
        .then(res => res.json())
        .then(p => {
            const inst = p.instituicao;
            const end = inst?.endereco;

            // Preencher informações do modal
            document.getElementById("modalTipoItem").textContent = p.tipoItem || "Não informado"; // tipo do pedido
            document.getElementById("modalQuantidade").textContent = p.quantidade || "Não informado";
            document.getElementById("modalDescricao").textContent = p.descricao || "Não informado";
            document.getElementById("modalEndereco").textContent = `${end?.rua || ""}, ${end?.numero || ""} - ${end?.bairro || ""}, ${end?.cidade || ""} - ${end?.estado || ""}, CEP: ${end?.cep || ""}`;
        })
        .catch(err => {
            console.error("Erro ao carregar pedido:", err);
            document.getElementById("modalTipoItem").textContent = "Não informado";
        });

    modal.style.display = "flex";
}


fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
    msg.textContent = "";
});

// =======================
// 3️⃣ REGISTRAR DOAÇÃO
// =======================
document.getElementById("btnConfirmarDoacao").addEventListener("click", () => {
    const tipoDoacao = document.getElementById("tipoDoacao").value;
    const quantidade = document.getElementById("quantidadeDoacao").value;
    const data = document.getElementById("dataDoacao").value;
    const observacoes = document.getElementById("observacoesDoacao").value;

    if (!tipoDoacao) {
        alert("Selecione o tipo de doação!");
        return;
    }

    const idDoador = localStorage.getItem("idDoador");
    if (!idDoador) {
        alert("Erro: Doador não encontrado no login!");
        return;
    }

    const body = {
        tipoDoacao, // <-- inclui o tipo da doação
        quantidade,
        data,
        observacoes,
        pedido: { id: pedidoSelecionado },
        doador: { id: idDoador }
    };

    fetch("http://localhost:8080/doacao/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    })
    .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
    })
    .then(() => {
        msg.textContent = "Doação registrada com sucesso!";
        msg.style.color = "green";

        setTimeout(() => {
            modal.style.display = "none";
            msg.textContent = "";
            document.getElementById("tipoDoacao").value = ""; // limpa seleção
            document.getElementById("quantidadeDoacao").value = "";
            document.getElementById("dataDoacao").value = "";
            document.getElementById("observacoesDoacao").value = "";
        }, 1500);
    })
    .catch(() => {
        msg.textContent = "Erro ao registrar doação!";
        msg.style.color = "red";
    });
});

