/* ===== EL BALERO =====
 * La bola se lanza hacia arriba; el palo sigue al mouse y hay que atraparla con la punta al caer. Tres vidas. */
registrarJuego({
    id: 'balero',
    nombre: 'El Balero',
    emoji: '🪃',
    historia: 'Hay versiones del balero en muchas culturas antiguas. En México se talla en madera, con una bola unida con un cordel a un palo. Lo vuelven a poner de moda las ferias y las tradiciones de pueblo, y se dice que viene del juego francés "bilboquet".',
    instrucciones: 'Mueve el mouse (o el dedo) para colocar el palo bajo la bola. Haz clic para lanzarla y atrápala con la punta al caer. Tienes 3 vidas.',
    consejo: 'Ojo a la bola y mueve el palo con cuidadito.',
    meta: 5,
    logro: '5 atrapadas seguidas',
    estrellas: [3, 6, 10],
    iniciar: (caja, reportar) => {
        const [c, x] = cv(caja);
        let mx = 320, bx = 320, by = 250, vy = 0, vx = 0, air = 0, vidas = 3, racha = 0, fin = 0, msg = '';
        c.onpointermove = e => mx = c.pos(e).x;
        c.onpointerdown = e => {
            mx = c.pos(e).x;
            if (fin) {
                fin = 0;
                vidas = 3;
                racha = 0;
                reportar(0);
                return;
            }
            if (!air) {
                air = 1;
                snd.whoosh();
                vy = -14;
                vx = (Math.random() - .5) * 5;
            }
        };
        return loop(() => {
            bg(x);
            const sy = 290;
            if (air) {
                vy += .35;
                by += vy;
                bx += vx;
                if (bx < 20 || bx > 620) {
                    vx *= -1;
                }
                if (vy > 0 && by >= sy - 35) {
                    air = 0;
                    if (Math.abs(bx - mx) < [32, 22, 15][D()]) {
                        racha++;
                        snd.toc();
                        reportar(racha);
                        msg = '¡Atrapada!';
                    } else {
                        vidas--;
                        snd.mal();
                        racha = 0;
                        msg = '¡Fallaste!';
                        if (vidas <= 0) {
                            fin = 1;
                            victoria(partida.puntaje);
                        }
                    }
                    by = 250;
                }
            } else {
                bx += (mx - bx) * .2;
            }
            x.fillStyle = 'rgba(0,0,0,.3)';
            x.beginPath();
            x.ellipse(bx, sy + 42, 20, 5, 0, 0, 7);
            x.fill();
            x.strokeStyle = '#fff7ea';
            x.lineWidth = 2;
            x.beginPath();
            x.moveTo(mx, sy - 30);
            x.quadraticCurveTo((mx + bx) / 2, Math.max(by, sy - 40) + 30, bx, by + 14);
            x.stroke();
            x.fillStyle = '#8a5a2b';
            x.beginPath();
            x.moveTo(mx - 14, sy + 40);
            x.lineTo(mx + 14, sy + 40);
            x.lineTo(mx + 8, sy - 10);
            x.lineTo(mx - 8, sy - 10);
            x.fill();
            x.fillStyle = '#ccc';
            x.fillRect(mx - 2, sy - 38, 4, 30);
            const g = x.createRadialGradient(bx - 6, by - 6, 3, bx, by, 24);
            g.addColorStop(0, '#ffd08a');
            g.addColorStop(1, '#e63e8c');
            x.fillStyle = g;
            x.beginPath();
            x.arc(bx, by, 22, 0, 7);
            x.fill();
            x.fillStyle = '#3b1553';
            x.beginPath();
            x.arc(bx, by + 20, 5, 0, 7);
            x.fill();
            x.fillStyle = 'rgba(255,255,255,.6)';
            x.beginPath();
            x.arc(bx - 8, by - 8, 5, 0, 7);
            x.fill();
            txt(x, 'Vidas: ' + '❤'.repeat(Math.max(vidas, 0)), 22, [320, 34]);
            txt(x, fin ? 'Fin. Clic para reiniciar' : msg, 22, [320, 70]);
        });
    }
});
