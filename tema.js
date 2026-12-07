// Botão sol/lua: segue o sistema até o utilizador escolher; a escolha fica guardada neste browser.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme');
  if (!btn) return;
  function atual() {
    return root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function rotulo() { btn.setAttribute('aria-label', atual() === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'); }
  btn.addEventListener('click', function () {
    var novo = atual() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = novo;
    try { localStorage.setItem('tema', novo); } catch (e) {}
    rotulo();
  });
  rotulo();
})();
