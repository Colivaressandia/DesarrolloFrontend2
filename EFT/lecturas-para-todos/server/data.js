/**
 * Datos de ejemplo (mock) para la biblioteca "Lecturas para Todos".
 * Los ISBN son ficticios pero con dígito verificador ISBN-13 válido.
 */

const GENEROS = [
  'Novela',
  'Ciencia Ficción',
  'Fantasía',
  'Misterio',
  'Historia',
  'Poesía',
];

// [título, autor, copias totales]
const CATALOGO = {
  Novela: [
    ['La casa de los espíritus', 'Isabel Allende', 4],
    ['Cien años de soledad', 'Gabriel García Márquez', 5],
    ['Pedro Páramo', 'Juan Rulfo', 3],
    ['Rayuela', 'Julio Cortázar', 2],
    ['La ciudad y los perros', 'Mario Vargas Llosa', 3],
    ['El amor en los tiempos del cólera', 'Gabriel García Márquez', 4],
    ['Eva Luna', 'Isabel Allende', 2],
    ['Los detectives salvajes', 'Roberto Bolaño', 3],
    ['Hijo de ladrón', 'Manuel Rojas', 3],
    ['La sombra del viento', 'Carlos Ruiz Zafón', 5],
    ['Santa María de las flores negras', 'Hernán Rivera Letelier', 2],
    ['El túnel', 'Ernesto Sabato', 2],
  ],
  'Ciencia Ficción': [
    ['Fundación', 'Isaac Asimov', 4],
    ['Dune', 'Frank Herbert', 5],
    ['Neuromante', 'William Gibson', 2],
    ['Fahrenheit 451', 'Ray Bradbury', 4],
    ['1984', 'George Orwell', 6],
    ['Un mundo feliz', 'Aldous Huxley', 3],
    ['Solaris', 'Stanisław Lem', 2],
    ['La mano izquierda de la oscuridad', 'Ursula K. Le Guin', 3],
    ['Los desposeídos', 'Ursula K. Le Guin', 2],
  ],
  Fantasía: [
    ['El hobbit', 'J. R. R. Tolkien', 6],
    ['La comunidad del anillo', 'J. R. R. Tolkien', 4],
    ['Las dos torres', 'J. R. R. Tolkien', 4],
    ['El retorno del rey', 'J. R. R. Tolkien', 4],
    ['Un mago de Terramar', 'Ursula K. Le Guin', 2],
    ['Juego de tronos', 'George R. R. Martin', 5],
    ['El nombre del viento', 'Patrick Rothfuss', 3],
    ['El imperio final', 'Brandon Sanderson', 3],
    ['American Gods', 'Neil Gaiman', 2],
    ['El león, la bruja y el armario', 'C. S. Lewis', 4],
    ['Harry Potter y la piedra filosofal', 'J. K. Rowling', 6],
  ],
  Misterio: [
    ['Asesinato en el Orient Express', 'Agatha Christie', 4],
    ['Diez negritos', 'Agatha Christie', 4],
    ['El sabueso de los Baskerville', 'Arthur Conan Doyle', 3],
    ['El nombre de la rosa', 'Umberto Eco', 3],
    ['Los hombres que no amaban a las mujeres', 'Stieg Larsson', 3],
    ['Perdida', 'Gillian Flynn', 2],
    ['El halcón maltés', 'Dashiell Hammett', 2],
    ['La chica del tren', 'Paula Hawkins', 3],
  ],
  Historia: [
    ['Sapiens', 'Yuval Noah Harari', 5],
    ['Armas, gérmenes y acero', 'Jared Diamond', 3],
    ['Historia de Chile', 'Sergio Villalobos', 3],
    ['Las venas abiertas de América Latina', 'Eduardo Galeano', 4],
    ['SPQR', 'Mary Beard', 2],
    ['1491', 'Charles C. Mann', 2],
    ['Los cañones de agosto', 'Barbara Tuchman', 2],
    ['Breve historia del mundo', 'Ernst Gombrich', 3],
  ],
  Poesía: [
    ['Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 5],
    ['Poemas y antipoemas', 'Nicanor Parra', 3],
    ['Desolación', 'Gabriela Mistral', 2],
    ['Altazor', 'Vicente Huidobro', 2],
    ['Residencia en la tierra', 'Pablo Neruda', 2],
    ['Piedra de sol', 'Octavio Paz', 2],
    ['Rimas y leyendas', 'Gustavo Adolfo Bécquer', 3],
  ],
};

/** Genera un ISBN-13 ficticio con dígito verificador válido. */
function generarIsbn(n) {
  const base = `978956${String((n * 7919) % 1000000).padStart(6, '0')}`;
  const suma = base
    .split('')
    .reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
  const verificador = (10 - (suma % 10)) % 10;
  return `${base.slice(0, 3)}-${base.slice(3, 6)}-${base.slice(6)}-${verificador}`;
}

const libros = [];
GENEROS.forEach((genero) => {
  CATALOGO[genero].forEach(([titulo, autor, copiasTotales]) => {
    const n = libros.length + 1;
    libros.push({
      id: `L${String(n).padStart(3, '0')}`,
      titulo,
      autor,
      isbn: generarIsbn(n),
      genero,
      copiasTotales,
    });
  });
});

const usuarios = [
  ['Camila Rojas', 'camila.rojas@correo.cl'],
  ['Matías González', 'matias.gonzalez@correo.cl'],
  ['Valentina Muñoz', 'valentina.munoz@correo.cl'],
  ['Sebastián Soto', 'sebastian.soto@correo.cl'],
  ['Francisca Contreras', 'francisca.contreras@correo.cl'],
  ['Benjamín Silva', 'benjamin.silva@correo.cl'],
  ['Javiera Martínez', 'javiera.martinez@correo.cl'],
  ['Diego Fuentes', 'diego.fuentes@correo.cl'],
  ['Constanza Araya', 'constanza.araya@correo.cl'],
  ['Nicolás Tapia', 'nicolas.tapia@correo.cl'],
  ['Antonia Reyes', 'antonia.reyes@correo.cl'],
  ['Felipe Vargas', 'felipe.vargas@correo.cl'],
].map(([nombre, correo], i) => ({
  id: `U${String(i + 1).padStart(2, '0')}`,
  nombre,
  correo,
}));

// [n° usuario, n° libro, fecha préstamo, fecha devolución, estado]
// Para estado "prestado" la fecha de devolución es la fecha límite (prevista).
const PRESTAMOS_BASE = [
  // Préstamos vigentes
  [1, 1, '2026-12-03', '2026-12-17', 'prestado'],
  [1, 14, '2026-12-05', '2026-12-19', 'prestado'],
  [2, 4, '2026-12-01', '2026-12-15', 'prestado'],
  [2, 22, '2026-12-08', '2026-12-22', 'prestado'],
  [2, 23, '2026-12-09', '2026-12-23', 'prestado'],
  [3, 4, '2026-11-28', '2026-12-12', 'prestado'],
  [3, 28, '2026-12-02', '2026-12-16', 'prestado'],
  [4, 7, '2026-12-06', '2026-12-20', 'prestado'],
  [5, 7, '2026-12-07', '2026-12-21', 'prestado'],
  [5, 17, '2026-12-09', '2026-12-23', 'prestado'],
  [6, 15, '2026-12-04', '2026-12-18', 'prestado'],
  [6, 32, '2026-12-11', '2026-12-25', 'prestado'],
  [7, 15, '2026-12-10', '2026-12-24', 'prestado'],
  [7, 33, '2026-12-02', '2026-12-16', 'prestado'],
  [8, 22, '2026-12-10', '2026-12-24', 'prestado'],
  [9, 22, '2026-12-11', '2026-12-25', 'prestado'],
  [9, 41, '2026-12-01', '2026-12-15', 'prestado'],
  [9, 45, '2026-12-05', '2026-12-19', 'prestado'],
  [10, 45, '2026-12-06', '2026-12-20', 'prestado'],
  [10, 49, '2026-12-08', '2026-12-22', 'prestado'],
  [11, 38, '2026-12-03', '2026-12-17', 'prestado'],
  [11, 27, '2026-12-09', '2026-12-23', 'prestado'],
  [12, 38, '2026-12-04', '2026-12-18', 'prestado'],
  [12, 10, '2026-12-07', '2026-12-21', 'prestado'],
  // Historial (ya devueltos)
  [1, 2, '2026-10-02', '2026-10-15', 'devuelto'],
  [1, 13, '2026-11-02', '2026-11-14', 'devuelto'],
  [2, 18, '2026-10-10', '2026-10-24', 'devuelto'],
  [3, 36, '2026-10-20', '2026-11-02', 'devuelto'],
  [4, 11, '2026-11-05', '2026-11-19', 'devuelto'],
  [5, 3, '2026-10-15', '2026-10-30', 'devuelto'],
  [6, 52, '2026-11-10', '2026-11-24', 'devuelto'],
  [7, 9, '2026-10-25', '2026-11-08', 'devuelto'],
  [8, 43, '2026-11-12', '2026-11-26', 'devuelto'],
  [10, 20, '2026-11-03', '2026-11-17', 'devuelto'],
  [11, 16, '2026-10-28', '2026-11-11', 'devuelto'],
  [12, 50, '2026-11-15', '2026-11-29', 'devuelto'],
];

const prestamos = PRESTAMOS_BASE.map(
  ([nUsuario, nLibro, fechaPrestamo, fechaDevolucion, estado], i) => ({
    id: `P${String(i + 1).padStart(3, '0')}`,
    usuarioId: usuarios[nUsuario - 1].id,
    libroId: libros[nLibro - 1].id,
    fechaPrestamo,
    fechaDevolucion,
    estado,
  }),
);

module.exports = { GENEROS, libros, usuarios, prestamos, generarIsbn };
