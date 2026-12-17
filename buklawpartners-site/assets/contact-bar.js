(function(){
  var wa = 'https://wa.me/917337079411?text=Hello%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20a%20legal%20matter.';
  var onHome = /^\/(index\.html)?$/.test(location.pathname); // only the real home page; a 404 at any depth links back to it
  var bar = document.createElement('nav'); bar.className = 'cbar'; bar.setAttribute('aria-label', 'Contact the office');
  bar.innerHTML = '<a href="tel:+917337079411"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.5l2 5-2.4 1.5a11.5 11.5 0 0 0 5.9 5.9l1.5-2.4 5 2v3.5a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/></svg><span>Call</span></a>'
    + '<a href="' + wa + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 18.8z"/></svg><span>WhatsApp</span></a>'
    + '<a class="cbar-main" href="' + (onHome ? '#talk' : (document.getElementById('ask') ? '#ask' : '/index.html#talk')) + '"><span>Enquiry form</span></a>';
  document.addEventListener('DOMContentLoaded', function(){
    document.body.appendChild(bar); document.body.classList.add('has-cbar');
    var hero = document.querySelector('.hero-x, .ph'), panel = document.querySelector('.talk-panel, .cta-end, .ask-band'), tour = document.querySelector('.tour-track');
    if (!hero && !panel && !tour) return;
    function upd(){ var inHero = hero && window.scrollY < hero.offsetHeight * 0.7, inPanel = false;
      if (panel) { var r = panel.getBoundingClientRect(); inPanel = r.top < window.innerHeight * 0.85 && r.bottom > 80; }
      if (tour) { var t = tour.getBoundingClientRect(); if (t.top < window.innerHeight * 0.5 && t.bottom > window.innerHeight * 0.6) inPanel = true; }
      bar.classList.toggle('cbar-hide', !!(inHero || inPanel)); }
    upd(); window.addEventListener('scroll', upd, {passive: true});
  });
})();

document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('[data-ev], .cbar a, .start-card, .hx-contact a');
  if (!a || typeof gtag !== 'function') return;
  var ev = a.getAttribute('data-ev') || (a.closest('.cbar') ? 'contact_bar' : a.classList.contains('start-card') ? 'start_here' : 'hero_contact');
  gtag('event', ev, { label: a.getAttribute('data-ev-label') || a.textContent.trim().slice(0, 60), page: location.pathname });
});
