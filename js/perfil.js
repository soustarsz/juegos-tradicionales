/* ===== PERFIL: nombre, foto, logros, mejores puntajes y amistades ===== */
const AVATAR_POR_DEFECTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="130" height="130">' +
    '<rect width="130" height="130" fill="#5e2a84"/>' +
    '<text x="65" y="88" font-size="70" text-anchor="middle">💀</text></svg>');

function pintarPerfil() {
    $('#nombre').value = S.u;
    $('#avatar').src = S.av || AVATAR_POR_DEFECTO;
    $('#pstats').innerHTML = estadisticas();
    $('#logros').innerHTML = listaLogros().map(([clave, icono, nombre]) => `<div class="logro ${S.ach[clave] ? 'on' : ''}"><span>${icono}</span>${nombre}</div>`).join('');
    $('#mejores').innerHTML = Object.values(GAMES).map(g => `<li>${g.emoji} ${g.nombre}: <b>${S.best[g.id] || 0}</b></li>`).join('');
    $('#amigos').innerHTML = S.fr.map((amigo, i) => `<li>🧑 ${esc(amigo)} <a href="#" data-d="${i}">✕</a></li>`).join('') || '<li>Aún no tienes amistades</li>';
}

/** Reduce la foto a 200×200 para que ocupe poco espacio al guardarla */
function cargarFoto(archivo) {
    const lector = new FileReader();
    lector.onload = () => {
        const imagen = new Image();
        imagen.onload = () => {
            const lienzo = document.createElement('canvas');
            lienzo.width = lienzo.height = 200;
            const k = Math.max(200 / imagen.width, 200 / imagen.height);
            const w = imagen.width * k, h = imagen.height * k;
            lienzo.getContext('2d').drawImage(imagen, (200 - w) / 2, (200 - h) / 2, w, h);
            S.av = lienzo.toDataURL('image/jpeg', .8);
            save();
            pintarPerfil();
        };
        imagen.src = lector.result;
    };
    lector.readAsDataURL(archivo);
}

function iniciarPerfil() {
    $('#guardar').onclick = () => {
        S.u = $('#nombre').value.trim() || 'Jugador';
        save();
        toast('Perfil guardado');
    };
    $('#foto').onchange = e => {
        if (e.target.files[0]) {
            cargarFoto(e.target.files[0]);
        }
    };
    $('#addAmigo').onclick = () => {
        const nombre = $('#amigo').value.trim();
        if (!nombre) {
            return;
        }
        S.fr.push(nombre);
        $('#amigo').value = '';
        save();
        pintarPerfil();
    };
    $('#amigos').onclick = e => {
        const i = e.target.dataset.d;
        if (i === undefined) {
            return;
        }
        e.preventDefault();
        S.fr.splice(i, 1);
        save();
        pintarPerfil();
    };
}
