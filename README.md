# Portfolio · Mar Agramonte

**Web en vivo → [maragramonte.com](https://maragramonte.com/)**

Portfolio personal desarrollado con **React + Vite**.

Incluye selector de tema **Día / Noche**, secciones de *Sobre mí*, *Tecnologías*,
*Proyectos* y *Contacto*.

## Desarrollo

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # generar versión de producción en /dist
npm run preview  # previsualizar la build de producción
```

## Pruebas

```bash
npm run test:e2e:preparar   # una sola vez: descarga el Chrome de pruebas
npm run test:e2e            # 63 pruebas de extremo a extremo sobre la build
```

Conducen un Chrome de verdad sobre el resultado de `vite build` y comprueban el
cambio de idioma, el tema, la navegación, el filtro por tecnología, el menú
del móvil y la accesibilidad (WCAG 2 A y AA con axe-core). En GitHub Actions
se ejecutan en cada pull request y antes de cada despliegue: si fallan, no se
publica nada.

Con `--base` sirven de comprobación del sitio ya publicado:

```bash
npm run test:e2e -- --base https://maragramonte.com/
```

Los detalles están en [tests/e2e/README.md](tests/e2e/README.md).

## Estructura

```
index.html, en/index.html   # el portfolio, una entrada por idioma
casos/dr-agramonte/         # página de caso de Dr. Agramonte (y en/casos/... en inglés)
public/                     # favicon, icono de la web y og.png (previsualización al compartir)
src/
├── App.jsx                 # estructura general del portfolio
├── caso.jsx                # entrada de las páginas de caso
├── tema-inicial.js         # elige el tema antes de pintar; vite.config.js lo pone en cada HTML
├── config.js               # enlace al formulario para pedir el CV (el CV no se publica)
├── i18n.js                 # todos los textos, en español e inglés
├── index.css               # estilos y paletas de color (temas)
├── layout.css              # armazón: columna lateral, barra y menú de móvil
├── caso.css                # estilos de las páginas de caso
├── hooks/useNavegacion.js  # sección activa del menú y progreso de lectura
├── hooks/useTema.js        # tema activo, compartido por todas las páginas
├── data/proyectos.js       # datos de los proyectos
├── data/capacidades.js     # «Qué hago»: tres frases, cada una con su prueba
├── data/casos/             # textos de cada página de caso, en los dos idiomas
├── data/experiencia.js     # puestos de la sección Experiencia
├── data/contacto.js        # canales de contacto (columna lateral + sección)
└── components/             # Sidebar, About, Projects, CasoDrAgramonte...
tests/e2e/                  # pruebas de extremo a extremo con agent-browser
```

## Cómo actualizar el contenido

**El CV:** no está publicado. Quien lo quiere lo pide con el botón de Contacto, que abre un formulario de Google, y se lo mando por correo.
Si algún día se vuelve a publicar, guarda los PDF en `public/` y rellena las rutas
de `src/config.js`; los botones aparecen solos.

**Añadir un proyecto:** copia un bloque de `src/data/proyectos.js`. Los campos
`enlace` (demo), `repo` (código), `decisiones` e `imagen` son opcionales; si no
hay imagen, la tarjeta muestra una portada con las iniciales del proyecto. El
`titulo` puede ser una cadena o `{ es, en }` cuando haya que traducirlo.

**El proyecto destacado:** el que lleva `destacado: true` en `proyectos.js`
ocupa toda la fila de la rejilla. Solo uno.

**«Qué hago»:** las tres frases de encima de Tecnologías están en
`src/data/capacidades.js`. Cada una enlaza a la tarjeta del proyecto que la
demuestra por su `id`, así que si cambia el `id` de un proyecto hay que
cambiarlo también ahí (las pruebas avisan si un enlace se queda colgando).

**El enlace de decisiones** es el tercero de la tarjeta y apunta al documento
donde explico las decisiones técnicas del proyecto (en Dr. Agramonte,
`docs/DECISIONES-TECNICAS.md`; en la farmacia, el apartado del README). Si el
documento se llama de otra forma, cambia el texto del enlace con `decisionesTexto`.

**Añadir una captura:** guárdala en `public/img/` y en `proyectos.js` rellena
el campo `imagen` con una plantilla de cadena:

```js
imagen: `${import.meta.env.BASE_URL}img/nombre.png`,
```
