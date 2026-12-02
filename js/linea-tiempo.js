/* ===== LÍNEA DEL TIEMPO ===== */
const HITOS = [
    ['Antes de 1521', 'Los pueblos mesoamericanos ya jugaban con pelotas, semillas y piedras (como el patolli y el juego de pelota). Se cree que de esta época vienen los juegos de trompos y bolitas de barro. 🏺'],
    ['1521 – 1600', 'Con la llegada de los españoles se mezclan culturas: llegan el trompo, las canicas y la cuerda europeos y se combinan con los juegos locales. 🌎'],
    ['1586', 'Según la tradición, los frailes agustinos de Acolman usan piñatas en las posadas para enseñar la fe. 🪅'],
    ['Siglo XVIII', 'La lotería llega de Italia a la Nueva España y se vuelve un pasatiempo de fiestas y ferias. 🃏'],
    ['1887', 'Don Clemente Jacques imprime la lotería con las imágenes que hoy conocemos: El Gallo, La Dama, La Muerte... 🐓'],
    ['Siglo XIX', 'Las canicas de vidrio se popularizan y los juegos de calle (avioncito, escondidas, cuerda) llenan plazas y patios. 🔮'],
    ['Siglo XX', 'El balero y el trompo se venden como juguetes artesanales de madera en mercados y ferias; los recreos y las fiestas mantienen vivos los juegos. 🪀'],
    ['Hoy', 'Se rescatan en escuelas, museos y festivales, y viven también en versión digital, como este proyecto. 💻']
];

function pintarLinea() {
    $('#tl').innerHTML = HITOS.map(([fecha, texto]) =>
        `<div class="hito"><b>${fecha}</b>${texto}</div>`).join('');
}
