/**
 * Estes testes NÃO usam mocks — eles batem direto na API .NET real.
 * Por padrão ficam com `describe.skip` para não quebrar o CI quando o
 * backend não estiver rodando. Para rodá-los localmente:
 *   1. Suba a API em http://localhost:5235
 *   2. Troque `describe.skip` por `describe` abaixo
 *   3. Rode `npm run cypress:open` (ou cypress:run)
 */
describe.skip("Integração real com a API .NET", () => {
  it("carrega colaboradores reais da API", () => {
    cy.visit("/colaboradores");
    cy.get('[data-testid="colaboradores-lista"]', { timeout: 10000 }).should("be.visible");
    cy.get(".people-list__row").its("length").should("be.gte", 0);
  });

  it("carrega workshops reais da API e abre um detalhe", () => {
    cy.visit("/workshops");
    cy.get('[data-testid="workshops-lista"]', { timeout: 10000 }).should("be.visible");
    cy.get(".workshop-card").first().click();
    cy.get('[data-testid="workshop-detalhe"]').should("be.visible");
  });
});
