import { Link } from 'react-router-dom';
import { categoryLabel, formatDuration } from '../utils/format';

const categoryIcons = {
  cardio: '🏃',
  fuerza: '🏋️',
  flexibilidad: '🧘',
  hiit: '⚡',
};

export default function WorkoutCard({ workout }) {
  return (
    <article className="card" data-testid="workout-card">
      <div className="card-top">
        <span className="category-icon" aria-hidden="true">
          {categoryIcons[workout.category] || '💪'}
        </span>
        <span className={`badge badge-${workout.category}`}>{categoryLabel(workout.category)}</span>
      </div>
      <h2>{workout.title}</h2>
      <p className="muted">{formatDuration(workout.duration)}</p>
      <Link
        className="card-link"
        to={`/workouts/${workout.id}`}
        aria-label={`Ver detalle de ${workout.title}`}
      >
        <span>Ver detalle</span>
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
