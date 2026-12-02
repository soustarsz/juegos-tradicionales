/* ===== ESCENARIO DE LOS JUEGOS: cielo de noche o de día y suelo ===== */
const MOTAS = Array.from({ length: 70 }, () => [Math.random() * 640, Math.random() * 360, Math.random() * 2 + .5]);

/** Dibuja el fondo del lienzo. Con `tierra` = true todo es suelo de tierra (canicas, avioncito...) */
function bg(x, tierra) {
    if (tierra) {
        const g = x.createRadialGradient(320, 180, 40, 320, 180, 380);
        g.addColorStop(0, '#9a6a38');
        g.addColorStop(1, '#4a2c14');
        x.fillStyle = g;
        x.fillRect(0, 0, 640, 360);
        x.fillStyle = 'rgba(0,0,0,.18)';
        MOTAS.forEach(m => {
            x.beginPath();
            x.arc(m[0], m[1], m[2], 0, 7);
            x.fill();
        });
        return;
    }
    const g = x.createLinearGradient(0, 0, 0, 300);
    const L = document.documentElement.dataset.tema == 'claro';
    g.addColorStop(0, L ? '#7cc4e8' : '#1d0b30');
    g.addColorStop(.6, L ? '#c6e4f2' : '#5e2a84');
    g.addColorStop(1, L ? '#ffd9a0' : '#ff9a3c');
    x.fillStyle = g;
    x.fillRect(0, 0, 640, 360);
    x.fillStyle = '#fff7ea';
    x.globalAlpha = L ? 0 : .7;
    [[60, 40], [150, 70], [260, 30], [400, 55], [520, 25], [600, 90], [330, 95], [200, 20]].forEach(s => x.fillRect(s[0], s[1], 2, 2));
    x.globalAlpha = 1;
    x.save();
    x.shadowColor = L ? '#ffd23a' : '#fff3d1';
    x.shadowBlur = 25;
    x.fillStyle = L ? '#ffd23a' : '#fff3d1';
    x.beginPath();
    x.arc(570, 60, 22, 0, 7);
    x.fill();
    x.restore();
    const f = x.createLinearGradient(0, 300, 0, 360);
    f.addColorStop(0, '#7a4a2a');
    f.addColorStop(1, '#2e1a0e');
    x.fillStyle = f;
    x.fillRect(0, 300, 640, 60);
    x.fillStyle = 'rgba(255,179,71,.35)';
    x.fillRect(0, 300, 640, 2);
}
