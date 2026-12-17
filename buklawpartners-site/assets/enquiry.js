/* Guided enquiry: four taps, then WhatsApp (or a call back). Shared by the homepage and inner pages. */
(function(){
  var WA = '917337079411';
  var K = {court: 'A case in court or a tribunal', advice: 'Advice or a legal opinion', draft: 'Drafting or a transaction', startup: 'Startup or business support'};
  var MAP = {land: ['court', 'Land or property'], buy: ['advice', 'Buying a flat, plot or land'], bank: ['court', 'Bank loan, SARFAESI or DRT'],
    cheque: ['court', 'Cheque bounce or money owed'], revenue: ['court', 'Revenue records or patta'], hc: ['court', 'A government order or writ'],
    family: ['advice', 'Family property, will or succession'], criminal: ['court', 'Criminal case or bail'], agreement: ['draft', 'Contracts and agreements'],
    lease: ['draft', 'Lease or rent'],
    court: ['court'], advice: ['advice'], draft: ['draft'], startup: ['startup']};
  var ev = function(n, p){ if (typeof gtag === 'function') gtag('event', n, p || {}); };

  function init(f){
    var step = 1, base = 0, st = f.querySelector('.qstatus'), steps = f.querySelectorAll('.mb-step'),
        back = f.querySelector('.mb-back'), cnt = f.querySelector('.mb-count'), bar = f.querySelector('.mb-bar i');
    function val(n){ return (f.elements[n] && f.elements[n].value || '').trim(); }
    function filter(){ var k = f.dataset.k || '';
      f.querySelectorAll('.mb-chip[data-for]').forEach(function(c){ c.hidden = !!k && c.dataset.for.split(' ').indexOf(k) < 0; }); }
    function go(n, quiet){ step = n; if (n <= base) base = 0;
      steps.forEach(function(x){ x.classList.toggle('is-on', +x.dataset.step === n); });
      cnt.textContent = 4 - base === 1 ? 'Last step' : 'Step ' + (n - base) + ' of ' + (4 - base);
      bar.style.width = Math.round((n - base) / (4 - base) * 100) + '%';
      back.hidden = n === 1;
      if (n === 4) summary();
      if (quiet) return;
      var sh = f.closest('.sheet-panel');
      if (sh) sh.scrollTo({top: 0, behavior: 'smooth'});
      else { var top = f.getBoundingClientRect().top; if (top < 70 || top > window.innerHeight * 0.6) window.scrollTo({top: window.scrollY + top - 130, behavior: 'smooth'}); }
      var first = f.querySelector('.mb-step.is-on legend'); if (first) { first.setAttribute('tabindex', '-1'); first.focus({preventScroll: true}); }
      ev('enquiry_step', {step: n, kind: f.dataset.k || '', page: location.pathname}); }
    function pick(name, v, k){ f.elements[name].value = v;
      f.querySelectorAll('.mb-chip[data-set="' + name + '"]').forEach(function(c){ c.classList.toggle('on', c.dataset.val === v); c.setAttribute('aria-pressed', c.dataset.val === v); });
      if (name === 'kind') { f.dataset.k = k; filter(); } }
    function msg(){ var L = ['Hello, I would like to make an enquiry through buklawpartners.com.', ''];
      [['Need', 'kind'], ['About', 'matter'], ['Topic', 'stage']].forEach(function(r){ if (val(r[1])) L.push(r[0] + ': ' + val(r[1])); });
      if (val('message')) L.push('Note: ' + val('message'));
      if (f.dataset.anchor === 'ask') L.push('Page: ' + document.title.split('|')[0].trim());
      L.push('', 'Name: ' + val('name'), 'Mobile: ' + val('phone'));
      return L.join('\n'); }
    function summary(){ var d = f.querySelector('.mb-summary'); d.innerHTML = '';
      [['Need', 'kind', 1], ['About', 'matter', 2], ['Stage', 'stage', 3]].forEach(function(r){ if (!val(r[1])) return;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'mb-pill'; b.title = 'Change';
        b.innerHTML = '<small>' + r[0] + '</small>'; b.appendChild(document.createTextNode(val(r[1])));
        b.addEventListener('click', function(){ go(r[2]); }); d.appendChild(b); }); }
    function preset(key, quiet){ var m = MAP[key]; if (!m) return false;
      pick('kind', K[m[0]], m[0]); var n = 2; if (m[1]) { pick('matter', m[1]); n = 3; }
      if (quiet) base = n - 1; go(n, quiet); return true; }
    f.addEventListener('click', function(e){
      var c = e.target.closest('.mb-chip'); if (c) { pick(c.dataset.set, c.dataset.val, c.dataset.k); setTimeout(function(){ go(step + 1); }, 180); } });
    back.addEventListener('click', function(){ if (step > 1) go(step - 1); });
    var via = 'WhatsApp';
    f.querySelectorAll('button[type=submit]').forEach(function(b){ b.addEventListener('click', function(){ via = b.dataset.via; }); });
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var digits = val('phone').replace(/\D/g, '');
      if (!val('name')) { st.textContent = 'Please add your name.'; f.elements.name.focus(); return; }
      if (digits.length < 10) { st.textContent = 'Please add a 10-digit mobile number.'; f.elements.phone.focus(); return; }
      if (!f.elements.consent.checked) { st.textContent = 'Please tick the box to confirm you have read the note.'; f.elements.consent.focus(); return; }
      // offline (navigator.onLine is false only when the device is surely offline): a call-back
      // request cannot go out, so say so and keep everything typed; the WhatsApp app (if it opens)
      // keeps the message and sends it once the phone reconnects
      var offline = navigator.onLine === false;
      if (offline && via !== 'WhatsApp') { st.textContent = 'You are offline, so the request cannot go out yet. Your details are still in the form: tap Request a call back instead again once you are connected, or call +91 7337079411.'; return; }
      f.elements.reply_by.value = via;
      var body = new URLSearchParams(new FormData(f)).toString();
      var save = fetch('/', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: body, keepalive: true });
      if (via === 'WhatsApp') {
        var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg());
        var w = window.open(url, '_blank'); if (w) { try { w.opener = null; } catch(x) {} } else location.href = url;
        st.textContent = offline ? 'You are offline. If WhatsApp opened with your message, tap send there and it will go once your phone reconnects. If it did not open, please call +91 7337079411 once you can.' : 'WhatsApp has opened with your message. Tap send there to deliver it. If WhatsApp did not open, please call +91 7337079411.';
        ev('quick_enquiry', {via: 'whatsapp', kind: f.dataset.k || '', page: location.pathname}); ev('whatsapp', {label: 'enquiry_builder'});
        save.catch(function(){});
      } else {
        st.textContent = 'Sending…';
        // the call-back control's underline becomes the progress bar while the request goes out (motion.css)
        var cb = f.querySelector('button[data-via="Call back"]');
        if (cb) { cb.classList.add('m-progress'); cb.classList.remove('is-sent', 'is-failed'); cb.classList.add('is-sending'); cb.setAttribute('aria-busy', 'true'); cb.disabled = true; }
        var settle = function(ok){ if (!cb) return; cb.classList.remove('is-sending'); cb.classList.add(ok ? 'is-sent' : 'is-failed'); cb.removeAttribute('aria-busy'); cb.disabled = ok; }; // stays off once sent, so the request is not sent twice
        save.then(function(r){ if (!r.ok) throw new Error(r.status);
          settle(true);
          st.textContent = 'Thank you. The office will call you on ' + val('phone') + '.';
          ev('quick_enquiry', {via: 'callback', kind: f.dataset.k || '', page: location.pathname}); })
        .catch(function(){ settle(false); st.textContent = navigator.onLine === false ? 'The connection dropped, so the request did not go through. Your details are still in the form: tap Request a call back instead again once you are connected, or call +91 7337079411.' : 'Sorry, that did not go through. Your details are still in the form: tap Request a call back instead to try again, or call +91 7337079411 or use WhatsApp.'; });
      }
    });
    f._preset = preset;
    // hero situation picker: one tap fills the situation and goes straight to name and number
    f._situ = function(t){
      if (t) { pick('stage', t); base = 3; go(4, true); }
      else if (f.dataset.preset) { base = 0; preset(f.dataset.preset, true); }
      else { base = 0; go(1, true); }
      ev('enquiry_start', {via: t ? 'situation' : 'something_else', page: location.pathname}); };
    var anchor = document.getElementById(f.dataset.anchor || 'ask') || f;
    // "ask" buttons anywhere on the page preset the form and bring it into view
    document.addEventListener('click', function(e){ var a = e.target.closest('a[data-kind]'); if (!a) return;
      e.preventDefault(); preset(a.dataset.kind);
      if (window.bukOpenAsk && f.closest('.sheet')) { window.bukOpenAsk(); return; }
      anchor.scrollIntoView({behavior: 'smooth'});
      try { history.replaceState(null, '', '#' + anchor.id); } catch(x) {} });
    var mt = null; try { mt = new URLSearchParams(location.search).get('matter'); } catch(x) {}
    if (!(mt && preset(mt)) && f.dataset.preset) preset(f.dataset.preset, true);
  }
  function boot(){ var f = document.querySelector('form.mb'); if (f) init(f); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
