const idInstituicao = localStorage.getItem("idInstituicao");

const btnAtualizar = document.getElementById("btn-atualizar");
const errorMsg = document.getElementById("error-msg");
const successMsg = document.getElementById("success-msg");

// =========================
// FUNÇÃO PARA CARREGAR DADOS DA INSTITUIÇÃO
// =========================
async function carregarDadosInstituicao() {
    if (!idInstituicao) {
        errorMsg.textContent = "ID da instituição não encontrado!";
        return;
    }

    try {
        const res = await fetch(`http://localhost:8080/instituicao/${idInstituicao}`);
        if (!res.ok) throw new Error("Erro ao buscar instituição");

        const data = await res.json();
        console.log("Dados recebidos:", data);

        // Preenche os campos com os dados recebidos
        document.getElementById("nome").value = data.nome || "";
        document.getElementById("cnpj").value = data.cnpj || ""; // somente leitura
        document.getElementById("email").value = data.email || "";
        document.getElementById("senha").value = data.senha || "";
        document.getElementById("telefone").value = data.telefone || "";

        if (data.endereco) {
            document.getElementById("cep").value = data.endereco.cep || "";
            document.getElementById("rua").value = data.endereco.rua || "";
            document.getElementById("bairro").value = data.endereco.bairro || "";
            document.getElementById("numero").value = data.endereco.numero || "";
            document.getElementById("complemento").value = data.endereco.complemento || "";
            document.getElementById("cidade").value = data.endereco.cidade || "";
            document.getElementById("estado").value = data.endereco.estado || "";
        }

        errorMsg.textContent = "";
    } catch (err) {
        console.error(err);
        errorMsg.textContent = "Erro ao carregar dados da instituição.";
    }
}

// =========================
// AUTO-PREENCHER CEP (ViaCEP)
// =========================
document.getElementById("cep").addEventListener("blur", async () => {
    let cep = document.getElementById("cep").value.replace(/\D/g, '');
    if (cep.length !== 8) {
        errorMsg.textContent = "CEP inválido!";
        return;
    }

    try {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await res.json();

        if (data.erro) {
            errorMsg.textContent = "CEP não encontrado!";
            return;
        }

        document.getElementById("rua").value = data.logradouro || "";
        document.getElementById("bairro").value = data.bairro || "";
        document.getElementById("cidade").value = data.localidade || "";
        document.getElementById("estado").value = data.uf || "";

        errorMsg.textContent = "";
    } catch {
        errorMsg.textContent = "Erro ao consultar CEP.";
    }
});

// =========================
// ATUALIZAR INSTITUIÇÃO
// =========================
btnAtualizar.addEventListener("click", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim(); // input bloqueado
    const cnpj = document.getElementById("cnpj").value.trim(); // input bloqueado
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const telefone = document.getElementById("telefone").value.trim();

    const cep = document.getElementById("cep").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const rua = document.getElementById("rua").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const complemento = document.getElementById("complemento").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (!nome || !cnpj || !email || !senha || !telefone || !cep || !bairro || !rua || !numero || !cidade || !estado) {
        errorMsg.textContent = "Preencha todos os campos!";
        successMsg.textContent = "";
        return;
    }

    const bodyRequest = {
        id: idInstituicao,
        nome,
        cnpj,
        email,
        senha,
        telefone,
        endereco: { cep, rua, numero, complemento, bairro, cidade, estado }
    };

    try {
        const res = await fetch(`http://localhost:8080/instituicao/update`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bodyRequest)
        });

        if (!res.ok) throw new Error("Erro ao atualizar!");

        await res.json();
        successMsg.textContent = "Dados atualizados com sucesso!";
        errorMsg.textContent = "";
    } catch (error) {
        console.error(error);
        errorMsg.textContent = "Falha ao atualizar!";
        successMsg.textContent = "";
    }
});

// =========================
// BOTÃO VOLTAR
// =========================
document.getElementById('btn-voltar').addEventListener('click', () => {
    window.history.back();
});

// =========================
// EXECUTAR AO CARREGAR PÁGINA
// =========================
window.addEventListener("DOMContentLoaded", carregarDadosInstituicao);
