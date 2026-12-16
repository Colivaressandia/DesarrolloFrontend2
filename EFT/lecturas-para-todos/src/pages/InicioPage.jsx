import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchResumen } from '../store/resumenSlice';
import StatCard from '../components/StatCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function InicioPage() {
  const dispatch = useDispatch();
  const { datos, estado, error } = useSelector((s) => s.resumen);

  useEffect(() => {
    dispatch(fetchResumen());
  }, [dispatch]);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-600 px-6 py-12 text-white shadow-lg sm:px-12">
        <h1 className="font-serif text-3xl font-bold sm:text-5xl">Lecturas para Todos</h1>
        <p className="mt-4 max-w-2xl text-lg text-brand-50">
          Consulta en un solo lugar quién tiene cada libro, cuándo debe devolverlo y cuántas copias
          quedan disponibles en nuestra biblioteca.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/usuarios"
            data-testid="cta-usuarios"
            className="btn bg-white text-brand-800 hover:bg-brand-50"
          >
            Ver usuarios y préstamos
          </Link>
          <Link
            to="/catalogo"
            data-testid="cta-catalogo"
            className="btn border border-white text-white hover:bg-white/10"
          >
            Explorar catálogo por género
          </Link>
        </div>
      </section>

      <section aria-labelledby="titulo-resumen">
        <h2 id="titulo-resumen" className="font-serif text-2xl font-bold text-stone-900">
          Resumen de la biblioteca
        </h2>
        {estado === 'failed' && (
          <div className="mt-4">
            <ErrorMessage mensaje={error} onRetry={() => dispatch(fetchResumen())} />
          </div>
        )}
        {(estado === 'loading' || estado === 'idle') && !datos && <Spinner texto="Cargando resumen…" />}
        {datos && (
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard etiqueta="Usuarios registrados" valor={datos.totalUsuarios} testId="stat-usuarios" />
            <StatCard etiqueta="Libros en catálogo" valor={datos.totalLibros} testId="stat-libros" />
            <StatCard etiqueta="Copias prestadas" valor={datos.copiasPrestadas} testId="stat-prestadas" />
            <StatCard etiqueta="Copias disponibles" valor={datos.copiasDisponibles} testId="stat-disponibles" />
          </div>
        )}
      </section>
    </div>
  );
}
