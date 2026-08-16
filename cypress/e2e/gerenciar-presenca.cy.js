describe("Modal de gerenciamento de presença", () => {
  beforeEach(() => {
    cy.intercept("GET", "**/api/Workshops/1", { fixture: "workshops.json" }).as("getWorkshop");
    cy.intercept("GET", "**/api/Colaboradores", { fixture: "colaboradores.json" }).as(
      "getColaboradores"
    );
    cy.visit("/workshops/1");
    cy.wait(["@getWorkshop", "@getColaboradores"]);
  });

  it("abre o modal ao clicar em 'Gerenciar presença'", () => {
    cy.get('[data-testid="botao-gerenciar-presenca"]').click();
    cy.get('[role="dialog"]').should("be.visible");
    cy.contains("Gerenciar presença").should("be.visible");
  });

  it("adiciona um colaborador ausente à presença do workshop", () => {
    cy.intercept("POST", "**/api/Workshops/1/colaboradores", {
      statusCode: 200,
      body: {},
    }).as("adicionar");

    cy.get('[data-testid="botao-gerenciar-presenca"]').click();

    // Marcos Vinícius Lima não está presente na fixture do workshop 1
    cy.contains(".modal__row", "Marcos Vinícius Lima")
      .find('[data-testid="botao-adicionar-presenca"]')
      .click();

    cy.wait("@adicionar").its("request.body").should("deep.equal", { colaboradorId: 3 });

    cy.get(".modal__close").click();
    cy.get(".attendee-grid").should("contain.text", "Marcos Vinícius Lima");
    cy.contains("👥 3 presentes").should("be.visible");
  });

  it("remove um colaborador presente do workshop", () => {
    cy.intercept("DELETE", "**/api/Workshops/1/colaboradores/1", {
      statusCode: 204,
    }).as("remover");

    cy.get('[data-testid="botao-gerenciar-presenca"]').click();

    // Lucas Rodrigues (id 1) está presente na fixture do workshop 1
    cy.contains(".modal__row", "Lucas Rodrigues")
      .find('[data-testid="botao-remover-presenca"]')
      .click();

    cy.wait("@remover");

    cy.get(".modal__close").click();
    cy.get(".attendee-grid").should("not.contain.text", "Lucas Rodrigues");
    cy.contains("👥 1 presentes").should("be.visible");
  });

  it("filtra colaboradores pela busca dentro do modal", () => {
    cy.get('[data-testid="botao-gerenciar-presenca"]').click();
    cy.get(".modal__search").type("ana");
    cy.get('[data-testid="modal-lista-colaboradores"]').find(".modal__row").should("have.length", 1);
    cy.contains(".modal__row", "Ana Beatriz Souza").should("be.visible");
  });

  it("mostra erro no modal quando a API falha ao atualizar presença", () => {
    cy.intercept("POST", "**/api/Workshops/1/colaboradores", {
      statusCode: 500,
      body: {},
    }).as("adicionarErro");

    cy.get('[data-testid="botao-gerenciar-presenca"]').click();
    cy.contains(".modal__row", "Marcos Vinícius Lima")
      .find('[data-testid="botao-adicionar-presenca"]')
      .click();

    cy.wait("@adicionarErro");
    cy.get(".modal__error").should("be.visible");
  });

  it("fecha o modal ao pressionar Esc", () => {
    cy.get('[data-testid="botao-gerenciar-presenca"]').click();
    cy.get('[role="dialog"]').should("be.visible");
    cy.get("body").type("{esc}");
    cy.get('[role="dialog"]').should("not.exist");
  });
});
