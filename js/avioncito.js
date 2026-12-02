/* ===== EL AVIONCITO =====
 * Una barra de equilibrio decide si el tejo y cada salto salen bien. Hay que recorrer las 8 casillas hasta el cielo. */
registrarJuego({
    id: 'avioncito',
    nombre: 'El Avioncito',
    emoji: '✈️',
    historia: 'También llamado rayuela, se cree que viene de la antigua Roma, donde se usaba para ejercitar el equilibrio. En México se dibuja con gis en el patio: casillas numeradas y el "cielo" al final. Se lanza un tejo (piedrita) y se salta en un pie sin pisar la casilla donde cayó.',
    instrucciones: 'Una barra de equilibrio se mueve de lado a lado. Haz clic (o toca) cuando el marcador esté en la zona verde: primero para lanzar el tejo y luego para cada salto. Si fallas, pierdes el equilibrio. Llega al cielo en cada casilla.',
    consejo: 'Lanza con calma y salta con equilibrio.',
    meta: 4,
    logro: '4 casillas completas',
    estrellas: [2, 5, 8],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        const X0 = 70, W = 60, Y = 225, sp = [.014, .02, .03][D()], zw = [.38, .28, .2][D()];
        let lv = 1, ph = 0, pos = 0, m = 0, dm = 1, an = null, fin = 0, msg = '¡Lanza tu tejo!';
        const sx = i => i < 1 ? X0 - 30 : i > 8 ? X0 + 8 * W + 45 : X0 + (i - 1) * W + W / 2, ok = () => Math.abs(m - .5) < zw / 2;
        c.onpointerdown = () => {
            if (fin) {
                lv = 1;
                ph = 0;
                pos = 0;
                fin = 0;
                msg = '¡Lanza tu tejo!';
                reportar(0);
                return;
            }
            if (an) {
                return;
            }
            if (!ok()) {
                fin = 1;
                snd.mal();
                msg = '¡Perdiste el equilibrio!';
                victoria(lv - 1);
                return;
            }
            if (ph == 0) {
                ph = 1;
                pos = 0;
                snd.pop();
                msg = '¡Buen tiro! Ahora salta';
                return;
            }
            let n = pos + 1;
            if (n == lv) {
                n++;
            }
            snd.ok();
            an = { f: pos, t: Math.min(n, 9), k: 0 };
        };
        return loop(() => {
            bg(x, 1);
            if (!fin) {
                m += dm * sp;
                if (m > 1 || m < 0) {
                    dm = -dm;
                    m = Math.max(0, Math.min(1, m));
                }
            }
            x.fillStyle = 'rgba(0,0,0,.45)';
            x.fillRect(120, 24, 400, 16);
            x.fillStyle = '#2f9e6b';
            x.fillRect(120 + 400 * (.5 - zw / 2), 24, 400 * zw, 16);
            x.fillStyle = '#fff7ea';
            x.fillRect(120 + 400 * m - 2, 18, 4, 28);
            x.lineWidth = 3;
            x.strokeStyle = 'rgba(255,247,234,.9)';
            for (let i = 1; i <= 8; i++) {
                const a = X0 + (i - 1) * W;
                x.fillStyle = ph == 0 && i == lv ? 'rgba(255,138,31,.4)' : 'rgba(255,255,255,.07)';
                x.fillRect(a, Y, W, W);
                x.strokeRect(a, Y, W, W);
                txt(x, i, 26, [a + W / 2, Y + W / 2 + 9], 'rgba(255,247,234,.85)');
            }
            x.beginPath();
            x.arc(X0 + 8 * W, Y + W / 2, 32, -1.57, 1.57);
            x.stroke();
            txt(x, 'CIELO', 13, [X0 + 8 * W + 34, Y + W / 2 + 5], '#ffb347');
            if (ph == 1) {
                x.fillStyle = '#bbb';
                x.beginPath();
                x.ellipse(sx(lv), Y + W / 2 + 6, 12, 8, 0, 0, 7);
                x.fill();
                x.fillStyle = 'rgba(255,255,255,.7)';
                x.beginPath();
                x.arc(sx(lv) - 4, Y + W / 2 + 3, 3, 0, 7);
                x.fill();
            }
            let px = sx(pos), py = 0;
            if (an) {
                an.k += 1 / 16;
                const h = Math.min(an.k, 1);
                px = sx(an.f) + (sx(an.t) - sx(an.f)) * h;
                py = -Math.sin(h * Math.PI) * 45;
                if (an.k >= 1) {
                    pos = an.t;
                    an = null;
                    if (pos == 9) {
                        reportar(lv);
                        snd.win();
                        lv++;
                        ph = 0;
                        pos = 0;
                        msg = lv > 8 ? '¡Completaste todo el avioncito!' : '¡Subiste al cielo! Casilla ' + lv;
                        if (lv > 8) {
                            fin = 2;
                            victoria(8);
                        }
                    }
                }
            }
            x.fillStyle = 'rgba(0,0,0,.3)';
            x.beginPath();
            x.ellipse(px, Y + W / 2 + 18, 16 - py * .1, 5, 0, 0, 7);
            x.fill();
            x.font = '44px serif';
            x.textAlign = 'center';
            x.fillText('🧒', px, Y + W / 2 + 10 + py);
            txt(x, msg, 22, [320, 90]);
            txt(x, 'Casilla objetivo: ' + Math.min(lv, 8), 18, [320, 120], '#ffb347');
            if (fin == 1) {
                txt(x, 'Clic para reiniciar', 20, [320, 160]);
            }
            if (fin == 2) {
                txt(x, '🎉 ¡Ganaste! Clic para jugar otra vez', 20, [320, 160]);
            }
        });
    }
});
