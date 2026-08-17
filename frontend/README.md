# FlowUp — Workshops (Etapa 2 · Frontend)

Aplicação React responsável por analisar e rastrear a participação dos colaboradores
nos workshops trimestrais da FAST Soluções, consumindo a API REST desenvolvida na
Etapa 1 (backend).

## Stack

- **React 19** + **Vite**
- **React Router** para navegação entre telas
- **Axios** para chamadas HTTP
- **Recharts** para os gráficos (barras e pizza)
- **Cypress** para os testes end-to-end

## Pré-requisitos

- Node.js 18+
- A API backend rodando localmente (por padrão em `http://localhost:5235`)

## Como rodar

```bash
npm install
cp .env.example .env   # ajuste VITE_API_BASE_URL se sua API rodar em outra porta
npm run dev
```

A aplicação sobe em `http://localhost:5173`. Certifique-se de que a API backend
esteja rodando e com **CORS habilitado** para essa origem.

## Estrutura

```
src/
  api/            # camada de acesso à API (colaboradores, workshops)
  components/     # Navbar, estados de loading/erro/vazio, elementos visuais
  pages/
    ColaboradoresPage.jsx   # Tela 1 — lista de colaboradores + gráfico de barras
    WorkshopsPage.jsx       # Tela 2 — lista de workshops + gráfico de pizza
    WorkshopDetailPage.jsx  # Detalhe do workshop + lista de presentes
  utils/          # normalização de dados e formatação de datas
cypress/
  e2e/            # specs de testes automatizados
  fixtures/       # dados mockados usados nos testes
```

## Telas

1. **Colaboradores** (`/colaboradores`): lista todos os colaboradores e um gráfico
   de barras com a quantidade de workshops que cada um participou
   (`totalWorkshopsParticipados`).
2. **Workshops** (`/workshops`): lista todos os workshops e um gráfico de pizza com
   a distribuição de colaboradores presentes por workshop. Clicar em um card abre
   o detalhe (`/workshops/:id`) com a ata de presença completa.
3. **Gerenciar presença** (modal, dentro do detalhe do workshop): permite marcar ou
   desmarcar a presença de qualquer colaborador cadastrado no workshop atual, com
   busca por nome. As alterações são persistidas na API:
   - `POST /api/Workshops/{id}/colaboradores` com `{ "colaboradorId": number }` para adicionar
   - `DELETE /api/Workshops/{id}/colaboradores/{colaboradorId}` para remover

## Testes automatizados (Cypress)

Os specs em `cypress/e2e` usam `cy.intercept` para mockar a API (via fixtures em
`cypress/fixtures`), então rodam de forma determinística **sem precisar do backend
no ar**.

```bash
# roda a app e o Cypress juntos, headless
npm run test:e2e

# ou, para depurar visualmente
npm run dev            # em um terminal
npm run cypress:open   # em outro terminal
```

Specs inclusos:
- `colaboradores.cy.js` — listagem, ordenação, gráfico de barras, estados vazio/erro
- `workshops.cy.js` — listagem, gráfico de pizza, navegação para o detalhe, acessibilidade via teclado
- `navegacao.cy.js` — navegação entre as duas telas pela navbar
- `gerenciar-presenca.cy.js` — abrir o modal, adicionar/remover colaborador, busca, erro de API, fechar com Esc
- `integracao-api-real.cy.js` — testes contra a API real, **desabilitados por padrão**
  (`describe.skip`). Habilite trocando para `describe` quando quiser validar a
  integração de ponta a ponta com o backend rodando.

## Testes manuais

Veja o checklist em [`MANUAL_TESTS.md`](./MANUAL_TESTS.md).
