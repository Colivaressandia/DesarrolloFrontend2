// Flujo E2E: consulta del detalle GraphQL y manejo de entrenamientos inexistentes.
describe('Detalle de un entrenamiento', () => {
  it('navega desde la lista y muestra ejercicios, repeticiones y calorías', () => {
    cy.visit('/');

    cy.workoutCard('Carrera de resistencia').contains('a', 'Ver detalle').click();

    cy.location('pathname').should('eq', '/workouts/1');
    cy.contains('h1', 'Carrera de resistencia');
    cy.get('[data-testid="exercise-row"]').should('have.length', 4);
    cy.contains('[data-testid="exercise-row"]', 'Intervalos de velocidad')
      .should('contain', '4')
      .and('contain', '5')
      .and('contain', '120 kcal');
    cy.get('[data-testid="total-calories"]').should('contain', '550 kcal');

    cy.contains('a', 'Volver a entrenamientos').click();
    cy.location('pathname').should('eq', '/');
  });

  it('muestra un mensaje de error cuando el entrenamiento no existe', () => {
    cy.visit('/workouts/999');

    cy.get('[role="alert"]').should('contain', 'Entrenamiento no encontrado');
    cy.contains('a', 'Volver a entrenamientos').should('have.attr', 'href', '/');
  });
});
