# Informe de pruebas unitarias

## Objetivo

Verificar el comportamiento de los componentes y flujos principales de la aplicación de viajes, incluyendo las respuestas de sus integraciones REST y GraphQL sin depender de un backend externo.

## Herramientas utilizadas

- **Jest** para ejecutar las pruebas y medir la cobertura.
- **React Testing Library** para probar componentes e interacciones desde la perspectiva del usuario.
- **MSW** para simular las respuestas HTTP y GraphQL.

## Ejecución

```sh
npm test -- --coverage
```

## Resultados

- Suites aprobadas: **4 de 4**.
- Pruebas aprobadas: **29 de 29**.
- Sentencias: **87,50%**.
- Funciones: **93,65%**.
- Líneas: **90,95%**.

Los tres indicadores requeridos superan el mínimo de 50% establecido en las instrucciones. La cobertura de ramas fue de **79,51%**.

## Casos cubiertos

- Renderizado y estados de componentes.
- Navegación, búsqueda y filtros de destinos.
- Errores HTTP y reintento de solicitudes.
- Carga de destinos por REST y opciones de viaje por GraphQL.
- Formateo de precios, pluralización y mensajes de error.
- Caché, solicitudes concurrentes y fallos del cliente HTTP.

## Evidencia

**Ejecución y cobertura global**

![Ejecución y cobertura global](./captura-01-ejecucion-cobertura.png)

**Detalle de cobertura y pruebas aprobadas**

![Detalle de cobertura y pruebas aprobadas](./captura-02-resumen-pruebas.png)
