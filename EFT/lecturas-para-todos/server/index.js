const { crearApp } = require('./app');

const PORT = Number(process.env.PORT) || 4000;
const DELAY_MS = process.env.MOCK_DELAY_MS !== undefined ? Number(process.env.MOCK_DELAY_MS) : 250;

crearApp({ delayMs: DELAY_MS }).listen(PORT, () => {
  console.log(`Backend mock escuchando en http://localhost:${PORT}`);
  console.log(`  REST:    http://localhost:${PORT}/api/usuarios`);
  console.log(`  GraphQL: http://localhost:${PORT}/graphql`);
});
