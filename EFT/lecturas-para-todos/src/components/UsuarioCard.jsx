import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function UsuarioCard({ usuario }) {
  const { id, nombre, correo, totalPrestamos, prestamosActivos } = usuario;
  const iniciales = nombre
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');

  return (
    <article className="card flex flex-col p-5" data-testid="usuario-card">
      <header className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-800"
        >
          {iniciales}
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-serif text-lg font-bold text-stone-900">{nombre}</h2>
          <p className="truncate text-sm text-stone-500">{correo}</p>
        </div>
      </header>

      <p className="mt-4 text-sm text-stone-600" data-testid="usuario-resumen">
        <strong>{prestamosActivos.length}</strong>{' '}
        {prestamosActivos.length === 1 ? 'libro prestado actualmente' : 'libros prestados actualmente'}{' '}
        · {totalPrestamos} en total
      </p>

      {prestamosActivos.length > 0 ? (
        <ul className="mt-3 flex-1 space-y-3">
          {prestamosActivos.map((p) => (
            <li
              key={p.id}
              className="rounded-lg bg-stone-50 p-3 text-sm"
              data-testid="prestamo-activo"
            >
              <p className="font-semibold text-stone-900">{p.libro.titulo}</p>
              <p className="text-stone-600">
                {p.libro.autor} · ISBN {p.libro.isbn}
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Préstamo: {formatDate(p.fechaPrestamo)} · Devolución: {formatDate(p.fechaDevolucion)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 flex-1 text-sm italic text-stone-500">Sin préstamos vigentes.</p>
      )}

      <Link
        to={`/usuarios/${id}`}
        className="btn btn-outline mt-4"
        aria-label={`Ver historial de ${nombre}`}
        data-testid="ver-detalle"
      >
        Ver historial completo
      </Link>
    </article>
  );
}
