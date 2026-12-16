/**
 * Cliente REST del backend mock.
 * Endpoints: GET /api/resumen, GET /api/usuarios, GET /api/usuarios/:id
 */
export const API_URL = '/api';

async function request(path) {
  const respuesta = await fetch(`${API_URL}${path}`, {
    headers: { Accept: 'application/json' },
  });

  if (!respuesta.ok) {
    let mensaje = `Error ${respuesta.status} al consultar el servidor`;
    try {
      const cuerpo = await respuesta.json();
      if (cuerpo && cuerpo.error) mensaje = cuerpo.error;
    } catch {
      // el cuerpo no era JSON: se mantiene el mensaje por defecto
    }
    throw new Error(mensaje);
  }

  return respuesta.json();
}

export const getResumen = () => request('/resumen');
export const getUsuarios = () => request('/usuarios');
export const getUsuario = (id) => request(`/usuarios/${encodeURIComponent(id)}`);
