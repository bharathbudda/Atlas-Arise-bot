/* Shared mobile swipe rows: sets edge bleed to the real page gutter,
   adds position dots, and keeps them in sync while swiping. */
(function () {
  var mq = window.matchMedia('(max-width: 760px)');
  var rows = [].slice.call(document.querySelectorAll('.swipe'));
  if (!rows.length) return;

  function visible(row) { return [].filter.call(row.children, function (c) { return c.offsetParent !== null || getComputedStyle(c).display !== 'none'; }).filter(function (c) { return !c.hidden && getComputedStyle(c).display !== 'none'; }); }

  function setup(row) {
    var dots = row.nextElementSibling && row.nextElementSibling.classList.contains('swipe-dots') ? row.nextElementSibling : null;
    if (!dots) {
      dots = document.createElement('div'); dots.className = 'swipe-dots' + (row.hasAttribute('data-dark') ? ' dark' : ''); dots.setAttribute('aria-hidden', 'true');
      row.parentNode.insertBefore(dots, row.nextSibling);
    }
    row._dots = dots;
    var el = dots, bg = '';
    while (el && el !== document.documentElement) { bg = getComputedStyle(el).backgroundColor; if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) break; el = el.parentElement; bg = ''; }
    var m = (bg || 'rgb(255,255,255)').match(/\d+(\.\d+)?/g).map(Number);
    if ((0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 128) dots.classList.add('dark');
    if (!row.hasAttribute('tabindex') && !row.querySelector('a,button,input,select,textarea,[tabindex]')) row.setAttribute('tabindex', '0');
    if (row.getAttribute('data-label')) { row.setAttribute('role', 'region'); row.setAttribute('aria-label', row.getAttribute('data-label')); }
    row.addEventListener('scroll', function () { if (!row._t) row._t = requestAnimationFrame(function () { row._t = 0; mark(row); }); }, { passive: true });
  }

  function bleed(row) {
    if (!mq.matches) { row.style.removeProperty('--sw-l'); row.style.removeProperty('--sw-r'); return; }
    row.style.removeProperty('--sw-l'); row.style.removeProperty('--sw-r');
    var p = row.parentElement.getBoundingClientRect(), cs = getComputedStyle(row.parentElement);
    var l = Math.max(0, p.left + parseFloat(cs.paddingLeft)), r = Math.max(0, window.innerWidth - p.right + parseFloat(cs.paddingRight));
    row.style.setProperty('--sw-l', l + 'px'); row.style.setProperty('--sw-r', r + 'px');
  }

  function build(row) {
    var n = visible(row).length, d = row._dots, html = '';
    if (n < 2) { d.innerHTML = ''; row.classList.remove('sw-more-l', 'sw-more-r'); return; }
    for (var i = 0; i < n; i++) html += '<i></i>';
    d.innerHTML = html + (n > 7 ? '<span class="swipe-count"></span>' : '');
    if (n > 7) [].forEach.call(d.querySelectorAll('i'), function (x) { x.style.display = 'none'; });
    mark(row);
  }

  function mark(row) {
    var kids = visible(row), d = row._dots; if (!kids.length || !d) return;
    var start = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft), idx = 0, best = 1e9;
    kids.forEach(function (k, i) { var dx = Math.abs(k.getBoundingClientRect().left - start); if (dx < best) { best = dx; idx = i; } });
    if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) idx = kids.length - 1;
    var max = row.scrollWidth - row.clientWidth;
    row.classList.toggle('sw-more-l', mq.matches && row.scrollLeft > 4);
    row.classList.toggle('sw-more-r', mq.matches && max > 4 && row.scrollLeft < max - 4);
    var ds = d.querySelectorAll('i'); [].forEach.call(ds, function (x, i) { x.classList.toggle('on', i === idx); });
    var c = d.querySelector('.swipe-count'); if (c) c.textContent = (idx + 1) + ' / ' + kids.length;
  }

  function all() { rows.forEach(function (r) { bleed(r); build(r); }); }
  rows.forEach(function (r) {
    setup(r);
    new MutationObserver(function () { build(r); }).observe(r, { subtree: false, childList: true, attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    [].forEach.call(r.children, function (c) { new MutationObserver(function () { build(r); }).observe(c, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] }); });
  });
  all();
  window.addEventListener('resize', all);
  if (mq.addEventListener) mq.addEventListener('change', all);
})();
