// Shared game logic and helpers (agent + host)
(function () {
  const CID = (window.CID = window.CID || {});
  const C = window.CID_CONFIG;

  // ---------- i18n ----------
  CID.lang = 'en';
  CID.LANGS = [
    { id: 'en', label: 'EN' },
    { id: 'ru', label: 'RU' },
    { id: 'uk', label: 'UA' },
  ];
  CID.L = (obj) => (obj == null ? '' : typeof obj === 'string' ? obj : obj[CID.lang] ?? obj.en ?? '');
  CID.t = (key, vars) => {
    const entry = CID.I18N[key];
    let s = entry ? CID.L(entry) : key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split('{' + k + '}').join(v);
    return s;
  };
  CID.fmt = (s, vars) => {
    for (const [k, v] of Object.entries(vars || {})) s = s.split('{' + k + '}').join(v);
    return s;
  };

  // ---------- html ----------
  CID.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CID.nl2br = (s) => CID.esc(s).replace(/\n/g, '<br>');

  // Re-render a container while keeping typed text, focus and scroll positions
  CID.renderInto = function (el, html) {
    const keep = {};
    el.querySelectorAll('[data-keep]').forEach((i) => {
      keep[i.dataset.keep] = { v: i.value, checked: i.checked, focus: document.activeElement === i, s: i.selectionStart, e: i.selectionEnd };
    });
    const scroll = {};
    el.querySelectorAll('[data-scroll]').forEach((s) => { scroll[s.dataset.scroll] = { top: s.scrollTop, atBottom: s.scrollHeight - s.scrollTop - s.clientHeight < 30 }; });
    el.innerHTML = html;
    el.querySelectorAll('[data-keep]').forEach((i) => {
      const k = keep[i.dataset.keep];
      if (!k) return;
      if (i.type === 'radio' || i.type === 'checkbox') { /* radios rendered from state */ }
      else i.value = k.v;
      if (k.focus) { i.focus(); try { i.setSelectionRange(k.s, k.e); } catch (e) {} }
    });
    el.querySelectorAll('[data-scroll]').forEach((s) => {
      const k = scroll[s.dataset.scroll];
      if (!k) { if (s.dataset.stick === 'bottom') s.scrollTop = s.scrollHeight; return; }
      s.scrollTop = s.dataset.stick === 'bottom' && k.atBottom ? s.scrollHeight : k.top;
    });
  };

  CID.toast = function (html, kind) {
    let box = document.getElementById('toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.innerHTML = html;
    el.onclick = () => el.remove();
    box.appendChild(el);
    setTimeout(() => el.classList.add('out'), 6500);
    setTimeout(() => el.remove(), 7000);
  };

  CID.copy = async function (text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove(); return ok;
    }
  };

  // ---------- answers ----------
  const SALT = 'CID-SP-2026';
  CID.normalize = (s) => String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]/gu, '');
  CID.cyrb53 = function (str, seed = 0) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  };
  CID.checkAnswer = (task, input) => task.answers.includes(CID.cyrb53(SALT + '|' + CID.normalize(input)));

  // ---------- time ----------
  CID.durationMs = (g) => ((g && g.durationMin) || C.DEFAULT_DURATION_MIN) * 60000;
  CID.elapsedMs = function (g, now) {
    if (!g || !g.startedAt || g.status === 'lobby') return 0;
    const end = g.status === 'paused' && g.pausedAt ? g.pausedAt : g.status === 'finished' && g.finishedAt ? g.finishedAt : now;
    return Math.max(0, end - g.startedAt - (g.pausedMs || 0));
  };
  CID.remainingMs = (g, now) => Math.max(0, CID.durationMs(g) - CID.elapsedMs(g, now));
  CID.fmtTime = function (ms) {
    const s = Math.ceil(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  };
  CID.fmtClock = (ts) => { const d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

  CID.started = (g) => !!g && (g.status === 'running' || g.status === 'paused' || g.status === 'finished');

  CID.wave = function (g, now) {
    if (!CID.started(g)) return 0;
    const min = CID.elapsedMs(g, now) / 60000;
    const auto = C.AUTO_WAVES_MIN.filter((m) => min >= m).length;
    return Math.min(3, Math.max(auto, g.manualWave || 0));
  };

  CID.pixelActive = (g, now) => CID.started(g) && (!!g.pixelRequested || CID.elapsedMs(g, now) >= C.PIXEL_REQUEST_MIN * 60000);

  // ---------- roster ----------
  CID.agentList = (agents) => Object.entries(agents || {}).map(([token, a]) => ({ token, ...a })).sort((a, b) => (a.order || 0) - (b.order || 0));
  CID.unitMembers = (agents, unit) => CID.agentList(agents).filter((a) => a.unit === unit);
  CID.pixelAgent = (agents) => CID.agentList(agents).find((a) => a.pixel) || null;

  // Evidence for one agent: unit items distributed round-robin over current unit members
  CID.evidenceFor = function (agents, token) {
    const me = agents && agents[token];
    if (!me) return [];
    const members = CID.unitMembers(agents, me.unit);
    const idx = members.findIndex((m) => m.token === token);
    const items = CID.EVIDENCE.filter((e) => e.unit === me.unit);
    if (idx < 0 || !members.length) return [];
    return items.filter((_, i) => i % members.length === idx);
  };
  CID.evidenceOwner = function (agents, item) {
    const members = CID.unitMembers(agents, item.unit);
    if (!members.length) return null;
    const i = CID.EVIDENCE.filter((e) => e.unit === item.unit).indexOf(item);
    return members[i % members.length];
  };

  CID.tasksForUnit = (unit) => CID.TASKS.filter((t) => t.units.includes(unit));
  CID.unitProgress = function (unit, solved) {
    const ts = CID.tasksForUnit(unit);
    const done = ts.filter((t) => solved && solved[t.id]).length;
    return { done, total: ts.length, pct: ts.length ? Math.round((done / ts.length) * 100) : 0 };
  };

  CID.randToken = (n = 8) => {
    const a = 'abcdefghjkmnpqrstuvwxyz23456789';
    let s = '';
    const r = crypto.getRandomValues(new Uint32Array(n));
    for (let i = 0; i < n; i++) s += a[r[i] % a.length];
    return s;
  };

  CID.agentUrl = (token) => location.origin + location.pathname + '?a=' + token;

  CID.unitBadge = function (unit, small) {
    const u = CID.UNITS[unit];
    if (!u) return '';
    return `<span class="unit-badge ${small ? 'sm' : ''}" style="--uc:${u.color}">${CID.ICONS[u.icon] || ''}<span>${u.name.replace(' UNIT', '')}</span></span>`;
  };

  CID.langSwitch = function (current) {
    return `<div class="lang-switch">${CID.LANGS.map((l) => `<button data-lang="${l.id}" class="${l.id === current ? 'on' : ''}">${l.label}</button>`).join('')}</div>`;
  };
})();
