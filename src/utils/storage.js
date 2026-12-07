// Acceso a las preferencias guardadas (tema e idioma).
//
// El navegador puede bloquear localStorage: con las cookies desactivadas, en
// algunos modos privados o por política de empresa. Entonces cualquier acceso
// lanza una excepción, y si ocurre al montar React la página se queda en
// blanco. Las preferencias son opcionales: si no se pueden leer o guardar, la
// web sigue funcionando y solo se olvidan al recargar.
export function leerPreferencia(clave) {
  try {
    return window.localStorage.getItem(clave)
  } catch {
    return null
  }
}

export function guardarPreferencia(clave, valor) {
  try {
    window.localStorage.setItem(clave, valor)
  } catch {
    // No poder guardarla no debe impedir usar la interfaz.
  }
}
