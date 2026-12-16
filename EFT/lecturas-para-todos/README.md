# 📚 Lecturas para Todos

Sistema web para la biblioteca **«Lecturas para Todos»**: permite visualizar qué usuarios tienen libros en préstamo (con sus fechas) y consultar el catálogo filtrado por género, indicando cuántas copias están prestadas o disponibles y quién las tiene.

Proyecto de la **Evaluación Final Transversal – Desarrollo Frontend II (PFY2202)**.

> El sistema es de **solo lectura** (no crea, modifica ni elimina datos) y **no tiene login**: se entra directo a la página principal, tal como pide el caso.

---

## 🧰 Tecnologías

| Área | Tecnología |
| --- | --- |
| Interfaz | HTML, JavaScript, CSS, **React 18** (Vite) |
| Estilos | **Tailwind CSS 3** (diseño responsivo, mobile-first) |
| Navegación | **React Router 6** |
| Estado global | **Redux Toolkit + React Redux** |
| Backend (mock) | **Node.js + Express** con datos en memoria |
| Comunicación | **REST** (usuarios y préstamos) y **GraphQL** (géneros y libros) |
| Pruebas unitarias | **Jest + React Testing Library** |
| Pruebas end-to-end | **Cypress** (+ cobertura con Istanbul) |

## ✅ Requisitos previos

