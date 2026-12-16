# 🎬 Guion del video (Kaltura) — Evaluación Final Transversal

**Duración sugerida:** 10 a 12 minutos. Habla con calma y **muestra todo en vivo** (la pauta lo exige).
**Antes de grabar:** `npm install`, cierra pestañas innecesarias, deja abiertas la terminal y el editor (VS Code), y prueba que `npm start` funciona.

La pauta evalúa el video (criterio 7) en: *explicación del sistema, funcionalidades e integraciones*. Este guion cubre cada punto.

---

## 0:00 – 0:45 · Presentación
**Muestra:** página de inicio (`http://localhost:5173`).
**Di:** «Hola, soy [tu nombre], y presento mi Evaluación Final Transversal de Desarrollo Frontend II. Desarrollé un sistema para la biblioteca *Lecturas para Todos*, que permite ver los libros prestados a cada usuario y consultar el catálogo por género con las copias disponibles. Usé React, Router, Redux, Tailwind, un backend mock con REST y GraphQL, y pruebas con Jest, Testing Library y Cypress.»
**Destaca:** no hay login, entra directo a la portada.

## 0:45 – 2:30 · Arquitectura y backend mock (en el editor)
**Muestra:** árbol de carpetas en VS Code.
**Di:** «El proyecto tiene dos partes: la carpeta `server`, que es el backend mock con Express y datos en memoria, y `src`, que es el frontend en React.»
1. Abre `server/data.js`: «Aquí están los datos de ejemplo: 12 usuarios, 55 libros en 6 géneros y 36 préstamos.»
2. Abre `server/app.js`: «Expone endpoints **REST**: `/api/resumen`, `/api/usuarios` y `/api/usuarios/:id`, y el endpoint **GraphQL** `/graphql`.»
3. Abre `server/graphql.js`: «Este es el esquema GraphQL con las consultas `generos` y `libros`.»
4. Abre `server/services.js`, función `listarLibros`: «Aquí se aplica la regla de **máximo 10 libros por género**, directamente en el backend.»

## 2:30 – 4:00 · Comunicación frontend ↔ backend
**Muestra:** `src/services/restApi.js` y `src/services/graphqlApi.js`.
**Di:** «El frontend se comunica por REST con `fetch` para usuarios y resumen, y por GraphQL con una consulta POST para géneros y libros.»
**Muestra:** `src/store/` (abre `librosSlice.js`).
**Di:** «Con Redux Toolkit uso `createAsyncThunk` para llamar a los servicios y guardo el estado: cargando, éxito o error. En el catálogo además ignoro respuestas antiguas si el usuario cambia de filtro rápido.»
**Muestra:** `src/App.jsx`.
**Di:** «React Router define las rutas: inicio, usuarios, detalle de usuario, catálogo y una página 404, todas dentro de un `Layout` con menú y pie de página.»

## 4:00 – 7:30 · Demostración en vivo de las funcionalidades
**Muestra el navegador con DevTools → pestaña Network abierta** (para evidenciar REST y GraphQL).

1. **Inicio (REST):** «La portada consulta `/api/resumen`: 12 usuarios, 55 libros, 24 copias prestadas y 155 disponibles.» *(señala la petición en Network)*
2. **Usuarios (REST):** clic en *Usuarios*. «Cada usuario muestra sus libros prestados con título, autor, ISBN y fechas de préstamo y devolución.» Señala a Camila Rojas.
3. **Historial:** clic en *Ver historial completo* de Camila. «Aquí el historial completo: libros vigentes y ya devueltos, con su estado.» Vuelve con el enlace.
4. **Catálogo (GraphQL):** clic en *Catálogo*. «Se muestran los 6 géneros y **nunca más de 10 libros por género**: Novela tiene 12 libros, pero muestra 10, como indica el contador.» Señala la petición `graphql` en Network y muestra el *Payload*.
5. **Filtro:** clic en *Poesía* → 7 libros. Clic en *Fantasía* → 10 de 11. «El filtro envía el género a GraphQL.»
6. **Detalle de un libro:** filtra *Novela* y señala *Rayuela*: «2 copias prestadas, 0 disponibles, con la etiqueta *Sin copias disponibles* y los dos usuarios que las tienen, con sus fechas.» Luego *La casa de los espíritus*: «1 prestada, 3 disponibles, prestada a Camila Rojas.»
7. **Responsivo (Tailwind):** DevTools → modo dispositivo (ej. iPhone). «El menú se transforma en hamburguesa y las tarjetas pasan a una columna.» Abre el menú y navega.
8. **404:** escribe una URL inexistente y muestra la página 404.

## 7:30 – 9:30 · Pruebas unitarias (terminal)
**Ejecuta:** `npm run test:coverage`
**Di:** «Las pruebas unitarias usan Jest y React Testing Library. Hay 93 pruebas que cubren servicios, slices de Redux, componentes, páginas, rutas y el backend. La cobertura global es de 100 %, superando el 70 % exigido.»
**Muestra:** la tabla de cobertura y, brevemente, un archivo de prueba (`src/components/components.test.jsx`).
**Menciona:** la prueba de integración `test/integration.test.jsx`, donde el frontend real consume el backend real.

## 9:30 – 11:30 · Pruebas end-to-end (Cypress)
**Ejecuta:** `npm run e2e:open` (para que se vea el navegador) o `npm run e2e`.
**Di:** «Las pruebas end-to-end usan Cypress y recorren la aplicación real: navegación, usuarios, catálogo con filtros, manejo de errores y diseño responsivo.»
**Muestra:** los 5 archivos en `cypress/e2e/`, ejecuta uno en vivo (ej. `catalogo.cy.js`) y luego muestra el resultado de todas.
**Cobertura E2E:** al terminar `npm run e2e`, muestra el resumen de cobertura en consola (o `coverage-e2e/index.html`). «La cobertura end-to-end supera el 50 % requerido.»

## 11:30 – 12:00 · Cierre
**Muestra:** el repositorio en GitHub y el `README.md`.
**Di:** «El proyecto está publicado en GitHub con README, instrucciones de instalación, descripción del backend, y cómo ejecutar las pruebas. Muchas gracias.»

---

## ✔️ Checklist rápido antes de enviar
- [ ] Se ve el sistema funcionando en tiempo real (inicio, usuarios, historial, catálogo y filtros).
- [ ] Se explica el código y la función de cada parte (componentes, slices, servicios, backend).
- [ ] Se muestra la comunicación REST **y** GraphQL (pestaña Network).
- [ ] Se ejecutan las pruebas unitarias y se ve la cobertura > 70 %.
- [ ] Se ejecutan las pruebas E2E y se ve la cobertura > 50 %.
- [ ] Audio claro y pantalla legible (zoom del navegador/editor al 125 %).
