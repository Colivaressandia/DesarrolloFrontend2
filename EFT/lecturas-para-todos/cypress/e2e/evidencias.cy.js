describe('Evidencias visuales EFT', () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
  });

  it('captura inicio', () => {
    cy.visit('/');
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.screenshot('01-inicio', { capture: 'viewport' });
  });

  it('captura usuarios', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid=usuario-card]').should('have.length', 12);
    cy.screenshot('02-usuarios', { capture: 'viewport' });
  });

  it('captura historial', () => {
    cy.visit('/usuarios/U01');
    cy.get('[data-testid=detalle-nombre]').should('contain', 'Camila Rojas');
    cy.screenshot('03-historial-usuario', { capture: 'viewport' });
  });

  it('captura catálogo', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=grupo-genero]').should('have.length', 6);
    cy.screenshot('04-catalogo-todos', { capture: 'viewport' });
  });

  it('captura filtro Poesía', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=filtro-poesia]').click();
    cy.get('[data-testid=libro-card]').should('have.length', 7);
    cy.screenshot('05-catalogo-poesia', { capture: 'viewport' });
  });

  it('captura libro sin copias', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=filtro-novela]').click();
    cy.contains('[data-testid=libro-card]', 'Rayuela').should('be.visible');
    cy.screenshot('06-libro-sin-copias', { capture: 'viewport' });
  });

  it('captura página 404', () => {
    cy.visit('/ruta-que-no-existe');
    cy.get('[data-testid=pagina-404]').should('contain', '404');
    cy.screenshot('07-pagina-404', { capture: 'viewport' });
  });

  it('captura vista móvil', () => {
    cy.viewport('iphone-x');
    cy.visit('/');
    cy.get('[data-testid=menu-toggle]').click();
    cy.get('[data-testid=nav-movil-usuarios]').should('be.visible');
    cy.screenshot('08-vista-movil', { capture: 'viewport' });
  });
});
