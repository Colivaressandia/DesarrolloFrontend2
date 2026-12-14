const API_URL = process.env.REACT_APP_API_URL || '';

export const WORKOUT_DETAIL_QUERY = `
  query WorkoutDetail($id: ID!) {
    workoutDetail(id: $id) {
      id
      description
      totalCalories
      exercises {
        name
        sets
        reps
        calories
      }
    }
  }
`;

// Obtiene los ejercicios, repeticiones y calorías de un entrenamiento (API GraphQL).
export async function getWorkoutDetail(id) {
  const response = await fetch(`${API_URL}/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: WORKOUT_DETAIL_QUERY, variables: { id } }),
  });
  if (!response.ok) {
    throw new Error('No se pudo obtener el detalle del entrenamiento');
  }
  const { data, errors } = await response.json();
  if (errors && errors.length > 0) {
    throw new Error(errors[0].message);
  }
  if (!data || !data.workoutDetail) {
    throw new Error('Entrenamiento no encontrado');
  }
  return data.workoutDetail;
}
