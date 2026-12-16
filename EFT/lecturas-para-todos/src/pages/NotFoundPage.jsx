import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="py-16 text-center" data-testid="pagina-404">
      <p className="font-serif text-6xl font-bold text-brand-700">404</p>
      <h1 className="mt-4 text-2xl font-bold text-stone-900">Página no encontrada</h1>
      <p className="mt-2 text-stone-600">La página que buscas no existe o fue movida.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Volver al inicio
      </Link>
    </section>
  );
}
