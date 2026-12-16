/** @jest-environment node */
const request = require('supertest');
const { crearApp } = require('./app');
const { libros, prestamos, usuarios, GENEROS, generarIsbn } = require('./data');
const services = require('./services');

const app = crearApp();
const gql = (query, variables) => request(app).post('/graphql').send({ query, variables });

describe('datos de ejemplo', () => {
  it('ningún libro tiene más préstamos vigentes que copias', () => {
    libros.forEach((l) => {
      const activos = prestamos.filter((p) => p.libroId === l.id && p.estado === 'prestado').length;
      expect(activos).toBeLessThanOrEqual(l.copiasTotales);
    });
  });

  it('todos los préstamos referencian usuarios y libros existentes', () => {
    prestamos.forEach((p) => {
      expect(usuarios.some((u) => u.id === p.usuarioId)).toBe(true);
      expect(libros.some((l) => l.id === p.libroId)).toBe(true);
    });
  });

  it('los ISBN son únicos y tienen dígito verificador válido', () => {
    const isbns = libros.map((l) => l.isbn);
    expect(new Set(isbns).size).toBe(isbns.length);
    isbns.forEach((isbn) => {
      const digitos = isbn.replace(/-/g, '').split('').map(Number);
      const suma = digitos.reduce((a, d, i) => a + d * (i % 2 === 0 ? 1 : 3), 0);
      expect(suma % 10).toBe(0);
    });
    expect(generarIsbn(1)).toBe(libros[0].isbn);
  });

  it('hay géneros con más de 10 libros para demostrar el tope', () => {
    expect(GENEROS.some((g) => libros.filter((l) => l.genero === g).length > 10)).toBe(true);
  });
});

describe('API REST', () => {
  it('GET /api/resumen', async () => {
    const res = await request(app).get('/api/resumen');
    expect(res.status).toBe(200);
    expect(res.body.totalLibros).toBe(libros.length);
    expect(res.body.copiasTotales).toBe(res.body.copiasPrestadas + res.body.copiasDisponibles);
  });

  it('GET /api/usuarios lista usuarios con sus préstamos vigentes', async () => {
    const res = await request(app).get('/api/usuarios');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(usuarios.length);
    const camila = res.body.find((u) => u.id === 'U01');
    expect(camila.prestamosActivos.length).toBeGreaterThan(0);
    expect(camila.prestamosActivos[0].libro).toEqual(
      expect.objectContaining({ titulo: expect.any(String), autor: expect.any(String), isbn: expect.any(String) }),
    );
    expect(camila.prestamosActivos[0]).toEqual(
      expect.objectContaining({ fechaPrestamo: expect.any(String), fechaDevolucion: expect.any(String) }),
    );
  });

  it('GET /api/usuarios/:id devuelve el historial completo', async () => {
    const res = await request(app).get('/api/usuarios/U01');
    expect(res.status).toBe(200);
    expect(res.body.prestamos.length).toBe(res.body.totalPrestamos);
    expect(res.body.prestamos.some((p) => p.estado === 'devuelto')).toBe(true);
    const fechas = res.body.prestamos.map((p) => p.fechaPrestamo);
    expect(fechas).toEqual([...fechas].sort().reverse());
  });

  it('GET /api/usuarios/:id inexistente responde 404', async () => {
    const res = await request(app).get('/api/usuarios/NOPE');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Usuario no encontrado');
  });

  it('rutas /api desconocidas responden 404', async () => {
    const res = await request(app).get('/api/otra-cosa');
    expect(res.status).toBe(404);
  });

  it('aplica latencia simulada cuando se configura', async () => {
    const lenta = crearApp({ delayMs: 20 });
    const inicio = Date.now();
    await request(lenta).get('/api/resumen');
    expect(Date.now() - inicio).toBeGreaterThanOrEqual(15);
  });
});

describe('API GraphQL', () => {
  it('consulta generos', async () => {
    const res = await gql('{ generos { nombre totalLibros } }');
    expect(res.status).toBe(200);
    expect(res.body.data.generos).toHaveLength(GENEROS.length);
    expect(res.body.data.generos.find((g) => g.nombre === 'Novela').totalLibros).toBe(12);
  });

  it('filtra libros por género y entrega copias y usuarios', async () => {
    const res = await gql(
      'query($g:String){ libros(genero:$g){ titulo genero copiasTotales copiasPrestadas copiasDisponibles prestamosActivos{ usuario{nombre} fechaPrestamo fechaDevolucion } } }',
      { g: 'Poesía' },
    );
    const lista = res.body.data.libros;
    expect(lista.length).toBe(7);
    lista.forEach((l) => {
      expect(l.genero).toBe('Poesía');
      expect(l.copiasPrestadas + l.copiasDisponibles).toBe(l.copiasTotales);
      expect(l.prestamosActivos).toHaveLength(l.copiasPrestadas);
    });
  });

  it('nunca devuelve más de 10 libros por género', async () => {
    const res = await gql('{ libros(genero:"Novela", limite: 99){ id } }');
    expect(res.body.data.libros).toHaveLength(10);
  });

  it('sin género devuelve máximo 10 libros por cada género', async () => {
    const res = await gql('{ libros { genero } }');
    const conteo = {};
    res.body.data.libros.forEach((l) => { conteo[l.genero] = (conteo[l.genero] || 0) + 1; });
    expect(Object.keys(conteo)).toHaveLength(GENEROS.length);
    Object.values(conteo).forEach((n) => expect(n).toBeLessThanOrEqual(10));
    expect(conteo.Novela).toBe(10);
  });

  it('respeta un límite menor a 10', async () => {
    const res = await gql('{ libros(genero:"Novela", limite: 3){ id } }');
    expect(res.body.data.libros).toHaveLength(3);
  });

  it('un género inexistente devuelve lista vacía', async () => {
    const res = await gql('{ libros(genero:"Cocina"){ id } }');
    expect(res.body.data.libros).toEqual([]);
  });

  it('una consulta inválida devuelve errores', async () => {
    const res = await gql('{ campoInexistente }');
    expect(res.body.errors).toBeDefined();
  });
});

describe('services.listarLibros', () => {
  it('usa 10 como límite cuando el valor no es válido', () => {
    expect(services.listarLibros({ genero: 'Novela', limite: -4 })).toHaveLength(10);
    expect(services.listarLibros({ genero: 'Novela', limite: 'x' })).toHaveLength(10);
    expect(services.listarLibros()).toHaveLength(10 + 9 + 10 + 8 + 8 + 7);
  });
});
