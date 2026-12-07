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
})();
