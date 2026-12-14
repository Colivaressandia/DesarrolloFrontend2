import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getWorkoutDetail } from '../api/graphqlClient';
import { getWorkout } from '../api/restClient';
import { usePlan } from '../context/PlanContext';
import { categoryLabel, formatDuration } from '../utils/format';

export default function WorkoutDetail() {
  const { id } = useParams();
  const { addToPlan, removeFromPlan, isInPlan } = usePlan();
  const [state, setState] = useState({ status: 'loading', workout: null, detail: null, error: '' });

  useEffect(() => {
    let active = true;
    setState({ status: 'loading', workout: null, detail: null, error: '' });

    // Datos básicos por REST y detalle de ejercicios por GraphQL.
    Promise.all([getWorkout(id), getWorkoutDetail(id)])
      .then(([workout, detail]) => {
        if (active) {
          setState({ status: 'success', workout, detail, error: '' });
        }
      })
      .catch((error) => {
        if (active) {
          setState({ status: 'error', workout: null, detail: null, error: error.message });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (state.status === 'loading') {
    return <p role="status">Cargando detalle...</p>;
  }

  if (state.status === 'error') {
    return (
      <div role="alert" className="error-box">
        <p>{state.error}</p>
        <Link to="/">Volver a entrenamientos</Link>
      </div>
    );
  }

  const { workout, detail } = state;
  const inPlan = isInPlan(workout.id);

  const handleAdd = () =>
    addToPlan({
      id: workout.id,
      title: workout.title,
      duration: workout.duration,
      category: workout.category,
      calories: detail.totalCalories,
    });

  return (
    <article data-testid="workout-detail">
      <Link to="/">← Volver a entrenamientos</Link>
      <h1>{workout.title}</h1>
      <p>
        <span className={`badge badge-${workout.category}`}>{categoryLabel(workout.category)}</span>{' '}
        <span className="muted">{formatDuration(workout.duration)}</span>
      </p>
      <p>{detail.description}</p>

      <h2>Ejercicios</h2>
      <table>
        <thead>
          <tr>
            <th>Ejercicio</th>
            <th>Series</th>
            <th>Repeticiones</th>
            <th>Calorías</th>
          </tr>
        </thead>
        <tbody>
          {detail.exercises.map((exercise) => (
            <tr key={exercise.name} data-testid="exercise-row">
              <td>{exercise.name}</td>
              <td>{exercise.sets}</td>
              <td>{exercise.reps}</td>
              <td>{exercise.calories} kcal</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p data-testid="total-calories">
        <strong>Total de calorías quemadas:</strong> {detail.totalCalories} kcal
      </p>

      {inPlan ? (
        <>
          <p role="status">Este entrenamiento está en tu plan.</p>
          <button type="button" className="secondary" onClick={() => removeFromPlan(workout.id)}>
            Quitar de mi plan
          </button>
        </>
      ) : (
        <button type="button" onClick={handleAdd}>
          Agregar a mi plan
        </button>
      )}
    </article>
  );
}
