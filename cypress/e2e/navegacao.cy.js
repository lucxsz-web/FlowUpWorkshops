describe("Navegação entre telas", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/Colaboradores", { fixture: "colaboradores.json" });
    cy.intercept("GET", "**/api/Workshops", { fixture: "workshops.json" });
  });

  it("redireciona a raiz para a tela de colaboradores", () => {
    cy.visit("/");
    cy.url().should("include", "/colaboradores");
  });

  it("alterna entre as telas de Colaboradores e Workshops pela navbar", () => {
    cy.visit("/colaboradores");
    cy.contains(".navbar__link", "Workshops").click();
    cy.url().should("include", "/workshops");
    cy.get(".navbar__link.is-active").should("contain.text", "Workshops");

    cy.contains(".navbar__link", "Colaboradores").click();
    cy.url().should("include", "/colaboradores");
    cy.get(".navbar__link.is-active").should("contain.text", "Colaboradores");
  });
});
