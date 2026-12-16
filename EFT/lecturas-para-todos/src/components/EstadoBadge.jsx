const ESTILOS = {
  prestado: { texto: 'Prestado', clase: 'bg-amber-100 text-amber-800' },
  devuelto: { texto: 'Devuelto', clase: 'bg-brand-100 text-brand-800' },
};

export default function EstadoBadge({ estado }) {
  const { texto, clase } = ESTILOS[estado] || { texto: estado, clase: 'bg-stone-100 text-stone-700' };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${clase}`}>
      {texto}
    </span>
  );
}
