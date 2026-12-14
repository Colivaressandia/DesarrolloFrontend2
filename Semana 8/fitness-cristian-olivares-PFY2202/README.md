# FitTrack – Seguimiento de entrenamientos

Proyecto de la **Semana 8** de *Desarrollo Frontend II (PFY2202)* – Actividad sumativa
**"Desarrollando componentes frontend con calidad en el código"**.

Aplicación React para registrar y seguir planes de ejercicio. Consume dos APIs mock:

| API | Endpoint | Uso |
| --- | --- | --- |
| **REST** | `GET /api/workouts`, `GET /api/workouts/:id` | Lista de entrenamientos (título, duración, categoría) |
| **GraphQL** | `POST /graphql` (`workoutDetail(id)`) | Detalle: ejercicios, series, repeticiones y calorías |

## Funcionalidades

- Listado de entrenamientos con filtro por categoría (cardio, fuerza, flexibilidad, HIIT).
- Tarjetas de entrenamiento con iconos por categoría, acción visual destacada y estados hover/focus accesibles.
- Detalle de cada entrenamiento (datos por REST + ejercicios por GraphQL).
- **Mi plan**: agregar/quitar entrenamientos, marcar completados y ver el resumen
  (cantidad, completados, tiempo total y calorías). El plan se guarda en `localStorage`.
- Manejo de estados de carga, error (con botón *Reintentar*) y rutas inexistentes.

## Requisitos

- Node.js 20 (recomendado) y npm 9 o superior.
  El proyecto incluye `.nvmrc` para usar `nvm use 20`.

## Puesta en marcha

```bash
npm install          # instala dependencias (incluye el binario de Cypress)
npm run dev          # mock API (puerto 4000) + app React (puerto 3000)
```

Abre <http://localhost:3000>. También puedes levantarlos por separado con
`npm run mock-server` y `npm start`.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm test` | Pruebas unitarias en modo interactivo (watch) |
| `npm run test:coverage` | Pruebas unitarias + reporte de cobertura (falla si baja del umbral) |
| `npm run lint` / `npm run lint:fix` | Revisa / corrige el código con ESLint |
| `npm run cy:open` | Abre Cypress (requiere `npm run dev` corriendo) |
| `npm run cy:evidence` | Ejecuta las pruebas E2E y genera una captura por prueba aprobada |
| `npm run e2e` | Levanta mock API + app y ejecuta todas las pruebas E2E en consola |
| `npm run build` | Build de producción |

## Pruebas unitarias (Jest + React Testing Library + MSW)

- **Jest** viene integrado con `react-scripts`; la configuración (archivos medidos y umbral de cobertura)
  está en la sección `"jest"` de `package.json`.
- **RTL** prueba los componentes como lo haría un usuario (roles, textos, clics con `user-event`).
- **MSW** (`src/mocks/`) simula **todas** las integraciones con el backend: REST y GraphQL.
  Cada prueba puede sobrescribir un handler para simular errores (500, 404, errores GraphQL).
- Umbral exigido en `package.json`: **90 %** de sentencias, funciones y líneas (el mínimo del enunciado es 70 %).
  Si la cobertura baja de ese valor, `npm run test:coverage` falla.
- Se excluyen de la medición solo el código de infraestructura: `src/index.js`, `src/setupTests.js`,
  `src/testUtils.js` y `src/mocks/`.

Resultado actual: **50 pruebas, 100 % Stmts / 100 % Funcs / 100 % Lines**.

## Pruebas E2E (Cypress)

Archivos en `cypress/e2e/` (7 pruebas, sobre el sitio funcionando con el mock server):

| Archivo | Pruebas |
| --- | --- |
| `01-listado-y-filtros-de-entrenamientos.cy.js` | Muestra la lista · Filtra por categoría · Error de API y reintento |
| `02-detalle-de-entrenamiento.cy.js` | Navega al detalle y revisa ejercicios/calorías · Entrenamiento inexistente |
| `03-mi-plan-de-entrenamiento.cy.js` | Agrega al plan y lo ve en "Mi plan" · Completa, recarga (persistencia) y quita |

Los elementos se seleccionan con `data-testid`, roles y textos visibles, no con clases CSS.

## Evidencias visuales

Ejecuta `npm run cy:evidence` para levantar la aplicación y el mock server, aprobar las 7 pruebas E2E
y guardar una captura 1000 × 660 píxeles por prueba en:

`cypress/screenshots/evidencia/`

El paquete listo para compartir, con capturas y el informe de resultados, se guarda en `evidencias/`.

## Linting (ESLint)

La configuración está en `eslintConfig` de `package.json`: extiende `react-app` y `react-app/jest` y agrega reglas
propias (`capitalized-comments`, `curly`, `eqeqeq`, `no-console`, `no-unused-vars`, `no-var`, `prefer-const`).
`.vscode/settings.json` activa `source.fixAll.eslint` para corregir automáticamente al guardar.

## Estructura

```
├── cypress/e2e/            Pruebas E2E
├── mock-server/server.js   API mock REST + GraphQL
├── src/
│   ├── api/                Clientes REST y GraphQL
│   ├── components/         Header, WorkoutList, WorkoutCard, WorkoutDetail, MyPlan, ...
│   ├── context/            PlanContext (estado del plan + localStorage)
│   ├── mocks/              Datos y handlers de MSW
│   └── utils/              Formateo y cálculo del resumen del plan
└── .github/workflows/      CI: lint + unit + E2E
```

## Entrega

1. Crea el repositorio en GitHub con el nombre **`fitness-cristian-olivares-PFY2202`**.
2. Sube el proyecto:
   ```bash
   git init && git add . && git commit -m "Entrega semana 8"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/fitness-cristian-olivares-PFY2202.git
   git push -u origin main
   ```
3. Comparte la URL del repositorio con tu docente (y si es privado, agrégalo como colaborador).

## Solución de problemas

- *"Invalid options object... allowedHosts"* al ejecutar `npm start`: ocurre en equipos sin IP de red local
  con `react-scripts` + `proxy`. Se resuelve ejecutando con `DANGEROUSLY_DISABLE_HOST_CHECK=true`.
- Si Cypress no abre, ejecuta `npx cypress install` para descargar el binario.
