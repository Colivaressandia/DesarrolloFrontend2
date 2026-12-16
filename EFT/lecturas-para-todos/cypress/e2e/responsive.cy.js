describe('Diseño responsivo (Tailwind CSS)', () => {
  context('en un teléfono', () => {
    beforeEach(() => {
      cy.viewport('iphone-x');
    });

    it('oculta el menú de escritorio y ofrece un botón de menú', () => {
      cy.visit('/');
      cy.get('[data-testid=nav-usuarios]').should('not.be.visible');
      cy.get('[data-testid=menu-toggle]').should('be.visible').and('have.attr', 'aria-expanded', 'false');
    });

    it('abre el menú móvil, navega y lo cierra', () => {
      cy.visit('/');
      cy.get('[data-testid=menu-toggle]').click();
      cy.get('[data-testid=menu-toggle]').should('have.attr', 'aria-expanded', 'true');
      cy.get('[data-testid=nav-movil-usuarios]').should('be.visible').click();
      cy.location('pathname').should('eq', '/usuarios');
      cy.get('[data-testid=nav-movil-usuarios]').should('not.exist');
      cy.get('[data-testid=usuario-card]').should('have.length', 12);
    });

    it('permite filtrar el catálogo desde el móvil', () => {
      cy.visit('/catalogo');
      cy.get('[data-testid=filtro-misterio]').should('be.visible').click();
      cy.get('[data-testid=libro-card]').should('have.length', 8);
    });
  });

  context('en escritorio', () => {
    it('muestra el menú completo y oculta el botón de menú', () => {
      cy.viewport(1280, 800);
      cy.visit('/');
      cy.get('[data-testid=nav-catalogo]').should('be.visible');
      cy.get('[data-testid=menu-toggle]').should('not.be.visible');
    });
  });
});
