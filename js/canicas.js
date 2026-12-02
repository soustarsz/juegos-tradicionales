/* ===== LAS CANICAS =====
 * Física de choques entre canicas: se arrastra la canica blanca hacia atrás y se suelta para dispararla. Hay que sacar las demás del círculo. */
registrarJuego({
    id: 'canicas',
    nombre: 'Las Canicas',
    emoji: '🔮',
    historia: 'Los juegos de bolitas de barro o piedra son muy antiguos. En México se popularizaron las canicas de vidrio en el siglo XIX; se juega en un círculo dibujado en la tierra, y gana quien saca más canicas.',
    instrucciones: 'Arrastra hacia atrás tu canica (la blanca, abajo) y suelta para dispararla. Saca las canicas del círculo. Tienes 5 tiros.',
    consejo: 'Apunta con calma, la puntería lo es todo.',
    meta: 5,
    logro: 'Sacaste 5 canicas',
    estrellas: [2, 4, 7],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        let M, sh, drag, shots, fin, cx = 320, cy = 150, R = 120, res = 0;
        const mk = (X, Y, col) => ({ x: X, y: Y, vx: 0, vy: 0, r: 12, col });
        function reset() {
            M = [];
            const cols = ['#e63e8c', '#2f9e6b', '#ff8a1f', '#5e2a84'];
            for (let i = 0; i < 8; i++) {
                const q = i * Math.PI / 4;
                M.push(mk(cx + Math.cos(q) * 45, cy + Math.sin(q) * 45, cols[i % 4]));
            }
            sh = mk(320, 320, '#fff7ea');
            drag = null;
            shots = [7, 5, 4][D()];
            fin = 0;
            res = 0;
            reportar(0);
        }
        reset();
        c.onpointerdown = e => {
            if (fin) {
                reset();
                return;
            }
            const p = c.pos(e);
            if (Math.hypot(p.x - sh.x, p.y - sh.y) < 30 && !sh.vx && !sh.vy) {
                drag = p;
            }
        };
        c.onpointermove = e => {
            if (drag) {
                drag = c.pos(e);
            }
        };
        c.onpointerup = () => {
            if (drag) {
                sh.vx = (sh.x - drag.x) * .13;
                sh.vy = (sh.y - drag.y) * .13;
                drag = null;
                shots--;
                snd.pop();
            }
        };
        const A = [...[0]];
        return loop(() => {
            bg(x, 1);
            x.strokeStyle = '#fff7ea';
            x.lineWidth = 3;
            x.beginPath();
            x.arc(cx, cy, R, 0, 7);
            x.stroke();
            const all = [...M, sh];
            for (let n = 0; n < 2; n++) {
                all.forEach((a, i) => all.slice(i + 1).forEach(b => {
                    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
                    if (d < a.r + b.r && d > 0) {
                        const nx = dx / d, ny = dy / d, v = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
                        if (v > 0) {
                            if (v > .4) {
                                snd.clk(Math.min(1, v / 5));
                            }
                            a.vx -= v * nx;
                            a.vy -= v * ny;
                            b.vx += v * nx;
                            b.vy += v * ny;
                        }
                        const o = (a.r + b.r - d) / 2;
                        a.x -= nx * o;
                        a.y -= ny * o;
                        b.x += nx * o;
                        b.y += ny * o;
                    }
                }));
            }
            let mov = 0;
            all.forEach(m => {
                m.x += m.vx;
                m.y += m.vy;
                m.vx *= .985;
                m.vy *= .985;
                if (m.x < m.r || m.x > 640 - m.r) {
                    m.vx *= -1;
                    m.x = Math.max(m.r, Math.min(640 - m.r, m.x));
                }
                if (m.y < m.r || m.y > 360 - m.r) {
                    m.vy *= -1;
                    m.y = Math.max(m.r, Math.min(360 - m.r, m.y));
                }
                if (Math.hypot(m.vx, m.vy) < .05) {
                    m.vx = m.vy = 0;
                } else {
                    mov = 1;
                }
                x.fillStyle = 'rgba(0,0,0,.3)';
                x.beginPath();
                x.ellipse(m.x + 3, m.y + m.r - 2, m.r, m.r * .5, 0, 0, 7);
                x.fill();
                const g = x.createRadialGradient(m.x - 4, m.y - 4, 2, m.x, m.y, m.r);
                g.addColorStop(0, '#fff');
                g.addColorStop(1, m.col);
                x.fillStyle = g;
                x.beginPath();
                x.arc(m.x, m.y, m.r, 0, 7);
                x.fill();
                x.fillStyle = 'rgba(255,255,255,.7)';
                x.beginPath();
                x.arc(m.x - 4, m.y - 4, 3, 0, 7);
                x.fill();
            });
            if (drag) {
                x.strokeStyle = '#ff8a1f';
                x.setLineDash([6, 6]);
                x.beginPath();
                x.moveTo(sh.x, sh.y);
                x.lineTo(sh.x * 2 - drag.x, sh.y * 2 - drag.y);
                x.stroke();
                x.setLineDash([]);
            }
            const out = M.filter(m => Math.hypot(m.x - cx, m.y - cy) > R + m.r).length;
            if (out != res) {
                res = out;
                reportar(out);
            }
            if (!mov && !drag && sh.y < 340 && !fin) {
                sh.x = 320;
                sh.y = 320;
                if (shots <= 0) {
                    fin = 1;
                    victoria(out);
                }
            }
            txt(x, 'Tiros: ' + shots + '   Fuera: ' + out, 20, [320, 345]);
            if (fin) {
                txt(x, 'Fin. Clic para reiniciar', 26, [320, cy - R - 10 + 10]);
            }
        });
    }
});
