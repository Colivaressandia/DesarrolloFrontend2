export default function Spinner({ texto = 'Cargando…' }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-brand-700">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-brand-200 border-t-brand-700" />
      <span className="text-sm font-medium">{texto}</span>
    </div>
  );
}
