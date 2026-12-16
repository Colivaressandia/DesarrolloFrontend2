/**
 * Lógica de negocio del backend mock. Es compartida por la API REST
 * y por la API GraphQL, de modo que ambas devuelven información consistente.
 */
const { GENEROS, libros, usuarios, prestamos } = require('./data');

const LIMITE_MAXIMO_POR_GENERO = 10;

const buscarUsuario = (id) => usuarios.find((u) => u.id === id);
const buscarLibro = (id) => libros.find((l) => l.id === id);

function prestamosActivosDeLibro(libroId) {
  return prestamos.filter((p) => p.libroId === libroId && p.estado === 'prestado');
}

function armarLibro(libro) {
  const activos = prestamosActivosDeLibro(libro.id);
  return {
    id: libro.id,
    titulo: libro.titulo,
    autor: libro.autor,
    isbn: libro.isbn,
    genero: libro.genero,
    copiasTotales: libro.copiasTotales,
    copiasPrestadas: activos.length,
    copiasDisponibles: libro.copiasTotales - activos.length,
    prestamosActivos: activos.map((p) => ({
      usuario: buscarUsuario(p.usuarioId),
      fechaPrestamo: p.fechaPrestamo,
      fechaDevolucion: p.fechaDevolucion,
    })),
  };
}

function armarPrestamo(prestamo) {
  const libro = buscarLibro(prestamo.libroId);
  return {
    id: prestamo.id,
    fechaPrestamo: prestamo.fechaPrestamo,
    fechaDevolucion: prestamo.fechaDevolucion,
    estado: prestamo.estado,
    libro: {
      id: libro.id,
      titulo: libro.titulo,
      autor: libro.autor,
      isbn: libro.isbn,
      genero: libro.genero,
    },
  };
}

const porFechaDescendente = (a, b) => b.fechaPrestamo.localeCompare(a.fechaPrestamo);

function prestamosDeUsuario(usuarioId) {
  return prestamos
    .filter((p) => p.usuarioId === usuarioId)
    .map(armarPrestamo)
    .sort(porFechaDescendente);
}

// ----------------------------- REST -----------------------------

function obtenerResumen() {
  const copiasTotales = libros.reduce((acc, l) => acc + l.copiasTotales, 0);
  const copiasPrestadas = prestamos.filter((p) => p.estado === 'prestado').length;
  return {
    totalUsuarios: usuarios.length,
    totalLibros: libros.length,
    totalGeneros: GENEROS.length,
    copiasTotales,
    copiasPrestadas,
    copiasDisponibles: copiasTotales - copiasPrestadas,
  };
}

function listarUsuarios() {
  return usuarios.map((usuario) => {
    const todos = prestamosDeUsuario(usuario.id);
    return {
      ...usuario,
      totalPrestamos: todos.length,
      prestamosActivos: todos.filter((p) => p.estado === 'prestado'),
    };
  });
}

function obtenerUsuario(id) {
  const usuario = buscarUsuario(id);
  if (!usuario) return null;
  const todos = prestamosDeUsuario(id);
  return {
    ...usuario,
    totalPrestamos: todos.length,
    prestamosActivos: todos.filter((p) => p.estado === 'prestado').length,
    prestamos: todos,
  };
}

// ---------------------------- GraphQL ----------------------------

function listarGeneros() {
  return GENEROS.map((nombre) => ({
    nombre,
    totalLibros: libros.filter((l) => l.genero === nombre).length,
  }));
}

/**
 * Lista libros. Sin género devuelve hasta `limite` libros por cada género.
 * El límite nunca puede superar 10 libros por género (requerimiento del caso).
 */
function listarLibros({ genero, limite } = {}) {
  const tope =
    Number.isInteger(limite) && limite > 0
      ? Math.min(limite, LIMITE_MAXIMO_POR_GENERO)
      : LIMITE_MAXIMO_POR_GENERO;
  const generos = genero ? GENEROS.filter((g) => g === genero) : GENEROS;
  return generos.flatMap((g) =>
    libros
      .filter((l) => l.genero === g)
      .slice(0, tope)
      .map(armarLibro),
  );
}

module.exports = {
  LIMITE_MAXIMO_POR_GENERO,
  obtenerResumen,
  listarUsuarios,
  obtenerUsuario,
  listarGeneros,
  listarLibros,
};
