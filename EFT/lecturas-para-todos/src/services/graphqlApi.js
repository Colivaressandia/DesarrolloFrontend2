/**
 * Cliente GraphQL del backend mock (POST /graphql).
 * Consultas: `generos` y `libros(genero, limite)`.
 */
export const GRAPHQL_URL = '/graphql';

export async function graphqlRequest(query, variables = {}) {
  const respuesta = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  let cuerpo = null;
  try {
    cuerpo = await respuesta.json();
  } catch {
    // respuesta sin JSON válido
  }

  if (cuerpo && Array.isArray(cuerpo.errors) && cuerpo.errors.length > 0) {
    throw new Error(cuerpo.errors[0].message);
  }
  if (!respuesta.ok || !cuerpo) {
    throw new Error(`Error ${respuesta.status} al consultar GraphQL`);
  }
  return cuerpo.data;
}

const GENEROS_QUERY = `
  query Generos {
    generos {
      nombre
      totalLibros
    }
  }
`;

const LIBROS_QUERY = `
  query Libros($genero: String, $limite: Int) {
    libros(genero: $genero, limite: $limite) {
      id
      titulo
      autor
      isbn
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestamosActivos {
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
          correo
        }
      }
    }
  }
`;

export const LIMITE_POR_GENERO = 10;

export async function getGeneros() {
  const data = await graphqlRequest(GENEROS_QUERY);
  return data.generos;
}

/** @param {string} [genero] vacío o undefined = todos los géneros (máx. 10 por género) */
export async function getLibros(genero) {
  const data = await graphqlRequest(LIBROS_QUERY, {
    genero: genero || null,
    limite: LIMITE_POR_GENERO,
  });
  return data.libros;
}
