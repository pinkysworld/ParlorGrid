/* Fall 1 zum Ausprobieren. Aussagen und Lösung stammen aus game/cases/case_001.json. */
(function () {
  var en = document.documentElement.lang === 'en';
  var wort = en ? ['empty', 'ruled out', 'match'] : ['leer', 'ausgeschlossen', 'passt'];
  var felder = document.querySelectorAll('.feld');
  var form = document.getElementById('anklage');
  var urteil = document.getElementById('urteil');
  var loesung = document.getElementById('loesung');

  function setze(f, n) {
    f.dataset.s = n;
    f.textContent = ['', '\u2717', '\u2713'][n];
    f.setAttribute('aria-label', f.dataset.paar + ': ' + wort[n]);
  }
  felder.forEach(function (f) {
    f.addEventListener('click', function () { setze(f, (Number(f.dataset.s || 0) + 1) % 3); });
  });
  document.getElementById('leeren').addEventListener('click', function () {
    felder.forEach(function (f) { setze(f, 0); });
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(form), wer = d.get('wer'), womit = d.get('womit');
    if (!wer || !womit) { urteil.textContent = urteil.dataset.fehlt; return; }
    if (wer !== 'kaspar_bregenz' || womit !== 'grammophonkurbel') { urteil.textContent = urteil.dataset.falsch; return; }
    urteil.textContent = loesung.querySelector('.stempel').textContent;
    loesung.open = true;
  });
  form.hidden = false;
  document.querySelector('.tipp').hidden = false;
})();
