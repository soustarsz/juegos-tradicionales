/* ===== EL TROMPO =====
 * Una barra de fuerza sube y baja; al lanzar, el trompo gira y se va frenando hasta caer. Gana quien lo hace bailar más segundos. */
registrarJuego({
    id: 'trompo',
    nombre: 'El Trompo',
    emoji: '🪀',
    historia: 'Existe en México desde la época prehispánica: los pueblos originarios jugaban con trompos de madera y fruto. Con la llegada de los españoles se mezclaron técnicas y hoy se talla en madera con una punta de metal y se enrolla con un cordel.',
    instrucciones: 'La barra de fuerza sube y baja. Haz clic (o toca) para lanzar cuando esté lo más llena posible. ¡Mientras más fuerza, más segundos baila tu trompo!',
    consejo: 'Lanza con fuerza... ¡sin miedo!',
    meta: 8,
    logro: 'Trompo de 8 s',
    estrellas: [3, 7, 11],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        let p = 0, d = 1, st = 0, spin = 0, t = 0, a = 0, best = 0;
        const fire = () => {
            if (st == 0) {
                spin = .4 + p * .8;
                t = 0;
                st = 1;
                snd.pop();
            } else if (st == 2) {
                st = 0;
                p = 0;
            }
        };
        c.onpointerdown = fire;
        return loop(() => {
            bg(x);
            if (st == 0) {
                p += d * [.012, .018, .028][D()];
                if (p > 1 || p < 0) {
                    d = -d;
                }
                p = Math.max(0, Math.min(1, p));
                x.strokeStyle = '#fff7ea';
                x.strokeRect(120, 30, 400, 22);
                x.fillStyle = p > .8 ? '#2f9e6b' : '#ff8a1f';
                x.fillRect(120, 30, 400 * p, 22);
                txt(x, 'Haz clic para lanzar', 22, [320, 80]);
            }
            if (st == 1) {
                spin -= [.0009, .0012, .0018][D()];
                t += 1 / 60;
                a += spin;
                snd.whir(spin);
                if (spin <= 0) {
                    st = 2;
                    best = +t.toFixed(1);
                    snd.toc();
                    reportar(Math.floor(t));
                    victoria(Math.floor(t));
                }
            }
            const w = st == 1 ? Math.max(0, .6 - spin) * .5 : 0, px = 320 + Math.sin(t * 4) * w * 120;
            x.fillStyle = 'rgba(0,0,0,.35)';
            x.beginPath();
            x.ellipse(px, 304, 55, 10, 0, 0, 7);
            x.fill();
            if (st == 1) {
                x.strokeStyle = 'rgba(255,179,71,' + Math.min(.5, spin) + ')';
                x.lineWidth = 2;
                x.beginPath();
                x.ellipse(px, 300, 72, 12, 0, 0, 7);
                x.stroke();
            }
            x.save();
            x.translate(px, 300);
            x.rotate(st == 2 ? 1.3 : Math.sin(t * 4) * w);
            const R = 50;
            const gg = x.createLinearGradient(-R, 0, R, 0);
            gg.addColorStop(0, '#c9560a');
            gg.addColorStop(.4, '#ffb347');
            gg.addColorStop(1, '#a8420a');
            x.fillStyle = gg;
            x.beginPath();
            x.moveTo(-R, -95);
            x.lineTo(R, -95);
            x.lineTo(0, 0);
            x.fill();
            x.fillStyle = '#e63e8c';
            x.beginPath();
            x.ellipse(0, -95, R, 12, 0, 0, 7);
            x.fill();
            x.strokeStyle = '#3b1553';
            x.lineWidth = 5;
            for (let i = 0; i < 4; i++) {
                const s = Math.sin(a + i * Math.PI / 2), k = Math.cos(a + i * Math.PI / 2);
                if (k > 0) {
                    x.beginPath();
                    x.moveTo(R * s, -95);
                    x.lineTo(R * s * .08, -8);
                    x.stroke();
                }
            }
            x.fillStyle = '#ccc';
            x.fillRect(-3, -8, 6, 12);
            x.restore();
            if (st > 0) {
                txt(x, '⏱ ' + (st == 2 ? best : t.toFixed(1)) + ' s', 24, [320, 60]);
            }
            if (st == 2) {
                txt(x, '¡Se cayó! Clic para otro lanzamiento', 20, [320, 110]);
            }
        });
    }
});
