// Hay navegadores que no dejan usar localStorage: con las cookies desactivadas,
// en algunos modos privados o por política de empresa. Ahí cualquier acceso
// lanza una excepción, y si pasa al montar React la página se queda en blanco.
// Estas pruebas abren la web con el almacenamiento bloqueado y comprueban que
// se puede usar igual; lo único que se pierde es recordar tema e idioma.
//
// El bloqueo se inyecta con un script de arranque, y esos scripts valen para
// toda la sesión del navegador. Por eso el bloque abre una sesión propia y, al
// acabar, la cierra y devuelve la suite a la compartida.
import { fileURLToPath } from 'node:url'
import { ab, cerrar, configurar, erroresDePagina, esperarAplicacion, esperarCondicion, evaluar, media, pulsar, sesionActiva, viewport } from '../lib/agente.mjs'
import { contiene, esCierto, esIgual, estaVacia } from '../lib/comprobar.mjs'

const SCRIPT_DE_BLOQUEO = fileURLToPath(new URL('../lib/bloquear-almacenamiento.js', import.meta.url))
const BOTON_IDIOMA = '.rail .rail__ajustes button[aria-label^="Cambiar idioma"]'
const BOTON_TEMA = '.rail .selector-tema > button'
const OPCIONES_TEMA = '.rail .selector-tema__opcion'

let sesionCompartida

function volverALaSesionCompartida() {
  cerrar()
  configurar({ sesion: sesionCompartida })
}

export default {
  titulo: 'Almacenamiento bloqueado',

  async antes({ url }) {
    sesionCompartida = sesionActiva()
    configurar({ sesion: `${sesionCompartida}-sin-almacenamiento` })
    try {
      // Mismo punto de partida que el resto de la suite (ver run.mjs).
      ab(['--init-script', SCRIPT_DE_BLOQUEO, 'open', 'about:blank'])
      viewport(1280, 900)
      media('dark', 'reduced-motion')
      ab(['open', url()])
      esperarAplicacion()
    } catch (error) {
      // Si la preparación falla, el runner no llama a `despues`: hay que
      // devolver aquí la suite a su sesión o los bloques siguientes correrían
      // con el almacenamiento bloqueado.
      volverALaSesionCompartida()
      throw error
    }
  },

  async despues() {
    volverALaSesionCompartida()
  },

  pruebas: {
    'la página carga aunque el navegador bloquee localStorage'() {
      const r = evaluar(`(() => {
        let bloqueado = false
        try { localStorage } catch { bloqueado = true }
        return {
          bloqueado,
          lang: document.documentElement.lang,
          nombre: document.querySelector('h1')?.textContent?.trim(),
        }
      })()`)

      esCierto(r.bloqueado, 'en esta sesión el navegador bloquea localStorage')
      esIgual(r.nombre, 'Mar Agramonte', 'React llega a pintar la portada')
      esIgual(r.lang, 'es', 'sin idioma guardado, arranca en español')
      estaVacia(erroresDePagina(), 'ninguna excepción llega sin recoger', (e) => e.text.slice(0, 160))
    },

    'el idioma se puede cambiar aunque no se pueda guardar'() {
      pulsar(BOTON_IDIOMA)
      esperarCondicion(`document.documentElement.lang === 'en'`)

      contiene(evaluar(`document.title`), 'Backend Developer', 'la interfaz pasa a inglés')
      estaVacia(erroresDePagina(), 'cambiar de idioma no lanza excepciones', (e) => e.text.slice(0, 160))
    },

    'el tema se puede cambiar aunque no se pueda guardar'() {
      pulsar(BOTON_TEMA)
      pulsar(`${OPCIONES_TEMA}:not(.selector-tema__opcion--activa)`)
      esperarCondicion(`document.documentElement.dataset.theme === 'dia'`)

      esIgual(evaluar(`document.documentElement.dataset.theme`), 'dia', 'el <html> pasa al tema día')
      estaVacia(erroresDePagina(), 'cambiar de tema no lanza excepciones', (e) => e.text.slice(0, 160))
    },
  },
}
