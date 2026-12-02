/* ===== TEMA CLARO / OSCURO ===== */
function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;
    S.set.tema = tema;
    save();
    $('#tema').textContent = tema == 'claro' ? '🌙' : '☀️';
}

function iniciarTema() {
    $('#tema').onclick = () => aplicarTema(document.documentElement.dataset.tema == 'claro' ? 'oscuro' : 'claro');
    aplicarTema(document.documentElement.dataset.tema || 'oscuro'); // el tema inicial lo pone un script en <head>
}
