/* Motion layer (Dec 2026); styles in motion.css. Every effect here is an
   enhancement: without this file the site behaves exactly as before. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Tab pill glide ──────────────────────────────────────────────
     One pill sits under the chosen chip and glides to the next one. The
     leading edge moves first and the trailing edge catches up (two custom
     properties with different durations), so it stretches toward where it
     is going and settles. Used for the section chips on practice pages and
     the topic filter on Resources. */
  function glide(box, isOn) {
    if (!box || box.querySelector('.m-pill')) return;
    var pill = document.createElement('span');
    pill.className = 'm-pill'; pill.setAttribute('aria-hidden', 'true');
    box.insertBefore(pill, box.firstChild);
    box.classList.add('m-glide');
    var last = null;
    function place() {
      var on = [].filter.call(box.children, function (c) { return c !== pill && isOn(c); })[0];
      if (!on) { pill.classList.remove('is-on'); last = null; return; }
      var l = on.offsetLeft, r = l + on.offsetWidth, t = on.offsetTop;
      var jump = reduce || !last || last.t !== t;
      pill.classList.toggle('no-anim', jump);
      pill.dataset.dir = !last ? '' : l > last.l ? 'right' : l < last.l ? 'left' : '';
      pill.style.top = t + 'px'; pill.style.height = on.offsetHeight + 'px';
      pill.style.setProperty('--gl', l + 'px'); pill.style.setProperty('--gr', r + 'px');
      pill.classList.add('is-on');
      last = { l: l, t: t };
    }
    place();
    // Watch the chips only: the pill's own class changes must not re-trigger
    // place(), or the observer would feed itself.
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) if (ms[i].target !== pill) { place(); return; }
    }).observe(box, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
    addEventListener('resize', function () { last = null; place(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { last = null; place(); });
  }

  /* ── Origin-aware sheet ──────────────────────────────────────────
     On wider screens the enquiry sheet grows out of the button that was
     clicked, instead of rising from the middle of the page. */
  function originSheet() {
    var sheet = document.getElementById('askSheet');
    var panel = sheet && sheet.querySelector('.sheet-panel');
    if (!panel) return;
    panel.classList.add('m-origin');
    var from = null;
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-situ], [data-open-ask], a[href="#ask"], a[data-kind]');
      if (t) from = t.getBoundingClientRect();
    }, true);
    var wasOpen = false;
    new MutationObserver(function () {
      var open = sheet.classList.contains('open');
      if (open === wasOpen) return; wasOpen = open;
      if (!open) return;
      panel.style.transformOrigin = ''; // opened without a click (link to #ask): grow from the centre
      if (!from) return;
      // the panel may already be scaled about its centre; measure the unscaled box
      var r = panel.getBoundingClientRect(), w = panel.offsetWidth, h = panel.offsetHeight;
      var left = r.left + (r.width - w) / 2, top = r.top + (r.height - h) / 2;
      var x = Math.min(Math.max(from.left + from.width / 2 - left, 0), w);
      var y = Math.min(Math.max(from.top + from.height / 2 - top, 0), h);
      panel.style.transformOrigin = Math.round(x) + 'px ' + Math.round(y) + 'px';
      from = null;
    }).observe(sheet, { attributes: true, attributeFilter: ['class'] });
  }

  /* ── Magnetic call-to-action ─────────────────────────────────────
     Mouse only: the main button leans a few pixels toward the pointer and its
     label leans a little further, then settles back. Never on touch screens,
     never with reduced motion. */
  function magnet(el) {
    if (!el || el.classList.contains('m-magnet')) return;
    var label = document.createElement('span'); label.className = 'm-label';
    while (el.firstChild) label.appendChild(el.firstChild);
    el.appendChild(label); el.classList.add('m-magnet');
    // keep the button's own hover transitions and add the lean to them
    var own = getComputedStyle(el).transition;
    el.style.transition = (own && own !== 'all 0s ease 0s' ? own + ', ' : '') + 'translate 280ms cubic-bezier(.22, 1, .36, 1)';
    var R = 70, MAX = 6;
    function move(e) {
      var b = el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy, reach = Math.max(b.width, b.height) / 2 + R;
      if (Math.abs(dx) > reach || Math.abs(dy) > reach) { reset(); return; }
      var k = MAX / reach;
      el.style.translate = (dx * k).toFixed(1) + 'px ' + (dy * k).toFixed(1) + 'px';
      label.style.translate = (dx * k * 0.6).toFixed(1) + 'px ' + (dy * k * 0.6).toFixed(1) + 'px';
    }
    function reset() { el.style.translate = ''; label.style.translate = ''; }
    var raf = 0, ev = null;
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return; ev = e;
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; move(ev); });
    }, { passive: true });
    document.addEventListener('pointerleave', reset);
  }

  /* ── Accessible mobile menu (home page) ──────────────────────────
     The menu button is a real button that says whether the menu is open,
     Escape closes the menu, and focus returns to the button. */
  function menu() {
    var btn = document.getElementById('hamburger'), nav = document.getElementById('navLinks');
    if (!btn || !nav) return;
    function sync() {
      var open = nav.classList.contains('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    sync();
    new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !nav.classList.contains('open')) return;
      nav.classList.remove('open'); document.body.classList.remove('menu-open'); btn.focus();
    });
  }

  function boot() {
    glide(document.querySelector('.ph-jump .in'), function (a) { return a.classList.contains('on'); });
    glide(document.querySelector('.chips[role="group"]'), function (c) { return c.getAttribute('aria-pressed') === 'true'; });
    originSheet();
    menu();
    if (!reduce && window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      [].forEach.call(document.querySelectorAll('.hx-contact .btn-primary, .pn-cta'), magnet);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
