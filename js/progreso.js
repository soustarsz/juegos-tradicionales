/* ===== PROGRESO DEL JUGADOR: nivel, racha, logros, confeti y ajustes ===== */
const nivel = () => 1 + Math.floor(S.xp / 100);

const diaISO = ms => new Date(ms || Date.now()).toISOString().slice(0, 10);

function ganarXP(cantidad) {
    const antes = nivel();
    S.xp += cantidad;
    save();
    if (nivel() > antes) {
        toast('⬆️ ¡Subiste al nivel ' + nivel() + '!');
        confetti();
        snd.win();
    }
}

/** Racha: días seguidos que abres la aplicación (+20 XP por día nuevo) */
function actualizarRacha() {
    const hoy = diaISO();
    if (S.last == hoy) {
        return;
    }
    S.streak = S.last == diaISO(Date.now() - 864e5) ? (S.streak || 0) + 1 : 1;
    S.last = hoy;
    S.xp += 20;
    save();
}

/** Las cuatro tarjetas de estadísticas (inicio y perfil) */
function estadisticas() {
    const xp = S.xp % 100;
    const probados = Object.values(S.best).filter(v => v > 0).length;
    return `
        <div class="stat">
            <b>⭐ Nivel ${nivel()}</b>
            <div class="xp"><i style="width:${xp}%"></i></div>
            <small>${xp}/100 XP</small>
        </div>
        <div class="stat"><b>🔥 ${S.streak || 1}</b><small>días seguidos</small></div>
        <div class="stat"><b>🎮 ${probados}/${Object.keys(GAMES).length}</b><small>juegos probados</small></div>
        <div class="stat"><b>🏆 ${Object.keys(S.ach).length}/${listaLogros().length}</b><small>logros</small></div>`;
}

/** Los juegos llaman a esto cada vez que cambia su puntaje */
function reportar(juego, pts) {
    partida.puntaje = pts;
    registrarRecord(juego, pts);
    $('#gScore').textContent = pts;
    if (pts > (S.best[juego] || 0)) {
        S.best[juego] = pts;
        $('#gBest').textContent = pts;
        if (pts > 2) {
            mostrarGuia('rec');
        }
        if (pts > 0) {
            ganarXP(2);
        }
    }
    logro('primero');
    if (pts >= GAMES[juego].meta) {
        logro(juego);
    }
    if (Object.keys(GAMES).every(k => S.best[k] > 0)) {
        logro('todos');
    }
    save();
}

function logro(clave) {
    if (S.ach[clave]) {
        return;
    }
    S.ach[clave] = 1;
    save();
    snd.win();
    toast('🏆 Logro: ' + listaLogros().find(l => l[0] == clave)[2]);
    confetti();
    ganarXP(30);
}

/** Refresca lo que cambia entre páginas: estadísticas, menú y pestaña activa */
function actualizarProgreso(pagina) {
    $('#dash').innerHTML = $('#pstats').innerHTML = estadisticas();
    pintarMenuJuegos();
    document.querySelectorAll('nav button[data-go]').forEach(b => {
        b.classList.toggle('on', b.dataset.go == (pagina == 'play' ? 'juegos' : pagina));
    });
}

/** Lluvia de pétalos al subir de nivel o ganar un logro */
function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    const lienzo = document.createElement('canvas');
    lienzo.id = 'conf';
    lienzo.width = innerWidth;
    lienzo.height = innerHeight;
    document.body.appendChild(lienzo);
    const ctx = lienzo.getContext('2d');
    const colores = ['#ff8a1f', '#ffb347', '#e63e8c', '#2f9e6b', '#fff7ea', '#8b4fc4'];
    const piezas = Array.from({ length: 90 }, () => ({
        x: innerWidth / 2, y: innerHeight * .6,
        vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4,
        r: 3 + Math.random() * 5, a: Math.random() * 6,
        color: colores[Math.random() * 6 | 0]
    }));
    let cuadros = 0;
    (function animar() {
        ctx.clearRect(0, 0, lienzo.width, lienzo.height);
        piezas.forEach(p => {
            p.vy += .3;
            p.x += p.vx;
            p.y += p.vy;
            p.a += .2;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.a);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, p.r * .5, 0, 0, 7);
            ctx.fill();
            ctx.restore();
        });
        if (++cuadros < 110) {
            requestAnimationFrame(animar);
        } else {
            lienzo.remove();
        }
    })();
}

function iniciarAjustes() {
    $('#smus').checked = !!S.set.mus;
    $('#svoz').checked = !!S.set.voz;
    $('#smus').onchange = e => {
        snd.mus = S.set.mus = e.target.checked;
        save();
    };
    $('#svoz').onchange = e => {
        snd.voz = S.set.voz = e.target.checked;
        save();
        if (!snd.voz && window.speechSynthesis) {
            speechSynthesis.cancel();
        }
    };
    $('#reset').onclick = () => {
        if (confirm('¿Seguro que quieres borrar todo tu progreso?')) {
            localStorage.removeItem(CLAVE_GUARDADO);
            location.reload();
        }
    };
}
