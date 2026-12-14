import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const PLAN_STORAGE_KEY = 'fitness-plan';

const PlanContext = createContext(null);

// Lee el plan guardado en el navegador; si no existe o está dañado, parte vacío.
export function loadPlan() {
  try {
    const raw = window.localStorage.getItem(PLAN_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function savePlan(items) {
  try {
    window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    // El almacenamiento puede no estar disponible; el plan sigue funcionando en memoria.
  }
}

export function PlanProvider({ children }) {
  const [items, setItems] = useState(loadPlan);

  useEffect(() => {
    savePlan(items);
  }, [items]);

  const addToPlan = useCallback((workout) => {
    setItems((current) =>
      current.some((item) => item.id === workout.id)
        ? current
        : [...current, { ...workout, completed: false }]
    );
  }, []);

  const removeFromPlan = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const toggleCompleted = useCallback((id) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  }, []);

  const isInPlan = useCallback((id) => items.some((item) => item.id === id), [items]);

  const value = useMemo(
    () => ({ items, addToPlan, removeFromPlan, toggleCompleted, isInPlan }),
    [items, addToPlan, removeFromPlan, toggleCompleted, isInPlan]
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan debe usarse dentro de un PlanProvider');
  }
  return context;
}
