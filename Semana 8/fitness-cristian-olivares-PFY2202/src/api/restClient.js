const API_URL = process.env.REACT_APP_API_URL || '';

// Obtiene la lista de entrenamientos disponibles (API REST).
export async function getWorkouts() {
  const response = await fetch(`${API_URL}/api/workouts`);
  if (!response.ok) {
    throw new Error('No se pudo obtener la lista de entrenamientos');
  }
  return response.json();
}

// Obtiene un entrenamiento por su id (API REST).
export async function getWorkout(id) {
  const response = await fetch(`${API_URL}/api/workouts/${id}`);
  if (response.status === 404) {
    throw new Error('Entrenamiento no encontrado');
  }
  if (!response.ok) {
    throw new Error('No se pudo obtener el entrenamiento');
  }
  return response.json();
}
