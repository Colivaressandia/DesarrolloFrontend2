import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';
import { formatDuration } from '../utils/format';
import { summarizePlan } from '../utils/plan';

export default function MyPlan() {
  const { items, toggleCompleted, removeFromPlan } = usePlan();
  const summary = summarizePlan(items);

  if (items.length === 0) {
    return (
      <section>
        <h1>Mi plan de entrenamiento</h1>
        <p data-testid="empty-plan">Aún no has agregado entrenamientos a tu plan.</p>
        <Link to="/">Explorar entrenamientos</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Mi plan de entrenamiento</h1>

      <dl className="summary" data-testid="plan-summary">
        <div>
          <dt>Entrenamientos</dt>
          <dd data-testid="summary-total">{summary.total}</dd>
        </div>
        <div>
          <dt>Completados</dt>
          <dd data-testid="summary-completed">
            {summary.completed} de {summary.total}
          </dd>
        </div>
        <div>
          <dt>Tiempo total</dt>
          <dd data-testid="summary-minutes">{formatDuration(summary.minutes)}</dd>
        </div>
        <div>
          <dt>Calorías estimadas</dt>
          <dd data-testid="summary-calories">{summary.calories} kcal</dd>
        </div>
      </dl>

      <ul className="plan-list">
        {items.map((item) => (
          <li key={item.id} data-testid="plan-item">
            <label>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleCompleted(item.id)}
                aria-label={`Marcar ${item.title} como completado`}
              />
              <span className={item.completed ? 'done' : ''}>{item.title}</span>
            </label>
            <span className="muted">
              {formatDuration(item.duration)} · {item.calories} kcal
            </span>
            <button
              type="button"
              className="secondary"
              onClick={() => removeFromPlan(item.id)}
              aria-label={`Quitar ${item.title} del plan`}
            >
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
