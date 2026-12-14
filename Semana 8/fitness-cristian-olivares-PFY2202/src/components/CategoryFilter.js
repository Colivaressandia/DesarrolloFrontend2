import { categoryLabel } from '../utils/format';

export const ALL_CATEGORIES = 'todos';

export default function CategoryFilter({ categories, selected, onSelect }) {
  const options = [ALL_CATEGORIES, ...categories];

  return (
    <div className="filter" role="group" aria-label="Filtrar por categoría">
      {options.map((category) => (
        <button
          key={category}
          type="button"
          className={category === selected ? 'chip chip-active' : 'chip'}
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {categoryLabel(category)}
        </button>
      ))}
    </div>
  );
}
