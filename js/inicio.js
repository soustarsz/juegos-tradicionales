/* ===== PÁGINA DE INICIO: flor de cempasúchil, órbita de juegos y animaciones ===== */
/** Flor de cempasúchil dibujada con SVG: tres anillos de pétalos */
function crearFlor() {
    const anillos = [
        { n: 18, radio: 62, rx: 15, ry: 30, relleno: 'url(#pt1)' },
        { n: 14, radio: 42, rx: 14, ry: 26, relleno: 'url(#pt2)' },
        { n: 9, radio: 24, rx: 12, ry: 20, relleno: 'url(#pt3)' }
    ];
    let petalos = '';
    anillos.forEach(a => {
        for (let i = 0; i < a.n; i++) {
            const giro = i * 360 / a.n + (a.n % 2 ? 0 : 10);
            petalos += `<ellipse cy="${-a.radio}" rx="${a.rx}" ry="${a.ry}" fill="${a.relleno}" transform="rotate(${giro})"/>`;
        }
    });
    const degradado = (id, c1, c2) => `<radialGradient id="${id}" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
    $('#flor').innerHTML = `
        <defs>${degradado('pt1', '#ff8a1f', '#b8480a')}${degradado('pt2', '#ffb347', '#ff8a1f')}${degradado('pt3', '#ffd23a', '#ffb347')}</defs>
        <g>${petalos}</g>
        <circle r="13" fill="#ffd23a"/>
        <circle r="6" fill="#ff8a1f"/>`;
}

/** Los juegos giran alrededor de la flor; al tocar uno se abre */
function crearOrbita() {
    const juegos = Object.values(GAMES);
    $('#orbita').innerHTML = juegos.map((g, i) => `
        <button class="sat" data-jugar="${g.id}" style="--i:${i};--n:${juegos.length}" title="${g.nombre}">
            <span>${g.emoji}</span>
        </button>`).join('');
}

/** Cada letra del título entra con su propia animación */
function crearTitulo() {
    const titulo = $('#titulo');
    const texto = titulo.textContent;
    titulo.setAttribute('aria-label', texto);
    titulo.innerHTML = [...texto].map((letra, i) => `<span style="--n:${i}" aria-hidden="true">${letra}</span>`).join('');
}

/** Efecto de máquina de escribir con los nombres de los juegos */
function iniciarMaquina() {
    const lugar = $('#maquina');
    const frases = Object.values(GAMES).map(g => `${g.nombre} ${g.emoji}`);
    let frase = 0, letras = 0, borrando = false;
    (function paso() {
        const caracteres = [...frases[frase]];
        letras += borrando ? -1 : 1;
        lugar.textContent = 'Hoy puedes jugar: ' + caracteres.slice(0, letras).join('');
        let espera = borrando ? 40 : 90;
        if (!borrando && letras == caracteres.length) {
            borrando = true;
            espera = 1600;
        } else if (borrando && letras == 0) {
            borrando = false;
            frase = (frase + 1) % frases.length;
            espera = 400;
        }
        setTimeout(paso, espera);
    })();
}

/** Las capas de la escena se mueven un poco con el mouse */
function iniciarParallax() {
    const escena = $('.escena');
    $('#inicio').addEventListener('mousemove', e => {
        escena.style.setProperty('--mx', (e.clientX / innerWidth - .5) * 2);
        escena.style.setProperty('--my', (e.clientY / innerHeight - .5) * 2);
    });
}

/** Estadísticas y "Juego del día" (cambia cada día) */
function pintarInicio() {
    $('#dash').innerHTML = estadisticas();
    const juegos = Object.values(GAMES);
    const hoy = juegos[Math.floor(Date.now() / 864e5) % juegos.length];
    $('#destacado').innerHTML = `
        <div class="e">${hoy.emoji}</div>
        <div>
            <h3>⭐ Juego del día: ${hoy.nombre}</h3>
            <p>${hoy.historia.split('. ')[0]}.</p>
        </div>
        <button class="btn" data-jugar="${hoy.id}">Jugar ahora</button>`;
}

function iniciarInicio() {
    crearFlor();
    crearOrbita();
    crearTitulo();
    iniciarMaquina();
    iniciarParallax();
    pintarInicio();
}
