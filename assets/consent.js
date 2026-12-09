/* Plaintera cookie consent.
   The site sets no optional cookies today. This stores the visitor's choice so that
   any optional tool added later (e.g. analytics) only loads after "analytics" is allowed:
   window.plainteraConsent.analytics === true */
(function () {
  var KEY = 'pf_consent';
  var VERSION = 1;

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); return v && v.v === VERSION ? v : null; } catch (e) { return null; }
  }
  function write(analytics) {
    var v = { v: VERSION, analytics: !!analytics, at: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    window.plainteraConsent = v;
    document.dispatchEvent(new CustomEvent('plaintera:consent', { detail: v }));
    return v;
  }

  var css = '' +
    '.pf-cc{position:fixed;left:max(4vw,16px);bottom:16px;z-index:100;max-width:440px;background:#101211;color:#ecefe9;border:1px solid #2a2e2b;box-shadow:0 30px 60px -20px #0008;padding:22px;font:15px/1.55 Geist,ui-sans-serif,system-ui,sans-serif}' +
    '.pf-cc h2{font:400 26px/1.05 "Instrument Serif",Georgia,serif;margin:0 0 8px;letter-spacing:-.01em}' +
    '.pf-cc p{margin:0 0 14px;color:#a2aaa5;font-size:14px}' +
    '.pf-cc a{color:#ecefe9;text-decoration:underline;text-underline-offset:3px}' +
    '.pf-cc .row{display:flex;justify-content:space-between;align-items:center;gap:16px;border-top:1px solid #2a2e2b;padding:12px 0;font-size:14px}' +
    '.pf-cc .row small{display:block;color:#a2aaa5;font-size:12.5px}' +
    '.pf-cc input{width:20px;height:20px;accent-color:#d4f84a;flex:none}' +
    '.pf-cc .btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}' +
    '.pf-cc button{display:inline-flex;align-items:center;height:44px;padding:0 16px;font:500 14px Geist,ui-sans-serif,system-ui,sans-serif;cursor:pointer;border:1px solid #ecefe9;background:transparent;color:#ecefe9}' +
    '.pf-cc button.pri{background:#d4f84a;border-color:#d4f84a;color:#111}' +
    '.pf-cc .opts{display:none;margin-bottom:8px}.pf-cc.more .opts{display:block}' +
    '@media(max-width:520px){.pf-cc{left:12px;right:12px;bottom:12px}}';

  function open(showOptions) {
    close();
    var cur = read();
    var st = document.createElement('style'); st.id = 'pf-cc-css'; st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('div');
    el.className = 'pf-cc' + (showOptions ? ' more' : '');
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cookie settings'); el.id = 'pf-cc';
    el.innerHTML =
      '<h2>Cookie settings</h2>' +
      '<p>We only use what the site needs to work. Nothing optional runs unless you allow it. <a href="cookies.html">Cookie Policy</a></p>' +
      '<div class="opts">' +
        '<div class="row"><span>Strictly necessary<small>Remembers this choice. Always on.</small></span><input type="checkbox" checked disabled aria-label="Strictly necessary, always on"></div>' +
        '<div class="row"><label for="pf-an">Analytics<small>Anonymous usage statistics, if we enable them.</small></label><input type="checkbox" id="pf-an"' + (cur && cur.analytics ? ' checked' : '') + '></div>' +
      '</div>' +
      '<div class="btns">' +
        '<button type="button" class="pri" data-a="all">Accept all</button>' +
        '<button type="button" data-a="none">Necessary only</button>' +
        '<button type="button" data-a="save" style="display:' + (showOptions ? 'inline-flex' : 'none') + '">Save choices</button>' +
        '<button type="button" data-a="more" style="display:' + (showOptions ? 'none' : 'inline-flex') + '">Choose</button>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a');
      if (!a) return;
      if (a === 'more') { el.classList.add('more'); e.target.style.display = 'none'; el.querySelector('[data-a=save]').style.display = 'inline-flex'; return; }
      if (a === 'all') write(true);
      if (a === 'none') write(false);
      if (a === 'save') write(el.querySelector('#pf-an').checked);
      close();
    });
    var first = el.querySelector('button'); if (first) first.focus({ preventScroll: true });
  }
  function close() {
    var el = document.getElementById('pf-cc'); if (el) el.remove();
    var st = document.getElementById('pf-cc-css'); if (st) st.remove();
  }

  window.plainteraConsent = read() || { analytics: false };
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (t) { e.preventDefault(); open(true); }
  });
  function init() { if (!read()) open(false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
