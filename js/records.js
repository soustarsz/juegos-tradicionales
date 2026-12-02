/* ===== TABLA DE RÉCORDS (por juego y dificultad, guardada en este navegador) ===== */
function registrarRecord(juego, pts) {
    const clave = `${juego}|${D()}`;
    S.rec = S.rec || {};
    S.rec[clave] = S.rec[clave] || {};
    const tabla = S.rec[clave];
    const nombre = partida.jugador || S.u;
    if (pts > (tabla[nombre] || 0)) {
        tabla[nombre] = pts;
    }
}

function pintarRecords() {
    const tabla = (S.rec || {})[`${$('#rg').value}|${$('#rd').value}`] || {};
    const filas = Object.entries(tabla).sort((a, b) => b[1] - a[1]).slice(0, 10);
    $('#rtab').innerHTML = filas.length
        ? filas.map(([nombre, pts], i) => `
            <tr>
                <td>${['🥇', '🥈', '🥉'][i] || i + 1}</td>
                <td>${esc(nombre)}</td>
                <td><b>${pts}</b></td>
            </tr>`).join('')
        : '<tr><td colspan="3">Aún no hay récords aquí. ¡Sé el primero!</td></tr>';
}

function iniciarRecords() {
    $('#rg').innerHTML = Object.values(GAMES).map(g => `<option value="${g.id}">${g.emoji} ${g.nombre}</option>`).join('');
    $('#rg').onchange = $('#rd').onchange = pintarRecords;
}
