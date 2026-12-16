export default function StatCard({ etiqueta, valor, testId }) {
  return (
    <div className="card p-5" data-testid={testId}>
      <p className="text-sm font-medium text-stone-500">{etiqueta}</p>
      <p className="mt-2 font-serif text-4xl font-bold text-brand-800">{valor}</p>
    </div>
  );
}
