(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.sizer button');
  function mark() {
    var cur = root.dataset.size || 'l';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.set === cur ? 'true' : 'false'); });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      root.dataset.size = b.dataset.set;
      try { localStorage.setItem('book-size', b.dataset.set); } catch (e) {}
      mark();
    });
  });
  mark();
  var tbtns = document.querySelectorAll('.themer button');
  function tmark() {
    var cur = root.dataset.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'paper');
    tbtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.themeSet === cur ? 'true' : 'false'); });
  }
  tbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      root.dataset.theme = b.dataset.themeSet;
      try { localStorage.setItem('book-theme', b.dataset.themeSet); } catch (e) {}
      tmark();
    });
  });
  tmark();
})();
