import { slugify } from '../utils/formatDate';

export default function GeneroFilter({ generos, seleccionado, onSeleccionar }) {
  const opciones = [{ nombre: '', etiqueta: 'Todos', id: 'todos' }].concat(
    generos.map((g) => ({ nombre: g.nombre, etiqueta: g.nombre, id: slugify(g.nombre) })),
  );

  return (
    <div role="group" aria-label="Filtrar por género literario" className="flex flex-wrap gap-2">
      {opciones.map((o) => {
        const activo = o.nombre === seleccionado;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={activo}
            data-testid={`filtro-${o.id}`}
            onClick={() => onSeleccionar(o.nombre)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
              activo
                ? 'border-brand-700 bg-brand-700 text-white'
                : 'border-stone-300 bg-white text-stone-700 hover:border-brand-500 hover:bg-brand-50'
            }`}
          >
            {o.etiqueta}
          </button>
        );
      })}
    </div>
  );
}
