/* Inner pages: reading progress, section navigation, "read more" sections, and the enquiry sheet. */
(function(){
  var ev = function(n, p){ if (typeof gtag === 'function') gtag('event', n, p || {}); };
  function boot(){
    var root = document.documentElement;

    /* ── enquiry sheet ── */
    var sheet = document.getElementById('askSheet'), lastFocus = null;
    if (sheet) {
      root.classList.add('has-sheet');
      var panel = sheet.querySelector('.sheet-panel'), form = sheet.querySelector('form.mb');
      var open = function(){
        lastFocus = document.activeElement;
        sheet.classList.add('open'); root.classList.add('sheet-open');
        panel.scrollTop = 0;
        setTimeout(function(){
          var step = form && form.querySelector('.mb-step.is-on');
          var target = step && +step.dataset.step === 4 ? step.querySelector('input[name=name]') : (step && step.querySelector('.mb-chip:not([hidden])'));
          (target || panel.querySelector('.sheet-x')).focus({preventScroll: true});
        }, 60);
        ev('enquiry_open', {page: location.pathname});
      };
      var close = function(){
        sheet.classList.remove('open'); root.classList.remove('sheet-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll: true});
        if (location.hash === '#ask') try { history.replaceState(null, '', location.pathname + location.search); } catch(x) {}
      };
      window.bukOpenAsk = open;
      document.addEventListener('click', function(e){
        var s = e.target.closest('[data-situ]');
        if (s) { e.preventDefault(); if (form && form._situ) form._situ(s.dataset.situ); open(); return; }
        var o = e.target.closest('[data-open-ask], a[href="#ask"]');
        if (o) { e.preventDefault(); open(); return; }
        if (e.target.closest('[data-close-ask]')) { e.preventDefault(); close(); }
      });
      document.addEventListener('keydown', function(e){
        if (!sheet.classList.contains('open')) return;
        if (e.key === 'Escape') { close(); return; }
        if (e.key === 'Tab') { // keep focus inside the sheet
          var f = [].filter.call(panel.querySelectorAll('button, a[href], input, textarea, select'), function(x){ return x.offsetParent !== null && !x.disabled; });
          if (!f.length) return; var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      });
      if (location.hash === '#ask') setTimeout(open, 300);
    }

    /* ── long sections: first paragraph shown, the rest behind "Read more" (text stays on the page) ── */
    var body = document.querySelector('main.lp-body, .article-body'), art = body && body.classList.contains('article-body');
    if (body) [].forEach.call(body.querySelectorAll(':scope > h2'), function(h){
      var ps = [], n = h.nextElementSibling;
      /* practice pages fold extra paragraphs; articles fold everything after the key sentence up to the next heading */
      while (n && (art ? n.tagName !== 'H2' && !n.classList.contains('glance') : n.tagName === 'P')) { ps.push(n); n = n.nextElementSibling; }
      if (ps.length < 2 || !ps[0].classList.contains('lead-pt') && art) return;
      if (ps.length < 2) return;
      var box = document.createElement('div'); box.className = 'more'; box.id = h.id + '-more';
      ps[0].after(box); ps.slice(1).forEach(function(p){ box.appendChild(p); });
      var b = document.createElement('button'); b.type = 'button'; b.className = 'more-btn';
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', box.id); b.textContent = 'Read more';
      box.after(b);
      b.addEventListener('click', function(){ var on = box.classList.toggle('is-open');
        b.setAttribute('aria-expanded', on); b.textContent = on ? 'Show less' : 'Read more';
        if (on) ev('read_more', {section: h.textContent.slice(0, 60), page: location.pathname}); });
    });

    /* ── phones: service cards show two lines; tap a card for the rest ── */
    if (window.matchMedia('(max-width: 640px)').matches) [].forEach.call(document.querySelectorAll('.lp-service'), function(c){
      c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button'); c.setAttribute('aria-expanded', 'false');
      function t(){ var on = c.classList.toggle('open'); c.setAttribute('aria-expanded', on); }
      c.addEventListener('click', t); c.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
    });

    /* ── progress + current section ── */
    var bar = document.querySelector('.pg-progress i'), raf = 0, cur = -1;
    var groups = [].slice.call(document.querySelectorAll('.ph-jump a, .toc a'));
    var ids = []; groups.forEach(function(a){ var id = a.getAttribute('href').slice(1); if (ids.indexOf(id) < 0) ids.push(id); });
    var heads = ids.map(function(id){ return document.getElementById(id); });
    function tick(){ raf = 0;
      var max = root.scrollHeight - innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ')';
      if (!heads.length) return;
      var i = -1; heads.forEach(function(el, k){ if (el && el.getBoundingClientRect().top < 170) i = k; });
      if (i === cur) return; cur = i;
      groups.forEach(function(a){ a.classList.toggle('on', i >= 0 && a.getAttribute('href') === '#' + ids[i]); });
      var j = document.querySelector('.ph-jump a.on'); if (j) j.parentNode.scrollTo({left: j.offsetLeft - 24, behavior: 'smooth'});
    }
    addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(tick); }, {passive: true});
    tick();

    document.querySelectorAll('details.faq-item').forEach(function(d){ d.addEventListener('toggle', function(){
      if (d.open) ev('faq_open', {q: d.querySelector('summary').textContent.slice(0, 90), page: location.pathname}); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
