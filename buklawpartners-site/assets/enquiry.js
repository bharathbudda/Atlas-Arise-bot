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

  /* reference: BUK-DDMM-XXXX, readable over the phone */
  function refId(){ var n = new Date(), c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += c[Math.floor(Math.random() * c.length)];
    return 'BUK-' + ('0' + n.getDate()).slice(-2) + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + r; }

  /* when the office will be in touch, by Indian time. Office hours: every day, 9 AM to 10 PM. */
  var HOURS = 'Office hours: every day, 9 AM to 10 PM.';
  function when(){
    var p = {}; try { new Intl.DateTimeFormat('en-GB', {timeZone: 'Asia/Kolkata', weekday: 'long', hour: 'numeric', hour12: false})
      .formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; }); } catch(e) { return {t: 'Within office hours', s: HOURS}; }
    var h = +p.hour % 24;
    if (h < 20) return {t: 'By the end of today\u2019s office hours', s: 'Before 10 PM today. ' + HOURS};
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return {t: 'Tomorrow, from 9 AM', s: days[(days.indexOf(p.weekday) + 1) % 7] + ' morning. ' + HOURS};
  }

  function esc(t){ var x = document.createElement('div'); x.textContent = t || ''; return x.innerHTML; }

  var toastT;
  window.bukToast = function(text){ var t = document.querySelector('.bk-toast');
    if (!t) { t = document.createElement('div'); t.className = 'bk-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.textContent = text; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove('on'); }, 2200); };

  window.bukEnquiryDone = function(d, f){
    var w = when(), first = (d.name || '').split(' ')[0];
    var wa = d.via === 'WhatsApp', ok = d.saved !== false;
    var h = ok ? 'Enquiry recorded' : 'Your message is ready';
    var lead = wa
      ? (ok ? 'Thank you' + (first ? ', ' + esc(first) : '') + '. Your enquiry has been recorded, and WhatsApp has opened with your message. Tap <strong>send</strong> there so the office also has it in writing.'
            : 'WhatsApp has opened with your message. Tap <strong>send</strong> there to deliver it to the office.')
      : 'Thank you' + (first ? ', ' + esc(first) : '') + '. Someone from the office will call you on <strong>' + esc(d.phone) + '</strong>.';
    var rows = [['Reference', '<button type="button" class="bk-ref" title="Copy reference">' + esc(d.ref) + '</button>']];
    if (d.kind) rows.push(['Need', esc(d.kind)]);
    if (d.matter) rows.push(['About', esc(d.matter)]);
    if (d.stage) rows.push(['Topic', esc(d.stage)]);
    rows.push(['Reply by', wa ? 'WhatsApp' : 'Phone call']);
    var acts = '<button type="button" class="bk-btn primary" data-bk-close>Done</button>';
    if (wa && d.wa) acts += '<a class="bk-btn ghost" href="' + d.wa + '" target="_blank" rel="noopener">Open WhatsApp again</a>';
    else acts += '<a class="bk-btn ghost" href="tel:+917337079411">Call the office</a>';
    var box = document.querySelector('.bk-done');
    if (!box) { box = document.createElement('div'); box.className = 'bk-done'; document.body.appendChild(box); }
    box.innerHTML = '<div class="bk-done-bg" data-bk-close></div>' +
      '<div class="bk-done-card" role="dialog" aria-modal="true" aria-labelledby="bkH" aria-describedby="bkL">' +
      '<button type="button" class="bk-x" data-bk-close aria-label="Close">&times;</button>' +
      '<div class="bk-seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      '<h2 id="bkH">' + h + '</h2><p class="bk-done-lead" id="bkL">' + lead + '</p>' +
      (ok ? '<div class="bk-when"><b>' + w.t + '</b><span>' + w.s + '</span></div>' : '') +
      '<ul class="bk-rows">' + rows.map(function(r){ return '<li><small>' + r[0] + '</small><span>' + r[1] + '</span></li>'; }).join('') + '</ul>' +
      '<div class="bk-actions">' + acts + '</div>' +
      '<p class="bk-fine">Please quote the reference if you call. Office: +91 73370 79411.</p></div>';
    if (window.bukCloseAsk && f && f.closest('.sheet.open')) window.bukCloseAsk();
    var last = document.activeElement, card = box.querySelector('.bk-done-card');
    function close(){ box.classList.remove('open'); document.removeEventListener('keydown', key);
      if (f && f._reset) f._reset();
      if (last && last.focus) try { last.focus({preventScroll: true}); } catch(x) {} }
    function key(e){ if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var q = card.querySelectorAll('button, a[href]'), a = q[0], z = q[q.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }
    box.querySelectorAll('[data-bk-close]').forEach(function(x){ x.addEventListener('click', close); });
    box.querySelector('.bk-ref').addEventListener('click', function(){ var t = d.ref;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function(){ window.bukToast('Reference copied'); }, function(){ window.bukToast('Reference: ' + t); }); });
    document.addEventListener('keydown', key);
    requestAnimationFrame(function(){ box.classList.add('open'); setTimeout(function(){ box.querySelector('.bk-btn.primary').focus({preventScroll: true}); }, 60); });
  };

  function init(f){
    var step = 1, base = 0, st = f.querySelector('.qstatus'), steps = f.querySelectorAll('.mb-step'),
        back = f.querySelector('.mb-back'), cnt = f.querySelector('.mb-count'), bar = f.querySelector('.mb-bar i');
    function val(n){ return (f.elements[n] && f.elements[n].value || '').trim(); }
    var top = f.querySelector('.mb-top'), track = document.createElement('ol');
    track.className = 'mb-track'; track.setAttribute('aria-hidden', 'true');
    track.innerHTML = '<li class="now">Need</li><li>About</li><li>Stage</li><li>Contact</li>';
    if (top) top.parentNode.insertBefore(track, top.nextSibling);
    function filter(){ var k = f.dataset.k || '';
      f.querySelectorAll('.mb-chip[data-for]').forEach(function(c){ c.hidden = !!k && c.dataset.for.split(' ').indexOf(k) < 0; }); }
    function go(n, quiet){ step = n; if (n <= base) base = 0;
      steps.forEach(function(x){ x.classList.toggle('is-on', +x.dataset.step === n); });
      cnt.textContent = 4 - base === 1 ? 'Last step' : 'Step ' + (n - base) + ' of ' + (4 - base);
      bar.style.width = Math.round((n - base) / (4 - base) * 100) + '%';
      back.hidden = n === 1;
      [].forEach.call(track.children, function(li, i){ li.className = i + 1 < n ? 'done' : (i + 1 === n ? 'now' : ''); });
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

    /* inline errors: shown under the field, cleared as soon as it is corrected */
    function clearErr(el){ var l = el && el.closest('label'); if (!l) return; l.classList.remove('is-err'); el.removeAttribute('aria-invalid');
      var m = l.querySelector('.mb-err'); if (m) m.remove(); }
    function err(name, text){ var el = f.elements[name], l = el.closest('label'); clearErr(el);
      var m = document.createElement('span'); m.className = 'mb-err'; m.id = 'err-' + name; m.textContent = text;
      l.classList.add('is-err'); l.appendChild(m); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', m.id); el.focus(); }
    ['name', 'phone', 'consent'].forEach(function(n){ var el = f.elements[n]; if (el) el.addEventListener(n === 'consent' ? 'change' : 'input', function(){ clearErr(el); }); });

    function busy(btn, on){ if (!btn) return; if (on) { btn._h = btn.innerHTML; btn.classList.add('is-busy'); btn.setAttribute('aria-busy', 'true');
        btn.innerHTML = '<span class="mb-spin" aria-hidden="true"></span>Recording\u2026'; }
      else if (btn._h) { btn.innerHTML = btn._h; btn.classList.remove('is-busy'); btn.removeAttribute('aria-busy'); } }

    f.addEventListener('submit', function(e){
      e.preventDefault(); st.textContent = '';
      var digits = val('phone').replace(/\D/g, '');
      if (!val('name')) return err('name', 'Please add your name.');
      if (digits.length < 10) return err('phone', 'Please add a 10-digit mobile number.');
      if (!f.elements.consent.checked) return err('consent', 'Please tick the box to continue.');
      // offline (navigator.onLine is false only when the device is surely offline): a call-back
      // request cannot go out, so say so and keep everything typed; the WhatsApp app (if it opens)
      // keeps the message and sends it once the phone reconnects
      var offline = navigator.onLine === false;
      if (offline && via !== 'WhatsApp') { st.textContent = 'You are offline, so the request cannot go out yet. Your details are still in the form: tap Request a call back instead again once you are connected, or call +91 73370 79411.'; return; }
      var ref = refId(); if (f.elements.ref) f.elements.ref.value = ref;
      f.elements.reply_by.value = via;
      var data = {name: val('name'), phone: val('phone'), kind: val('kind'), matter: val('matter'), stage: val('stage'), ref: ref, via: via};
      var body = new URLSearchParams(new FormData(f)).toString();
      var save = fetch('/', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: body, keepalive: true })
        .then(function(r){ if (!r.ok) throw new Error(r.status); return true; });
      var timed = Promise.race([save, new Promise(function(_, no){ setTimeout(function(){ no(new Error('timeout')); }, 9000); })]);
      if (via === 'WhatsApp') {
        var btn = f.querySelector('button[data-via="WhatsApp"]');
        var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg() + '\nRef: ' + ref);
        var w = window.open(url, '_blank'); if (w) { try { w.opener = null; } catch(x) {} }
        data.wa = url;
        ev('quick_enquiry', {via: 'whatsapp', kind: f.dataset.k || '', page: location.pathname}); ev('whatsapp', {label: 'enquiry_builder'});
        if (offline) { if (!w) location.href = url; st.textContent = 'You are offline. If WhatsApp opened with your message, tap send there and it will go once your phone reconnects. If it did not open, please call +91 73370 79411 once you can.'; return; }
        busy(btn, true);
        timed.then(function(){ data.saved = true; }, function(){ data.saved = false; })
          .then(function(){ busy(btn, false); if (!w && !data.saved) { location.href = url; return; } done(data); });
      } else {
        // the call-back control's underline becomes the progress bar while the request goes out (motion.css)
        var cb = f.querySelector('button[data-via="Call back"]');
        if (cb) { cb.classList.add('m-progress'); cb.classList.remove('is-sent', 'is-failed'); cb.classList.add('is-sending'); cb.setAttribute('aria-busy', 'true'); cb.disabled = true; }
        var settle = function(ok){ if (!cb) return; cb.classList.remove('is-sending'); cb.classList.add(ok ? 'is-sent' : 'is-failed'); cb.removeAttribute('aria-busy'); cb.disabled = false; };
        timed.then(function(){ settle(true); data.saved = true; setTimeout(function(){ done(data); }, 280);
          ev('quick_enquiry', {via: 'callback', kind: f.dataset.k || '', page: location.pathname}); })
        .catch(function(){ settle(false); st.textContent = navigator.onLine === false ? 'The connection dropped, so the request did not go through. Your details are still in the form: tap Request a call back instead again once you are connected, or call +91 73370 79411.' : 'That did not go through. Your details are still in the form: tap Request a call back instead to try again, or call +91 73370 79411.'; });
      }
    });

    /* after the dialog closes: a clean form, back at the first step */
    f._reset = function(){ f.reset(); ['kind', 'matter', 'stage'].forEach(function(n){ f.elements[n].value = ''; });
      f.querySelectorAll('.mb-chip.on').forEach(function(c){ c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); });
      var cb = f.querySelector('button[data-via="Call back"]'); if (cb) cb.classList.remove('is-sent', 'is-failed', 'is-sending');
      delete f.dataset.k; filter(); base = 0;
      if (f.dataset.preset) preset(f.dataset.preset, true); else go(1, true); };
    function done(d){ window.bukEnquiryDone(d, f); }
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
