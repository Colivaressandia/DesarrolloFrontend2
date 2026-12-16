describe('Usuarios y libros prestados (REST)', () => {
  it('lista los 12 usuarios con sus libros prestados, ISBN y fechas', () => {
    cy.intercept({ method: 'GET', pathname: '/api/usuarios' }).as('usuarios');
    cy.visit('/usuarios');
    cy.wait('@usuarios').its('response.statusCode').should('eq', 200);

    cy.get('[data-testid=usuario-card]').should('have.length', 12);

    cy.get('[data-testid=usuario-card]')
      .first()
      .within(() => {
        cy.contains('h2', 'Camila Rojas');
        cy.contains('camila.rojas@correo.cl');
        cy.get('[data-testid=prestamo-activo]').should('have.length', 2);
        cy.contains('[data-testid=prestamo-activo]', 'La casa de los espíritus')
          .should('contain', 'Isabel Allende')
          .and('contain', 'ISBN 978-956-007919-0')
          .and('contain', '03 dic 2026')
          .and('contain', '17 dic 2026');
      });
  });

  it('cada usuario indica cuántos libros tiene prestados', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid=usuario-resumen]').should('have.length', 12);
    cy.get('[data-testid=usuario-card]')
      .first()
      .find('[data-testid=usuario-resumen]')
      .should('contain', '2 libros prestados actualmente')
      .and('contain', '4 en total');
  });

  it('abre el historial completo de un usuario', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid=usuario-card]').first().find('[data-testid=ver-detalle]').click();

    cy.location('pathname').should('eq', '/usuarios/U01');
    cy.get('[data-testid=detalle-nombre]').should('have.text', 'Camila Rojas');
    cy.get('[data-testid=detalle-resumen]').should('contain', '2 préstamo(s) vigente(s) · 4 en total');

    cy.get('[data-testid=tabla-prestamos] thead th').then(($th) => {
      const columnas = [...$th].map((el) => el.textContent.trim());
      expect(columnas).to.deep.equal([
        'Título', 'Autor', 'ISBN', 'Género', 'Préstamo', 'Devolución', 'Estado',
      ]);
    });
    cy.get('[data-testid=fila-prestamo]').should('have.length', 4);
    cy.contains('[data-testid=fila-prestamo]', 'Dune').should('contain', 'Prestado').and('contain', '(prevista)');
    cy.contains('[data-testid=fila-prestamo]', 'Cien años de soledad').should('contain', 'Devuelto');
  });

  it('permite volver al listado desde el historial', () => {
    cy.visit('/usuarios/U05');
    cy.get('[data-testid=detalle-nombre]').should('contain', 'Francisca Contreras');
    cy.get('[data-testid=volver-usuarios]').click();
    cy.location('pathname').should('eq', '/usuarios');
    cy.get('[data-testid=usuario-card]').should('have.length', 12);
  });

  it('muestra un error claro si el usuario no existe', () => {
    cy.visit('/usuarios/NO-EXISTE');
    cy.get('[data-testid=mensaje-error]').should('contain', 'Usuario no encontrado');
  });
});
