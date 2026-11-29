# Horizonte Viajes — Semana 6

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Jest](https://img.shields.io/badge/Jest-30-C21325?logo=jest)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql)
![Apollo Client](https://img.shields.io/badge/Apollo_Client-4-311C87)
![Tests](https://img.shields.io/badge/Tests-158%2F158-brightgreen)
![Coverage](https://img.shields.io/badge/Coverage-94.53%25-brightgreen)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen)

## 1. Información del proyecto

| Información | Detalle |
|---|---|
| Proyecto | Horizonte Viajes |
| Institución | Duoc UC |
| Asignatura | Desarrollo Frontend II |
| Código | PFY2202 |
| Semana | 6 |
| Actividad | Desarrollando y ejecutando pruebas unitarias |
| Estudiante | Pedro Breit |
| Modalidad | Individual |
| Fecha | 29 de noviembre de 2026 |

## 2. Descripción del proyecto

Horizonte Viajes es una aplicación web orientada a la exploración de destinos turísticos de Latinoamérica, desarrollada mediante React y Vite.

La plataforma permite consultar destinos, experiencias turísticas, vuelos y alojamientos utilizando servicios REST y GraphQL simulados mediante Mock Service Worker.

Durante Semana 6 se continúa el desarrollo realizado en Semana 5, incorporando pruebas unitarias, pruebas de integración y análisis de cobertura de código mediante Jest y React Testing Library.

También se implementan las mejoras relacionadas con la retroalimentación docente de la entrega anterior.

## 3. Resumen de resultados

| Indicador | Resultado |
|---|---:|
| Pruebas automatizadas | 158 |
| Pruebas aprobadas | 158 |
| Pruebas fallidas | 0 |
| Conjuntos de pruebas | 12 |
| Tasa de aprobación | 100% |
| Cobertura de instrucciones | 93,82% |
| Cobertura de ramas | 88,00% |
| Cobertura de funciones | 96,70% |
| Cobertura de líneas | 94,53% |
| Advertencias Oxlint | 0 |
| Errores Oxlint | 0 |
| Archivos analizados | 36 |
| Módulos compilados | 707 |
| Evidencias visuales | 13 |
| Registros técnicos | 3 |

## 4. Objetivos de Semana 6

- Configurar Jest como entorno de pruebas automatizadas.
- Implementar React Testing Library.
- Desarrollar pruebas unitarias de componentes frontend.
- Evaluar eventos, propiedades y estados de React.
- Verificar la navegación mediante React Router.
- Simular respuestas de servicios REST.
- Evaluar consultas GraphQL mediante Apollo Client.
- Verificar estados de carga, errores y reintentos.
- Generar reportes de cobertura de código.
- Corregir la retroalimentación docente de Semana 5.
- Validar el diseño responsivo de la aplicación.

## 5. Corrección del feedback de Semana 5

Durante la evaluación anterior se identificó una oportunidad de mejora relacionada con la disponibilidad de alojamientos.

La aplicación presentaba correctamente los precios y la cantidad de habitaciones disponibles, pero no incorporaba las fechas o períodos de disponibilidad.

### 5.1. Solución implementada

Se incorporaron dos propiedades a los datos simulados de hoteles:

~~~javascript
fechaInicioDisponible: '2027-01-15',
fechaFinDisponible: '2027-01-25',
~~~

Posteriormente, ambas propiedades se incorporaron a las consultas GraphQL y a las tarjetas de alojamientos.

### 5.2. Archivos modificados

| Archivo | Modificación |
|---|---|
| src/mocks/viajes.js | Incorporación de fechas de disponibilidad |
| src/components/ViajesDestino.jsx | Consulta GraphQL y visualización de fechas |
| src/components/ViajesDestino.css | Estilos y adaptación responsiva |

### 5.3. Períodos de disponibilidad

| Alojamiento | Desde | Hasta |
|---|---|---|
| Hotel Desierto Andino | 15/01/2027 | 25/01/2027 |
| Hotel Valle Imperial | 10/02/2027 | 20/02/2027 |
| Hotel Costa Carioca | 20/02/2027 | 28/02/2027 |
| Hotel Buenos Aires Centro | 05/03/2027 | 15/03/2027 |
| Hotel Cartagena Colonial | 18/03/2027 | 28/03/2027 |
| Hotel Riviera Maya | 12/04/2027 | 22/04/2027 |

Las fechas corresponden a datos simulados con fines académicos y mantienen coherencia con los vuelos registrados.

### 5.4. Validación de la corrección

Se desarrollaron pruebas automatizadas para comprobar:

- Existencia de fechas de inicio y término.
- Formato ISO de las fechas.
- Coherencia cronológica de los períodos.
- Correspondencia entre vuelos y alojamientos.
- Visualización de las fechas mediante GraphQL.
- Uso de etiquetas HTML semánticas.
- Manejo de fechas no disponibles.
- Información correspondiente a distintos destinos.

### 5.5. Resultado visual

![Disponibilidad de alojamientos](evidencias/06-hoteles-disponibilidad.png)

## 6. Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| React 19 | Desarrollo de interfaces |
| Vite 8 | Desarrollo y compilación |
| JavaScript ES6+ | Lógica de programación |
| CSS3 | Diseño visual y responsivo |
| React Router | Navegación y rutas dinámicas |
| REST API | Consulta de destinos |
| GraphQL | Consulta de vuelos y alojamientos |
| Apollo Client 4 | Gestión de consultas GraphQL |
| Mock Service Worker | Simulación de servicios |
| Jest 30 | Ejecución de pruebas automatizadas |
| React Testing Library | Evaluación de componentes |
| User Event | Simulación de interacciones |
| Jest DOM | Validaciones sobre el DOM |
| JSDOM | Simulación del navegador |
| Babel | Transformación de JavaScript y JSX |
| Oxlint | Análisis estático |
| Git | Control de versiones |
| GitHub | Repositorio de código |
| GitHub Pages | Publicación web |

## 7. Funcionalidades principales

### Página de inicio

- Carrusel de destinos destacados.
- Navegación manual y automática.
- Indicadores de selección.
- Pausa mediante interacción del usuario.
- Preferencias de movimiento reducido.

### Catálogo de destinos

- Consulta REST de destinos turísticos.
- Búsqueda por nombre, país o actividad.
- Filtrado por país.
- Ordenamiento alfabético.
- Gestión de destinos favoritos.
- Persistencia mediante localStorage.
- Limpieza de filtros.
- Estados de carga, errores y reintentos.

### Detalle de destino

- Navegación mediante rutas dinámicas.
- Consulta REST por identificador.
- Información turística.
- Galería de experiencias.
- Consulta GraphQL de vuelos.
- Consulta GraphQL de alojamientos.
- Precios en pesos chilenos.
- Disponibilidad de asientos y habitaciones.
- Fechas de vuelos.
- Períodos de disponibilidad de alojamientos.

### Navegación

- Página de inicio.
- Catálogo de destinos.
- Detalle dinámico.
- Página 404 personalizada.
- Encabezado y pie de página compartidos.

## 8. Arquitectura del proyecto

La aplicación utiliza una arquitectura modular basada en componentes React.

~~~mermaid
flowchart TD
    A[Usuario] --> B[Interfaz React]
    B --> C[React Router]
    C --> D[Catalogo]
    C --> E[Detalle de destino]
    D --> F[Servicio REST]
    E --> F
    E --> G[Apollo Client]
    G --> H[Consultas GraphQL]
    F --> I[Mock Service Worker]
    H --> I
    I --> J[Datos simulados]
~~~

Los componentes de presentación se encuentran separados de los servicios, datos simulados y archivos de pruebas.

## 9. Estructura del proyecto

~~~text
Semana 6/
|
|-- public/
|   |-- favicon.svg
|   |-- mockServiceWorker.js
|
|-- scripts/
|   |-- optimizar-imagenes.mjs
|
|-- src/
|   |-- assets/
|   |   |-- images/
|   |
|   |-- components/
|   |   |-- CarruselHero.jsx
|   |   |-- CarruselHero.css
|   |   |-- DestinoCard.jsx
|   |   |-- IconoFlecha.jsx
|   |   |-- IconoFlecha.css
|   |   |-- IconoHorizonte.jsx
|   |   |-- ViajesDestino.jsx
|   |   |-- ViajesDestino.css
|   |
|   |-- mocks/
|   |   |-- browser.js
|   |   |-- handlers.js
|   |   |-- graphqlHandlers.js
|   |   |-- viajes.js
|   |
|   |-- pages/
|   |   |-- Inicio.jsx
|   |   |-- Inicio.css
|   |   |-- Destinos.jsx
|   |   |-- Destinos.css
|   |   |-- DetalleDestino.jsx
|   |   |-- DetalleDestino.css
|   |
|   |-- services/
|   |   |-- apolloClient.js
|   |   |-- destinosService.js
|   |
|   |-- tests/
|   |   |-- __mocks__/
|   |   |   |-- fileMock.cjs
|   |   |   |-- styleMock.cjs
|   |   |
|   |   |-- App.test.jsx
|   |   |-- CarruselHero.test.jsx
|   |   |-- DestinoCard.test.jsx
|   |   |-- Destinos.test.jsx
|   |   |-- DetalleDestino.test.jsx
|   |   |-- IconoFlecha.test.jsx
|   |   |-- IconoHorizonte.test.jsx
|   |   |-- ViajesDestino.test.jsx
|   |   |-- apolloClient.test.js
|   |   |-- destinosService.test.js
|   |   |-- entorno.test.jsx
|   |   |-- viajes.test.js
|   |   |-- setupTests.js
|   |   |-- viteEnvTransform.cjs
|   |
|   |-- App.jsx
|   |-- index.css
|   |-- main.jsx
|
|-- evidencias/
|-- .gitignore
|-- .oxlintrc.json
|-- index.html
|-- jest.config.cjs
|-- vite.config.js
|-- package.json
|-- package-lock.json
|-- README.md
~~~

Las carpetas node_modules, dist y coverage se generan localmente y se encuentran excluidas del control de versiones.

## 10. Instalación y ejecución

### Clonar el repositorio

~~~bash
git clone https://github.com/PedroBreit/DUOC-DFII003.git
~~~

### Ingresar al proyecto

~~~bash
cd DUOC-DFII003
cd "Semana 6"
~~~

### Instalar dependencias

~~~bash
npm ci
~~~

### Iniciar el servidor

~~~bash
npm run dev
~~~

Dirección local:

http://localhost:5173/DUOC-DFII003/semana-06/

## 11. Servicios REST

La aplicación utiliza servicios REST simulados para consultar los destinos turísticos.

| Método | Endpoint relativo | Descripción |
|---|---|---|
| GET | /api/destinos | Listado de destinos |
| GET | /api/destinos/:id | Detalle de destino |

Las rutas utilizan la URL base configurada en Vite.

El servicio incorpora manejo de errores HTTP, procesamiento de respuestas JSON y cancelación de solicitudes mediante AbortController.

## 12. Servicios GraphQL

Las consultas GraphQL permiten obtener vuelos y alojamientos asociados a un destino.

### Consulta de vuelos

~~~graphql
query GetFlightsByDestination($destinoId: Int!) {
  vuelos(destinoId: $destinoId) {
    id
    aerolinea
    origen
    destino
    fecha
    precio
    disponibles
  }
}
~~~

### Consulta de alojamientos

~~~graphql
query GetHotelsByDestination($destinoId: Int!) {
  hoteles(destinoId: $destinoId) {
    id
    nombre
    ubicacion
    precioNoche
    habitacionesDisponibles
    fechaInicioDisponible
    fechaFinDisponible
  }
}
~~~

Las consultas son gestionadas mediante Apollo Client y sus respuestas son simuladas mediante Mock Service Worker en la aplicación.

## 13. Configuración del entorno de pruebas

Se utiliza Jest para ejecutar pruebas automatizadas y React Testing Library para verificar los componentes desde la perspectiva del usuario.

El entorno incorpora:

- JSDOM para simular el navegador.
- Babel para transformar JavaScript y JSX.
- Mocks de imágenes y archivos CSS.
- Uso de localStorage en el entorno simulado.
- Simulación de matchMedia.
- Simulación de eventos del usuario.
- Temporizadores simulados.
- MemoryRouter para pruebas de navegación.
- MockedProvider para consultas GraphQL.
- Simulación de respuestas HTTP mediante fetch.
- Transformador de import.meta.env.BASE_URL.

La configuración de Jest se mantiene independiente del entorno de desarrollo de Vite.

## 14. Estrategia de pruebas

### 14.1. Pruebas unitarias

Permiten verificar componentes, propiedades, funciones y comportamientos individuales.

Se evalúan:

- Renderizado de componentes.
- Valores predeterminados.
- Eventos del usuario.
- Estados internos.
- Accesibilidad.
- Integridad de datos.
- Escenarios alternativos.
- Manejo de valores inválidos.

### 14.2. Pruebas de integración

Permiten verificar la interacción entre componentes y dependencias controladas.

Se evalúan:

- Catálogo y tarjetas de destinos.
- Búsqueda, filtros y favoritos.
- Navegación mediante React Router.
- Servicios REST.
- Consultas GraphQL.
- Estados de carga.
- Respuestas exitosas.
- Estados vacíos.
- Errores y reintentos.

### 14.3. Simulación de dependencias

Se utilizan las siguientes herramientas:

- jest.fn()
- jest.mock()
- Fake Timers
- MockedProvider
- MemoryRouter
- fetch simulado

Las pruebas no requieren una conexión con servicios comerciales externos.

### 14.4. Ejemplo de prueba unitaria

~~~jsx
test('Muestra el nombre del destino', () => {
  renderizarDestino();

  expect(
    screen.getByRole('heading', {
      name: 'San Pedro de Atacama',
    })
  ).toBeInTheDocument();
});
~~~

### 14.5. Ejemplo de validación de disponibilidad

~~~javascript
test('Todos los hoteles tienen fecha de inicio y termino', () => {
  hoteles.forEach((hotel) => {
    expect(
      hotel.fechaInicioDisponible
    ).toBeDefined();

    expect(
      hotel.fechaFinDisponible
    ).toBeDefined();
  });
});
~~~

## 15. Matriz de pruebas automatizadas

| Archivo de pruebas | Casos | Aprobados | Fallidos |
|---|---:|---:|---:|
| entorno.test.jsx | 5 | 5 | 0 |
| DestinoCard.test.jsx | 10 | 10 | 0 |
| CarruselHero.test.jsx | 10 | 10 | 0 |
| viajes.test.js | 15 | 15 | 0 |
| Destinos.test.jsx | 20 | 20 | 0 |
| DetalleDestino.test.jsx | 12 | 12 | 0 |
| App.test.jsx | 7 | 7 | 0 |
| destinosService.test.js | 15 | 15 | 0 |
| ViajesDestino.test.jsx | 30 | 30 | 0 |
| IconoFlecha.test.jsx | 11 | 11 | 0 |
| IconoHorizonte.test.jsx | 18 | 18 | 0 |
| apolloClient.test.js | 5 | 5 | 0 |
| **TOTAL** | **158** | **158** | **0** |

## 16. Ejecución de pruebas

### Ejecutar todas las pruebas

~~~bash
npm test
~~~

### Ejecutar pruebas en formato resumido

~~~bash
npm test -- --verbose=false
~~~

### Ejecutar pruebas de un componente

~~~bash
npm test -- DestinoCard.test.jsx
~~~

### Ejecutar pruebas REST

~~~bash
npm test -- destinosService.test.js
~~~

### Ejecutar pruebas GraphQL

~~~bash
npm test -- ViajesDestino.test.jsx
~~~

### Activar modo de observación

~~~bash
npm run test:watch
~~~

### Generar cobertura

~~~bash
npm run test:coverage
~~~

## 17. Resultados de las pruebas

Ejecución realizada el 29 de noviembre de 2026.

~~~text
Test Suites: 12 passed, 12 total
Tests:       158 passed, 158 total
Snapshots:   0 total
Time:        8.033 s
Ran all test suites.
~~~

Todas las pruebas fueron aprobadas correctamente.

![Resultado de Jest](evidencias/10-pruebas-jest.png)

## 18. Cobertura de código

### 18.1. Resultados globales

| Indicador | Cobertura | Elementos cubiertos |
|---|---:|---:|
| Statements | 93,82% | 228/243 |
| Branches | 88,00% | 176/200 |
| Functions | 96,70% | 88/91 |
| Lines | 94,53% | 225/238 |

### 18.2. Cobertura por archivo

| Archivo | Statements | Branches | Functions | Lines |
|---|---:|---:|---:|---:|
| App.jsx | 100% | 100% | 100% | 100% |
| CarruselHero.jsx | 91,89% | 85,71% | 90,47% | 91,89% |
| DestinoCard.jsx | 100% | 100% | 100% | 100% |
| IconoFlecha.jsx | 100% | 100% | 100% | 100% |
| IconoHorizonte.jsx | 100% | 100% | 100% | 100% |
| ViajesDestino.jsx | 91,48% | 92,18% | 100% | 91,48% |
| viajes.js | 100% | 100% | 100% | 100% |
| Destinos.jsx | 96% | 89,58% | 100% | 98,59% |
| DetalleDestino.jsx | 90% | 71,42% | 90% | 89,79% |
| Inicio.jsx | 100% | 100% | 100% | 100% |
| apolloClient.js | 100% | 100% | 100% | 100% |
| destinosService.js | 100% | 100% | 100% | 100% |
| **TOTAL** | **93,82%** | **88%** | **96,70%** | **94,53%** |

### 18.3. Evolución de las pruebas

| Etapa | Pruebas acumuladas |
|---|---:|
| Configuración del entorno | 5 |
| Componentes y datos simulados | 40 |
| Catálogo, detalle y navegación | 79 |
| Servicios REST y GraphQL | 124 |
| Optimización final | 158 |

### 18.4. Evolución de cobertura

| Indicador | Cobertura inicial | Cobertura final |
|---|---:|---:|
| Statements | 93% | 93,82% |
| Branches | 85% | 88% |
| Functions | 96,70% | 96,70% |
| Lines | 93,69% | 94,53% |

### 18.5. Reporte visual

![Reporte de cobertura](evidencias/11-coverage.png)

### 18.6. Generación del reporte

~~~bash
npm run test:coverage
~~~

El reporte HTML se genera en:

~~~text
coverage/index.html
~~~

Para abrirlo en Windows:

~~~powershell
Start-Process ".\coverage\index.html"
~~~

La cobertura corresponde a los archivos incluidos en collectCoverageFrom de Jest y no representa una validación exhaustiva de todos los escenarios de la aplicación.

## 19. Calidad de código y compilación

### Análisis estático

~~~bash
npm run lint
~~~

Resultado:

~~~text
Found 0 warnings and 0 errors.
Finished on 36 files with 104 rules.
~~~

### Compilación de producción

~~~bash
npm run build
~~~

Resultado:

~~~text
707 modules transformed.
Built in 257ms.
~~~

### Previsualización

~~~bash
npm run preview
~~~

![Validación de lint y build](evidencias/12-lint-build.png)

## 20. Diseño responsivo

La aplicación incorpora estilos adaptativos para diferentes tamaños de pantalla.

Se realizó una validación visual de escritorio y una validación móvil mediante la emulación de iPhone 16, con resolución de 393 x 852 píxeles.

Las evidencias muestran la adaptación de:

- Encabezado y navegación.
- Carrusel de destinos.
- Catálogo.
- Campos de búsqueda.
- Filtros y ordenamiento.
- Tarjetas de destinos.
- Tarjetas de alojamientos.
- Fechas de disponibilidad.
- Precios y cantidad de habitaciones.

La validación móvil responde a la recomendación adicional realizada por el docente durante Semana 5.

## 21. Evidencias de funcionamiento y pruebas

### 21.1. Página de inicio

Carrusel principal, navegación y presentación de servicios turísticos.

![Inicio](evidencias/01-inicio.png)

### 21.2. Catálogo de destinos REST

Visualización de los destinos obtenidos mediante el servicio REST simulado.

![Catalogo](evidencias/02-catalogo.png)

### 21.3. Filtrado de destinos

Aplicación del filtro por país, mostrando únicamente los destinos correspondientes a Chile.

![Filtros](evidencias/03-filtros.png)

### 21.4. Detalle de destino

Información turística y experiencias de San Pedro de Atacama.

![Detalle](evidencias/04-detalle.png)

### 21.5. Consulta GraphQL de vuelos

Visualización de aerolínea, origen, destino, fecha, precio y asientos disponibles.

![Vuelos](evidencias/05-vuelos-graphql.png)

### 21.6. Corrección del feedback de Semana 5

Visualización del período de disponibilidad del Hotel Desierto Andino, incluyendo precio por noche y habitaciones disponibles.

![Disponibilidad](evidencias/06-hoteles-disponibilidad.png)

### 21.7. Diseño responsivo

Validación visual mediante la emulación de iPhone 16, con resolución de 393 x 852 píxeles.

| Inicio | Catálogo | Alojamientos |
|---|---|---|
| ![Inicio](evidencias/07-inicio-mobile.png) | ![Catalogo](evidencias/08-catalogo-mobile.png) | ![Hoteles](evidencias/09-hoteles-mobile.png) |

### 21.8. Ejecución de pruebas automatizadas

Se ejecutaron 158 pruebas automatizadas distribuidas en 12 conjuntos de pruebas.

Todas las pruebas fueron aprobadas.

![Jest](evidencias/10-pruebas-jest.png)

### 21.9. Cobertura de código

| Indicador | Resultado |
|---|---:|
| Statements | 93,82% |
| Branches | 88,00% |
| Functions | 96,70% |
| Lines | 94,53% |

![Cobertura](evidencias/11-coverage.png)

### 21.10. Calidad de código y compilación

Análisis estático sin errores ni advertencias y compilación exitosa de producción.

![Lint y Build](evidencias/12-lint-build.png)

### 21.11. Pruebas GraphQL

Validación automatizada de vuelos, alojamientos, fechas de disponibilidad, estados de carga, errores y reintentos.

Resultado: 30 pruebas aprobadas de 30 ejecutadas.

![GraphQL](evidencias/13-pruebas-graphql.png)

### 21.12. Registros técnicos

- [Resultados de pruebas](evidencias/resultado-pruebas.txt)
- [Análisis estático](evidencias/resultado-lint.txt)
- [Compilación](evidencias/resultado-build.txt)

## 22. Publicación del proyecto

### Repositorio GitHub

https://github.com/PedroBreit/DUOC-DFII003

### Código fuente de Semana 6

https://github.com/PedroBreit/DUOC-DFII003/tree/main/Semana%206

### URL de GitHub Pages

https://pedrobreit.github.io/DUOC-DFII003/semana-06/

La disponibilidad de la aplicación publicada debe verificarse después del despliegue.

### Comandos de publicación

~~~bash
npm run build
npm run deploy
~~~

La configuración utiliza una ruta independiente para Semana 6, conservando las publicaciones correspondientes a las semanas anteriores.

## 23. Análisis y limitaciones

Los resultados obtenidos demuestran que los escenarios incluidos en las pruebas automatizadas fueron ejecutados satisfactoriamente.

La cobertura de código superó el objetivo inicial de desarrollo del 80%, alcanzando un 94,53% de líneas y un 88% de ramas condicionales.

Las pruebas permitieron verificar componentes, navegación, estados, eventos, respuestas REST y consultas GraphQL simuladas.

También permitieron comprobar la incorporación de las fechas de disponibilidad solicitadas durante Semana 5.

### Limitaciones

- Los servicios utilizan datos simulados con fines académicos.
- No existe conexión con sistemas comerciales de reservas.
- No se implementan pagos ni reservas reales.
- Las pruebas REST utilizan respuestas fetch simuladas.
- Las pruebas GraphQL utilizan MockedProvider.
- La configuración de Apollo Client se prueba mediante constructores simulados.
- Las pruebas automatizadas no cubren exhaustivamente la integración real con MSW.
- La validación móvil se realizó mediante emulación del navegador.
- Existen ramas y escenarios adicionales que podrían evaluarse en futuras iteraciones.

## 24. Conclusión

Durante Semana 6 se implementó un entorno de pruebas automatizadas mediante Jest y React Testing Library, continuando el desarrollo realizado en la semana anterior.

Se desarrollaron 158 casos de prueba distribuidos en 12 conjuntos, obteniendo un 100% de aprobación y una cobertura global de líneas del 94,53%.

Las pruebas permitieron verificar el funcionamiento de los principales componentes React, la navegación, la gestión de estados, los servicios REST y las consultas GraphQL bajo escenarios controlados.

Asimismo, se incorporaron períodos de disponibilidad de alojamientos, atendiendo directamente la observación realizada por el docente durante Semana 5.

El proyecto incorpora evidencias de funcionamiento en escritorio y formato móvil, además de registros técnicos de pruebas, cobertura, análisis estático y compilación.

La aplicación de pruebas automatizadas contribuye a mejorar la calidad del desarrollo frontend, facilitar el mantenimiento y reducir el riesgo de regresiones.

## 25. Referencias

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Jest](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/)
- [React Router](https://reactrouter.com/)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [GraphQL](https://graphql.org/)
- [Mock Service Worker](https://mswjs.io/)
- [Babel](https://babeljs.io/)
- [GitHub Pages](https://pages.github.com/)

---

**Horizonte Viajes**

*Nuevos lugares. Nuevas historias.*

Desarrollo Frontend II — Duoc UC

Proyecto académico — Semana 6 — 2026
