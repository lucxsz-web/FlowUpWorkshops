describe("Tela de Workshops", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/Workshops", { fixture: "workshops.json" }).as("getWorkshops");
    cy.visit("/workshops");
    cy.wait("@getWorkshops");
  });

  it("lista todos os workshops retornados pela API", () => {
    cy.get('[data-testid="workshops-lista"]').find(".workshop-card").should("have.length", 3);
    cy.contains(".workshop-card__name", "Clean Architecture e DDD em .NET 8").should("be.visible");
    cy.contains(".page-header__count", "3 workshops").should("be.visible");
  });

  it("exibe o gráfico de pizza com colaboradores por workshop", () => {
    cy.get('[data-testid="grafico-pizza"]').should("be.visible");
    cy.get('[data-testid="grafico-pizza"]').find(".recharts-pie-sector").should("have.length.at.least", 1);
  });

  it("navega para o detalhe ao clicar em um workshop e mostra os presentes", () => {
    cy.intercept("GET", "**/api/Workshops/1", { fixture: "workshops.json" }).as("getWorkshop1");
    cy.intercept("GET", "**/api/Colaboradores", { fixture: "colaboradores.json" }).as(
      "getColaboradores"
    );

    cy.contains(".workshop-card__name", "Clean Architecture e DDD em .NET 8").click();
    cy.url().should("include", "/workshops/1");

    cy.get('[data-testid="workshop-detalhe"]').should("be.visible");
    cy.get(".attendee-grid .attendee-chip").should("have.length", 2);
    cy.contains(".attendee-chip", "Lucas Rodrigues").should("be.visible");
  });

  it("permite navegar via teclado (acessibilidade)", () => {
    cy.contains(".workshop-card__name", "Introdução ao React")
      .parents(".workshop-card")
      .focus()
      .type("{enter}");
    cy.url().should("include", "/workshops/3");
  });

  it("mostra estado vazio quando não há workshops", () => {
    cy.intercept("GET", "**/api/Workshops", { body: [] }).as("getVazio");
    cy.visit("/workshops");
    cy.wait("@getVazio");
    cy.get('[data-testid="empty-state"]').should("contain.text", "Nenhum workshop cadastrado");
  });
});
