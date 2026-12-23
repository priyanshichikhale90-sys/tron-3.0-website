/* TRON 3.0: the registration countdown. The deadline is `registrationCloses` in js/content.js. */
(function () {
  var root = document.querySelector('[data-seats]'); if (!root) return;
  var clock = root.querySelector('[data-seats-clock]'), spoken = root.querySelector('[data-seats-spoken]'), note = root.querySelector('[data-seats-note]');
  var end = Date.parse((window.TRON_CONTENT || {}).registrationCloses || ''); if (isNaN(end)) return;
  var units = ['d', 'h', 'm', 's'].map(function (k) { return { el: root.querySelector('[data-unit="' + k + '"]'), v: '' }; });
  var lastSpoken = '';
  function set(u, n) {
    var v = String(n).padStart(2, '0'); if (v === u.v) return; u.v = v;
    // the seconds tick in fixed-width cells so they never shift; the slower units are set naturally
    if (u.el.dataset.unit !== 's') { u.el.textContent = v; return; }
    u.el.innerHTML = v.split('').map(function (c) { return '<i>' + c + '</i>'; }).join('');
  }
  function tick() {
    var left = Math.ceil((end - Date.now()) / 1000);
    if (left <= 0) { clock.hidden = true; note.textContent = 'Registration has closed.'; return; }
    var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60);
    [d, h, m, left % 60].forEach(function (n, i) { set(units[i], n); });
    var t = d + ' days, ' + h + ' hours and ' + m + ' minutes until registration closes'; if (t !== lastSpoken) spoken.textContent = lastSpoken = t;
    clock.hidden = false;
    setTimeout(tick, (end - Date.now()) % 1000 + 5);   // land just after each whole second
  }
  tick();
})();
