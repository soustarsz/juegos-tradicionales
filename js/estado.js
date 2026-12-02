/* ===== ESTADO DE LA APLICACIÓN =====
 * Todo lo que se guarda vive en el objeto S (localStorage, clave "jt"):
 *   u: nombre de usuario          av: foto de perfil (imagen en base64)
 *   best: mejor puntaje por juego  ach: logros desbloqueados
 *   fr: amistades                  rec: tabla de récords
 *   xp, streak, last: experiencia, racha de días y último día jugado
 *   set: ajustes (música, voz y tema) */
const CLAVE_GUARDADO = 'jt';

const S = JSON.parse(localStorage.getItem(CLAVE_GUARDADO) || 'null') || {
    u: 'Jugador', av: '', best: {}, ach: {}, fr: []
};

S.xp = S.xp || 0;

S.set = S.set || { mus: 1, voz: 1 };

const save = () => localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(S));

/* Datos de la partida en curso (no se guardan) */
const partida = {
    juego: null, // id del juego abierto
    puntaje: 0, // último puntaje reportado
    estrellas: null, // estrellas de la última victoria
    jugador: null, // quién juega (cambia en el modo de dos jugadores)
    recordPrevio: 0 // mejor puntaje antes de empezar esta partida
};

/** Mensaje flotante en la parte de abajo */
function toast(texto) {
    const e = $('#toast');
    e.textContent = texto;
    e.classList.add('show');
    setTimeout(() => e.classList.remove('show'), 2500);
}
