// Convierte minutos a un texto legible: 45 -> "45 min", 75 -> "1 h 15 min".
export function formatDuration(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

// Deja la primera letra en mayúscula: "cardio" -> "Cardio".
export function capitalize(text) {
  if (!text) {
    return '';
  }
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const SPECIAL_LABELS = { hiit: 'HIIT' };

// Nombre visible de una categoría: "cardio" -> "Cardio", "hiit" -> "HIIT".
export function categoryLabel(category) {
  return SPECIAL_LABELS[category] || capitalize(category);
}
