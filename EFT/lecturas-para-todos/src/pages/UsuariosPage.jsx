import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsuarios } from '../store/usuariosSlice';
import UsuarioCard from '../components/UsuarioCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function UsuariosPage() {
  const dispatch = useDispatch();
  const { lista, estadoLista, errorLista } = useSelector((s) => s.usuarios);

  useEffect(() => {
    dispatch(fetchUsuarios());
  }, [dispatch]);

  return (
    <section aria-labelledby="titulo-usuarios">
      <h1 id="titulo-usuarios" className="font-serif text-3xl font-bold text-stone-900">
        Usuarios y libros prestados
      </h1>
      <p className="mt-2 text-stone-600">
        Cada usuario muestra los libros que tiene actualmente en préstamo, con sus fechas.
      </p>

      <div className="mt-6">
        {estadoLista === 'failed' && (
          <ErrorMessage mensaje={errorLista} onRetry={() => dispatch(fetchUsuarios())} />
        )}
        {estadoLista === 'loading' && lista.length === 0 && <Spinner texto="Cargando usuarios…" />}
        {lista.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((u) => (
              <UsuarioCard key={u.id} usuario={u} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
