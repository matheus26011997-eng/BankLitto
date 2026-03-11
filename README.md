# 🏦 BankLitto - Banco Digital

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
</p>

Sistema completo de cadastro e gestao de contas para banco digital, desenvolvido como projeto Full Stack com **Node.js**, **Express**, **MongoDB** e frontend com **HTML/CSS/JavaScript** puro.

## Funcionalidades

- **Cadastro de usuarios** com validacao completa (CPF, email, telefone, endereco)
- **Login seguro** com autenticacao JWT
- **Dashboard** com visualizacao de saldo e dados da conta
- **Depositos** - adicionar saldo a conta
- **Saques** - retirar dinheiro com verificacao de saldo
- **Transferencias** - enviar dinheiro para outras contas
- **Extrato** - historico completo de transacoes com paginacao
- **Busca de CEP** automatica via API ViaCEP
- **Mascaras de input** para CPF, telefone e CEP
- **Interface responsiva** e moderna com tema dark

## Tecnologias

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB + Mongoose** - Banco de dados NoSQL
- **JWT (jsonwebtoken)** - Autenticacao
- **bcryptjs** - Hash de senhas
- **express-validator** - Validacao de dados
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Variaveis de ambiente

### Frontend
- **HTML5** - Estrutura
- **CSS3** - Estilizacao (custom properties, flexbox, grid, animacoes)
- **JavaScript** (Vanilla) - Logica do cliente
- **Fetch API** - Comunicacao com backend

## Arquitetura do Projeto

```
banklitto/
├── public/                  # Frontend (arquivos estaticos)
│   ├── css/
│   │   └── style.css        # Estilos globais
│   ├── js/
│   │   ├── api.js           # Helper de API e utilitarios
│   │   ├── login.js         # Logica da pagina de login
│   │   ├── cadastro.js      # Logica da pagina de cadastro
│   │   └── dashboard.js     # Logica do dashboard
│   └── pages/
│       ├── index.html       # Landing page
│       ├── login.html       # Pagina de login
│       ├── cadastro.html    # Pagina de cadastro
│       └── dashboard.html   # Dashboard do usuario
├── src/                     # Backend
│   ├── config/
│   │   └── database.js      # Conexao com MongoDB
│   ├── controllers/
│   │   ├── authController.js       # Logica de autenticacao
│   │   └── transactionController.js # Logica de transacoes
│   ├── middlewares/
│   │   ├── auth.js          # Middleware de autenticacao JWT
│   │   └── validators.js    # Validacoes de entrada
│   ├── models/
│   │   ├── User.js          # Modelo de usuario
│   │   └── Transaction.js   # Modelo de transacao
│   ├── routes/
│   │   ├── authRoutes.js    # Rotas de autenticacao
│   │   └── transactionRoutes.js # Rotas de transacoes
│   ├── utils/
│   │   └── generateToken.js # Gerador de token JWT
│   └── server.js            # Servidor Express
├── .env.example             # Exemplo de variaveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

## Endpoints da API

### Autenticacao
| Metodo | Rota | Descricao | Auth |
|--------|------|-----------|------|
| POST | `/api/auth/cadastro` | Criar nova conta | Nao |
| POST | `/api/auth/login` | Fazer login | Nao |
| GET | `/api/auth/perfil` | Ver perfil | Sim |
| PUT | `/api/auth/perfil` | Atualizar perfil | Sim |

### Transacoes
| Metodo | Rota | Descricao | Auth |
|--------|------|-----------|------|
| POST | `/api/transacoes/deposito` | Fazer deposito | Sim |
| POST | `/api/transacoes/saque` | Fazer saque | Sim |
| POST | `/api/transacoes/transferencia` | Transferir dinheiro | Sim |
| GET | `/api/transacoes/extrato` | Ver extrato | Sim |

### Saude
| Metodo | Rota | Descricao | Auth |
|--------|------|-----------|------|
| GET | `/api/health` | Status da API | Nao |

## Como rodar o projeto

### Pre-requisitos
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (local ou Atlas)

### Instalacao

```bash
# Clonar o repositorio
git clone https://github.com/SEU_USUARIO/banklitto.git
cd banklitto

# Instalar dependencias
npm install

# Configurar variaveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configuracoes

# Rodar em desenvolvimento
npm run dev

# Ou rodar em producao
npm start
```

### Variaveis de Ambiente

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/banklitto
JWT_SECRET=sua_chave_secreta_aqui
```

## Screenshots

### Landing Page
Interface moderna com tema dark e gradientes

### Cadastro
Formulario completo com validacoes e busca automatica de CEP

### Dashboard
Painel com saldo, acoes rapidas e extrato de transacoes

## Aprendizados

Este projeto demonstra conhecimentos em:
- Desenvolvimento de **API RESTful** com Express
- **Autenticacao e autorizacao** com JWT
- **Modelagem de dados** com MongoDB/Mongoose
- **Validacao de dados** no backend
- **Hash de senhas** com bcrypt
- **Frontend responsivo** sem frameworks
- **Consumo de APIs** com Fetch
- **Boas praticas** de organizacao de codigo (MVC)

## Autor

**Matheus Melo** - Desenvolvedor Full Stack

---

Feito com dedicacao por Matheus Melo
