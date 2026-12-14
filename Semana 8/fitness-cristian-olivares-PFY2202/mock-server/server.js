// Servidor mock con una API REST (/api/workouts) y una API GraphQL (/graphql).
// Se usa durante el desarrollo y las pruebas E2E con Cypress.
const http = require('http');
const { buildSchema, graphql } = require('graphql');
const workouts = require('../src/mocks/workouts.json');
const details = require('../src/mocks/details.json');

const PORT = process.env.MOCK_PORT || 4000;

const schema = buildSchema(`
  type Exercise {
    name: String!
    sets: Int!
    reps: Int!
    calories: Int!
  }

  type WorkoutDetail {
    id: ID!
    description: String!
    exercises: [Exercise!]!
    totalCalories: Int!
  }

  type Query {
    workoutDetail(id: ID!): WorkoutDetail
  }
`);

const rootValue = {
  workoutDetail: ({ id }) => {
    const detail = details[id];
    if (!detail) {
      return null;
    }
    return {
      id,
      description: detail.description,
      exercises: detail.exercises,
      totalCalories: detail.exercises.reduce((sum, exercise) => sum + exercise.calories, 0),
    };
  },
};

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && pathname === '/api/workouts') {
    sendJson(res, 200, workouts);
    return;
  }

  const workoutMatch = pathname.match(/^\/api\/workouts\/([^/]+)$/);
  if (req.method === 'GET' && workoutMatch) {
    const workout = workouts.find((item) => item.id === workoutMatch[1]);
    if (workout) {
      sendJson(res, 200, workout);
    } else {
      sendJson(res, 404, { message: 'Entrenamiento no encontrado' });
    }
    return;
  }

  if (req.method === 'POST' && pathname === '/graphql') {
    try {
      const { query, variables } = JSON.parse(await readBody(req));
      const result = await graphql({ schema, source: query, rootValue, variableValues: variables });
      sendJson(res, 200, result);
    } catch (error) {
      sendJson(res, 400, { errors: [{ message: 'Solicitud GraphQL inválida' }] });
    }
    return;
  }

  sendJson(res, 404, { message: 'Ruta no encontrada' });
});

server.listen(PORT, () => {
  console.log(`Mock API escuchando en http://localhost:${PORT} (REST: /api/workouts, GraphQL: /graphql)`);
});
