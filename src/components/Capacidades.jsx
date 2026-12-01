import { flushSync } from 'react-dom'
import { capacidades } from '../data/capacidades.js'
import { anclaDe, proyectoPorId, tituloDe } from '../data/proyectos.js'
import { useIdioma } from '../i18n.js'

// «Qué hago»: tres frases, cada una con enlaces a donde se puede comprobar.
// Los enlaces son anclas normales, así que funcionan sin JavaScript y con el
// botón de atrás del navegador.
export default function Capacidades({ tecnologiaActiva, onQuitarFiltro }) {
  const { idioma, t } = useIdioma()

  // Con un filtro puesto, la tarjeta a la que apunta el enlace puede no estar
  // en la página. Se quita el filtro antes de que el navegador siga el ancla:
  // flushSync pinta las tarjetas en ese mismo momento, no en el siguiente.
  function alSeguirEnlace() {
    if (tecnologiaActiva) flushSync(onQuitarFiltro)
  }

  return (
    <ul className="capacidades">
      {capacidades.map((capacidad) => (
        <li key={capacidad.titulo.es} className="capacidad">
          <h3 className="capacidad__titulo">{capacidad.titulo[idioma]}</h3>
          <p className="capacidad__texto">{capacidad.texto[idioma]}</p>
          <p className="capacidad__pruebas">
            <span>{t.tech.loVesEn}</span>{' '}
            {capacidad.pruebas.map((prueba, i) => {
              const href = prueba.proyecto ? `#${anclaDe(prueba.proyecto)}` : `#${prueba.seccion}`
              const texto = prueba.proyecto
                ? tituloDe(proyectoPorId(prueba.proyecto), idioma)
                : prueba.texto[idioma]

              return (
                <span key={href}>
                  {i > 0 && ' · '}
                  <a href={href} onClick={alSeguirEnlace}>{texto}</a>
                </span>
              )
            })}
          </p>
        </li>
      ))}
    </ul>
  )
}
