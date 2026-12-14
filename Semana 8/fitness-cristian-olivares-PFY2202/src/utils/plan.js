// Calcula los totales del plan del usuario.
export function summarizePlan(items) {
  return items.reduce(
    (summary, item) => ({
      total: summary.total + 1,
      completed: summary.completed + (item.completed ? 1 : 0),
      minutes: summary.minutes + item.duration,
      calories: summary.calories + item.calories,
    }),
    { total: 0, completed: 0, minutes: 0, calories: 0 }
  );
}
