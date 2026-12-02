/* ===== LA CUERDA =====
 * La cuerda gira y se acelera con cada salto. Se salta con ESPACIO o con un clic justo antes de que pase por los pies. */
registrarJuego({
    id: 'cuerda',
    nombre: 'La Cuerda',
    emoji: '🪢',
    historia: 'Saltar la cuerda ha sido juego de patio y de calle por generaciones. En México acompaña rimas como "el cochinito" y se juega solo o en grupo, mientras dos personas giran la cuerda.',
    instrucciones: 'Presiona ESPACIO (o toca la pantalla) para saltar justo antes de que la cuerda pase por tus pies. Cada salto suma, y la cuerda se acelera.',
    consejo: 'Salta justo antes de que pase la cuerda. ¡Tú puedes!',
    meta: 10,
    logro: '10 saltos',
    estrellas: [3, 8, 15],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        let th = 0, sp = [.035, .045, .06][D()], py = 0, vy = 0, sc = 0, fin = 0, prev = 0;
        const jump = () => {
            if (fin) {
                fin = 0;
                sc = 0;
                sp = [.035, .045, .06][D()];
                th = 0;
                reportar(0);
                return;
            }
            if (py == 0) {
                vy = 11;
                snd.jump();
            }
        };
        c.onpointerdown = jump;
        const key = e => {
            if (e.code == 'Space') {
                e.preventDefault();
                jump();
            }
        };
        document.addEventListener('keydown', key);
        const st = loop(() => {
            bg(x);
            if (!fin) {
                th += sp;
                if (py > 0 || vy > 0) {
                    py += vy;
                    vy -= .7;
                    if (py <= 0) {
                        py = 0;
                        vy = 0;
                    }
                }
            }
            const ry = 230 - 110 * Math.cos(th);
            if (!fin && Math.sin(th) > 0 && prev < 300 && ry >= 300) {
                snd.whoosh();
                if (py > 25) {
                    sc++;
                    sp += .002;
                    snd.ok();
                    reportar(sc);
                } else {
                    fin = 1;
                    snd.mal();
                    victoria(sc);
                }
            }
            prev = ry;
            x.strokeStyle = '#ff8a1f';
            x.lineWidth = 5;
            x.beginPath();
            x.moveTo(150, 230);
            x.quadraticCurveTo(320, ry * 2 - 230, 490, 230);
            x.stroke();
            x.fillStyle = '#2f9e6b';
            x.fillRect(140, 220, 14, 80);
            x.fillRect(486, 220, 14, 80);
            x.fillStyle = 'rgba(0,0,0,.3)';
            x.beginPath();
            x.ellipse(320, 304, 30 - py * .1, 7, 0, 0, 7);
            x.fill();
            x.font = '64px serif';
            x.textAlign = 'center';
            x.fillText(fin ? '💀' : '💃', 320, 300 - py + 0);
            txt(x, 'Saltos: ' + sc, 24, [320, 40]);
            if (fin) {
                txt(x, '¡Te atrapó la cuerda! Espacio para reiniciar', 20, [320, 80]);
            }
        });
        return () => {
            st();
            document.removeEventListener('keydown', key);
        };
    }
});
