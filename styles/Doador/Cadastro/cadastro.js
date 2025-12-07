const btnCadastrar = document.getElementById("btn-cadastrar");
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
// CADASTRAR DOADOR
// =========================
btnCadastrar.addEventListener("click", () => {

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const cpf = document.getElementById("cpf").value.trim();

    const cep = document.getElementById("cep").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const rua = document.getElementById("rua").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const complemento = document.getElementById("complemento").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (!nome || !email || !senha || !telefone || !cpf ||
        !cep || !bairro || !rua || !numero || !cidade || !estado) {

        errorMsg.textContent = "Preencha todos os campos!";
        successMsg.textContent = "";
        return;
    }

    const bodyRequest = {
        nome,
        email,
        senha,
        telefone,
        cpf,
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

    fetch("http://localhost:8080/doador/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyRequest)
    })
        .then(response => {
            if (!response.ok) throw new Error("Erro ao cadastrar!");
            return response.json();
        })
        .then(() => {
                    successMsg.textContent = "Cadastro realizado com sucesso!";
                    errorMsg.textContent = "";
                    // Redireciona para login após 2 segundos
                    setTimeout(() => {
                        window.location.href = "../Login/index.html";
                    }, 2000);
        })
        .catch(error => {
            errorMsg.textContent = "Falha ao cadastrar!";
            successMsg.textContent = "";
            console.error(error);
        });
});

