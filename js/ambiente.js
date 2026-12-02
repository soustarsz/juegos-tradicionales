/* ===== AMBIENTE: pétalos de cempasúchil que caen suavemente ===== */
function iniciarAmbiente() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    const lienzo = $('#amb'), ctx = lienzo.getContext('2d');
    let ancho, alto;
    const ajustar = () => {
        ancho = lienzo.width = innerWidth;
        alto = lienzo.height = innerHeight;
    };
    ajustar();
    addEventListener('resize', ajustar);
    const colores = ['#ff8a1f', '#ffb347', '#ffa726'];
    const petalos = Array.from({ length: 16 }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        tam: 4 + Math.random() * 5,
        vel: .25 + Math.random() * .4,
        ang: Math.random() * 6,
        osc: 1 + Math.random() * 2,
        color: colores[Math.random() * 3 | 0]
    }));
    (function dibujar() {
        ctx.clearRect(0, 0, ancho, alto);
        petalos.forEach(p => {
            p.y += p.vel;
            p.ang += .01;
            p.x += Math.sin(p.ang * p.osc) * .5;
            if (p.y > alto + 10) {
                p.y = -10;
                p.x = Math.random() * ancho;
            }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.ang);
            ctx.globalAlpha = .5;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.tam, p.tam * .5, 0, 0, 7);
            ctx.fill();
            ctx.restore();
        });
        requestAnimationFrame(dibujar);
    })();
}
