/* ===== COMPARTIR EL PUNTAJE COMO IMAGEN (se descarga un PNG) ===== */
function compartir() {
    const c = document.createElement('canvas');
    c.width = 800;
    c.height = 450;
    const x = c.getContext('2d'), g = GAMES[partida.juego], s = partida.puntaje || 0, cv = document.querySelector('#stage canvas');
    const n = partida.estrellas != null ? partida.estrellas : estrellasDe(partida.juego, s);
    let f = x.createLinearGradient(0, 0, 800, 450);
    f.addColorStop(0, '#4b1d6b');
    f.addColorStop(1, '#130a1c');
    x.fillStyle = f;
    x.fillRect(0, 0, 800, 450);
    f = x.createRadialGradient(600, 260, 20, 600, 260, 380);
    f.addColorStop(0, 'rgba(255,138,31,.35)');
    f.addColorStop(1, 'rgba(255,138,31,0)');
    x.fillStyle = f;
    x.fillRect(0, 0, 800, 450);
    const C = ['#ff8a1f', '#e63e8c', '#2f9e6b', '#ffb347'];
    for (let i = 0; i < 20; i++) {
        x.fillStyle = C[i % 4];
        x.beginPath();
        x.moveTo(i * 40, 0);
        x.lineTo(i * 40 + 40, 0);
        x.lineTo(i * 40 + 20, 34);
        x.fill();
    }
    x.textAlign = 'left';
    x.fillStyle = '#ffb347';
    x.font = 'bold 30px Georgia';
    x.fillText('💀 Juegos de Mi Tierra', 36, 84);
    if (cv) {
        x.save();
        x.beginPath();
        x.roundRect(36, 112, 380, 214, 16);
        x.clip();
        x.drawImage(cv, 36, 112, 380, 214);
        x.restore();
        x.strokeStyle = '#ff8a1f';
        x.lineWidth = 4;
        x.beginPath();
        x.roundRect(36, 112, 380, 214, 16);
        x.stroke();
    } else {
        x.font = '150px serif';
        x.textAlign = 'center';
        x.fillText(g.emoji, 226, 270);
    }
    x.textAlign = 'center';
    x.fillStyle = '#fff7ea';
    x.font = 'bold 32px Georgia';
    x.fillText(g.emoji + ' ' + g.nombre, 610, 170);
    x.fillStyle = '#ff8a1f';
    x.font = 'bold 120px Georgia';
    x.fillText(String(s), 610, 282);
    x.fillStyle = '#fff7ea';
    x.font = '22px Georgia';
    x.fillText('puntos · ' + NOMBRES_DIFICULTAD[D()], 610, 318);
    x.font = '44px serif';
    for (let i = 0; i < 3; i++) {
        x.globalAlpha = i < n ? 1 : .25;
        x.fillText('⭐', 550 + i * 60, 376);
    }
    x.globalAlpha = 1;
    x.textAlign = 'left';
    x.fillStyle = '#d9c7ff';
    x.font = '20px Georgia';
    x.fillText('Jugador: ' + S.u + '  ·  ' + new Date().toLocaleDateString('es-MX'), 36, 416);
    c.toBlob(b => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b);
        a.download = 'puntaje-' + partida.juego + '.png';
        a.click();
        if (navigator.clipboard && window.ClipboardItem) {
            navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]).catch(() => {
            });
        }
        toast('📸 Imagen guardada en tus descargas');
    });
}
