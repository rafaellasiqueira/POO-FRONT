const idDoador = localStorage.getItem("idDoador");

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
// ATUALIZAR DOADOR
// =========================
btnAtualizar.addEventListener("click", () => {

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    const cep = document.getElementById("cep").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const rua = document.getElementById("rua").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const complemento = document.getElementById("complemento").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (!email || !senha || !cep || !bairro || !rua || !numero || !cidade || !estado) {
        errorMsg.textContent = "Preencha todos os campos!";
        successMsg.textContent = "";
        return;
    }

    const bodyRequest = {
        id: idDoador,
        email,
        senha,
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

    fetch(`http://localhost:8080/doador/update`, {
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
            errorMsg.textContent = "Falha ao atualizar!";
            successMsg.textContent = "";
            console.error(error);
        });
});

document.getElementById('btn-voltar').addEventListener('click', () => {
    window.history.back(); // volta para a página anterior
});
