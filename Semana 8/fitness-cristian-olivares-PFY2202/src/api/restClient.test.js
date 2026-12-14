import { rest } from 'msw';
import { server } from '../mocks/server';
import { getWorkout, getWorkouts } from './restClient';

describe('restClient', () => {
  it('obtiene la lista de entrenamientos', async () => {
    const workouts = await getWorkouts();
    expect(workouts).toHaveLength(6);
    expect(workouts[0]).toEqual(
      expect.objectContaining({ title: 'Carrera de resistencia', duration: 45, category: 'cardio' })
    );
  });

  it('lanza un error si la lista falla', async () => {
    server.use(rest.get('*/api/workouts', (req, res, ctx) => res(ctx.status(500))));
    await expect(getWorkouts()).rejects.toThrow('No se pudo obtener la lista de entrenamientos');
  });

  it('obtiene un entrenamiento por id', async () => {
    const workout = await getWorkout('3');
    expect(workout.title).toBe('Yoga matutino');
  });

  it('lanza un error específico cuando el entrenamiento no existe', async () => {
    await expect(getWorkout('999')).rejects.toThrow('Entrenamiento no encontrado');
  });

  it('lanza un error genérico si el servidor falla al buscar un entrenamiento', async () => {
    server.use(rest.get('*/api/workouts/:id', (req, res, ctx) => res(ctx.status(500))));
    await expect(getWorkout('1')).rejects.toThrow('No se pudo obtener el entrenamiento');
  });
});
