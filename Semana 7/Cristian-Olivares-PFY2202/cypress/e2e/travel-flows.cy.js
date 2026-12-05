describe('Rutas del Mundo', () => {
  beforeEach(() => {
    cy.visit('/', {
      onBeforeLoad(window) {
        window.sessionStorage.clear();
      },
    });
  });

  it('filtra destinos por país', () => {
    cy.get('#buscar-destino').should('be.visible').type('Perú');

    cy.contains('h2', 'Cusco').should('be.visible');
    cy.contains('h2', 'Santiago').should('not.exist');
  });

  it('abre un destino y consulta sus vuelos y hoteles', () => {
    cy.contains('a', 'Ver vuelos y hoteles').first().click();

    cy.location('pathname').should('eq', '/destinos/santiago');
    cy.contains('h1', 'Santiago').should('be.visible');
    cy.contains('h2', 'Vuelos').should('be.visible');
    cy.contains('h2', 'Hoteles').should('be.visible');
    cy.contains('article', 'Hotel Plaza Santiago').should('be.visible');
  });

  it('muestra errores del servidor y recupera el flujo al volver al modo normal', () => {
    cy.contains('a', 'Planear viaje').click();
    cy.get('#modo-error500').check();
    cy.contains('a', 'Probar Santiago').click();

    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'servidor');

    cy.contains('a', 'Planear viaje').click();
    cy.get('#modo-normal').check();
    cy.contains('a', 'Probar Santiago').click();

    cy.contains('h1', 'Santiago').should('be.visible');
    cy.contains('article', 'Hotel Plaza Santiago').should('be.visible');
  });

  it('permite volver al catálogo desde una ruta inexistente', () => {
    cy.visit('/ruta-inexistente');

    cy.contains('h1', '404: página no encontrada').should('be.visible');
    cy.contains('a', 'Volver a los destinos').click();

    cy.location('pathname').should('eq', '/');
    cy.contains('h1', 'Encuentra tu próximo destino').should('be.visible');
    cy.contains('h2', 'Santiago').should('be.visible');
  });
});
