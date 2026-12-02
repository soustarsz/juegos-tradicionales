/* ===== LA PIÑATA =====
 * La piñata se mece como un péndulo; el golpe solo acierta si pasa por la zona del centro. Al romperla caen dulces. */
registrarJuego({
    id: 'pinata',
    nombre: 'La Piñata',
    emoji: '🪅',
    historia: 'Se cree que nació en China y que pasó a Italia ("pignatta", olla de barro) y luego a España. Según la tradición, los frailes agustinos de Acolman la usaron en 1586 en las posadas; sus siete picos representan los pecados capitales y los dulces, la recompensa.',
    instrucciones: 'La piñata se mece. Haz clic para dar el garrotazo justo cuando pase por la zona del centro. Rómpela antes de que se acabe el tiempo y ¡llueven los dulces!',
    consejo: 'Espera a que pase por el centro... ¡y pégale!',
    meta: 30,
    logro: '30 puntos con la piñata',
    estrellas: [10, 25, 45],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        const spd = [1.5, 2.1, 2.9][D()], zone = [64, 50, 38][D()], TM = [35, 30, 25][D()];
        let t = 0, hits = 0, need, sc = 0, tm = TM, fin = 0, sw = 0, P = [], pin = 1, wait = 0, shake = 0, fl = 0;
        const COL = ['#e63e8c', '#ff8a1f', '#2f9e6b', '#5e2a84', '#ffb347', '#e63e8c', '#2f9e6b'];
        const nd = () => {
            need = [4, 6, 8][D()];
            hits = 0;
            pin = 1;
        };
        nd();
        const pos = () => {
            const a = Math.sin(t * spd) * .85;
            return [320 + Math.sin(a) * 170, 30 + Math.cos(a) * 165, a];
        };
        const boom = (X, Y, n, cs) => {
            for (let i = 0; i < n; i++) {
                P.push({ x: X, y: Y, vx: (Math.random() - .5) * 10, vy: -Math.random() * 9 - 2, c: cs[Math.random() * cs.length | 0], r: 3 + Math.random() * 3 });
            }
        };
        c.onpointerdown = () => {
            if (fin) {
                t = 0;
                sc = 0;
                tm = TM;
                fin = 0;
                P = [];
                nd();
                reportar(0);
                return;
            }
            if (!sw) {
                sw = 1;
            }
        };
        return loop(() => {
            bg(x);
            if (!fin) {
                t += 1 / 60;
                tm -= 1 / 60;
                if (tm <= 0) {
                    fin = 1;
                    tm = 0;
                    victoria(sc);
                }
            }
            x.fillStyle = 'rgba(255,255,255,.06)';
            x.fillRect(320 - zone, 50, zone * 2, 200);
            x.strokeStyle = 'rgba(255,255,255,.3)';
            x.setLineDash([6, 8]);
            x.beginPath();
            x.moveTo(320, 50);
            x.lineTo(320, 250);
            x.stroke();
            x.setLineDash([]);
            if (sw) {
                sw++;
                if (sw == 8 && pin) {
                    const [px, py] = pos();
                    if (Math.abs(px - 320) < zone) {
                        hits++;
                        sc++;
                        shake = 10;
                        fl = 6;
                        snd.toc();
                        boom(px, py, 8, COL);
                        if (hits >= need) {
                            boom(px, py, 45, ['#ff8a1f', '#e63e8c', '#2f9e6b', '#ffb347', '#fff7ea']);
                            pin = 0;
                            wait = 70;
                            sc += 10;
                            snd.win();
                        }
                        reportar(sc);
                    } else {
                        snd.whoosh();
                    }
                }
                if (sw > 15) {
                    sw = 0;
                }
            }
            if (pin) {
                const [px, py, a] = pos();
                x.strokeStyle = '#d9c7a0';
                x.lineWidth = 3;
                x.beginPath();
                x.moveTo(320, 0);
                x.lineTo(px, py - 40);
                x.stroke();
                x.save();
                x.translate(px + (shake > 0 ? Math.sin(shake * 3) * 5 : 0), py);
                x.rotate(a + (shake > 0 ? Math.sin(shake * 2) * .12 : 0));
                for (let i = 0; i < 7; i++) {
                    const q = i * 2 * Math.PI / 7 - Math.PI / 2, C = Math.cos, S_ = Math.sin;
                    x.fillStyle = COL[i];
                    x.beginPath();
                    x.moveTo(C(q - .42) * 26, S_(q - .42) * 26);
                    x.lineTo(C(q) * 66, S_(q) * 66);
                    x.lineTo(C(q + .42) * 26, S_(q + .42) * 26);
                    x.closePath();
                    x.fill();
                    x.strokeStyle = 'rgba(255,255,255,.55)';
                    x.lineWidth = 2;
                    x.beginPath();
                    x.moveTo(C(q) * 28, S_(q) * 28);
                    x.lineTo(C(q) * 64, S_(q) * 64);
                    x.stroke();
                    x.strokeStyle = COL[(i + 3) % 7];
                    x.lineWidth = 3;
                    for (let j = -1; j <= 1; j++) {
                        x.beginPath();
                        x.moveTo(C(q) * 66 + j * 4, S_(q) * 66);
                        x.lineTo(C(q) * 76 + j * 5, S_(q) * 76 + 4);
                        x.stroke();
                    }
                }
                const g = x.createRadialGradient(-8, -8, 3, 0, 0, 32);
                g.addColorStop(0, '#ffe3a8');
                g.addColorStop(1, '#e63e8c');
                x.fillStyle = g;
                x.beginPath();
                x.arc(0, 0, 30, 0, 7);
                x.fill();
                x.fillStyle = '#3b1553';
                x.beginPath();
                x.arc(-9, -3, 3.5, 0, 7);
                x.arc(9, -3, 3.5, 0, 7);
                x.fill();
                x.strokeStyle = '#3b1553';
                x.lineWidth = 2.5;
                x.beginPath();
                x.arc(0, 6, 9, .2, 2.9);
                x.stroke();
                if (fl > 0) {
                    x.fillStyle = 'rgba(255,255,255,.5)';
                    x.beginPath();
                    x.arc(0, 0, 34, 0, 7);
                    x.fill();
                }
                x.restore();
            }
            if (shake > 0) {
                shake--;
            }
            if (fl > 0) {
                fl--;
            }
            if (!pin) {
                wait--;
                if (wait <= 0 && !fin) {
                    nd();
                }
            }
            const ang = sw ? -1.7 + (-2.62 + 1.7) * Math.sin(Math.PI * (sw - 1) / 14) : -1.7, bx = 570 + Math.cos(ang) * 280, by = 335 + Math.sin(ang) * 280;
            x.lineCap = 'round';
            x.lineWidth = 14;
            x.strokeStyle = '#fff7ea';
            x.beginPath();
            x.moveTo(570, 335);
            x.lineTo(bx, by);
            x.stroke();
            x.setLineDash([14, 14]);
            x.strokeStyle = '#e63e8c';
            x.beginPath();
            x.moveTo(570, 335);
            x.lineTo(bx, by);
            x.stroke();
            x.setLineDash([]);
            x.lineCap = 'butt';
            P.forEach(p => {
                p.vy += .4;
                p.x += p.vx;
                p.y += p.vy;
                if (p.y > 322) {
                    p.y = 322;
                    p.vy *= -.35;
                    p.vx *= .7;
                }
                x.fillStyle = p.c;
                x.beginPath();
                x.arc(p.x, p.y, p.r, 0, 7);
                x.fill();
            });
            if (P.length > 260) {
                P.splice(0, P.length - 260);
            }
            txt(x, '⏱ ' + Math.ceil(tm) + '   🍬 ' + sc, 22, [320, 34]);
            x.fillStyle = 'rgba(0,0,0,.4)';
            x.fillRect(220, 48, 200, 8);
            x.fillStyle = '#ffb347';
            x.fillRect(220, 48, 200 * (pin ? hits / need : 1), 8);
            if (fin) {
                txt(x, '¡Tiempo! Clic para reiniciar', 24, [320, 170]);
            }
        });
    }
});
