import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchGeneros, fetchLibros, seleccionarGenero } from '../store/librosSlice';
import { agruparPorGenero, slugify } from '../utils/formatDate';
import GeneroFilter from '../components/GeneroFilter';
import LibroCard from '../components/LibroCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function CatalogoPage() {
  const dispatch = useDispatch();
  const { generos, errorGeneros, generoSeleccionado, libros, estadoLibros, errorLibros } = useSelector(
    (s) => s.libros,
  );

  useEffect(() => {
    dispatch(fetchGeneros());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchLibros(generoSeleccionado));
  }, [dispatch, generoSeleccionado]);

  const grupos = agruparPorGenero(libros);
  const totalDe = (nombre, fallback) => generos.find((g) => g.nombre === nombre)?.totalLibros ?? fallback;

  return (
    <section aria-labelledby="titulo-catalogo">
      <h1 id="titulo-catalogo" className="font-serif text-3xl font-bold text-stone-900">
        Catálogo por género
      </h1>
      <p className="mt-2 text-stone-600">
        Filtra por género literario (se muestran como máximo 10 libros por género) y revisa las copias
        prestadas y disponibles.
      </p>

      <div className="mt-6">
        {errorGeneros && (
          <ErrorMessage mensaje={errorGeneros} onRetry={() => dispatch(fetchGeneros())} />
        )}
        <GeneroFilter
          generos={generos}
          seleccionado={generoSeleccionado}
          onSeleccionar={(g) => dispatch(seleccionarGenero(g))}
        />
      </div>

      <div className="mt-8">
        {estadoLibros === 'failed' && (
          <ErrorMessage
            mensaje={errorLibros}
            onRetry={() => dispatch(fetchLibros(generoSeleccionado))}
          />
        )}
        {estadoLibros === 'loading' && <Spinner texto="Cargando libros…" />}

        {estadoLibros === 'succeeded' && grupos.length === 0 && (
          <p className="text-stone-600" data-testid="sin-libros">
            No hay libros para el género seleccionado.
          </p>
        )}

        {estadoLibros === 'succeeded' &&
          grupos.map((grupo) => (
            <div
              key={grupo.genero}
              className="mb-10"
              data-testid="grupo-genero"
              data-genero={slugify(grupo.genero)}
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-2">
                <h2 className="font-serif text-2xl font-bold text-brand-800">{grupo.genero}</h2>
                <p className="text-sm text-stone-500" data-testid="contador-genero">
                  Mostrando {grupo.libros.length} de {totalDe(grupo.genero, grupo.libros.length)} libros
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grupo.libros.map((libro) => (
                  <LibroCard key={libro.id} libro={libro} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
