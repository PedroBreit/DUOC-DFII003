export const STORAGE_KEY = 'fittrack-completados';
export function leerCompletados() {
  try {
    const valor = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(valor) ? valor : [];
  } catch { return []; }
}
