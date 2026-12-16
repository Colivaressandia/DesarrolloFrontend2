describe('Catálogo por género (GraphQL)', () => {
  let generosPedidos;

  beforeEach(() => {
    generosPedidos = [];
    // Registra las variables de cada consulta GraphQL `libros` enviada por el frontend.
    cy.intercept('POST', '/graphql', (req) => {
      if (req.body.query.includes('query Libros')) {
        generosPedidos.push(req.body.variables.genero);
      }
    }).as('graphql');
  });

  it('muestra todos los géneros y nunca más de 10 libros por género', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=grupo-genero]').should('have.length', 6);
    cy.get('[data-testid=grupo-genero]').each(($grupo) => {
      cy.wrap($grupo).find('[data-testid=libro-card]').its('length').should('be.within', 1, 10);
    });
    cy.get('[data-testid=grupo-genero][data-genero=novela]').within(() => {
      cy.get('[data-testid=libro-card]').should('have.length', 10);
      cy.get('[data-testid=contador-genero]').should('contain', 'Mostrando 10 de 12 libros');
    });
  });

  it('ofrece un filtro por cada género literario', () => {
    cy.visit('/catalogo');
    ['todos', 'novela', 'ciencia-ficcion', 'fantasia', 'misterio', 'historia', 'poesia'].forEach((id) => {
      cy.get(`[data-testid=filtro-${id}]`).should('be.visible');
    });
    cy.get('[data-testid=filtro-todos]').should('have.attr', 'aria-pressed', 'true');
  });

  it('filtra por género consultando GraphQL con el género elegido', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=grupo-genero]').should('have.length', 6);

    cy.get('[data-testid=filtro-poesia]').click();
    cy.get('[data-testid=libro-card]')
      .should('have.length', 7)
      .then(() => {
        expect(generosPedidos).to.include(null); // carga inicial: todos los géneros
        expect(generosPedidos).to.include('Poesía'); // filtro aplicado
      });
    cy.get('[data-testid=filtro-poesia]').should('have.attr', 'aria-pressed', 'true');
    cy.get('[data-testid=contador-genero]').should('contain', 'Mostrando 7 de 7 libros');
    cy.contains('h3', 'Altazor').should('be.visible');

    cy.get('[data-testid=filtro-fantasia]').click();
    cy.get('[data-testid=libro-card]').should('have.length', 10);
    cy.get('[data-testid=contador-genero]').should('contain', 'Mostrando 10 de 11 libros');

    cy.get('[data-testid=filtro-todos]').click();
    cy.get('[data-testid=grupo-genero]').should('have.length', 6);
  });

  it('indica copias prestadas y disponibles de un libro agotado', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=filtro-novela]').click();
    cy.get('[data-testid=grupo-genero]').should('have.length', 1); // espera a la vista filtrada
    cy.contains('[data-testid=libro-card]', 'Rayuela').within(() => {
      cy.contains('Julio Cortázar');
      cy.get('[data-testid=libro-isbn]').should('not.be.empty');
      cy.get('[data-testid=copias-prestadas]').should('have.text', '2');
      cy.get('[data-testid=copias-disponibles]').should('have.text', '0');
      cy.get('[data-testid=libro-disponibilidad]').should('have.text', 'Sin copias disponibles');
      cy.get('[data-testid=libro-usuario]').should('have.length', 2);
    });
  });

  it('muestra los usuarios que tienen copias prestadas, con sus fechas', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=filtro-novela]').click();
    cy.get('[data-testid=grupo-genero]').should('have.length', 1); // espera a la vista filtrada
    cy.contains('[data-testid=libro-card]', 'La casa de los espíritus').within(() => {
      cy.get('[data-testid=libro-disponibilidad]').should('have.text', 'Disponible');
      cy.get('[data-testid=copias-prestadas]').should('have.text', '1');
      cy.get('[data-testid=copias-disponibles]').should('have.text', '3');
      cy.get('[data-testid=libro-usuario]')
        .should('have.length', 1)
        .and('contain', 'Camila Rojas')
        .and('contain', '03 dic 2026')
        .and('contain', '17 dic 2026');
    });
  });

  it('indica cuando un libro no tiene copias prestadas', () => {
    cy.visit('/catalogo');
    cy.get('[data-testid=filtro-novela]').click();
    cy.get('[data-testid=grupo-genero]').should('have.length', 1); // espera a la vista filtrada
    cy.contains('[data-testid=libro-card]', 'Cien años de soledad').should(
      'contain',
      'Ninguna copia prestada actualmente.',
    );
  });
});
