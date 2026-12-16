# 📸 Capturas de pantalla para el documento de entrega

Las instrucciones piden incluir en un documento adicional **capturas de la estructura de la página web en funcionamiento**. Con `npm start` en ejecución, toma estas capturas (pantalla completa del navegador, incluyendo la barra de direcciones):

1. **Inicio** — `http://localhost:5173/` (portada con las 4 tarjetas de resumen).
2. **Usuarios** — `/usuarios` (tarjetas con libros prestados, ISBN y fechas).
3. **Historial de un usuario** — `/usuarios/U01` (tabla con préstamos vigentes y devueltos).
4. **Catálogo – Todos** — `/catalogo` (agrupado por género, con «Mostrando 10 de 12 libros»).
5. **Catálogo – filtro Poesía** — botón *Poesía* activo (7 libros).
6. **Libro sin copias disponibles** — *Rayuela* (2 prestadas, 0 disponibles, usuarios).
7. **Vista móvil** — menú hamburguesa abierto (DevTools → modo dispositivo).
8. **Página 404** — una URL inexistente.
9. **DevTools → Network** — peticiones REST (`/api/usuarios`) y GraphQL (`/graphql`).
10. **Terminal** — `npm run test:coverage` (tabla de cobertura unitaria).
11. **Cypress** — ejecución de las 5 especificaciones en verde y el resumen de cobertura E2E.
12. **Repositorio GitHub** — página principal con el README.
