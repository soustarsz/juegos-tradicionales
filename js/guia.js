/* ===== PERSONAJE: CATRINA FLOR ===== */
const FRASES_GUIA = {
    inicio: '¡Hola! Soy Catrina Flor, tu guía. Presiona Iniciar y jugamos juntos ',
    juegos: '¡Elige un juego! Mi favorito es la lotería.',
    perfil: 'Aquí guardas tus logros y tus amistades.',
    records: '¡Mira quién va ganando!',
    linea: 'Así viajaron estos juegos a través del tiempo.',
    rec: '¡Nuevo récord! Estoy muy orgullosa de ti 🧡'
};

const PAGINAS = ['inicio', 'juegos', 'play', 'records', 'linea', 'perfil'];

let temporizadorGuia;

/** Muestra un globo de texto: `clave` es una página o el id de un juego */
function mostrarGuia(clave) {
    if (PAGINAS.includes(clave)) {
        document.body.dataset.p = clave;
    }
    if (['inicio', 'juegos', 'perfil'].includes(clave) && window.speechSynthesis) {
        speechSynthesis.cancel();
    }
    const texto = FRASES_GUIA[clave] || (GAMES[clave] && GAMES[clave].consejo);
    if (!texto) {
        return;
    }
    const globo = $('#burbuja');
    globo.textContent = texto;
    globo.classList.add('on');
    clearTimeout(temporizadorGuia);
    temporizadorGuia = setTimeout(() => globo.classList.remove('on'), 7000);
}

function iniciarGuia() {
    $('#guia').onclick = () => {
        const globo = $('#burbuja');
        if (globo.textContent) {
            globo.classList.add('on');
        }
        snd.say(globo.textContent || FRASES_GUIA.inicio);
    };
}
