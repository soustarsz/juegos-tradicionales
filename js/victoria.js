/* ===== PANTALLA DE VICTORIA =====
 * Los juegos llaman a victoria(puntos) cuando terminan. Las estrellas salen
 * de la lista `estrellas` de cada juego (o de `extra.stars` si el juego la manda). */
const TITULOS_VICTORIA = ['¡Sigue practicando!', '¡Buen intento!', '¡Muy bien!', '¡Increíble!'];

function estrellasDe(id, pts, extra) {
    if (extra && extra.stars != null) {
        return extra.stars;
    }
    const [uno, dos, tres] = GAMES[id].estrellas;
    return pts >= tres ? 3 : pts >= dos ? 2 : pts >= uno ? 1 : 0;
}

function cerrarVictoria() {
    const v = $('#vic');
    if (v) {
        v.remove();
    }
}

function victoria(pts, extra) {
    if (modo2.activo) {
        return;
    } // en dos jugadores se muestra el resultado del duelo
    if (pts == null) {
        pts = partida.puntaje || 0;
    }
    const id = partida.juego;
    setTimeout(() => {
        if (!$('#play').classList.contains('active') || partida.juego != id || $('#vic')) {
            return;
        }
        const n = estrellasDe(id, pts, extra);
        const esRecord = pts > partida.recordPrevio && pts > 0;
        partida.puntaje = pts;
        partida.estrellas = n;
        const v = document.createElement('div');
        v.id = 'vic';
        v.innerHTML = `
            <div class="box">
                <div style="font-size:3.2rem">${GAMES[id].emoji}</div>
                <h2>${TITULOS_VICTORIA[n]}</h2>
                <div class="est">
                    ${[0, 1, 2].map(i => `<span class="${i < n ? 'on' : ''}" style="animation-delay:${.3 + i * .25}s">⭐</span>`).join('')}
                </div>
                <div class="pt">${pts}</div>
                <small>puntos · ${NOMBRES_DIFICULTAD[D()]}</small>
                ${esRecord ? '<div class="recb">🏅 ¡Nuevo récord!</div>' : ''}
                <div class="acc">
                    <button class="btn small" id="v1">🔁 Jugar otra vez</button>
                    <button class="btn small" id="v2">📸 Compartir</button>
                    <button class="btn small" id="v3">🎮 Más juegos</button>
                </div>
            </div>`;
        document.body.appendChild(v);
        v.onclick = e => {
            if (e.target == v) {
                cerrarVictoria();
            }
        };
        $('#v1').onclick = () => {
            cerrarVictoria();
            reiniciarJuego();
            partida.recordPrevio = S.best[id] || 0;
        };
        $('#v2').onclick = compartir;
        $('#v3').onclick = () => {
            cerrarVictoria();
            irA('juegos');
        };
        if (n == 3) {
            confetti();
        }
        if (n >= 2) {
            snd.win();
        } else {
            snd.tick();
        }
        ganarXP(n * 5);
        partida.recordPrevio = Math.max(partida.recordPrevio, S.best[id] || 0);
    }, 900);
}

function iniciarVictoria() {
    addEventListener('keydown', e => {
        if (e.key == 'Escape') {
            cerrarVictoria();
        }
        if ($('#vic') && e.code == 'Space') { // evita que la barra espaciadora afecte al juego de atrás
            e.stopPropagation();
            e.preventDefault();
        }
    }, true);
    $('#shr').onclick = compartir;
}
