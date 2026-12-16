import EstadoBadge from './EstadoBadge';
import { formatDate } from '../utils/formatDate';

export default function PrestamosTable({ prestamos }) {
  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full text-left text-sm" data-testid="tabla-prestamos">
        <thead className="bg-brand-50 text-xs uppercase tracking-wide text-brand-800">
          <tr>
            <th scope="col" className="px-4 py-3">Título</th>
            <th scope="col" className="px-4 py-3">Autor</th>
            <th scope="col" className="px-4 py-3">ISBN</th>
            <th scope="col" className="px-4 py-3">Género</th>
            <th scope="col" className="px-4 py-3">Préstamo</th>
            <th scope="col" className="px-4 py-3">Devolución</th>
            <th scope="col" className="px-4 py-3">Estado</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {prestamos.map((p) => (
            <tr key={p.id} data-testid="fila-prestamo">
              <td className="px-4 py-3 font-semibold text-stone-900">{p.libro.titulo}</td>
              <td className="px-4 py-3">{p.libro.autor}</td>
              <td className="whitespace-nowrap px-4 py-3">{p.libro.isbn}</td>
              <td className="px-4 py-3">{p.libro.genero}</td>
              <td className="whitespace-nowrap px-4 py-3">{formatDate(p.fechaPrestamo)}</td>
              <td className="whitespace-nowrap px-4 py-3">
                {formatDate(p.fechaDevolucion)}
                {p.estado === 'prestado' && <span className="text-stone-500"> (prevista)</span>}
              </td>
              <td className="px-4 py-3">
                <EstadoBadge estado={p.estado} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
