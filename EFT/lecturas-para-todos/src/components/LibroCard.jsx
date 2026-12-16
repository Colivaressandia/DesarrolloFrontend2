import { formatDate } from '../utils/formatDate';

export default function LibroCard({ libro }) {
  const { titulo, autor, isbn, genero, copiasTotales, copiasPrestadas, copiasDisponibles, prestamosActivos } = libro;
  const porcentaje = copiasTotales > 0 ? Math.round((copiasDisponibles / copiasTotales) * 100) : 0;
  const hayCopias = copiasDisponibles > 0;

  return (
    <article className="card flex flex-col p-5" data-testid="libro-card">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
          {genero}
        </span>
        <span
          data-testid="libro-disponibilidad"
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            hayCopias ? 'bg-brand-100 text-brand-800' : 'bg-red-100 text-red-800'
          }`}
        >
          {hayCopias ? 'Disponible' : 'Sin copias disponibles'}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-stone-900">{titulo}</h3>
      <p className="text-sm text-stone-600">{autor}</p>
      <p className="mt-1 text-xs text-stone-500">
        ISBN: <span data-testid="libro-isbn">{isbn}</span>
      </p>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-stone-50 p-2">
          <dt className="text-xs text-stone-500">Totales</dt>
          <dd className="text-lg font-bold">{copiasTotales}</dd>
        </div>
        <div className="rounded-lg bg-amber-50 p-2">
          <dt className="text-xs text-amber-700">Prestadas</dt>
          <dd className="text-lg font-bold text-amber-800" data-testid="copias-prestadas">
            {copiasPrestadas}
          </dd>
        </div>
        <div className="rounded-lg bg-brand-50 p-2">
          <dt className="text-xs text-brand-700">Disponibles</dt>
          <dd className="text-lg font-bold text-brand-800" data-testid="copias-disponibles">
            {copiasDisponibles}
          </dd>
        </div>
      </dl>

      <div
        role="progressbar"
        aria-label="Porcentaje de copias disponibles"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={porcentaje}
        className="mt-3 h-2 overflow-hidden rounded-full bg-stone-200"
      >
        <div className="h-full bg-brand-500" style={{ width: `${porcentaje}%` }} />
      </div>

      <div className="mt-4 flex-1">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-stone-500">
          Prestado a
        </h4>
        {prestamosActivos.length > 0 ? (
          <ul className="mt-2 space-y-2">
            {prestamosActivos.map((p) => (
              <li
                key={`${p.usuario.id}-${p.fechaPrestamo}`}
                className="rounded-lg bg-stone-50 p-2 text-sm"
                data-testid="libro-usuario"
              >
                <span className="font-semibold">{p.usuario.nombre}</span>
                <span className="block text-xs text-stone-500">
                  Préstamo: {formatDate(p.fechaPrestamo)} · Devolución: {formatDate(p.fechaDevolucion)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm italic text-stone-500">Ninguna copia prestada actualmente.</p>
        )}
      </div>
    </article>
  );
}
