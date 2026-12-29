# Sistema de Login

Projeto de estudo: um sistema de cadastro e login com autenticação por token (JWT), feito com **TypeScript**, **React**, **Express** e **PostgreSQL**.

## Funcionalidades

- Cadastro de usuário com validação (formato do e-mail e senha de 8 a 72 caracteres)
- Senha guardada com hash (bcrypt), nunca em texto puro
- Login que devolve um token JWT com validade de 1 hora
- Rota protegida (`/perfil`) que só responde com um token válido
- Sessão mantida ao recarregar a página, logout e aviso de sessão expirada
- Limite de tentativas no login para dificultar ataques de força bruta

## Tecnologias

**Backend:** Node.js, Express, TypeScript, PostgreSQL (Neon), bcryptjs, jsonwebtoken, express-rate-limit
**Frontend:** React, TypeScript, Vite

## Estrutura

```
login-app/
├── backend/    # API (Express + TypeScript)
└── frontend/   # Interface (React + Vite)
```

## Como rodar

Pré-requisitos: Node.js e um banco PostgreSQL (o projeto usa o [Neon](https://neon.com)).

### Backend

```bash
cd backend
npm install
cp .env.example .env   # no Windows: copy .env.example .env
```

Preencha o `.env`:

| Variável | Descrição |
|---|---|
| `JWT_SECRET` | Texto longo e aleatório usado para assinar os tokens |
| `DATABASE_URL` | String de conexão do PostgreSQL |
| `FRONTEND_URL` | URL de origem do frontend autorizado a acessar a API por meio do CORS |
| `TRUST_PROXY` | Define se o Express deve confiar nos cabeçalhos enviados pelo proxy para identificar o IP original do cliente |
| `TRUST_PROXY=0` | Indica que o Express não deve confiar em nenhum proxy intermediário |

Depois:

```bash
npm run dev
```

O servidor sobe em `http://localhost:3000`. A tabela `usuarios` é criada automaticamente na primeira execução.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # no Windows: copy .env.example .env
npm run dev
```

A interface abre em `http://localhost:5173`. A variável `VITE_API_URL` deve apontar para o endereço do backend.

## Rotas da API

| Método | Rota | Autenticação | Descrição |
|---|---|---|---|
| GET | `/health` | Não | Verifica se o servidor está no ar |
| POST | `/register` | Não | Cria um usuário (`email`, `password`) |
| POST | `/login` | Não | Devolve um token JWT |
| GET | `/perfil` | Sim (`Authorization: Bearer <token>`) | Devolve o e-mail de quem está logado |

## Segurança

- Senhas com hash (bcrypt) e consultas SQL parametrizadas
- Segredos em variáveis de ambiente, fora do repositório
- Mensagem de erro igual para e-mail inexistente e senha errada
- Token com expiração e tratamento de token inválido no frontend

## Próximos passos

- Testes automatizados
- Recuperação de senha
- Publicação online