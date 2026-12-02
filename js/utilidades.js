/* ===== UTILIDADES COMPARTIDAS ===== */
const $ = s => document.querySelector(s);

const esc = s => String(s).replace(/[<&]/g, '');

const NOMBRES_DIFICULTAD = ['Fácil', 'Medio', 'Difícil'];

/** Dificultad elegida: 0 = fácil, 1 = medio, 2 = difícil */
const D = () => +($('#dif').value || 1);

/** Crea un lienzo de 640×360 dentro de `box` y devuelve [lienzo, contexto] */
function cv(box) {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 360;
    box.appendChild(c);
    c.pos = e => {
        const r = c.getBoundingClientRect();
        return { x: (e.clientX - r.left) * 640 / r.width, y: (e.clientY - r.top) * 360 / r.height };
    };
    return [c, c.getContext('2d')];
}

/** Ciclo de animación: ejecuta `f` en cada cuadro y devuelve la función que lo detiene */
function loop(f) {
    let id, on = 1;
    (function t() {
        if (!on) {
            return;
        }
        f();
        id = requestAnimationFrame(t);
    })();
    return () => {
        on = 0;
        cancelAnimationFrame(id);
    };
}

/** Escribe texto en un lienzo: txt(ctx, texto, tamaño, [x, y], color, alineación) */
function txt(x, t, px, y, col = '#fff7ea', al = 'center') {
    x.fillStyle = col;
    x.font = `bold ${px}px Georgia`;
    x.textAlign = al;
    x.fillText(t, px ? y[0] : 0, y[1]);
}
