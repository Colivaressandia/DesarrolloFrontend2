import { graphql, rest } from 'msw';
import details from './details.json';
import workouts from './workouts.json';

// Respuestas mock para todas las integraciones con el backend (REST y GraphQL).
export const handlers = [
  rest.get('*/api/workouts', (req, res, ctx) => res(ctx.status(200), ctx.json(workouts))),

  rest.get('*/api/workouts/:id', (req, res, ctx) => {
    const workout = workouts.find((item) => item.id === req.params.id);
    if (!workout) {
      return res(ctx.status(404), ctx.json({ message: 'Entrenamiento no encontrado' }));
    }
    return res(ctx.status(200), ctx.json(workout));
  }),

  graphql.query('WorkoutDetail', (req, res, ctx) => {
    const detail = details[req.variables.id];
    if (!detail) {
      return res(ctx.data({ workoutDetail: null }));
    }
    return res(
      ctx.data({
        workoutDetail: {
          id: req.variables.id,
          description: detail.description,
          exercises: detail.exercises,
          totalCalories: detail.exercises.reduce((sum, exercise) => sum + exercise.calories, 0),
        },
      })
    );
  }),
];
