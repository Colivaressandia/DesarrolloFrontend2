const express = require('express');
const cors = require('cors');
const { createHandler } = require('graphql-http/lib/use/express');
const { schema, rootValue } = require('./graphql');
const { obtenerResumen, listarUsuarios, obtenerUsuario } = require('./services');

/**
 * Crea la aplicación Express del backend mock.
 *  - REST:    /api/resumen, /api/usuarios, /api/usuarios/:id
 *  - GraphQL: /graphql  (consultas `generos` y `libros`)
 * @param {{delayMs?: number}} opciones  latencia artificial para simular una red real
 */
function crearApp({ delayMs = 0 } = {}) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use((req, res, next) => {
    if (delayMs > 0) setTimeout(next, delayMs);
    else next();
  });

  // ------------------------------ REST ------------------------------
  app.get('/api/resumen', (req, res) => res.json(obtenerResumen()));

  app.get('/api/usuarios', (req, res) => res.json(listarUsuarios()));

  app.get('/api/usuarios/:id', (req, res) => {
    const usuario = obtenerUsuario(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    return res.json(usuario);
  });

  app.use('/api', (req, res) => res.status(404).json({ error: 'Recurso no encontrado' }));

  // ----------------------------- GraphQL -----------------------------
  app.all('/graphql', createHandler({ schema, rootValue }));

  return app;
}

module.exports = { crearApp };
