/* ===== DIFICULTAD Y MODO DE DOS JUGADORES =====
 * La dificultad la leen los juegos con D(). En el modo de dos jugadores
 * cada quien juega un turno y se comparan los puntajes. */
const modo2 = { activo: false, turno: 0, puntajes: [0, 0], resultado: '' };

const nombreJugador2 = () => $('#p2').value.trim() || 'Jugador 2';

const jugadorEnTurno = () => modo2.turno == 1 ? nombreJugador2() : S.u;

function etiquetaTurno() {
    const texto = modo2.turno < 2 ? `Turno de ${jugadorEnTurno()} (${modo2.turno + 1}/2)` : modo2.resultado;
    $('#turno').textContent = modo2.activo ? texto : '';
}

/** Se llama al abrir un juego: deja los controles listos */
function prepararControles() {
    modo2.turno = 0;
    modo2.puntajes = [0, 0];
    partida.jugador = S.u;
    $('#fin').hidden = $('#p2').hidden = !modo2.activo;
    $('#fin').textContent = 'Terminar turno';
    etiquetaTurno();
}

function terminarTurno() {
    if (modo2.turno == 2) { // revancha
        prepararControles();
        reiniciarJuego();
        return;
    }
    modo2.puntajes[modo2.turno] = partida.puntaje || 0;
    if (modo2.turno == 0) { // pasa el turno al jugador 2
        modo2.turno = 1;
        partida.jugador = jugadorEnTurno();
        etiquetaTurno();
        reiniciarJuego();
        toast('Turno de ' + partida.jugador);
        snd.tick();
        return;
    }
    modo2.turno = 2; // termina la partida: se compara
    const [a, b] = modo2.puntajes;
    modo2.resultado = a == b ? `¡Empate! ${a} a ${b}` : `🏆 Gana ${a > b ? S.u : nombreJugador2()}: ${a} a ${b}`;
    $('#fin').textContent = 'Revancha';
    etiquetaTurno();
    snd.win();
    if (detenerJuego) {
        detenerJuego();
        detenerJuego = null;
    }
}

function iniciarModos() {
    $('#modo').onchange = () => {
        modo2.activo = $('#modo').value == '2';
        jugar(partida.juego);
    };
    $('#dif').onchange = () => jugar(partida.juego);
    $('#fin').onclick = terminarTurno;
}
