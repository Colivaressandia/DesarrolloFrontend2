export const prestamoActivo = {
  id: 'P001',
  fechaPrestamo: '2026-12-03',
  fechaDevolucion: '2026-12-17',
  estado: 'prestado',
  libro: { id: 'L001', titulo: 'La casa de los espíritus', autor: 'Isabel Allende', isbn: '978-956-007919-0', genero: 'Novela' },
};

export const prestamoDevuelto = {
  id: 'P025',
  fechaPrestamo: '2026-10-02',
  fechaDevolucion: '2026-10-15',
  estado: 'devuelto',
  libro: { id: 'L002', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', isbn: '978-956-015838-3', genero: 'Novela' },
};

export const usuarioLista = {
  id: 'U01',
  nombre: 'Camila Rojas',
  correo: 'camila.rojas@correo.cl',
  totalPrestamos: 2,
  prestamosActivos: [prestamoActivo],
};

export const usuarioSinPrestamos = {
  id: 'U02',
  nombre: 'Matías González',
  correo: 'matias.gonzalez@correo.cl',
  totalPrestamos: 0,
  prestamosActivos: [],
};

export const usuarioDetalle = {
  id: 'U01',
  nombre: 'Camila Rojas',
  correo: 'camila.rojas@correo.cl',
  totalPrestamos: 2,
  prestamosActivos: 1,
  prestamos: [prestamoActivo, prestamoDevuelto],
};

export const resumen = {
  totalUsuarios: 12,
  totalLibros: 55,
  totalGeneros: 6,
  copiasTotales: 179,
  copiasPrestadas: 24,
  copiasDisponibles: 155,
};

export const generos = [
  { nombre: 'Novela', totalLibros: 12 },
  { nombre: 'Ciencia Ficción', totalLibros: 9 },
];

export const libroConPrestamo = {
  id: 'L001',
  titulo: 'La casa de los espíritus',
  autor: 'Isabel Allende',
  isbn: '978-956-007919-0',
  genero: 'Novela',
  copiasTotales: 4,
  copiasPrestadas: 1,
  copiasDisponibles: 3,
  prestamosActivos: [
    {
      fechaPrestamo: '2026-12-03',
      fechaDevolucion: '2026-12-17',
      usuario: { id: 'U01', nombre: 'Camila Rojas', correo: 'camila.rojas@correo.cl' },
    },
  ],
};

export const libroAgotado = {
  id: 'L004',
  titulo: 'Rayuela',
  autor: 'Julio Cortázar',
  isbn: '978-956-031676-5',
  genero: 'Novela',
  copiasTotales: 2,
  copiasPrestadas: 2,
  copiasDisponibles: 0,
  prestamosActivos: [
    { fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15', usuario: { id: 'U02', nombre: 'Matías González', correo: 'm@correo.cl' } },
    { fechaPrestamo: '2026-11-28', fechaDevolucion: '2026-12-12', usuario: { id: 'U03', nombre: 'Valentina Muñoz', correo: 'v@correo.cl' } },
  ],
};

export const libroSinPrestamos = {
  id: 'L013',
  titulo: 'Fundación',
  autor: 'Isaac Asimov',
  isbn: '978-956-103027-6',
  genero: 'Ciencia Ficción',
  copiasTotales: 4,
  copiasPrestadas: 0,
  copiasDisponibles: 4,
  prestamosActivos: [],
};
