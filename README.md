# FlowUp Workshops 🚀

Uma aplicação web para gerenciamento de workshops com colaboradores, atas de presença e controle de participações.

## 📋 Estrutura do Projeto

```
FlowUpWorkshops/
├── src/                          # Backend (.NET)
│   ├── FlowUp.Api/              # API REST - Controllers e configurações
│   ├── FlowUp.Domain/           # Camada de domínio - DTOs, Entidades, Interfaces
│   └── FlowUp.Infrastructure/   # Persistência - DbContext, Migrations, Services
└── frontend/                     # Frontend (React + Vite)
    ├── src/
    ├── public/
    └── package.json
```

## 🛠️ Stack Tecnológico

### Backend
- **Framework:** ASP.NET Core (.NET 10)
- **Banco de Dados:** PostgreSQL
- **ORM:** Entity Framework Core
- **Padrão Arquitetural:** Clean Architecture (Domain-Driven Design)

### Frontend
- **Framework:** React
- **Build Tool:** Vite
- **Testes:** Cypress
- **Package Manager:** npm

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- **.NET SDK 10.0+**
- **Node.js 18+**
- **PostgreSQL 13+**

### Backend

1. Configure a string de conexão no `appsettings.json`:
```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=flowup;Username=user;Password=password"
}
```

2. Execute as migrations:
```bash
cd src/FlowUp.Api
dotnet ef database update
```

3. Inicie o servidor:
```bash
dotnet run
```

A API estará disponível em: `https://localhost:5001`
Swagger UI: `https://localhost:5001/swagger`

### Frontend

1. Instale as dependências:
```bash
cd frontend
npm install
```

2. Configure o arquivo `.env` (copie de `.env.example`):
```bash
cp .env.example .env
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

## 📚 Funcionalidades

### Entidades Principais

- **Workshops:** Gerenciamento de workshops com nome, data e descrição
- **Colaboradores:** Cadastro de pessoas que participam dos workshops
- **Atas de Presença:** Registro de presença/falta dos colaboradores nos workshops

### APIs Disponíveis

#### Workshops
- `GET /api/workshops` - Listar todos os workshops
- `GET /api/workshops/{id}` - Obter um workshop específico
- `POST /api/workshops` - Criar novo workshop
- `PUT /api/workshops/{id}` - Atualizar workshop
- `DELETE /api/workshops/{id}` - Deletar workshop

#### Colaboradores
- `GET /api/colaboradores` - Listar colaboradores
- `POST /api/colaboradores` - Criar colaborador
- Outros (update, delete)

#### Atas de Presença
- `GET /api/atas-presenca` - Listar atas
- `POST /api/atas-presenca` - Registrar presença
- Outros (update, delete)

## 🔄 Fluxo de Desenvolvimento

```bash
# 1. Criar branch para nova feature
git checkout -b feature/sua-feature

# 2. Fazer commits
git commit -m "feat: descrição da mudança"

# 3. Push para o repositório
git push origin feature/sua-feature

# 4. Criar Pull Request no GitHub
```

## 🧪 Testes

### Frontend (Cypress)
```bash
cd frontend
npm run test:e2e
```

### Backend
```bash
cd src/FlowUp.Api
dotnet test
```

## 📝 Padrões de Código

- **DTOs:** Para transferência de dados entre camadas
- **Services:** Lógica de negócio isolada
- **Repositories:** Acesso aos dados (via EF Core)
- **Interfaces:** Abstração e injeção de dependência

## 🔐 CORS

O backend está configurado para aceitar requisições do frontend com CORS habilitado em desenvolvimento.

## 📦 Dependências Principais

### Backend
- EntityFrameworkCore
- Npgsql (Driver PostgreSQL)
- Swagger (Documentação)

### Frontend
- React
- Vite
- Cypress

## 🤝 Contribuindo

1. Crie uma branch para sua feature
2. Commit suas mudanças
3. Push para o repositório
4. Abra um Pull Request

## 📄 Licença

[Sua Licença Aqui]

---

**Última atualização:** 2026-08-17
