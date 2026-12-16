describe('Manejo de errores del backend', () => {
  it('REST: muestra el error de /api/usuarios y se recupera al reintentar', () => {
    cy.intercept({ method: 'GET', pathname: '/api/usuarios' }, {
      statusCode: 500,
      body: { error: 'Error simulado del servidor' },
    });
    cy.visit('/usuarios');
    cy.get('[data-testid=mensaje-error]').should('contain', 'Error simulado del servidor');

    // El backend "vuelve": se deja pasar la petición real.
    cy.intercept({ method: 'GET', pathname: '/api/usuarios' }, (req) => req.continue());
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid=usuario-card]').should('have.length', 12);
    cy.get('[data-testid=mensaje-error]').should('not.exist');
  });

  it('REST: muestra el error del resumen en la portada', () => {
    cy.intercept({ method: 'GET', pathname: '/api/resumen' }, { statusCode: 503, body: {} });
    cy.visit('/');
    cy.get('[data-testid=mensaje-error]').should('contain', 'Error 503');
  });

  it('GraphQL: muestra el error devuelto por la consulta de libros y se recupera', () => {
    cy.intercept('POST', '/graphql', (req) => {
      if (req.body.query.includes('query Libros')) {
        req.reply({ statusCode: 200, body: { errors: [{ message: 'Fallo GraphQL simulado' }] } });
      }
    });
    cy.visit('/catalogo');
    cy.get('[data-testid=mensaje-error]').should('contain', 'Fallo GraphQL simulado');

    cy.intercept('POST', '/graphql', (req) => req.continue());
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid=grupo-genero]').should('have.length', 6);
  });
});
