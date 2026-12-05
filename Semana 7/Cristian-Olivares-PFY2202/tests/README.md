# Pruebas unitarias

Las pruebas usan Jest, React Testing Library y MSW. MSW intercepta las solicitudes REST y GraphQL para que no dependan de servicios externos.

Ejecuta todas las pruebas y genera el informe de cobertura con:

```sh
npm test -- --coverage
```

Jest exige al menos 60% de cobertura en sentencias, funciones y líneas. El informe HTML queda en `coverage/lcov-report/index.html`.

## Pruebas end-to-end

Cypress ejecuta flujos de usuario contra la aplicación real y sus respuestas MSW:

```sh
npm run dev:e2e
```

En otra terminal, ejecuta:

```sh
npm run cypress:e2e
```

Vite queda disponible en `http://127.0.0.1:4173`. También puedes abrir el runner interactivo con `npm run cypress:open` mientras el servidor esté activo.
