// Flujo E2E: administracion y persistencia del plan de entrenamiento.
describe('Mi plan de entrenamiento', () => {
  it('agrega un entrenamiento al plan desde su detalle y lo ve en "Mi plan"', () => {
    cy.visit('/plan');
    cy.get('[data-testid="empty-plan"]').should('be.visible');

    cy.visit('/workouts/2');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('Este entrenamiento está en tu plan.').should('be.visible');
    cy.get('[data-testid="plan-count"]').should('have.text', '1');

    cy.contains('a', 'Mi plan').click();
    cy.location('pathname').should('eq', '/plan');
    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.get('[data-testid="plan-item"]').first().should('contain', 'Press y remo con mancuernas');
    cy.get('[data-testid="summary-calories"]').should('contain', '380 kcal');
  });

  it('marca entrenamientos como completados, conserva el plan al recargar y permite quitarlos', () => {
    cy.visit('/workouts/1');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.visit('/workouts/3');
    cy.contains('button', 'Agregar a mi plan').click();

    cy.visit('/plan');
    cy.get('[data-testid="summary-total"]').should('have.text', '2');
    cy.get('[data-testid="summary-minutes"]').should('have.text', '1 h 15 min');
    cy.get('[data-testid="summary-calories"]').should('contain', '705 kcal');

    cy.get('input[aria-label="Marcar Yoga matutino como completado"]').check();
    cy.get('[data-testid="summary-completed"]').should('contain', '1 de 2');

    cy.reload();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);
    cy.get('[data-testid="summary-completed"]').should('contain', '1 de 2');

    cy.get('button[aria-label="Quitar Yoga matutino del plan"]').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.get('[data-testid="summary-total"]').should('have.text', '1');
  });
});
