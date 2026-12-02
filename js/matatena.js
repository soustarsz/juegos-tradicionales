/* ===== LA MATATENA =====
 * La pelota sube y baja durante un tiempo limitado; en ese tiempo se tocan las piedras que toca el nivel (1, 2, 3 y 6 a la vez). */
registrarJuego({
    id: 'matatena',
    nombre: 'La Matatena',
    emoji: '🔴',
    historia: 'También se conoce como "jacks" o "piedritas". Es un juego muy antiguo: en la antigüedad se jugaba con huesitos o piedras, y hoy en México se juega con 6 piezas y una pelota pequeña. Se lanza la pelota, se recogen piedras antes de que caiga y se atrapa con la misma mano.',
    instrucciones: 'Toca la pantalla para lanzar la pelota. Mientras sube y baja, toca las piedras para recogerlas: en el nivel 1 recoges 1, luego 2, luego 3 y al final las 6 juntas. Si la pelota cae sin que hayas recogido las correctas, pierdes una vida (tienes 3).',
    consejo: 'Rápido y con buena puntería: ¡recoge antes de que caiga!',
    meta: 12,
    logro: '12 piedras recogidas',
    estrellas: [3, 9, 14],
    nuevo: true,
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        const T = [1.5, 1.15, .9][D()], K = [1, 2, 3, 6], N = 6;
        let lv = 0, J = [], ph = 0, t = 0, pk = [], sc = 0, vid = 3, fin = 0, msg = 'Toca para lanzar la pelota';
        const spawn = () => {
            J = [];
            for (let g = 0; J.length < N && g < 500; g++) {
                const p = { x: 90 + Math.random() * 460, y: 235 + Math.random() * 75 };
                if (J.every(q => Math.hypot(q.x - p.x, q.y - p.y) > 58)) {
                    J.push(p);
                }
            }
        };
        spawn();
        c.onpointerdown = e => {
            if (fin) {
                lv = 0;
                sc = 0;
                vid = 3;
                fin = 0;
                ph = 0;
                spawn();
                msg = 'Toca para lanzar la pelota';
                reportar(0);
                return;
            }
            if (ph == 0) {
                ph = 1;
                t = 0;
                pk = [];
                snd.whoosh();
                msg = '¡Recoge ' + K[lv] + (K[lv] > 1 ? ' piedras!' : ' piedra!');
                return;
            }
            const p = c.pos(e), j = J.findIndex((q, i) => !pk.includes(i) && Math.hypot(q.x - p.x, q.y - p.y) < 30);
            if (j >= 0 && pk.length < K[lv]) {
                pk.push(j);
                snd.bean();
            }
        };
        const jack = (X, Y, hl) => {
            x.fillStyle = 'rgba(0,0,0,.3)';
            x.beginPath();
            x.ellipse(X, Y + 10, 18, 6, 0, 0, 7);
            x.fill();
            if (hl) {
                x.save();
                x.shadowColor = '#ffb347';
                x.shadowBlur = 16;
            }
            [0, 1.05, 2.1].forEach(a => {
                const dx = Math.cos(a) * 17, dy = Math.sin(a) * 10;
                x.strokeStyle = hl ? '#ffd08a' : '#e4e4f2';
                x.lineWidth = 4;
                x.lineCap = 'round';
                x.beginPath();
                x.moveTo(X - dx, Y - dy - (hl ? 10 : 0));
                x.lineTo(X + dx, Y + dy - (hl ? 10 : 0));
                x.stroke();
                [-1, 1].forEach(s => {
                    const g = x.createRadialGradient(X + s * dx - 1, Y + s * dy - (hl ? 11 : 1), 1, X + s * dx, Y + s * dy - (hl ? 10 : 0), 5);
                    g.addColorStop(0, '#fff');
                    g.addColorStop(1, hl ? '#ff8a1f' : '#9a9ab8');
                    x.fillStyle = g;
                    x.beginPath();
                    x.arc(X + s * dx, Y + s * dy - (hl ? 10 : 0), 5, 0, 7);
                    x.fill();
                });
            });
            if (hl) {
                x.restore();
            }
        };
        return loop(() => {
            bg(x, 1);
            let u = 0;
            if (ph == 1) {
                t += 1 / 60;
                u = t / T;
                if (u >= 1) {
                    ph = 0;
                    if (pk.length == K[lv]) {
                        J = J.filter((_, i) => !pk.includes(i));
                        sc += K[lv];
                        reportar(sc);
                        snd.ok();
                        msg = '¡Atrapada!';
                        if (!J.length) {
                            lv++;
                            snd.win();
                            if (lv >= K.length) {
                                fin = 2;
                                msg = '¡Completaste la matatena! 🎉';
                                victoria(sc);
                            } else {
                                spawn();
                                msg = '¡Nivel ' + (lv + 1) + '! Recoge de ' + K[lv] + ' en ' + K[lv];
                            }
                        }
                    } else {
                        vid--;
                        snd.mal();
                        msg = '¡Se cayó la pelota!';
                        if (vid <= 0) {
                            fin = 1;
                            msg = 'Fin del juego';
                            victoria(sc);
                        }
                    }
                    pk = [];
                    u = 0;
                }
            }
            J.forEach((q, i) => jack(q.x, q.y, pk.includes(i) && ph == 1));
            const by = 330 - 4 * 210 * u * (1 - u);
            if (ph == 1) {
                x.fillStyle = 'rgba(0,0,0,.25)';
                x.beginPath();
                x.ellipse(320, 338, 18 - u * 8 * Math.sin(u * 3.14), 5, 0, 0, 7);
                x.fill();
            }
            const g = x.createRadialGradient(314, by - 6, 2, 320, by, 15);
            g.addColorStop(0, '#ffd0e4');
            g.addColorStop(1, '#e63e8c');
            x.fillStyle = g;
            x.beginPath();
            x.arc(320, by, 14, 0, 7);
            x.fill();
            x.font = '42px serif';
            x.textAlign = 'center';
            x.fillText('🤚', 320, 360);
            if (ph == 1) {
                x.fillStyle = 'rgba(0,0,0,.4)';
                x.fillRect(220, 52, 200, 8);
                x.fillStyle = u > .75 ? '#e63e8c' : '#ffb347';
                x.fillRect(220, 52, 200 * (1 - u), 8);
            }
            txt(x, 'Nivel ' + Math.min(lv + 1, 4) + '   Vidas: ' + '❤'.repeat(Math.max(vid, 0)), 20, [320, 34]);
            txt(x, msg, 22, [320, 84], '#ffb347');
            if (fin) {
                txt(x, 'Clic para jugar otra vez', 20, [320, 118]);
            }
        });
    }
});
