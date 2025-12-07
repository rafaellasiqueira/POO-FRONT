const idInstituicao = localStorage.getItem("idInstituicao");

const btnAtualizar = document.getElementById("btn-atualizar");
const errorMsg = document.getElementById("error-msg");
const successMsg = document.getElementById("success-msg");

// =========================
// AUTO-PREENCHER CEP (ViaCEP)
// =========================
document.getElementById("cep").addEventListener("blur", () => {
    let cep = document.getElementById("cep").value.replace(/\D/g, '');

    if (cep.length !== 8) {
        errorMsg.textContent = "CEP inválido!";
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if (data.erro) {
                errorMsg.textContent = "CEP não encontrado!";
                return;
            }

            document.getElementById("rua").value = data.logradouro || "";
            document.getElementById("bairro").value = data.bairro || "";
            document.getElementById("cidade").value = data.localidade || "";
            document.getElementById("estado").value = data.uf || "";

            errorMsg.textContent = "";
        })
        .catch(() => {
            errorMsg.textContent = "Erro ao consultar CEP.";
        });
});

// =========================
// CARREGAR DADOS DA INSTITUIÇÃO
// =========================
window.addEventListener("DOMContentLoaded", () => {
    if (!idInstituicao) return;

    fetch(`http://localhost:8080/instituicao/${idInstituicao}`)
        .then(res => {
            if (!res.ok) throw new Error("Erro ao buscar instituição");
            return res.json();
        })
        .then(data => {
            document.getElementById("nome").value = data.nome || "";
            document.getElementById("email").value = data.email || "";
            document.getElementById("senha").value = data.senha || "";
            document.getElementById("telefone").value = data.telefone || ""

            if (data.endereco) {
                document.getElementById("cep").value = data.endereco.cep || "";
                document.getElementById("rua").value = data.endereco.rua || "";
                document.getElementById("bairro").value = data.endereco.bairro || "";
                document.getElementById("numero").value = data.endereco.numero || "";
                document.getElementById("complemento").value = data.endereco.complemento || "";
                document.getElementById("cidade").value = data.endereco.cidade || "";
                document.getElementById("estado").value = data.endereco.estado || "";
            }
        })
        .catch(err => {
            console.error(err);
            errorMsg.textContent = "Erro ao carregar dados da instituição.";
        });
});

// =========================
// ATUALIZAR INSTITUIÇÃO
// =========================
btnAtualizar.addEventListener("click", () => {
    const nome = document.getElementById("nome").value.trim();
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

    if (!nome || !email || !senha || !telefone || !cep || !bairro || !rua || !numero || !cidade || !estado) {
        errorMsg.textContent = "Preencha todos os campos!";
        successMsg.textContent = "";
        return;
    }

    const bodyRequest = {
        id: idInstituicao,
        nome,
        email,
        senha,
        telefone,
        endereco: {
            cep,
            rua,
            numero,
            complemento,
            bairro,
            cidade,
            estado
        }
    };

    fetch(`http://localhost:8080/instituicao/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyRequest)
    })
    .then(response => {
        if (!response.ok) throw new Error("Erro ao atualizar!");
        return response.json();
    })
    .then(() => {
        successMsg.textContent = "Dados atualizados com sucesso!";
        errorMsg.textContent = "";
    })
    .catch(error => {
        console.error(error);
        errorMsg.textContent = "Falha ao atualizar!";
        successMsg.textContent = "";
    });
});

// Botão voltar
document.getElementById('btn-voltar').addEventListener('click', () => {
    window.history.back();
});
