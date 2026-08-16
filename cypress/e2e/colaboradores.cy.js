describe("Tela de Colaboradores", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/Colaboradores", { fixture: "colaboradores.json" }).as(
      "getColaboradores"
    );
    cy.visit("/colaboradores");
    cy.wait("@getColaboradores");
  });

  it("lista todos os colaboradores retornados pela API", () => {
    cy.get('[data-testid="colaboradores-lista"]')
      .find(".people-list__row")
      .should("have.length", 3);

    cy.contains(".people-list__name", "Lucas Rodrigues").should("be.visible");
    cy.contains(".page-header__count", "3 colaboradores").should("be.visible");
  });

  it("ordena a lista por maior participação em workshops", () => {
    cy.get(".people-list__name").then(($els) => {
      const nomes = [...$els].map((el) => el.textContent);
      expect(nomes[0]).to.eq("Lucas Rodrigues"); // 3 workshops
      expect(nomes[nomes.length - 1]).to.eq("Marcos Vinícius Lima"); // 0 workshops
    });
  });

  it("exibe o gráfico de barras com a participação por colaborador", () => {
    cy.get('[data-testid="grafico-barras"]').should("be.visible");
    cy.get('[data-testid="grafico-barras"]').find(".recharts-bar-rectangle").should("have.length", 3);
  });

  it("mostra estado vazio quando não há colaboradores", () => {
    cy.intercept("GET", "**/api/Colaboradores", { body: [] }).as("getVazio");
    cy.visit("/colaboradores");
    cy.wait("@getVazio");
    cy.get('[data-testid="empty-state"]').should("contain.text", "Nenhum colaborador cadastrado");
  });

  it("mostra estado de erro quando a API falha e permite tentar novamente", () => {
    cy.intercept("GET", "**/api/Colaboradores", { statusCode: 500, body: {} }).as("getErro");
    cy.visit("/colaboradores");
    cy.wait("@getErro");
    cy.contains("Não foi possível carregar os dados").should("be.visible");
    cy.contains("button", "Tentar novamente").should("be.visible");
  });
});
