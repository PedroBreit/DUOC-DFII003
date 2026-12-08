# FitTrack — Semana 8 · Desarrollo Frontend II (PFY2202)

**Evaluación sumativa, forma B.** Aplicación React para explorar entrenamientos, consultar detalles y registrar rutinas completadas.

## Instalación y ejecución

Requiere Node.js 20.19+ (recomendado Node 22), npm y un navegador compatible con Cypress.

```bash
npm install
npx msw init public --save
npm run dev
```

Abre `http://127.0.0.1:5173` (MSW simula el backend en el navegador durante desarrollo).

> Si el archivo `public/mockServiceWorker.js` ya existe, no hace falta ejecutar `npx msw init`.

## Tecnologías y arquitectura

- **React + React Router:** componentes, filtros, rutas de detalle `/entrenamientos/:id`.
- **API REST mock:** `GET /api/entrenamientos` entrega título, duración, categoría y nivel de seis rutinas.
- **API GraphQL mock:** `POST /graphql`, operación `ObtenerEntrenamiento`, entrega calorías y ejercicios con repeticiones.
- **MSW:** intercepta ambas APIs en navegador y durante tests de Jest; no hay backend real ni servicios externos.
- **Estado y persistencia:** seguimiento de entrenamientos completados con React `useState` y `localStorage`.
- **Jest + React Testing Library:** pruebas unitarias e integradas, con errores HTTP/GraphQL, filtros, búsqueda, rutas y progreso.
- **Cypress:** cinco escenarios E2E que simulan interacciones reales.
- **ESLint:** reglas de calidad para JavaScript, hooks y componentes React.

## Evidencias ejecutables

```bash
npm test
npm run test:coverage
npm run lint
npm run build
```

Para las pruebas E2E, dejar `npm run dev` funcionando en una terminal y ejecutar en otra:

```bash
npm run e2e
```

## Criterios de evaluación

| Criterio | Evidencia |
|---|---|
| Frontend funcional (20 pts) | Catálogo, filtros, detalles, progreso persistente, estados vacíos y errores |
| Jest (10 pts) | `jest.config.cjs`, `src/tests` y `npm test` |
| React Testing Library (10 pts) | Pruebas de renderizado, navegación, filtros y botones |
| Cobertura (25 pts) | `npm run test:coverage` exige **90%** en Stmts, Funcs y Lines |
| Cypress (10 pts) | `cypress.config.cjs` y `npm run e2e` |
| 4 pruebas E2E (25 pts) | `cypress/e2e/fitness.cy.js` contiene **5 escenarios** |

**Importante:** la cobertura sólo puede acreditarse ejecutando `npm run test:coverage` y revisando el reporte real. No se afirma un porcentaje no verificado.

## Entrega

Instrucciones indican repositorio `fitness-nombre-apellido-siglaCurso`. Como esta carpeta forma parte del historial `DUOC-DFII003`, es conveniente compartir la URL de esta carpeta y, si el docente exige el nombre literal, crear además el repositorio `fitness-pedro-breit-PFY2202`.

## Nota sobre la ejecución

Este paquete es código fuente listo para instalar, pero la ejecución de Jest, ESLint y Cypress aún debe verificarse en un entorno con acceso a npm. El mínimo requerido por instrucciones es 70% en Stmts/Funcs/Lines y el nivel máximo de la rúbrica exige 90%.


## GitHub Pages

[Acceder a FitTrack](https://pedrobreit.github.io/DUOC-DFII003/semana-08/)

