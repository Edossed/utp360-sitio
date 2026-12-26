/* Logo del colegio de quien ingresó. Lo guarda el panel (acceso.html) en este navegador. */
(function () {
  var m = null;
  try { m = JSON.parse(localStorage.getItem('utp-marca') || 'null'); } catch (e) {}
  if (!m || typeof m !== 'object') return;            // sin datos: la app se ve como siempre
  if (!/^data:image\/png;base64,/.test(m.datos || '')) m.datos = '';
  window.UTP_MARCA = m;
  function pintar() {
    var imgs = document.querySelectorAll('img[data-marca]');
    for (var i = 0; i < imgs.length; i++) {
      if (m.datos) { imgs[i].src = m.datos; imgs[i].alt = 'Logo de ' + (m.colegio || 'su colegio'); imgs[i].hidden = false; }
      else { imgs[i].hidden = true; imgs[i].style.display = 'none'; }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();
})();
