// jsdom no incluye TextEncoder/TextDecoder, que requiere supertest en la prueba de integración.
const { TextEncoder, TextDecoder } = require('util');

Object.assign(global, { TextEncoder, TextDecoder });
