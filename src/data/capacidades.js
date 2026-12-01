// Lo que hago, en tres frases, cada una con el sitio donde se puede comprobar.
// Va encima de la lista de tecnologías porque la lista dice qué conozco y esto
// dice para qué lo uso. Sin la prueba al lado, sería una frase más de CV.
//
// Cada entrada de `pruebas` es una de dos cosas:
//   { proyecto: "id" }               lleva a la tarjeta de ese proyecto. El
//                                    nombre sale de proyectos.js, así que no
//                                    hay que escribirlo dos veces.
//   { seccion: "id", texto: {...} }  lleva a otra sección de la página.
//
// Las cifras salen de las tarjetas de proyectos.js: si cambian allí, cambian aquí.

export const capacidades = [
  {
    titulo: { es: "Construyo backends", en: "I build backends" },
    texto: {
      es: "APIs REST en Java y Spring Boot sobre PostgreSQL, con JWT, migraciones con Flyway y límites de uso.",
      en: "REST APIs in Java and Spring Boot on PostgreSQL, with JWT, Flyway migrations and rate limits.",
    },
    pruebas: [{ proyecto: "dr-agramonte" }, { proyecto: "photo-palette" }],
  },
  {
    titulo: { es: "Pruebo lo que construyo", en: "I test what I build" },
    texto: {
      es: "Unitarias, de integración contra un PostgreSQL real con Testcontainers y de extremo a extremo en un navegador de verdad.",
      en: "Unit tests, integration tests against a real PostgreSQL with Testcontainers, and end-to-end tests in a real browser.",
    },
    pruebas: [{ proyecto: "dr-agramonte" }, { proyecto: "portfolio" }],
  },
  {
    titulo: { es: "Automatizo lo repetitivo", en: "I automate the repetitive" },
    texto: {
      es: "Scripts de Python que generan, importan y comprueban: 143 páginas de la farmacia salen de dos JSON.",
      en: "Python scripts that generate, import and check: 143 of the pharmacy's pages come from two JSON files.",
    },
    pruebas: [
      { proyecto: "farmacia-agramonte" },
      { seccion: "experiencia", texto: { es: "Prácticas en Marlink", en: "Marlink internship" } },
    ],
  },
]
