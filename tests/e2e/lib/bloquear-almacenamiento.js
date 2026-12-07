// Script de arranque para simular un navegador que bloquea localStorage, como
// Chrome con las cookies desactivadas: cualquier acceso lanza SecurityError.
// Lo carga el bloque «Almacenamiento bloqueado» con --init-script, en una
// sesión propia, para que no afecte al resto de la suite.
Object.defineProperty(window, 'localStorage', {
  configurable: true,
  get() {
    throw new DOMException('El almacenamiento está bloqueado en esta prueba', 'SecurityError')
  },
})