- [Node.js](https://nodejs.org/) **20 o superior** (incluye `npm`).
- Git (para clonar el repositorio).

## 🚀 Instalación y ejecución

```bash
# 1. Clonar e instalar dependencias
git clone <URL-DE-TU-REPOSITORIO>
cd lecturas-para-todos
npm install

# 2. Levantar backend mock (puerto 4000) + frontend (puerto 5173) a la vez
npm start
```

Abre **http://localhost:5173** en el navegador.

También puedes levantarlos por separado en dos terminales: `npm run server` y `npm run dev`.

| Comando | Qué hace |
| --- | --- |
| `npm start` | Backend mock + frontend en modo desarrollo |
| `npm run server` | Solo el backend mock (http://localhost:4000) |
| `npm run dev` | Solo el frontend (http://localhost:5173) |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm test` | Pruebas unitarias (Jest + RTL) |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura |
| `npm run e2e` | Levanta todo y ejecuta Cypress en modo consola con cobertura |
| `npm run e2e:open` | Igual, pero abre la interfaz gráfica de Cypress |

## 🗂️ Estructura del proyecto

```
├── server/                 # Backend mock (Express)
│   ├── data.js             #   Datos de ejemplo: 12 usuarios, 55 libros, 6 géneros, 36 préstamos
│   ├── services.js         #   Lógica compartida por REST y GraphQL
│   ├── graphql.js          #   Esquema y resolvers GraphQL
│   ├── app.js              #   Rutas REST + endpoint /graphql
│   └── index.js            #   Arranque del servidor
├── src/                    # Frontend (React)
│   ├── components/         #   Navbar, UsuarioCard, LibroCard, GeneroFilter, tablas, etc.
│   ├── pages/              #   Inicio, Usuarios, Detalle de usuario, Catálogo, 404
│   ├── store/              #   Redux: resumenSlice, usuariosSlice, librosSlice
│   ├── services/           #   Clientes REST (restApi) y GraphQL (graphqlApi)
│   └── utils/              #   Formato de fechas y utilidades
├── test/                   # Utilidades de prueba + prueba de integración front ↔ back
├── cypress/e2e/            # Pruebas end-to-end
├── docs/                   # Guion del video y lista de capturas
└── vite.config.mjs · tailwind.config.js · jest.config.cjs · cypress.config.js
```

## 🔌 Backend mock

El backend es un **mock**: datos de ejemplo en memoria, sin base de datos. Para simular una red real responde con ~250 ms de latencia (configurable con la variable `MOCK_DELAY_MS`).

### REST — `http://localhost:4000/api`

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/resumen` | Totales: usuarios, libros, copias prestadas y disponibles |
| GET | `/api/usuarios` | Usuarios con sus **préstamos vigentes** (título, autor, ISBN, fechas) |
| GET | `/api/usuarios/:id` | Historial completo de préstamos de un usuario (404 si no existe) |

### GraphQL — `POST http://localhost:4000/graphql`

```graphql
query { generos { nombre totalLibros } }

query {
  libros(genero: "Novela", limite: 10) {
    titulo autor isbn genero
    copiasTotales copiasPrestadas copiasDisponibles
    prestamosActivos { fechaPrestamo fechaDevolucion usuario { nombre correo } }
  }
}
```

- Sin `genero` devuelve todos los géneros.
- **El servidor nunca entrega más de 10 libros por género**, aunque se pida un `limite` mayor.

> Los ISBN de los datos de ejemplo son ficticios (con dígito verificador ISBN-13 válido).

## 📋 Requerimientos del caso → dónde están resueltos

| Requerimiento | Implementación |
| --- | --- |
| Ver usuarios y libros prestados (título, autor, ISBN, fechas de préstamo y devolución) | Página **Usuarios** (`UsuariosPage`, `UsuarioCard`) y **historial** por usuario (`UsuarioDetallePage`, `PrestamosTable`) — REST |
| Filtrar libros por género, máx. 10 por género | Página **Catálogo** (`CatalogoPage`, `GeneroFilter`) — GraphQL; tope aplicado en el backend y mostrado como «Mostrando 10 de 12 libros» |
| Copias prestadas y disponibles por libro | `LibroCard` (totales / prestadas / disponibles + barra de disponibilidad) |
| Detalles del libro (título, autor, ISBN) | `LibroCard` |
| Usuarios que tienen copias actualmente prestadas | Sección «Prestado a» de `LibroCard`, con fechas |
| Sin login, solo lectura | La ruta `/` es la portada; solo existen peticiones `GET` y consultas `query` |
| React Router y Redux | `src/App.jsx` (rutas anidadas con `Layout`) y `src/store/` (3 slices con `createAsyncThunk`) |
| Tailwind CSS responsivo | Menú con botón hamburguesa en móvil, grillas 1/2/3 columnas, tabla con scroll horizontal |
| REST y GraphQL con backend mock | `src/services/restApi.js`, `src/services/graphqlApi.js` y `server/` |

## 🧪 Pruebas

### Unitarias — Jest + React Testing Library

```bash
npm run test:coverage
```

- Cubren utilidades, servicios REST/GraphQL, slices de Redux (incluyendo condiciones de carrera), todos los componentes, todas las páginas, el enrutado de `App` y el backend mock (supertest).
- Incluyen una **prueba de integración** (`test/integration.test.jsx`) donde el frontend real consume el backend real, sin mocks de servicios.
- Resultado de la última ejecución: **93 pruebas aprobadas, 100 % de cobertura** (sentencias, ramas, funciones y líneas). Umbral configurado: 70 %.
- El reporte HTML queda en `coverage-unit/index.html`.

### End-to-end — Cypress

```bash
npm run e2e        # modo consola (headless)
npm run e2e:open   # interfaz gráfica de Cypress
```

Cinco especificaciones en `cypress/e2e/` que recorren la aplicación real contra el backend mock:

| Archivo | Qué valida |
| --- | --- |
| `navegacion.cy.js` | Acceso sin login, resumen por REST, navegación con React Router, rutas activas, 404 |
| `usuarios.cy.js` | Lista de 12 usuarios, préstamos con ISBN y fechas, historial, usuario inexistente |
| `catalogo.cy.js` | Filtro por los 6 géneros, tope de 10 libros por género, copias prestadas/disponibles, usuarios por libro, consulta GraphQL con el género elegido |
| `errores.cy.js` | Errores simulados de REST y GraphQL y recuperación con «Reintentar» |
| `responsive.cy.js` | Menú móvil (hamburguesa) y vista de escritorio con Tailwind |

**Cobertura E2E:** el comando `npm run e2e` levanta el frontend instrumentado con Istanbul (`VITE_COVERAGE=true`). Al terminar, el reporte queda en `coverage-e2e/index.html` y se imprime en consola; para verificar el umbral del 50 % ejecuta `npm run coverage:e2e:check`.

## 🧠 Decisiones de diseño

- **REST para usuarios/préstamos y GraphQL para el catálogo:** el catálogo necesita datos anidados (libro → usuarios que lo tienen), donde GraphQL evita sobre-pedir información; el resto son recursos simples, ideales para REST.
- **Una sola lógica de negocio** (`server/services.js`) alimenta ambas APIs, por lo que los números coinciden en todas las vistas.
- **Redux Toolkit** con estados `idle / loading / succeeded / failed`; el catálogo descarta respuestas obsoletas si el usuario cambia de filtro rápidamente.
- **Accesibilidad:** HTML semántico, `aria-pressed` en filtros, `role="status"` / `role="alert"` en carga y errores, tabla con encabezados `scope`.
- **Fechas** formateadas sin `Date` para evitar errores por zona horaria.

## 👤 Autoría

Proyecto desarrollado para la asignatura **Desarrollo Frontend II (PFY2202)** — Duoc UC.
