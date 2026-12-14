// Cypress limpia localStorage entre pruebas, por lo que cada una parte con un plan vacío.
// Aquí se pueden registrar comandos personalizados compartidos por todas las pruebas E2E.
Cypress.Commands.add('workoutCard', (title) =>
  cy.contains('[data-testid="workout-card"]', title)
);

afterEach(function () {
  if (this.currentTest && this.currentTest.state === 'passed') {
    const specName = Cypress.spec.name.replace(/\.cy\.[^.]+$/, '');
    const testName = this.currentTest.title
      .trim()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
      .toLowerCase();

    cy.screenshot(`${specName}-${testName}`, { capture: 'viewport' });
  }
});
