/* ===== LA LOTERÍA =====
 * Tabla de 16 cartas al azar; una voz canta las cartas del mazo. Se marcan con frijoles y se gana con una fila, columna o diagonal. Las estrellas dependen de cuántas cartas se cantaron. */
const CARTAS = [['El gallo', '🐓'], ['El diablito', '😈'], ['La dama', '👸'], ['El catrín', '🎩'], ['El paraguas', '☂️'], ['La sirena', '🧜'], ['La escalera', '🪜'], ['La botella', '🍾'], ['El árbol', '🌳'], ['El melón', '🍈'], ['La bandera', '🚩'], ['La luna', '🌙'], ['El sol', '☀️'], ['La rosa', '🌹'], ['La calavera', '💀'], ['La campana', '🔔'], ['El venado', '🦌'], ['El corazón', '❤️'], ['La estrella', '⭐'], ['El alacrán', '🦂'], ['La rana', '🐸'], ['El pescado', '🐟'], ['La corona', '👑'], ['El nopal', '🌵']];

registrarJuego({
    id: 'loteria',
    nombre: 'La Lotería',
    emoji: '🃏',
    historia: 'Llegó a México en el siglo XVIII desde Italia. En 1887 Don Clemente Jacques popularizó las imágenes que hoy conocemos, como El Gallo, La Dama y La Muerte. Se canta con versos y se marca con frijolitos.',
    instrucciones: 'Se canta una carta cada pocos segundos. Si la tienes en tu tabla, haz clic para ponerle un frijol. Completa una fila, columna o diagonal y presiona ¡Lotería!',
    consejo: 'Escucha bien las cartas que canto y marca tu tabla.',
    meta: 1,
    logro: '¡Lotería!',
    estrellas: [1, 1, 1],
    iniciar: (caja, reportar) => {
        let wins = 0, id, tabla, mazo, sel, called;
        caja.innerHTML = '<div class="actual" id="act"></div><div class="tabla" id="tab"></div><p class="msg" id="lm"></p><button class="btn small" id="lot">¡Lotería!</button> <button class="btn small" id="nuevo">Nueva partida</button>';
        const shuf = a => [...a].sort(() => Math.random() - .5);
        function nuevo() {
            clearInterval(id);
            tabla = shuf(CARTAS).slice(0, 16);
            mazo = shuf(CARTAS);
            called = [];
            sel = new Set();
            $('#lm').textContent = '';
            $('#tab').innerHTML = tabla.map((c, i) => `<div class="carta" data-i="${i}"><span class="e">${c[1]}</span>${c[0]}</div>`).join('');
            next();
            id = setInterval(next, [5000, 3500, 2200][D()]);
        }
        function next() {
            if (!mazo.length) {
                clearInterval(id);
                return;
            }
            const c = mazo.shift();
            called.push(c[0]);
            $('#act').innerHTML = `<span class="e">${c[1]}</span>${c[0]}`;
            snd.say(c[0]);
        }
        $('#tab').onclick = e => {
            const k = e.target.closest('.carta');
            if (!k) {
                return;
            }
            const i = +k.dataset.i;
            if (called.includes(tabla[i][0])) {
                sel.add(i);
                snd.bean();
                k.classList.add('on');
            } else {
                $('#lm').textContent = 'Esa carta aún no ha salido';
            }
        };
        const L = [];
        for (let i = 0; i < 4; i++) {
            L.push([0, 1, 2, 3].map(j => i * 4 + j), [0, 1, 2, 3].map(j => j * 4 + i));
        }
        L.push([0, 5, 10, 15], [3, 6, 9, 12]);
        $('#lot').onclick = () => {
            if (L.some(l => l.every(i => sel.has(i)))) {
                wins++;
                snd.win();
                reportar(wins);
                victoria(wins, { stars: called.length <= 10 ? 3 : called.length <= 16 ? 2 : 1 });
                $('#lm').textContent = '🎉 ¡Ganaste! ¡Lotería!';
                clearInterval(id);
            } else {
                $('#lm').textContent = 'Aún no tienes línea completa';
            }
        };
        $('#nuevo').onclick = nuevo;
        nuevo();
        return () => clearInterval(id);
    }
});
