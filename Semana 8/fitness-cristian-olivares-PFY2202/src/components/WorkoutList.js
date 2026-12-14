import { useEffect, useState } from 'react';
import { getWorkouts } from '../api/restClient';
import CategoryFilter, { ALL_CATEGORIES } from './CategoryFilter';
import WorkoutCard from './WorkoutCard';

export default function WorkoutList() {
  const [state, setState] = useState({ status: 'loading', workouts: [], error: '' });
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ status: 'loading', workouts: [], error: '' });

    getWorkouts()
      .then((workouts) => {
        if (active) {
          setState({ status: 'success', workouts, error: '' });
        }
      })
      .catch((error) => {
        if (active) {
          setState({ status: 'error', workouts: [], error: error.message });
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (state.status === 'loading') {
    return <p role="status">Cargando entrenamientos...</p>;
  }

  if (state.status === 'error') {
    return (
      <div role="alert" className="error-box">
        <p>{state.error}</p>
        <button type="button" onClick={() => setAttempt((value) => value + 1)}>
          Reintentar
        </button>
      </div>
    );
  }

  const categories = [...new Set(state.workouts.map((workout) => workout.category))];
  const visible =
    category === ALL_CATEGORIES
      ? state.workouts
      : state.workouts.filter((workout) => workout.category === category);

  return (
    <section>
      <h1>Entrenamientos disponibles</h1>
      <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
      {visible.length === 0 ? (
        <p>No hay entrenamientos para mostrar.</p>
      ) : (
        <ul className="grid" data-testid="workout-list">
          {visible.map((workout) => (
            <li key={workout.id}>
              <WorkoutCard workout={workout} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
