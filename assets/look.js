// Pick the look before the page is drawn, so it never flashes the wrong colours.
// First visit follows the device setting; after that "dark" and "animate" are remembered.
(function () {
  var d = document.documentElement, theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', anim = 'off';
  try { theme = localStorage.getItem('theme') || theme; anim = localStorage.getItem('anim') || anim; } catch (e) {}
  if (anim === 'on') theme = 'dark'; // the moving space scene only exists in dark
  d.dataset.theme = theme; d.dataset.anim = anim;
  if (theme === 'dark') document.querySelector('meta[name="theme-color"]').content = '#05060b';
})();
