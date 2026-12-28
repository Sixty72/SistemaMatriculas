// En desarrollo, VITE_API_URL vacío utiliza el proxy configurado en Vite.
// En producción, VITE_API_URL apunta al servicio público de Express.
const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

export async function apiFetch(ruta, opciones = {}) {
  const respuesta = await fetch(`${API_BASE_URL}/api${ruta}`, {
    ...opciones,
    headers: {
      ...(opciones.body ? { 'Content-Type': 'application/json' } : {}),
      ...opciones.headers
    }
  });

  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || `Error HTTP ${respuesta.status}`);
  }
  return datos;
}
