# Sistema de Gerenciamento de Doações - Frontend

Este repositório contém o front-end do Sistema de Gerenciamento de Doações, desenvolvido em HTML, CSS e JavaScript, com foco em uma interface intuitiva, responsiva e integrada à API do back-end.

## Funcionalidades

- **Tela de Login**
  - Permite que doadores e instituições façam login com email e senha.
  - Validação de campos e feedback visual em caso de erro.

- **Cadastro de Usuários**
  - Formulários para cadastro de doadores e instituições.
  - Integração com a API para persistência de dados.

- **Gestão de Doações**
  - Listagem de doações feitas por um doador.
  - Listagem de doações recebidas por uma instituição.
  - Atualização de status de doações (Pendente, Em andamento, Entregue, Cancelada).

- **Gestão de Pedidos**
  - Criação de pedidos por instituições.
  - Listagem de pedidos e consulta detalhada.
  - Edição e exclusão de pedidos.

- **Consulta de Endereços pelo CEP**
  - Integração com API do ViaCEP para preencher automaticamente campos de endereço.

- **Interface Responsiva**
  - Layout flexível que se adapta a diferentes tamanhos de tela.
  - Gradientes e elementos visuais para melhor experiência do usuário.

## Estrutura do Projeto

- **HTML** → Estrutura das páginas (login, cadastro, dashboard, histórico de doações).
- **CSS** → Estilização completa, incluindo cores, fontes, gradientes, responsividade.
- **JavaScript** → Comunicação com o back-end via fetch API, manipulação do DOM e validação de formulários.

### Principais Chamadas de API

- `fetch('http://localhost:8080/doacao/list/{id}')` → Lista doações de um doador.
- `fetch('http://localhost:8080/doacao/add')` → Registra uma nova doação.
- `fetch('http://localhost:8080/doacao/updateStatus/{id}')` → Atualiza status de uma doação.
- `fetch('https://viacep.com.br/ws/${cep}/json/')` → Busca endereço pelo CEP.

## Boas Práticas e Segurança

- **Validação de formulários** → Evita envio de dados incompletos ou inválidos.
- **Tratamento de erros** → Mensagens claras para o usuário em caso de falhas.
- **Integração com back-end** → Segue arquitetura REST, respeitando endpoints e métodos HTTP.
- **Responsividade** → Garantia de boa experiência em desktop, tablet e mobile.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- API RESTful (integração com back-end)
- Fonte Poppins do Google Fonts

## Como Rodar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/seu-repositorio-frontend.git](https://github.com/rafaellasiqueira/POO-FRONT)
