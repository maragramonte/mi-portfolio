// Lo que tiene que ser cierto nada más abrir la página. Si algo de aquí falla,
// el resto de la suite no dice nada útil.
import { abrir, erroresDePagina, esperarAplicacion, esperarCarga, evaluar, limpiarAlmacenamiento, mensajesDeConsola, olvidarPeticiones, peticiones, recargar } from '../lib/agente.mjs'
import { contiene, esCierto, esIgual, esMayorQue, estaVacia } from '../lib/comprobar.mjs'

export default {
  titulo: 'Carga y salud de la página',

  async antes({ url }) {
    // Primero se deja el almacén vacío y solo entonces se empieza a grabar la
    // red: la carga que miden las pruebas es la de después, ya limpia.
    abrir(url())
    limpiarAlmacenamiento()
    olvidarPeticiones()
    recargar()
    esperarCarga('load')
    esperarAplicacion()
  },

  pruebas: {
    'la portada en español llega con su título, su idioma y su h1'({ url }) {
      const r = evaluar(`(() => ({
        url: location.href,
        lang: document.documentElement.lang,
        title: document.title,
        h1: document.querySelectorAll('h1').length,
        nombre: document.querySelector('h1')?.textContent?.trim(),
      }))()`)

      esIgual(r.url, url(), 'la navegación acaba en la URL pedida')
      esIgual(r.lang, 'es', 'el documento declara el idioma español')
      contiene(r.title, 'Mar Agramonte', 'el título de la pestaña lleva el nombre')
      esIgual(r.h1, 1, 'la página tiene exactamente un h1')
      esIgual(r.nombre, 'Mar Agramonte', 'el h1 es el nombre')
    },

    'la portada dice rol, stack y disponibilidad'() {
      const r = evaluar(`(() => {
        const txt = (s) => document.querySelector(s)?.innerText?.trim() ?? ''
        return { rol: txt('.rail__rol'), stack: txt('.rail__stack'), disponibilidad: txt('.rail__disponibilidad') }
      })()`)

      contiene(r.rol, 'backend', 'el rol menciona el perfil backend')
      contiene(r.stack, 'Java', 'el stack empieza por Java')
      contiene(r.disponibilidad, 'Palma de Mallorca', 'la disponibilidad dice dónde está')
    },

    'las cinco secciones del menú existen en la página'() {
      const faltan = evaluar(`(() => {
        const ids = ['proyectos', 'experiencia', 'tecnologias', 'sobre-mi', 'contacto']
        return ids.filter((id) => !document.getElementById(id))
      })()`)

      estaVacia(faltan, 'cada enlace del menú tiene su sección en la página', (id) => `#${id} no existe`)
    },

    'la rejilla pinta tarjetas de proyecto completas'() {
      const r = evaluar(`(() => {
        const cards = Array.from(document.querySelectorAll('.projects-grid .card'))
        return {
          total: cards.length,
          incompletas: cards
            .map((card) => ({
              titulo: card.querySelector('h3')?.textContent?.trim() ?? '(sin título)',
              tieneDescripcion: !!card.querySelector('.card__body p')?.textContent?.trim(),
              tieneEtiquetas: card.querySelectorAll('.card__tags .tag').length > 0,
              tieneEnlaces: card.querySelectorAll('.card__links a').length > 0,
            }))
            .filter((c) => !c.tieneDescripcion || !c.tieneEtiquetas || !c.tieneEnlaces),
        }
      })()`)

      esMayorQue(r.total, 0, 'la sección de proyectos no está vacía')
      estaVacia(
        r.incompletas,
        'cada tarjeta trae descripción, etiquetas y al menos un enlace',
        (c) => `"${c.titulo}" — descripción: ${c.tieneDescripcion}, etiquetas: ${c.tieneEtiquetas}, enlaces: ${c.tieneEnlaces}`,
      )
    },

    // Lo primero que ve quien entra es el proyecto destacado a lo ancho. Si un
    // cambio en la rejilla lo devuelve a media columna, deja de destacar.
    'el proyecto destacado ocupa la fila entera en escritorio'() {
      const r = evaluar(`(() => {
        const rejilla = document.querySelector('.projects-grid')
        const destacadas = Array.from(rejilla.querySelectorAll('.card--destacado'))
        const primera = rejilla.querySelector('.card')
        return {
          destacadas: destacadas.length,
          esLaPrimera: destacadas[0] === primera,
          ancho: Math.round(destacadas[0]?.getBoundingClientRect().width ?? 0),
          anchoRejilla: Math.round(rejilla.getBoundingClientRect().width),
        }
      })()`)

      esIgual(r.destacadas, 1, 'hay un solo proyecto destacado')
      esIgual(r.esLaPrimera, true, 'el destacado es la primera tarjeta')
      esIgual(r.ancho, r.anchoRejilla, 'la tarjeta destacada mide lo mismo que la rejilla')
    },

    // A 1280 px la tarjeta destacada va en horizontal para que el reto técnico
    // entre en la primera pantalla. Si vuelve a apilarse, se va debajo.
    'el reto técnico del destacado se ve sin bajar en escritorio'() {
      const r = evaluar(`(() => {
        const d = document.querySelector('.card--destacado')
        const img = d.querySelector('.card__img').getBoundingClientRect()
        const cuerpo = d.querySelector('.card__body').getBoundingClientRect()
        const foco = d.querySelector('.card__foco').getBoundingClientRect()
        return {
          enHorizontal: img.right <= cuerpo.left + 1,
          focoAbajo: Math.round(foco.bottom - d.getBoundingClientRect().top),
        }
      })()`)

      esIgual(r.enHorizontal, true, 'la captura va a la izquierda del texto')
      esCierto(r.focoAbajo < 450, 'el reto técnico acaba en los primeros 450 px de la tarjeta', `acaba a ${r.focoAbajo}px`)
    },

    // El perfil de GitHub manda aquí a quien quiere el CV: si el botón
    // desaparece, ese enlace lleva a una sección sin forma de pedirlo.
    'el botón «Pedir mi CV» abre el formulario de Google en otra pestaña'() {
      const boton = evaluar(`(() => {
        const a = document.querySelector('#contacto .pedir-cv a')
        return a && { texto: a.textContent.trim(), href: a.href, target: a.target, rel: a.rel }
      })()`)

      esIgual(boton?.texto, 'Pedir mi CV', 'la sección de contacto tiene el botón')
      contiene(boton?.href ?? '', 'forms.gle/', 'el botón lleva al formulario de Google')
      esIgual(boton?.target, '_blank', 'el formulario se abre en otra pestaña')
      contiene(boton?.rel ?? '', 'noreferrer', 'la pestaña nueva no recibe la página de origen')
    },

    'la carga no deja errores de consola ni excepciones sin recoger'() {
      const graves = mensajesDeConsola().filter((m) => m.type === 'error')

      estaVacia(graves, 'la consola queda limpia de errores', (m) => m.text.slice(0, 160))
      estaVacia(erroresDePagina(), 'ninguna excepción llega sin recoger', (e) => e.text.slice(0, 160))
    },

    'ninguna petición del propio sitio responde con error'({ base }) {
      const origen = new URL(base).origin

      // Solo se exige del propio origen: las tipografías de Google son de un
      // tercero y su caída no es un fallo del portfolio, pero sí haría que la
      // suite fallara sin motivo.
      const malas = peticiones()
        .filter((p) => p.url?.startsWith(origen))
        .filter((p) => typeof p.status === 'number' && p.status >= 400)
        .map((p) => ({ url: p.url.replace(origen, ''), status: p.status }))

      estaVacia(malas, 'todos los recursos del sitio responden sin 4xx ni 5xx', (p) => `${p.status} ${p.url}`)
    },
  },
}
