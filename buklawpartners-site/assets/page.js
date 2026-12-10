/* Inner pages: reading progress, "on this page" bar, and the enquiry card. */
(function(){
  function boot(){
    var bar = document.querySelector('.pg-progress i'), jump = document.querySelector('.ph-jump'), raf = 0;
    var links = jump ? [].slice.call(jump.querySelectorAll('a')) : [];
    var heads = links.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
    var cur = -1;
    function tick(){ raf = 0;
      var h = document.documentElement, max = h.scrollHeight - innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ')';
      if (!heads.length) return;
      var i = -1; heads.forEach(function(el, k){ if (el && el.getBoundingClientRect().top < 160) i = k; });
      if (i !== cur) { cur = i; links.forEach(function(a, k){ a.classList.toggle('on', k === i); });
        if (i >= 0) { var a = links[i], c = a.parentNode; c.scrollTo({left: a.offsetLeft - 24, behavior: 'smooth'}); } } }
    addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(tick); }, {passive: true});
    tick();
    // FAQ: note which questions people open
    document.querySelectorAll('details.faq-item').forEach(function(d){ d.addEventListener('toggle', function(){
      if (d.open && typeof gtag === 'function') gtag('event', 'faq_open', {q: d.querySelector('summary').textContent.slice(0, 90), page: location.pathname}); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
