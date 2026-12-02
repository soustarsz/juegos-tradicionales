/* ===== REGISTRO DE JUEGOS =====
 * Cada archivo de js/juegos/ llama a registrarJuego() con:
 *   id, nombre, emoji, historia, instrucciones, consejo (frase de la guía),
 *   meta (puntos para ganar el logro), logro (nombre del logro),
 *   estrellas ([puntos para 1, 2 y 3 estrellas]) e
 *   iniciar(caja, reportar): dibuja el juego y devuelve una función que lo detiene. */
const GAMES = {};

function registrarJuego(definicion) {
    GAMES[definicion.id] = definicion;
}

/** Logros: uno de bienvenida, uno por juego y el de maestro */
function listaLogros() {
    return [
        ['primero', '🌟', 'Primer juego'],
        ...Object.values(GAMES).map(g => [g.id, g.emoji, g.logro]),
        ['todos', '💀', 'Maestro de juegos']
    ];
}
