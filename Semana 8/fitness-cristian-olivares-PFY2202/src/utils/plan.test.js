import { summarizePlan } from './plan';

describe('summarizePlan', () => {
  it('devuelve ceros cuando el plan está vacío', () => {
    expect(summarizePlan([])).toEqual({ total: 0, completed: 0, minutes: 0, calories: 0 });
  });

  it('suma entrenamientos, completados, minutos y calorías', () => {
    const items = [
      { id: '1', duration: 45, calories: 550, completed: true },
      { id: '2', duration: 30, calories: 155, completed: false },
    ];
    expect(summarizePlan(items)).toEqual({ total: 2, completed: 1, minutes: 75, calories: 705 });
  });
});
