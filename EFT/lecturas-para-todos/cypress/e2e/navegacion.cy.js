describe('Navegación general (React Router) y página de inicio', () => {
  it('entra directo a la página principal, sin login', () => {
    cy.visit('/');
    cy.location('pathname').should('eq', '/');
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
  });

  it('muestra el resumen de la biblioteca obtenido por REST', () => {
    cy.intercept({ method: 'GET', pathname: '/api/resumen' }).as('resumen');
    cy.visit('/');
    cy.wait('@resumen').its('response.statusCode').should('eq', 200);
    cy.get('[data-testid=stat-usuarios]').should('contain', '12');
    cy.get('[data-testid=stat-libros]').should('contain', '55');
    cy.get('[data-testid=stat-prestadas]').should('contain', '24');
    cy.get('[data-testid=stat-disponibles]').should('contain', '155');
  });

  it('navega con la barra superior sin recargar la página', () => {
    cy.visit('/');
    cy.get('[data-testid=nav-usuarios]').click();
    cy.location('pathname').should('eq', '/usuarios');
    cy.contains('h1', 'Usuarios y libros prestados').should('be.visible');

    cy.get('[data-testid=nav-catalogo]').click();
    cy.location('pathname').should('eq', '/catalogo');
    cy.contains('h1', 'Catálogo por género').should('be.visible');

    cy.get('[data-testid=nav-inicio]').click();
    cy.location('pathname').should('eq', '/');
  });

  it('marca como activa la sección actual', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid=nav-usuarios]').should('have.attr', 'aria-current', 'page');
    cy.get('[data-testid=nav-catalogo]').should('not.have.attr', 'aria-current');
  });

  it('los botones de la portada llevan a usuarios y al catálogo', () => {
    cy.visit('/');
    cy.get('[data-testid=cta-usuarios]').click();
    cy.location('pathname').should('eq', '/usuarios');
    cy.get('[data-testid=logo-link]').click();
    cy.get('[data-testid=cta-catalogo]').click();
    cy.location('pathname').should('eq', '/catalogo');
  });

  it('muestra la página 404 en una ruta inexistente y permite volver', () => {
    cy.visit('/ruta-que-no-existe');
    cy.get('[data-testid=pagina-404]').should('contain', '404');
    cy.contains('a', 'Volver al inicio').click();
    cy.location('pathname').should('eq', '/');
  });
});
