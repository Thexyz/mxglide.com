/* MXGlide marketing site. No dependencies beyond Bootstrap's bundle. */
(function () {
  'use strict';

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Close the mobile menu after choosing an in-page link
  var nav = document.getElementById('nav');
  if (nav && window.bootstrap) {
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var c = window.bootstrap.Collapse.getInstance(nav);
        if (c) c.hide();
      });
    });
  }

  // Copy buttons on code blocks (help guides). Shown only where copying works.
  if (navigator.clipboard && navigator.clipboard.writeText) {
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      var block = btn.closest('.term');
      var pre = block && block.querySelector('pre');
      if (!pre) return;
      btn.hidden = false;
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(pre.textContent).then(function () {
          btn.textContent = 'copied';
          setTimeout(function () { btn.textContent = 'copy'; }, 1600);
        }).catch(function () {
          // The browser refused: select the text so Ctrl+C / Cmd+C copies it.
          var range = document.createRange();
          range.selectNodeContents(pre);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          btn.textContent = 'selected';
        });
      });
    });
  }

  // ---------------------------------------------------------------- hero terminal
  var term = document.getElementById('heroTerm');
  if (!term) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function span(cls, text) {
    var s = document.createElement('span');
    if (cls) s.className = cls;
    s.textContent = text;
    return s;
  }
  function line(parts) {
    var d = document.createElement('div');
    parts.forEach(function (p) { d.appendChild(typeof p === 'string' ? document.createTextNode(p) : p); });
    return d;
  }
  function bar(pct) {
    var total = 16, full = Math.round(total * pct / 100);
    return '█'.repeat(full) + '░'.repeat(total - full);
  }
  function pad(s, n) { s = String(s); return s.length >= n ? s : s + ' '.repeat(n - s.length); }
  function lpad(s, n) { s = String(s); return s.length >= n ? s : ' '.repeat(n - s.length) + s; }

  var folders = [
    { name: 'INBOX', msgs: 4812 },
    { name: 'Sent Items', msgs: 1204 },
    { name: 'Archive/2024', msgs: 2090 },
    { name: 'Projects/Q3', msgs: 318 }
  ];

  function folderLine(f, pct) {
    var done = Math.round(f.msgs * pct / 100);
    var d = document.createElement('div');
    d.appendChild(document.createTextNode('  ' + pad(f.name, 14) + ' '));
    d.appendChild(span(pct >= 100 ? 'c-ok' : 'c-blue', bar(pct)));
    d.appendChild(span('c-dim', ' ' + lpad(done.toLocaleString('en-US'), 5) + ' / ' + f.msgs.toLocaleString('en-US')));
    return d;
  }

  var intro = [
    function () { return line([span('c-blue', '$ '), span('c-hi', 'start'), ' anna@acme.example ', span('c-dim', '→'), ' Microsoft 365']); },
    function () { return line([span('c-ok', '✓ '), 'source  mail.oldhost.example  ', span('c-dim', 'TLS · connected')]); },
    function () { return line([span('c-ok', '✓ '), 'dest    outlook.office365.com ', span('c-dim', 'OAuth · connected')]); },
    function () { return line([span('c-dim', '  map     Sent → Sent Items · Trash → Deleted Items')]); },
    function () { return line([span('c-dim', '  found   4 folders · 8,424 messages')]); },
    function () { return line(['']); }
  ];

  function renderFinal() {
    term.textContent = '';
    intro.forEach(function (fn) { term.appendChild(fn()); });
    folders.forEach(function (f) { term.appendChild(folderLine(f, 100)); });
    term.appendChild(line(['']));
    term.appendChild(line([span('c-ok', '✓ done'), span('c-dim', '  8,424 copied · 0 duplicates · 0 errors')]));
  }

  if (reduce) { renderFinal(); return; }

  var timer = null;
  function wait(ms) { return new Promise(function (r) { timer = setTimeout(r, ms); }); }

  async function play() {
    term.textContent = '';
    var cursor = span('cursor', '');
    for (var i = 0; i < intro.length; i++) {
      term.appendChild(intro[i]());
      await wait(i === 0 ? 700 : 380);
    }
    for (var f = 0; f < folders.length; f++) {
      var node = folderLine(folders[f], 0);
      term.appendChild(node);
      for (var pct = 0; pct <= 100; pct += 100 / 16) {
        var next = folderLine(folders[f], Math.min(100, pct));
        term.replaceChild(next, node);
        node = next;
        await wait(55 + folders[f].msgs / 90);
      }
    }
    term.appendChild(line(['']));
    var speed = line([span('c-dim', '  14.2 msgs/s · 3.1 MiB/s')]);
    term.appendChild(speed);
    await wait(900);
    term.replaceChild(line([span('c-ok', '✓ done'), span('c-dim', '  8,424 copied · 0 duplicates · 0 errors')]), speed);
    var last = line([span('c-blue', '$ ')]);
    last.appendChild(cursor);
    term.appendChild(last);
    await wait(6000);
    play();
  }

  // Start when the terminal is on screen; pause the loop when the tab is hidden.
  var started = false;
  function start() { if (!started) { started = true; play(); } }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { start(); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(term);
  } else {
    start();
  }
})();
