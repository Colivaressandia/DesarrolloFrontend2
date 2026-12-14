// Flujo E2E: listado de entrenamientos, filtros y manejo de errores REST.
describe('Listado de entrenamientos', () => {
  it('muestra los entrenamientos con título, duración y categoría', () => {
    cy.visit('/');

    cy.get('[data-testid="workout-card"]').should('have.length', 6);
    cy.workoutCard('Yoga matutino').should('contain', '30 min').and('contain', 'Flexibilidad');
    cy.workoutCard('Carrera de resistencia').should('contain', '45 min').and('contain', 'Cardio');
  });

  it('filtra los entrenamientos por categoría y permite volver a verlos todos', () => {
    cy.visit('/');

    cy.contains('button', 'Cardio').click();
    cy.get('[data-testid="workout-card"]').should('have.length', 2);
    cy.get('[data-testid="workout-card"]').each(($card) => {
      cy.wrap($card).should('contain', 'Cardio');
    });

    cy.contains('button', 'Todos').click();
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
  });

  it('muestra un error si la API falla y se recupera al reintentar', () => {
    cy.intercept('GET', '/api/workouts', { statusCode: 500, body: {} }).as('listaConError');
    cy.visit('/');

    cy.wait('@listaConError');
    cy.get('[role="alert"]').should('contain', 'No se pudo obtener la lista de entrenamientos');

    // El interceptor más reciente tiene prioridad: deja pasar la petición real al servidor.
    cy.intercept('GET', '/api/workouts', (req) => req.continue()).as('listaReintento');
    cy.contains('button', 'Reintentar').click();

    cy.wait('@listaReintento');
    cy.get('[data-testid="workout-card"]').should('have.length', 6);
    cy.get('[role="alert"]').should('not.exist');
  });
});
