import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchUsuarioDetalle, limpiarDetalle } from '../store/usuariosSlice';
import PrestamosTable from '../components/PrestamosTable';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function UsuarioDetallePage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { detalle, estadoDetalle, errorDetalle } = useSelector((s) => s.usuarios);

  useEffect(() => {
    dispatch(fetchUsuarioDetalle(id));
    return () => {
      dispatch(limpiarDetalle());
    };
  }, [dispatch, id]);

  return (
    <section>
      <Link to="/usuarios" className="text-sm font-medium text-brand-700 hover:underline" data-testid="volver-usuarios">
        ← Volver a usuarios
      </Link>

      {estadoDetalle === 'loading' && <Spinner texto="Cargando historial…" />}
      {estadoDetalle === 'failed' && (
        <div className="mt-4">
          <ErrorMessage mensaje={errorDetalle} onRetry={() => dispatch(fetchUsuarioDetalle(id))} />
        </div>
      )}

      {estadoDetalle === 'succeeded' && detalle && (
        <>
          <h1 className="mt-3 font-serif text-3xl font-bold text-stone-900" data-testid="detalle-nombre">
            {detalle.nombre}
          </h1>
          <p className="text-stone-600">{detalle.correo}</p>
          <p className="mt-2 text-sm text-stone-600" data-testid="detalle-resumen">
            {detalle.prestamosActivos} préstamo(s) vigente(s) · {detalle.totalPrestamos} en total
          </p>
          <div className="mt-6">
            <PrestamosTable prestamos={detalle.prestamos} />
          </div>
        </>
      )}
    </section>
  );
}
