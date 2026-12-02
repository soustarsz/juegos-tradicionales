/* ===== NAVEGACIÓN ENTRE PÁGINAS Y JUEGOS ===== */
let detenerJuego = null; // función que limpia el juego en marcha

function irA(pagina) {
    if (detenerJuego) {
        detenerJuego();
        detenerJuego = null;
    }
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id == pagina));
    if (pagina == 'perfil') {
        pintarPerfil();
    }
    if (pagina == 'records') {
        pintarRecords();
    }
    if (pagina == 'inicio') {
        pintarInicio();
    }
    mostrarGuia(pagina);
    actualizarProgreso(pagina);
    window.scrollTo(0, 0);
}

/** Abre un juego: muestra su historia, instrucciones y lo inicia */
function jugar(id) {
    const juego = GAMES[id];
    partida.juego = id;
    partida.estrellas = null;
    partida.recordPrevio = S.best[id] || 0;
    irA('play');
    $('#gTitulo').textContent = juego.emoji + ' ' + juego.nombre;
    $('#gHist').textContent = juego.historia;
    $('#gInst').textContent = juego.instrucciones;
    $('#gBest').textContent = S.best[id] || 0;
    $('#gScore').textContent = 0;
    $('#stage').innerHTML = '';
    mostrarGuia(id);
    prepararControles();
    detenerJuego = juego.iniciar($('#stage'), pts => reportar(id, pts));
}

/** Vuelve a empezar el juego abierto (revancha, "jugar otra vez"...) */
function reiniciarJuego() {
    if (detenerJuego) {
        detenerJuego();
    }
    $('#stage').innerHTML = '';
    partida.puntaje = 0;
    $('#gScore').textContent = 0;
    const id = partida.juego;
    detenerJuego = GAMES[id].iniciar($('#stage'), pts => reportar(id, pts));
}

/** Tarjetas del menú "Elige tu juego" */
function pintarMenuJuegos() {
    $('#grid').innerHTML = Object.values(GAMES).map(g => `
        <div class="card" data-jugar="${g.id}">
            ${g.nuevo ? '<span class="new">NUEVO</span>' : ''}
            <div class="e">${g.emoji}</div>
            <h3>${g.nombre}</h3>
            <small>${S.best[g.id] ? 'Mejor: ' + S.best[g.id] : 'Sin jugar'}</small>
        </div>`).join('');
}

function iniciarNavegacion() {
    document.addEventListener('click', e => {
        const destino = e.target.closest('[data-go]');
        if (destino) {
            irA(destino.dataset.go);
        }
        const juego = e.target.closest('[data-jugar]');
        if (juego) {
            jugar(juego.dataset.jugar);
        }
        if (e.target.closest('.btn, .card, .sat, nav button')) {
            snd.tick();
        }
    });
}
