export default function ErrorMessage({ mensaje, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
      data-testid="mensaje-error"
    >
      <p className="font-semibold">No pudimos cargar la información</p>
      <p className="mt-1 text-sm">{mensaje}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-outline mt-3 bg-white">
          Reintentar
        </button>
      )}
    </div>
  );
}
