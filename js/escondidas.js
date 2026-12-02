/* ===== LAS ESCONDIDAS =====
 * Una voz cuenta hasta diez y luego se buscan niños escondidos tras cinco objetos. El juego avisa si estás frío o caliente. */
registrarJuego({
    id: 'escondidas',
    nombre: 'Las Escondidas',
    emoji: '🙈',
    historia: 'Es un juego tan antiguo y universal que no se sabe dónde nació. En México quien busca cuenta hasta diez con los ojos cerrados y grita "¡Listo o no, ahí voy!". Quien llega primero a la base se salva diciendo "¡Por mí y por todos mis compañeros!".',
    instrucciones: 'Escucha la cuenta hasta diez. Luego haz clic en los escondites (arbusto, barril, muro, carreta y casa) para encontrar a tus amigos. Te diré si estás frío o calientito. Cada intento fallido te quita 2 segundos.',
    consejo: 'Cuenta hasta diez y busca bien detrás de todo.',
    meta: 30,
    logro: 'Encontraste a todos',
    estrellas: [10, 30, 50],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        const OX = [85, 205, 320, 435, 550];
        let hid, fo, em, tm, ph, cnt, msg, sc, fin, ni;
        function ini() {
            hid = [0, 1, 2, 3, 4].sort(() => Math.random() - .5).slice(0, [2, 3, 4][D()]);
            fo = [];
            em = [];
            tm = [40, 30, 22][D()];
            ph = 0;
            cnt = 0;
            sc = 0;
            fin = 0;
            msg = 'Cierra los ojitos y cuenta...';
            reportar(0);
            clearInterval(ni);
            ni = setInterval(() => {
                if (ph == 0) {
                    cnt++;
                    if (cnt >= 10) {
                        ph = 1;
                        msg = '¡Listo o no, ahí voy!';
                    }
                }
            }, 800);
            snd.say('Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. ¡Listo o no, ahí voy!');
        }
        ini();
        c.onpointerdown = e => {
            if (fin) {
                ini();
                return;
            }
            if (ph != 1) {
                return;
            }
            const p = c.pos(e), i = OX.findIndex(o => Math.abs(p.x - o) < 52);
            if (i < 0 || p.y < 150 || p.y > 300 || fo.includes(i) || em.includes(i)) {
                return;
            }
            if (hid.includes(i)) {
                fo.push(i);
                sc += 10;
                snd.ok();
                msg = '¡Te encontré! 🎉';
                reportar(sc);
                if (fo.length == hid.length) {
                    sc += Math.ceil(tm);
                    fin = 2;
                    reportar(sc);
                    snd.win();
                    victoria(sc);
                    msg = '¡Los encontraste a todos!';
                }
            } else {
                em.push(i);
                const d = Math.min(...hid.filter(h => !fo.includes(h)).map(h => Math.abs(h - i)));
                tm -= 2;
                snd.mal();
                msg = d == 1 ? '¡Calientito! 🔥' : d == 2 ? 'Tibio...' : '¡Frío! ❄️';
            }
        };
        const O = (k, X) => {
            if (k == 0) {
                [[-22, 10, 34, '#2f9e6b'], [22, 10, 34, '#2f9e6b'], [0, -8, 40, '#46c08a'], [0, 16, 36, '#2f9e6b']].forEach(b => {
                    x.fillStyle = b[3];
                    x.beginPath();
                    x.arc(X + b[0], 255 + b[1], b[2], 0, 7);
                    x.fill();
                });
                x.fillStyle = '#e63e8c';
                [[-20, 0], [15, -10], [0, 15], [25, 12]].forEach(f => {
                    x.beginPath();
                    x.arc(X + f[0], 255 + f[1], 4, 0, 7);
                    x.fill();
                });
            }
            if (k == 1) {
                x.fillStyle = '#8a5a2b';
                x.fillRect(X - 34, 225, 68, 67);
                x.fillStyle = '#3b2414';
                x.fillRect(X - 34, 238, 68, 6);
                x.fillRect(X - 34, 275, 68, 6);
                x.fillStyle = '#a8743a';
                x.beginPath();
                x.ellipse(X, 225, 34, 9, 0, 0, 7);
                x.fill();
            }
            if (k == 2) {
                x.fillStyle = '#9a8f98';
                x.fillRect(X - 52, 215, 104, 77);
                x.strokeStyle = '#5c525c';
                x.lineWidth = 2;
                for (let r = 0; r < 3; r++) {
                    x.strokeRect(X - 52, 215 + r * 26, 104, 26);
                    for (let q = 0; q < 3; q++) {
                        x.beginPath();
                        x.moveTo(X - 52 + (q * 35 + (r % 2 ? 17 : 0)), 215 + r * 26);
                        x.lineTo(X - 52 + (q * 35 + (r % 2 ? 17 : 0)), 241 + r * 26);
                        x.stroke();
                    }
                }
            }
            if (k == 3) {
                x.fillStyle = '#c9560a';
                x.fillRect(X - 48, 235, 96, 45);
                x.fillStyle = '#ff8a1f';
                [0, 1, 2, 3].forEach(i => x.fillRect(X - 44 + i * 24, 238, 18, 39));
                x.fillStyle = '#3b2414';
                [-28, 28].forEach(w => {
                    x.beginPath();
                    x.arc(X + w, 285, 18, 0, 7);
                    x.fill();
                    x.fillStyle = '#ffb347';
                    x.beginPath();
                    x.arc(X + w, 285, 6, 0, 7);
                    x.fill();
                    x.fillStyle = '#3b2414';
                });
                x.strokeStyle = '#8a5a2b';
                x.lineWidth = 5;
                x.beginPath();
                x.moveTo(X + 48, 245);
                x.lineTo(X + 78, 225);
                x.stroke();
            }
            if (k == 4) {
                x.fillStyle = '#ffb347';
                x.fillRect(X - 44, 205, 88, 87);
                x.fillStyle = '#e63e8c';
                x.beginPath();
                x.moveTo(X - 56, 205);
                x.lineTo(X, 158);
                x.lineTo(X + 56, 205);
                x.fill();
                x.fillStyle = '#5e2a84';
                x.fillRect(X - 12, 250, 24, 42);
                x.fillStyle = '#fff7ea';
                x.fillRect(X - 36, 220, 18, 18);
                x.fillRect(X + 18, 220, 18, 18);
            }
        };
        return (() => {
            const st = loop(() => {
                bg(x);
                if (ph == 1 && !fin) {
                    tm -= 1 / 60;
                    if (tm <= 0) {
                        tm = 0;
                        fin = 1;
                        msg = '¡Se acabó el tiempo!';
                        victoria(sc);
                    }
                }
                x.font = '46px serif';
                x.textAlign = 'center';
                hid.forEach(h => {
                    if (!fo.includes(h)) {
                        x.fillText('🧒', OX[h] + (h % 2 ? 8 : -8), 288);
                    }
                });
                OX.forEach((o, i) => {
                    O(i, o);
                    if (em.includes(i)) {
                        txt(x, '✗', 34, [o, 240], 'rgba(255,255,255,.6)');
                    }
                });
                fo.forEach(h => {
                    x.font = '54px serif';
                    x.textAlign = 'center';
                    x.fillText('🧒', OX[h], 232 + Math.sin(Date.now() / 150) * 5);
                });
                if (ph == 0) {
                    x.fillStyle = 'rgba(19,10,28,.86)';
                    x.fillRect(0, 0, 640, 360);
                    txt(x, String(cnt), 110, [320, 210], '#ffb347');
                    txt(x, 'Cuenta hasta 10 con los ojos cerrados...', 20, [320, 60]);
                } else {
                    txt(x, '⏱ ' + Math.ceil(tm) + '   🙈 ' + fo.length + '/' + hid.length, 22, [320, 34]);
                    txt(x, msg, 22, [320, 70], '#ffb347');
                }
                if (fin) {
                    txt(x, 'Clic para jugar otra vez', 20, [320, 110]);
                }
            });
            return () => {
                st();
                clearInterval(ni);
                if (window.speechSynthesis) {
                    speechSynthesis.cancel();
                }
            };
        })();
    }
});
