# Pruebas unitarias

Las pruebas usan Jest, React Testing Library y MSW. MSW intercepta las solicitudes REST y GraphQL para que no dependan de servicios externos.

Ejecuta todas las pruebas y genera el informe de cobertura con:

```sh
npm test -- --coverage
```

Jest exige al menos 50% de cobertura en sentencias, funciones y líneas. El informe HTML queda en `coverage/lcov-report/index.html`.
