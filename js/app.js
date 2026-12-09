// ============================================================
//  Agent application (players)
// ============================================================
(async function () {
  const CID = window.CID, C = window.CID_CONFIG;
  const params = new URLSearchParams(location.search);
  if (params.has('host')) return; // host.js handles Mission Control
  const root = document.getElementById('app');
  const token = (params.get('a') || '').trim();
  const t = CID.t, L = CID.L, esc = CID.esc;

  CID.lang = localStorage.getItem('cid:lang:' + token) || localStorage.getItem('cid:lang') || 'en';

  await CID.initStore();
  const store = CID.store;

  const KEYS = ['game', 'agents', 'solved', 'board', 'feed', 'requests', 'pixel', 'report'];
  const S = {};
  const loaded = new Set();
  let view = 'home';
  let firstData = true;
  const seen = { feed: new Set(), solved: new Set(), wave: 0, alfred: 0 };
  const cooldown = {};
  let draft = null; // final report draft
  let pixelThanks = false;

  if (!token) {
    // Landing page returns early, before the main click handler is attached — wire the language switch here.
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (b) setLang(b.dataset.lang);
    });
    return renderLanding();
  }

  KEYS.forEach((k) => store.watch(k, (v) => {
    S[k] = v;
    loaded.add(k);
    if (loaded.size === KEYS.length) onData();
  }));

  // presence heartbeat
  const beat = () => store.set('presence/' + token, store.now());
  beat();
  setInterval(beat, 15000);

  // clock
  let lastSig = '';
  setInterval(() => {
    if (loaded.size < KEYS.length) return;
    document.querySelectorAll('[data-timer]').forEach((el) => { el.textContent = CID.fmtTime(CID.remainingMs(S.game, store.now())); });
    const sig = derivedSig();
    if (sig !== lastSig) { lastSig = sig; onData(); }
  }, 500);

  function derivedSig() {
    const g = S.game, now = store.now();
    const alfredCount = CID.started(g) ? CID.ALFRED_TIMED.filter((m) => CID.elapsedMs(g, now) >= m.min * 60000).length : 0;
    return [CID.wave(g, now), CID.pixelActive(g, now), alfredCount, CID.remainingMs(g, now) === 0].join('|');
  }

  function me() { return S.agents && S.agents[token]; }

  // ---------- notifications ----------
  function notify() {
    const g = S.game, now = store.now(), m = me();
    if (!m) return;
    const feed = Object.entries(S.feed || {});
    const solved = Object.keys(S.solved || {});
    const wave = CID.wave(g, now);
    const alfredCount = CID.started(g) ? CID.ALFRED_TIMED.filter((x) => CID.elapsedMs(g, now) >= x.min * 60000).length : 0;
    if (firstData) {
      feed.forEach(([id]) => seen.feed.add(id));
      solved.forEach((id) => seen.solved.add(id));
      seen.wave = wave; seen.alfred = alfredCount;
      firstData = false;
      return;
    }
    for (const [id, f] of feed) {
      if (seen.feed.has(id)) continue;
      seen.feed.add(id);
      if (f.unit !== 'all' && f.unit !== m.unit) continue;
      const label = f.type === 'hint' ? t('hintArrived') : t('hqBroadcast');
      CID.toast(`<b>${label}</b><br>${esc(feedText(f))}`, f.type === 'hint' ? 'gold' : 'info');
    }
    for (const id of solved) {
      if (seen.solved.has(id)) continue;
      seen.solved.add(id);
      const task = CID.TASKS.find((x) => x.id === id), s = S.solved[id];
      if (task) CID.toast(`<b>✔ ${esc(L(task.title))}</b><br>${esc(t('solvedBy', { who: s.callsign, unit: (CID.UNITS[s.unit] || {}).name || '' }))}`, 'ok');
    }
    if (wave > seen.wave) { seen.wave = wave; if (wave > 1) CID.toast(`<b>${t('newEvidence')}</b><br>${t('waveOpened', { n: wave })}`, 'gold'); }
    if (alfredCount > seen.alfred) {
      seen.alfred = alfredCount;
      CID.toast(`<b>ALFRED</b><br>${esc(L(CID.ALFRED_TIMED[alfredCount - 1].text))}`, 'alfred');
    }
  }

  function feedText(f) { return typeof f.text === 'string' ? f.text : L(f.text); }

  function onData() {
    notify();
    render();
  }

  // ---------- render ----------
  function render() {
    const m = me();
    if (!S.agents || !m) return renderDenied();
    if (!localStorage.getItem('cid:lang:' + token) && !m.lang) return renderLangPick();
    if (m.lang && !localStorage.getItem('cid:lang:' + token)) { CID.lang = m.lang; localStorage.setItem('cid:lang:' + token, m.lang); }
    document.documentElement.lang = CID.lang === 'uk' ? 'uk' : CID.lang;
    const g = S.game;
    let body;
    if (g && g.finale) body = renderFinale();
    else if (!CID.started(g)) body = renderLobby();
    else body = view === 'home' ? renderHome() : renderSection();
    CID.renderInto(root, header() + banners() + `<main class="wrap">${body}</main>` + pixelModal());
    document.title = 'Silent Protocol — ' + m.callsign;
  }

  function header() {
    const m = me(), u = CID.UNITS[m.unit];
    return `<header class="topbar" style="--uc:${u ? u.color : '#c9a45c'}">
      <div class="tb-left">${CID.LOGO}<div><div class="tb-title">SILENT PROTOCOL</div><div class="tb-sub">${esc(m.callsign)} · ${u ? u.name : ''}</div></div></div>
      <div class="tb-right">${CID.started(S.game) && !(S.game || {}).finale ? `<div class="tb-timer" data-timer>${CID.fmtTime(CID.remainingMs(S.game, store.now()))}</div>` : ''}${CID.langSwitch(CID.lang)}</div>
    </header>`;
  }

  function banners() {
    const g = S.game;
    if (!g || g.finale) return '';
    let out = '';
    if (g.status === 'paused') out += `<div class="banner warn">${CID.ICONS.pause} ${t('pausedBanner')}</div>`;
    else if (CID.started(g) && CID.remainingMs(g, store.now()) === 0) out += `<div class="banner danger">${t('timeUp')}</div>`;
    if (store.kind === 'local') out += `<div class="banner demo">${t('demoBanner')}</div>`;
    return out;
  }

  function idCard() {
    const m = me(), u = CID.UNITS[m.unit];
    return `<div class="id-card" style="--uc:${u.color}">
      <div class="id-head">${CID.LOGO}<div><div class="eyebrow">INTERNATIONAL INTELLIGENCE AGENCY</div><div class="id-agency">CID SOFTWARE</div></div><div class="id-level">LEVEL 4<br><small>CONFIDENTIAL</small></div></div>
      <div class="id-body">
        <div class="id-photo">${CID.ICONS[u.icon]}</div>
        <div>
          <div class="id-label">${t('callsign')}</div><div class="id-callsign">${esc(m.callsign)}</div>
          <div class="id-label">${t('agentName')}</div><div class="id-val">${esc(m.name)}</div>
          <div class="id-label">${t('agentId')}</div><div class="id-val mono">${esc(m.code || '')}</div>
        </div>
      </div>
      <div class="id-unit"><div>${CID.unitBadge(m.unit)}</div><div class="id-country">${esc(L(u.country))}</div></div>
      <div class="id-spec">${esc(L(u.spec))}</div>
      <div class="id-motto">${u.motto}</div>
    </div>`;
  }

  function renderLobby() {
    return `<section class="hero">
        ${CID.LOGO}
        <div class="eyebrow">INTERNATIONAL INTELLIGENCE AGENCY</div>
        <h1>SILENT PROTOCOL</h1>
        <div class="sub">${t('heroSub', { n: CID.agentList(S.agents).length, u: C.UNITS.length })}</div>
      </section>
      ${idCard()}
      <div class="card waiting"><div class="pulse"></div><div><b>${t('awaiting')}</b><br><span class="muted">${t('awaitingSub')}</span></div></div>
      <div class="card hq-msg"><div class="hq-head">${CID.ICONS.shield}<div><b>CID INTELLIGENCE AGENCY</b><div class="muted small">PRIORITY: TOP SECRET</div></div></div><div class="hq-body">${CID.nl2br(L(CID.BRIEFING.hq))}</div><div class="muted small caps">MESSAGE FROM HEADQUARTERS</div></div>`;
  }

  const TILES = [
    ['briefing', 'file', 'Mission Briefing', 'tileBriefing'],
    ['profile', 'fingerprint', 'Agent Profile', 'tileProfile'],
    ['evidence', 'folderLock', 'Secret Evidence', 'tileEvidence'],
    ['tasks', 'lock', 'Mission Tasks', 'tileTasks'],
    ['suspects', 'users', 'Suspect Database', 'tileSuspects'],
    ['board', 'network', 'Intelligence Board', 'tileBoard'],
    ['alfred', 'bot', 'ALFRED', 'tileAlfred'],
    ['report', 'flag', 'Final Report', 'tileReport'],
  ];

  function renderHome() {
    const g = S.game, now = store.now(), m = me();
    const wave = CID.wave(g, now);
    const myEv = CID.evidenceFor(S.agents, token).filter((e) => e.wave <= wave).length;
    const myTasks = CID.tasksForUnit(m.unit);
    const solvedCount = Object.keys(S.solved || {}).length;
    const badges = {
      evidence: myEv,
      tasks: `${myTasks.filter((x) => (S.solved || {})[x.id]).length}/${myTasks.length}`,
      board: Object.keys(S.board || {}).length || '',
    };
    const lastAlfred = alfredItems().slice(-1)[0];
    return `<section class="hero compact">
        <div class="eyebrow">INTERNATIONAL INTELLIGENCE AGENCY</div>
        <h1>SILENT PROTOCOL</h1>
        <div class="sub">${t('heroSub', { n: CID.agentList(S.agents).length, u: C.UNITS.length })} · ${t('wave')} ${wave}/3 · ${t('tasksSolved')} ${solvedCount}/8</div>
      </section>
      <div class="tiles">${TILES.map(([id, ic, title, sub]) => `<button class="tile" data-go="${id}">
          <span class="tile-ic">${CID.ICONS[ic]}</span>${badges[id] !== undefined && badges[id] !== '' ? `<span class="tile-badge">${badges[id]}</span>` : ''}
          <span class="tile-title">${title}</span><span class="tile-sub">${t(sub)}</span></button>`).join('')}</div>
      ${lastAlfred ? `<button class="card alfred-ticker" data-go="alfred"><div class="orb sm"></div><div><div class="muted small caps">${esc(lastAlfred.label)}</div>${esc(lastAlfred.text)}</div></button>` : ''}
      <div class="timer-box"><div class="caps gold">TIME REMAINING</div><div class="big-timer" data-timer>${CID.fmtTime(CID.remainingMs(g, now))}</div></div>`;
  }

  function renderSection() {
    const tile = TILES.find((x) => x[0] === view);
    const inner = {
      briefing: secBriefing, profile: secProfile, evidence: secEvidence, tasks: secTasks,
      suspects: secSuspects, board: secBoard, alfred: secAlfred, report: secReport,
    }[view]();
    return `<div class="sec-head"><button class="back" data-go="home">${CID.ICONS.back}<span>${t('back')}</span></button><h2>${CID.ICONS[tile[1]]} ${tile[2]}</h2></div>${inner}`;
  }

  function secBriefing() {
    return `<div class="card hq-msg"><div class="hq-head">${CID.ICONS.shield}<div><b>CID INTELLIGENCE AGENCY</b><div class="muted small">PRIORITY: TOP SECRET</div></div></div><div class="hq-body">${CID.nl2br(L(CID.BRIEFING.hq))}</div></div>
      <div class="card"><h3>${t('legend')}</h3><p class="pre">${esc(L(CID.BRIEFING.legend))}</p></div>
      <div class="card"><h3>${t('rules')}</h3><p class="pre">${esc(L(CID.BRIEFING.rules))}</p></div>
      <div class="card"><h3>${t('units')}</h3><div class="unit-list">${C.UNITS.map((id) => {
        const u = CID.UNITS[id];
        return `<div class="unit-row" style="--uc:${u.color}"><div class="unit-ic">${CID.ICONS[u.icon]}</div><div><b>${u.name}</b> — ${esc(L(u.country))}<div class="muted small">${esc(L(u.spec))}</div><div class="motto">${u.motto}</div></div></div>`;
      }).join('')}
      <div class="unit-row" style="--uc:#c9a45c"><div class="unit-ic">${CID.ICONS.star}</div><div><b>${CID.HQ.name}</b> — ${esc(L(CID.HQ.country))}<div class="muted small">${esc(L(CID.HQ.host))}</div></div></div></div></div>`;
  }

  function secProfile() {
    const m = me();
    const mates = CID.unitMembers(S.agents, m.unit).filter((a) => a.token !== token);
    return idCard() + `<div class="card"><h3>${t('yourUnit')}</h3>
      <ul class="mates">${mates.map((a) => `<li><b>${esc(a.callsign)}</b> <span class="muted">— ${esc(a.name)}</span></li>`).join('') || `<li class="muted">—</li>`}</ul>
      <p class="muted small">${t('unitHint')}</p></div>`;
  }

  function evidenceCard(e, owner) {
    const u = CID.UNITS[e.unit];
    let text = L(e.text);
    if (e.dynamic === 'pixel') {
      const p = CID.pixelAgent(S.agents);
      if (!CID.pixelActive(S.game, store.now()) || !p) text = L(CID.PIXEL.notYet);
      else {
        const d = (S.pixel || {}).decision;
        text = CID.fmt(text, { pixel: p.callsign, decision: L(d === 'confirm' ? CID.PIXEL.confirmed : d === 'decline' ? CID.PIXEL.declined : CID.PIXEL.pending) });
      }
    }
    return `<article class="evidence kind-${e.kind}" style="--uc:${u.color}">
      <div class="ev-top"><span class="ev-kind">${t('kind_' + e.kind)}</span><span class="ev-id mono">#${e.id.toUpperCase()}</span></div>
      <h3>${esc(L(e.title))}</h3>
      <div class="ev-text ${e.kind === 'intercept' || e.kind === 'log' ? 'mono' : ''}">${CID.nl2br(text)}</div>
      ${owner ? `<div class="ev-owner muted small">${t('heldBy', { who: owner })}</div>` : ''}
    </article>`;
  }

  function secEvidence() {
    const wave = CID.wave(S.game, store.now());
    const mine = CID.evidenceFor(S.agents, token);
    const open = mine.filter((e) => e.wave <= wave);
    const locked = mine.filter((e) => e.wave > wave);
    const m = me();
    const unitOpen = CID.EVIDENCE.filter((e) => e.unit === m.unit && e.wave <= wave).length;
    let html = `<div class="card note">${t('evidenceNote', { open: unitOpen, total: CID.EVIDENCE.filter((e) => e.unit === m.unit).length })}</div>`;
    if (!mine.length) html += `<div class="card">${CID.DUCK}<p>${t('noEvidence')}</p></div>`;
    html += open.map((e) => evidenceCard(e)).join('');
    html += locked.map((e) => `<article class="evidence locked"><div class="ev-top"><span class="ev-kind">${CID.ICONS.lock} CLASSIFIED</span></div><h3>${t('lockedWave', { n: e.wave })}</h3><div class="redacted">████████ ██████ ████ ███████ ██████</div></article>`).join('');
    if ((S.solved || {}).t8) html += phoenixDoc();
    return html;
  }

  function phoenixDoc() {
    return `<article class="phoenix">
      <div class="ph-eyebrow">${CID.ICONS.navigator} CID SOFTWARE · ALFRED STRATEGIC DIVISION</div>
      <div class="stamp">TOP SECRET</div>
      <h2>PHOENIX PROTOCOL</h2>
      <div class="ph-sub">GLOBAL DOMINATION PLAN 2027</div>
      <ol>${CID.PHOENIX.items.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ol>
      <div class="ph-foot">Estimated budget: €0.00<br>Probability of success according to ALFRED: 100%<br><i class="red">Management approval: Pending</i></div>
      <div class="ph-motto">Different countries. Different talents. One team.</div>
    </article>`;
  }

  function secSuspects() {
    return `<div class="suspects">${CID.SUSPECTS.map((s) => `<article class="suspect">
      ${CID.avatar(s)}
      <div class="s-body"><div class="s-code mono">${s.code}</div><h3>${esc(s.name)}</h3><div class="s-role">${esc(L(s.role))}</div>
      <div class="s-label">${t('reason')}</div><div>${esc(L(s.reason))}</div>
      <div class="s-label">${t('quote')}</div><div class="s-quote">${esc(L(s.quote))}</div></div>
    </article>`).join('')}</div>`;
  }

  function myRequest() {
    const m = me();
    return Object.entries(S.requests || {}).map(([id, r]) => ({ id, ...r })).filter((r) => r.unit === m.unit).sort((a, b) => b.ts - a.ts)[0];
  }

  function secTasks() {
    const m = me();
    const req = myRequest();
    const solved = S.solved || {};
    const sorted = [...CID.TASKS].sort((a, b) => (b.units.includes(m.unit) - a.units.includes(m.unit)));
    const hintsFor = (task) => Object.values(S.feed || {}).filter((f) => f.type === 'hint' && f.taskId === task.id && (f.unit === 'all' || f.unit === m.unit));
    let reqHtml;
    if (req && req.status === 'pending') reqHtml = `<div class="req pending"><div class="pulse"></div><div><b>${t('reqPending')}</b><br><span class="muted small">${t('reqPendingSub')}</span></div></div>`;
    else reqHtml = `${req ? `<div class="req ${req.status}">${req.status === 'passed' ? t('reqPassed') : t('reqFailed')}</div>` : ''}
      <button class="btn gold block" data-act="request">${CID.ICONS.bulb} Request Intelligence Support</button><p class="muted small center">${t('reqExplain')}</p>`;
    return `<div class="card">${reqHtml}</div>` + sorted.map((task) => {
      const mineT = task.units.includes(m.unit);
      const s = solved[task.id];
      const hints = hintsFor(task);
      const cd = cooldown[task.id] && cooldown[task.id] > Date.now();
      return `<article class="task ${s ? 'solved' : ''} ${mineT ? 'mine' : 'other'}">
        <div class="task-top"><span class="mono muted">${task.id.toUpperCase()}</span><span class="task-units">${task.units.map((u) => CID.unitBadge(u, true)).join('')}</span></div>
        <h3>${esc(L(task.title))}</h3>
        <p>${esc(L(task.q))}</p>
        ${hints.map((h) => `<div class="hint">${CID.ICONS.bulb} ${esc(feedText(h))}</div>`).join('')}
        ${s ? `<div class="solved-line">${CID.ICONS.check} ${esc(t('solvedBy', { who: s.callsign, unit: (CID.UNITS[s.unit] || {}).name || '' }))}${task.unlocks === 'phoenix' ? ` — <a href="#" data-go="evidence">${t('openPhoenix')}</a>` : ''}</div>`
        : mineT ? `<form class="answer" data-task="${task.id}"><input data-keep="ans-${task.id}" name="a" autocomplete="off" placeholder="${t('answerPh')}" maxlength="60"><button class="btn gold" ${cd ? 'disabled' : ''}>${t('submit')}</button></form>`
        : `<div class="muted small">${t('otherUnitsTask')}</div>`}
      </article>`;
    }).join('');
  }

  function secBoard() {
    const posts = Object.entries(S.board || {}).map(([id, p]) => ({ id, ...p })).sort((a, b) => a.ts - b.ts);
    return `<div class="card board">
      <div class="board-list" data-scroll="board" data-stick="bottom">${posts.map((p) => {
        const u = CID.UNITS[p.unit] || { color: '#c9a45c', name: 'CENTRAL COMMAND' };
        const text = p.system ? systemPostText(p) : p.text;
        return `<div class="post ${p.system ? 'sys' : ''} ${p.token === token ? 'me' : ''}" style="--uc:${u.color}"><div class="post-h"><b>${esc(p.callsign || 'ALFRED')}</b> <span class="muted small">${u.name ? u.name.replace(' UNIT', '') : ''} · ${CID.fmtClock(p.ts)}</span></div><div>${esc(text)}</div></div>`;
      }).join('') || `<div class="muted center">${t('boardEmpty')}</div>`}</div>
      <form class="board-form" data-form="board"><input data-keep="board-input" name="t" maxlength="400" autocomplete="off" placeholder="${t('boardPh')}"><button class="btn gold">${CID.ICONS.send}</button></form>
    </div>`;
  }

  function systemPostText(p) {
    const task = CID.TASKS.find((x) => x.id === p.taskId);
    return t('sysSolved', { task: task ? L(task.title) : p.taskId, who: p.callsign });
  }

  function alfredItems() {
    const g = S.game, m = me();
    if (!CID.started(g)) return [];
    const el = CID.elapsedMs(g, store.now());
    const items = CID.ALFRED_TIMED.filter((x) => el >= x.min * 60000).map((x) => ({ ts: g.startedAt + x.min * 60000, label: 'ALFRED', kind: 'alfred', text: L(x.text) }));
    for (const f of Object.values(S.feed || {})) {
      if (f.unit !== 'all' && f.unit !== m.unit) continue;
      items.push({ ts: f.ts, label: f.type === 'hint' ? t('hintArrived') : t('hqBroadcast'), kind: f.type, text: feedText(f) });
    }
    return items.sort((a, b) => a.ts - b.ts);
  }

  function secAlfred() {
    const items = alfredItems();
    return `<div class="card alfred-head"><div class="orb"></div><div><b>ALFRED</b><div class="muted small">Automated Logistics & Field Reconnaissance Executive Director</div><div class="gold small">“${esc(L(CID.SUSPECTS.find((s) => s.id === 'alfred').quote)).replace(/^[«"“]|[»"”]$/g, '')}”</div></div></div>
      <div class="feed">${items.slice().reverse().map((i) => `<div class="feed-item ${i.kind}"><div class="muted small caps">${esc(i.label)} · ${CID.fmtClock(i.ts)}</div><div>${esc(i.text)}</div></div>`).join('')}</div>`;
  }

  function reportOptions(q) {
    if (q.options === 'suspects') return CID.SUSPECTS.map((s) => ({ id: s.id, label: s.name }));
    if (q.options === 'agents') return CID.agentList(S.agents).map((a) => ({ id: a.token, label: a.callsign }));
    return q.options.map((o) => ({ id: o.id, label: L(o.label) }));
  }

  function secReport() {
    const r = S.report;
    if (!draft) draft = { ...((r && r.answers) || {}) };
    return `<div class="card note">${t('reportNote')}</div>
      ${r ? `<div class="card ok-note">${CID.ICONS.check} ${t('reportLast', { who: r.callsign, time: CID.fmtClock(r.ts) })}</div>` : ''}
      <form data-form="report">${CID.REPORT.map((q, i) => `<fieldset class="card q">
        <legend>${i + 1}. ${esc(L(q.q))}</legend>
        ${q.options === 'agents'
          ? `<select name="${q.id}" data-q="${q.id}"><option value="">—</option>${reportOptions(q).map((o) => `<option value="${o.id}" ${draft[q.id] === o.id ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select>`
          : reportOptions(q).map((o) => `<label class="opt"><input type="radio" name="${q.id}" value="${o.id}" data-q="${q.id}" ${draft[q.id] === o.id ? 'checked' : ''}><span>${esc(o.label)}</span></label>`).join('')}
      </fieldset>`).join('')}
      <button class="btn gold block">${CID.ICONS.flag} ${t('submitReport')}</button></form>`;
  }

  function renderFinale() {
    const p = CID.pixelAgent(S.agents);
    const r = S.report;
    let score = '';
    if (r && r.answers) {
      const rows = CID.REPORT.map((q, i) => {
        const correct = q.correct === '__pixel__' ? (p && p.token) : q.correct;
        const ok = r.answers[q.id] === correct;
        return `<li class="${ok ? 'ok' : 'bad'}">${ok ? CID.ICONS.check : CID.ICONS.x} ${i + 1}. ${esc(L(q.q))}</li>`;
      });
      const n = rows.filter((x) => x.startsWith('<li class="ok"')).length;
      score = `<div class="card"><h3>${t('teamScore', { n, total: CID.REPORT.length })}</h3><ul class="score">${rows.join('')}</ul></div>`;
    }
    return `<section class="hero finale">${CID.DUCK}<div class="eyebrow">CID SOFTWARE · CENTRAL COMMAND</div><h1>${esc(L(CID.FINALE.title))}</h1></section>
      <div class="card"><ol class="story">${CID.FINALE.steps.map((s) => `<li>${esc(CID.fmt(L(s), { pixel: p ? p.callsign : 'Pixel' }))}</li>`).join('')}</ol></div>
      ${p ? `<div class="card pixel-reveal">${CID.ICONS.star}<div><div class="muted small caps">PROTOCOL PIXEL</div><b>${esc(p.callsign)}</b> — ${esc(p.name)}<div class="muted small">${t('pixelInnocent')}</div></div></div>` : ''}
      ${score}
      ${phoenixDoc()}
      <div class="card outro">${esc(L(CID.FINALE.outro))}</div>`;
  }

  function pixelModal() {
    const m = me(), g = S.game;
    if (!m.pixel || !g || g.finale || !CID.pixelActive(g, store.now())) return '';
    if ((S.pixel || {}).decision) {
      if (!pixelThanks) return '';
      return `<div class="modal-bg"><div class="modal alfred-modal"><div class="orb"></div><p>${esc(L(CID.PIXEL.thanks))}</p><button class="btn gold block" data-act="pixel-close">OK</button></div></div>`;
    }
    return `<div class="modal-bg"><div class="modal alfred-modal">
      <div class="orb"></div><div class="caps gold small">ALFRED · PRIORITY MESSAGE · PERSONAL</div>
      <p class="pre">${esc(CID.fmt(L(CID.PIXEL.request), { callsign: m.callsign }))}</p>
      <div class="row"><button class="btn ghost" data-act="pixel" data-v="decline">${t('decline')}</button><button class="btn gold" data-act="pixel" data-v="confirm">${t('confirm')}</button></div>
    </div></div>`;
  }

  function renderLangPick() {
    root.innerHTML = `<main class="wrap center-screen"><section class="hero">${CID.LOGO}<div class="eyebrow">INTERNATIONAL INTELLIGENCE AGENCY</div><h1>SILENT PROTOCOL</h1><div class="sub">Choose your language · Выберите язык · Оберіть мову</div></section>
      <div class="lang-big">${CID.LANGS.map((l) => `<button class="btn ghost" data-lang="${l.id}">${l.label}<small>${{ en: 'English', ru: 'Русский', uk: 'Українська' }[l.id]}</small></button>`).join('')}</div></main>`;
  }

  function renderDenied() {
    if (loaded.size < KEYS.length) return;
    root.innerHTML = `<main class="wrap center-screen"><section class="hero">${CID.DUCK}<h1>ACCESS DENIED</h1><div class="sub">${t('denied')}</div></section></main>`;
  }

  function renderLanding() {
    const host = location.pathname + '?host=' + encodeURIComponent(C.HOST_KEY);
    root.innerHTML = `<main class="wrap center-screen"><section class="hero">${CID.LOGO}<div class="eyebrow">INTERNATIONAL INTELLIGENCE AGENCY</div><h1>SILENT PROTOCOL</h1>
      <div class="sub">${t('landing')}</div></section>
      ${store.kind === 'local' ? `<div class="card demo-card"><b>DEMO MODE</b><p class="muted">${t('landingDemo')}</p><a class="btn gold" href="${host}">${CID.ICONS.monitor} Mission Control</a></div>` : ''}
      <div class="center">${CID.langSwitch(CID.lang)}</div></main>`;
  }

  // ---------- actions ----------
  function setLang(l) {
    CID.lang = l;
    localStorage.setItem('cid:lang', l);
    if (token) {
      localStorage.setItem('cid:lang:' + token, l);
      if (me()) store.update('agents/' + token, { lang: l });
    }
    if (!token) return renderLanding();
    render();
  }

  root.addEventListener('click', (e) => {
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) return setLang(langBtn.dataset.lang);
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); view = go.dataset.go; if (view !== 'report') draft = draft; render(); window.scrollTo(0, 0); return; }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    const m = me();
    if (act.dataset.act === 'request') {
      const req = myRequest();
      if (req && req.status === 'pending') return;
      store.push('requests', { unit: m.unit, token, callsign: m.callsign, ts: store.now(), status: 'pending' });
    }
    if (act.dataset.act === 'pixel') {
      pixelThanks = true;
      store.set('pixel', { decision: act.dataset.v, ts: store.now(), token });
    }
    if (act.dataset.act === 'pixel-close') { pixelThanks = false; render(); }
  });

  root.addEventListener('change', (e) => {
    const q = e.target.dataset && e.target.dataset.q;
    if (q) { draft = draft || {}; draft[q] = e.target.value; }
  });

  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target, m = me();
    if (f.dataset.task) {
      const task = CID.TASKS.find((x) => x.id === f.dataset.task);
      const input = f.querySelector('input');
      const val = input.value.trim();
      if (!val || (S.solved || {})[task.id]) return;
      if (cooldown[task.id] && cooldown[task.id] > Date.now()) return;
      if (CID.checkAnswer(task, val)) {
        input.value = '';
        store.set('solved/' + task.id, { token, callsign: m.callsign, unit: m.unit, ts: store.now() });
        store.push('board', { system: true, taskId: task.id, token, callsign: m.callsign, unit: m.unit, ts: store.now() });
      } else {
        cooldown[task.id] = Date.now() + 5000;
        f.classList.add('shake');
        CID.toast(`<b>ALFRED</b><br>${t('wrong')}`, 'bad');
        setTimeout(() => { f.classList.remove('shake'); render(); }, 5000);
        render();
      }
    }
    if (f.dataset.form === 'board') {
      const input = f.querySelector('input');
      const text = input.value.trim().slice(0, 400);
      if (!text) return;
      input.value = '';
      store.push('board', { token, callsign: m.callsign, unit: m.unit, text, ts: store.now() });
    }
    if (f.dataset.form === 'report') {
      const missing = CID.REPORT.filter((q) => !(draft || {})[q.id]);
      if (missing.length) return CID.toast(t('reportMissing'), 'bad');
      store.set('report', { answers: draft, token, callsign: m.callsign, unit: m.unit, ts: store.now() });
      CID.toast(t('reportSent'), 'ok');
    }
  });
})();
