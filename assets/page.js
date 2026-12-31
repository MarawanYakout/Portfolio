// Look switches. "Dark" flips white <-> dark with stars. "Animate" brings in the moving space scene,
// which is dark only: turning it on also turns dark on, and going back to light turns it off.
(function () {
  var d = document.documentElement,
      dark = document.getElementById('tg-theme'),
      anim = document.getElementById('tg-anim'),
      meta = document.querySelector('meta[name="theme-color"]'),
      calm = matchMedia('(prefers-reduced-motion: reduce)');
  // the backdrop drawings are only downloaded once the chosen look and screen size show them
  var wide = matchMedia('(min-width:1240px)');
  function draw(where) {
    document.querySelectorAll(where + ' use[data-href]').forEach(function (u) { u.setAttribute('href', u.dataset.href); u.removeAttribute('data-href'); });
  }
  function art() {
    if (wide.matches) draw('.floaters');
    if (d.dataset.theme === 'dark') draw('.stars');
    if (d.dataset.anim === 'on') draw('.scene');
  }
  wide.addEventListener('change', art);
  function sync() {
    art();
    dark.setAttribute('aria-pressed', d.dataset.theme === 'dark');
    anim.setAttribute('aria-pressed', d.dataset.anim === 'on');
    meta.content = d.dataset.theme === 'dark' ? '#05060b' : '#ffffff';
  }
  function set(theme, on) {
    function apply() { d.dataset.theme = theme; d.dataset.anim = on ? 'on' : 'off'; sync(); }
    if (document.startViewTransition && !calm.matches) document.startViewTransition(apply); else apply();
    try { localStorage.setItem('theme', theme); localStorage.setItem('anim', on ? 'on' : 'off'); } catch (e) {}
  }
  dark.addEventListener('click', function () {
    var toDark = d.dataset.theme !== 'dark';
    set(toDark ? 'dark' : 'light', toDark && d.dataset.anim === 'on');
  });
  anim.addEventListener('click', function () {
    var on = d.dataset.anim !== 'on';
    set(on ? 'dark' : d.dataset.theme, on);
  });
  sync();
})();

// Menu: mark the section being read.
(function () {
  var secs = [].slice.call(document.querySelectorAll('main section')), links = {}, now, busy = false;
  document.querySelectorAll('nav a[href^="#"]').forEach(function (a) { links[a.hash.slice(1)] = a; });
  function mark() {
    busy = false;
    var cur = '', end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    if (end && scrollY > 0) cur = secs[secs.length - 1].id;
    if (cur === now) return;
    if (links[now]) links[now].removeAttribute('aria-current');
    if (links[cur]) links[cur].setAttribute('aria-current', 'location');
    now = cur;
  }
  function ask() { if (!busy) { busy = true; requestAnimationFrame(mark); } }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); mark();
})();
