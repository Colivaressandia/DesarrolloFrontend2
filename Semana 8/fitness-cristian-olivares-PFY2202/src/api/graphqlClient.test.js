import { graphql, rest } from 'msw';
import { server } from '../mocks/server';
import { getWorkoutDetail } from './graphqlClient';

describe('graphqlClient', () => {
  it('obtiene ejercicios, repeticiones y calorías de un entrenamiento', async () => {
    const detail = await getWorkoutDetail('1');
    expect(detail.exercises).toHaveLength(4);
    expect(detail.exercises[0]).toEqual({
      name: 'Trote de calentamiento',
      sets: 1,
      reps: 1,
      calories: 70,
    });
    expect(detail.totalCalories).toBe(550);
  });

  it('lanza un error cuando el entrenamiento no existe', async () => {
    await expect(getWorkoutDetail('999')).rejects.toThrow('Entrenamiento no encontrado');
  });

  it('lanza un error cuando la respuesta HTTP no es exitosa', async () => {
    server.use(rest.post('*/graphql', (req, res, ctx) => res(ctx.status(500))));
    await expect(getWorkoutDetail('1')).rejects.toThrow(
      'No se pudo obtener el detalle del entrenamiento'
    );
  });

  it('lanza el mensaje de GraphQL cuando la respuesta trae errores', async () => {
    server.use(
      graphql.query('WorkoutDetail', (req, res, ctx) =>
        res(ctx.errors([{ message: 'Error interno de GraphQL' }]))
      )
    );
    await expect(getWorkoutDetail('1')).rejects.toThrow('Error interno de GraphQL');
  });
});
