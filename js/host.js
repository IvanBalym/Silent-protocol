// ============================================================
//  Mission Control — host / Chief Investigator panel
// ============================================================
(async function () {
  const CID = window.CID, C = window.CID_CONFIG;
  const params = new URLSearchParams(location.search);
  if (!params.has('host')) return;
  const root = document.getElementById('app');
  const t = CID.t, L = CID.L, esc = CID.esc;

  CID.lang = localStorage.getItem('cid:hostlang') || 'ru';

  if (params.get('host') !== C.HOST_KEY) {
    root.innerHTML = `<main class="wrap center-screen"><section class="hero">${CID.DUCK}<h1>ACCESS DENIED</h1><div class="sub">Level 10 clearance required.</div></section></main>`;
    return;
  }
  // host-only content (answers, interrogation questions)
  await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'js/content-host.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });

  await CID.initStore();
  const store = CID.store;
  const KEYS = ['game', 'agents', 'presence', 'solved', 'board', 'feed', 'requests', 'pixel', 'report'];
  const S = {};
  const loaded = new Set();
  let modal = null; // {type:'hint'|'broadcast', unit, taskId, requestId}
  let questions = pick3();
  let seenReq = null;

  KEYS.forEach((k) => store.watch(k, (v) => {
    S[k] = v; loaded.add(k);
    if (loaded.size === KEYS.length) { checkNewRequests(); render(); }
  }));

  let lastSig = '';
  setInterval(() => {
    if (loaded.size < KEYS.length) return;
    document.querySelectorAll('[data-timer]').forEach((el) => { el.textContent = CID.fmtTime(CID.remainingMs(S.game, store.now())); });
    const now = store.now();
    const sig = [CID.wave(S.game, now), CID.pixelActive(S.game, now), onlineCount(), Math.floor(now / 10000)].join('|');
    if (sig !== lastSig) { lastSig = sig; render(); }
  }, 500);

  function pick3() {
    const all = (CID.INTERROGATION || []).map((_, i) => i);
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    return all.slice(0, 3);
  }

  function checkNewRequests() {
    const pending = Object.entries(S.requests || {}).filter(([, r]) => r.status === 'pending').map(([id]) => id);
    if (seenReq) pending.filter((id) => !seenReq.has(id)).forEach((id) => {
      const r = S.requests[id];
      CID.toast(`<b>Request Intelligence Support</b><br>${esc(r.callsign)} · ${(CID.UNITS[r.unit] || {}).name}`, 'gold');
      try { new AudioContext().resume(); } catch (e) {}
    });
    seenReq = new Set(pending);
  }

  const online = (tok) => { const p = (S.presence || {})[tok]; return p && store.now() - p < 45000; };
  const onlineCount = () => CID.agentList(S.agents).filter((a) => online(a.token)).length;

  // ---------- render ----------
  function render() {
    document.documentElement.lang = CID.lang;
    const g = S.game || { status: 'lobby' };
    const now = store.now();
    const agents = CID.agentList(S.agents);
    const solvedN = Object.keys(S.solved || {}).length;
    const wave = CID.wave(g, now);
    const started = CID.started(g);

    const html = `<header class="topbar host"><div class="tb-left">${CID.LOGO}<div><div class="tb-title">MISSION CONTROL</div><div class="tb-sub">CENTRAL COMMAND · Agent Oracle · ${store.kind === 'local' ? 'DEMO MODE' : 'FIREBASE LIVE'}</div></div></div><div class="tb-right">${CID.langSwitch(CID.lang)}</div></header>
    ${store.kind === 'local' ? `<div class="banner demo">${t('hDemo')}</div>` : ''}
    <main class="wrap host-wrap">
      <div class="stats">
        <div class="stat"><div class="stat-v">${onlineCount()}/${agents.length}</div><div class="stat-l">Agents online</div></div>
        <div class="stat"><div class="stat-v" data-timer>${CID.fmtTime(CID.remainingMs(g, now))}</div><div class="stat-l">Time left · ${esc(statusLabel(g))}</div></div>
        <div class="stat"><div class="stat-v">${solvedN}/8</div><div class="stat-l">Tasks solved</div></div>
        <div class="stat"><div class="stat-v">${wave}/3</div><div class="stat-l">Evidence wave</div></div>
      </div>

      <div class="card">${C.UNITS.map((id) => {
        const u = CID.UNITS[id], p = CID.unitProgress(id, S.solved);
        const n = CID.unitMembers(S.agents, id).length;
        return `<div class="prog" style="--uc:${u.color}"><div class="prog-h"><span>${CID.ICONS[u.icon]} ${u.name} <span class="muted small">· ${n} ${t('hAgents')}</span></span><span class="prog-pct">${p.pct}%</span></div><div class="bar"><div style="width:${p.pct}%"></div></div></div>`;
      }).join('')}</div>

      <div class="controls">
        ${!started ? `<button class="ctl" data-act="start">${CID.ICONS.play}<span>Start Mission</span></button>`
          : g.status === 'paused' ? `<button class="ctl" data-act="resume">${CID.ICONS.play}<span>Resume</span></button>`
          : `<button class="ctl" data-act="pause" ${g.status !== 'running' ? 'disabled' : ''}>${CID.ICONS.pause}<span>Pause Timer</span></button>`}
        <button class="ctl" data-act="wave" ${!started || wave >= 3 ? 'disabled' : ''}>${CID.ICONS.unlock}<span>Release Evidence</span><small>${t('hWaveNext', { n: Math.min(3, wave + 1) })}</small></button>
        <button class="ctl" data-act="hint">${CID.ICONS.bulb}<span>Send Hint</span></button>
        <button class="ctl" data-act="broadcast">${CID.ICONS.broadcast}<span>Broadcast Message</span></button>
        <button class="ctl" data-act="pixel" ${!started || CID.pixelActive(g, now) ? 'disabled' : ''}>${CID.ICONS.star}<span>Pixel → #047</span><small>${CID.pixelActive(g, now) ? pixelStatus() : t('hPixelAuto', { n: C.PIXEL_REQUEST_MIN })}</small></button>
        ${g.finale ? `<button class="ctl" data-act="unfinale">${CID.ICONS.back}<span>${t('hBackToGame')}</span></button>`
          : `<button class="ctl" data-act="finale" ${!started ? 'disabled' : ''}>${CID.ICONS.flag}<span>Reveal Finale</span></button>`}
      </div>
      ${!started ? `<div class="card row-inline"><label>${t('hDuration')} <input type="number" min="10" max="120" step="5" value="${g.durationMin || C.DEFAULT_DURATION_MIN}" data-keep="dur" id="dur"> min</label></div>` : ''}

      <div class="grid2">
        <div class="card"><h3>${CID.ICONS.bulb} Intelligence Support ${t('hRequests')}</h3>${requestsHtml()}</div>
        <div class="card"><h3>The Silent Interrogation</h3><p class="muted small">${t('hInterRules')}</p>
          <ol class="questions">${questions.map((i) => `<li>${esc(L(CID.INTERROGATION[i]))}</li>`).join('')}</ol>
          <button class="btn ghost" data-act="newq">${CID.ICONS.refresh} ${t('hNewQuestions')}</button></div>
      </div>

      <div class="card"><h3>Mission Tasks</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>${t('hTask')}</th><th>${t('hUnits')}</th><th>${t('hAnswer')}</th><th>${t('hStatus')}</th><th></th></tr></thead><tbody>
        ${CID.TASKS.map((task) => { const s = (S.solved || {})[task.id]; return `<tr class="${s ? 'ok' : ''}"><td class="mono">${task.id.toUpperCase()}</td><td>${esc(L(task.title))}</td><td>${task.units.map((u) => CID.unitBadge(u, true)).join('')}</td><td class="mono">${esc(CID.HOST_ANSWERS[task.id])}</td><td>${s ? `✔ ${esc(s.callsign)} · ${CID.fmtClock(s.ts)}` : '—'}</td><td>${s ? `<button class="icon-btn" title="Undo" data-act="unsolve" data-id="${task.id}">${CID.ICONS.x}</button>` : `<button class="icon-btn" title="Send hint" data-act="hint" data-task="${task.id}">${CID.ICONS.bulb}</button>`}</td></tr>`; }).join('')}
      </tbody></table></div></div>

      ${rosterHtml(agents, started)}

      <div class="grid2">
        <div class="card"><h3>Final Report</h3>${reportHtml()}</div>
        <div class="card"><h3>Intelligence Board</h3><div class="board-list small-list" data-scroll="hboard" data-stick="bottom">${boardHtml()}</div></div>
      </div>

      <div class="card"><h3>${t('hSentFeed')}</h3><div class="small-list">${feedHtml()}</div></div>

      <details class="card spoiler"><summary>${t('hTruth')}</summary><p>${esc(L(CID.HOST_TRUTH))}</p><p class="muted small">Pixel: <b>${esc((CID.pixelAgent(S.agents) || {}).callsign || '—')}</b> · ${pixelStatus()}</p></details>

      <div class="card danger-zone"><h3>${t('hDanger')}</h3><button class="btn danger" data-act="reset">${CID.ICONS.refresh} ${t('hReset')}</button></div>
    </main>${modalHtml()}`;
    CID.renderInto(root, html);
  }

  function statusLabel(g) {
    if (g.finale) return 'FINALE';
    return { lobby: 'LOBBY', running: 'RUNNING', paused: 'PAUSED', finished: 'FINISHED' }[g.status] || 'LOBBY';
  }

  function pixelStatus() {
    const d = (S.pixel || {}).decision;
    return d === 'confirm' ? 'CONFIRMED' : d === 'decline' ? 'DECLINED' : CID.pixelActive(S.game, store.now()) ? 'WAITING' : 'NOT SENT';
  }

  function requestsHtml() {
    const reqs = Object.entries(S.requests || {}).map(([id, r]) => ({ id, ...r })).sort((a, b) => b.ts - a.ts).slice(0, 12);
    if (!reqs.length) return `<p class="muted">${t('hNoRequests')}</p>`;
    return `<div class="reqs">${reqs.map((r) => {
      const u = CID.UNITS[r.unit];
      return `<div class="req-row ${r.status}" style="--uc:${u.color}"><div>${CID.unitBadge(r.unit, true)} <b>${esc(r.callsign)}</b> <span class="muted small">${CID.fmtClock(r.ts)}</span></div>
        ${r.status === 'pending' ? `<div class="row"><button class="btn sm ok" data-act="req-pass" data-id="${r.id}">${CID.ICONS.check} Passed</button><button class="btn sm ghost" data-act="req-fail" data-id="${r.id}">${CID.ICONS.x} Failed</button></div>` : `<span class="muted small caps">${r.status}</span>`}</div>`;
    }).join('')}</div>`;
  }

  function rosterHtml(agents, started) {
    const pix = CID.pixelAgent(S.agents);
    return `<div class="card"><h3>${CID.ICONS.users} ${t('hRoster')} (${agents.length})</h3>
      ${!agents.length || !started ? `<details ${agents.length ? '' : 'open'} class="gen"><summary>${t('hGenerate')}</summary>
        <p class="muted small">${t('hGenerateHelp')}</p>
        <textarea id="names" data-keep="names" rows="8" placeholder="Ivan Petrenko&#10;Maria Silva&#10;..."></textarea>
        <label class="opt"><input type="checkbox" id="shuffle" checked> ${t('hShuffle')}</label>
        <button class="btn gold" data-act="generate">${t('hGenerateBtn')}</button></details>` : ''}
      ${agents.length ? `<div class="row wrap-row"><button class="btn ghost sm" data-act="copy-all">${CID.ICONS.copy} ${t('hCopyAll')}</button><button class="btn ghost sm" data-act="csv">${CID.ICONS.download} CSV</button><button class="btn ghost sm" data-act="repick">${CID.ICONS.star} ${t('hRepick')}</button></div>
      <div class="tbl-wrap"><table class="tbl roster"><thead><tr><th></th><th>${t('hName')}</th><th>Callsign</th><th>${t('hUnit')}</th><th>Lang</th><th></th></tr></thead><tbody>
      ${agents.map((a) => `<tr><td><span class="dot ${online(a.token) ? 'on' : ''}"></span></td><td>${esc(a.name)} ${a.pixel ? `<span class="pix" title="Pixel">${CID.ICONS.star}</span>` : ''}</td><td>${esc(a.callsign)}</td>
        <td><select data-act="unit" data-id="${a.token}">${C.UNITS.map((u) => `<option value="${u}" ${a.unit === u ? 'selected' : ''}>${CID.UNITS[u].name.replace(' UNIT', '')}</option>`).join('')}</select></td>
        <td class="muted">${(a.lang || '—').toUpperCase().replace('UK', 'UA')}</td>
        <td class="nowrap"><button class="icon-btn" title="Copy link" data-act="copy" data-id="${a.token}">${CID.ICONS.copy}</button><a class="icon-btn" title="Open" href="${CID.agentUrl(a.token)}" target="_blank">${CID.ICONS.eye}</a><button class="icon-btn" title="Make Pixel" data-act="setpixel" data-id="${a.token}">${CID.ICONS.star}</button><button class="icon-btn" title="Remove" data-act="remove" data-id="${a.token}">${CID.ICONS.trash}</button></td></tr>`).join('')}
      </tbody></table></div>
      <form class="row add-agent" data-form="add"><input id="newname" data-keep="newname" placeholder="${t('hAddPh')}"><button class="btn ghost">${CID.ICONS.plus} ${t('hAdd')}</button></form>
      <p class="muted small">${t('hBalance')} ${pix ? '' : '⚠ ' + t('hNoPixel')}</p>` : ''}
    </div>`;
  }

  function reportHtml() {
    const r = S.report;
    if (!r) return `<p class="muted">${t('hNoReport')}</p>`;
    const p = CID.pixelAgent(S.agents);
    let ok = 0;
    const rows = CID.REPORT.map((q, i) => {
      const correct = q.correct === '__pixel__' ? p && p.token : q.correct;
      const a = r.answers[q.id];
      let label = a;
      if (q.options === 'suspects') label = (CID.SUSPECTS.find((s) => s.id === a) || {}).name;
      else if (q.options === 'agents') label = ((S.agents || {})[a] || {}).callsign;
      else label = L((q.options.find((o) => o.id === a) || {}).label);
      if (a === correct) ok++;
      return `<li class="${a === correct ? 'ok' : 'bad'}">${i + 1}. ${esc(L(q.q))} — <b>${esc(label || '—')}</b></li>`;
    });
    return `<p>${t('reportLast', { who: r.callsign, time: CID.fmtClock(r.ts) })} · <b>${ok}/${CID.REPORT.length}</b></p><ul class="score">${rows.join('')}</ul>`;
  }

  function boardHtml() {
    const posts = Object.values(S.board || {}).sort((a, b) => a.ts - b.ts);
    return posts.map((p) => {
      const task = p.system && CID.TASKS.find((x) => x.id === p.taskId);
      return `<div class="post ${p.system ? 'sys' : ''}" style="--uc:${(CID.UNITS[p.unit] || {}).color || '#c9a45c'}"><div class="post-h"><b>${esc(p.callsign)}</b> <span class="muted small">${CID.fmtClock(p.ts)}</span></div><div>${esc(p.system ? '✔ ' + L(task.title) : p.text)}</div></div>`;
    }).join('') || `<p class="muted">—</p>`;
  }

  function feedHtml() {
    const items = Object.values(S.feed || {}).sort((a, b) => b.ts - a.ts);
    return items.map((f) => `<div class="feed-item ${f.type}"><div class="muted small caps">${f.type} → ${f.unit === 'all' ? 'ALL' : (CID.UNITS[f.unit] || {}).name} · ${CID.fmtClock(f.ts)}</div><div>${esc(typeof f.text === 'string' ? f.text : L(f.text))}</div></div>`).join('') || `<p class="muted">—</p>`;
  }

  function modalHtml() {
    if (!modal) return '';
    const unitOpts = (sel) => `<option value="all" ${sel === 'all' ? 'selected' : ''}>ALL UNITS</option>` + C.UNITS.map((u) => `<option value="${u}" ${sel === u ? 'selected' : ''}>${CID.UNITS[u].name}</option>`).join('');
    if (modal.type === 'broadcast') {
      return `<div class="modal-bg"><form class="modal" data-form="broadcast"><h3>${CID.ICONS.broadcast} Broadcast Message</h3>
        <label>${t('hTo')}<select name="unit">${unitOpts('all')}</select></label>
        <textarea name="text" rows="4" data-keep="bc-text" placeholder="${t('hBroadcastPh')}"></textarea>
        <div class="row"><button type="button" class="btn ghost" data-act="close">${t('hCancel')}</button><button class="btn gold">${CID.ICONS.send} ${t('hSend')}</button></div></form></div>`;
    }
    const task = CID.TASKS.find((x) => x.id === modal.taskId);
    return `<div class="modal-bg"><form class="modal" data-form="hint"><h3>${CID.ICONS.bulb} Send Hint</h3>
      <label>${t('hTo')}<select name="unit">${unitOpts(modal.unit || (task ? task.units[0] : 'all'))}</select></label>
      <label>${t('hTask')}<select name="task" data-act-change="hint-task">${CID.TASKS.map((x) => `<option value="${x.id}" ${modal.taskId === x.id ? 'selected' : ''}>${x.id.toUpperCase()} · ${esc(L(x.title))}${(S.solved || {})[x.id] ? ' ✔' : ''}</option>`).join('')}<option value="" ${!modal.taskId ? 'selected' : ''}>— ${t('hCustom')} —</option></select></label>
      ${task ? `<div class="hint">${esc(L(task.hint))}</div><p class="muted small">${t('hPresetNote')}</p>` : ''}
      <textarea name="text" rows="3" data-keep="hint-text" placeholder="${t('hCustomPh')}"></textarea>
      <div class="row"><button type="button" class="btn ghost" data-act="close">${t('hCancel')}</button><button class="btn gold">${CID.ICONS.send} ${t('hSend')}</button></div></form></div>`;
  }

  // ---------- actions ----------
  function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function generate(names, mix) {
    if (mix) names = shuffle(names);
    const cs = shuffle(CID.CALLSIGNS);
    const agents = {};
    names.forEach((name, i) => {
      agents[CID.randToken()] = {
        name, callsign: cs[i % cs.length] + (i >= cs.length ? ' ' + (Math.floor(i / cs.length) + 1) : ''),
        unit: C.UNITS[i % C.UNITS.length], order: i, code: 'CID-' + String(i + 1).padStart(2, '0'),
      };
    });
    const tokens = Object.keys(agents);
    agents[tokens[Math.floor(Math.random() * tokens.length)]].pixel = true;
    store.set('agents', agents);
    store.remove('presence');
  }

  function addAgent(name) {
    const list = CID.agentList(S.agents);
    const counts = C.UNITS.map((u) => [u, list.filter((a) => a.unit === u).length]).sort((a, b) => a[1] - b[1]);
    const used = new Set(list.map((a) => a.callsign));
    const free = shuffle(CID.CALLSIGNS).find((c) => !used.has(c)) || 'Agent ' + (list.length + 1);
    const order = list.reduce((m, a) => Math.max(m, a.order || 0), -1) + 1;
    const tok = CID.randToken();
    const data = { name, callsign: free, unit: counts[0][0], order, code: 'CID-' + String(order + 1).padStart(2, '0') };
    if (!list.some((a) => a.pixel)) data.pixel = true;
    store.set('agents/' + tok, data);
    CID.toast(`${esc(name)} → ${CID.UNITS[data.unit].name}`, 'ok');
  }

  function setPixel(tok) {
    const upd = {};
    CID.agentList(S.agents).forEach((a) => { upd[a.token + '/pixel'] = a.token === tok ? true : null; });
    store.update('agents', upd);
  }

  function linksText() {
    return CID.agentList(S.agents).map((a) => `${a.name} — ${a.callsign} (${CID.UNITS[a.unit].name}): ${CID.agentUrl(a.token)}`).join('\n');
  }

  root.addEventListener('click', async (e) => {
    const lb = e.target.closest('[data-lang]');
    if (lb) { CID.lang = lb.dataset.lang; localStorage.setItem('cid:hostlang', CID.lang); return render(); }
    const el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'SELECT') return;
    const act = el.dataset.act, id = el.dataset.id;
    const g = S.game || {}, now = store.now();
    switch (act) {
      case 'start': {
        if (!CID.agentList(S.agents).length) return CID.toast(t('hNoAgents'), 'bad');
        const dur = parseInt((document.getElementById('dur') || {}).value, 10) || C.DEFAULT_DURATION_MIN;
        await store.set('game', { status: 'running', startedAt: now, pausedMs: 0, durationMin: dur, manualWave: 0 });
        break;
      }
      case 'pause': store.update('game', { status: 'paused', pausedAt: now }); break;
      case 'resume': store.update('game', { status: 'running', pausedMs: (g.pausedMs || 0) + (now - (g.pausedAt || now)), pausedAt: null }); break;
      case 'wave': store.update('game', { manualWave: Math.min(3, CID.wave(g, now) + 1) }); break;
      case 'pixel': store.update('game', { pixelRequested: true }); break;
      case 'finale': {
        if (!confirm(t('hConfirmFinale'))) return;
        const upd = { finale: true, status: 'finished', finishedAt: now };
        if (g.status === 'paused') { upd.pausedMs = (g.pausedMs || 0) + (now - g.pausedAt); upd.pausedAt = null; }
        store.update('game', upd);
        break;
      }
      case 'unfinale': store.update('game', { finale: false, status: 'paused', pausedAt: g.finishedAt || now, finishedAt: null }); break;
      case 'hint': modal = { type: 'hint', taskId: el.dataset.task || CID.TASKS[0].id }; render(); break;
      case 'broadcast': modal = { type: 'broadcast' }; render(); break;
      case 'close': modal = null; render(); break;
      case 'newq': questions = pick3(); render(); break;
      case 'req-pass': {
        const r = S.requests[id];
        store.update('requests/' + id, { status: 'passed' });
        const next = CID.tasksForUnit(r.unit).find((x) => !(S.solved || {})[x.id]);
        modal = { type: 'hint', unit: r.unit, taskId: next ? next.id : '', requestId: id };
        render();
        break;
      }
      case 'req-fail': store.update('requests/' + id, { status: 'failed' }); break;
      case 'unsolve': if (confirm('Undo?')) store.remove('solved/' + id); break;
      case 'generate': {
        const names = (document.getElementById('names').value || '').split('\n').map((s) => s.trim()).filter(Boolean);
        if (!names.length) return CID.toast(t('hNoNames'), 'bad');
        if (CID.agentList(S.agents).length && !confirm(t('hConfirmRegen'))) return;
        generate(names, document.getElementById('shuffle').checked);
        document.getElementById('names').value = '';
        break;
      }
      case 'copy': if (await CID.copy(CID.agentUrl(id))) CID.toast(t('hCopied'), 'ok'); break;
      case 'copy-all': if (await CID.copy(linksText())) CID.toast(t('hCopied'), 'ok'); break;
      case 'csv': {
        const rows = [['name', 'callsign', 'unit', 'link']].concat(CID.agentList(S.agents).map((a) => [a.name, a.callsign, CID.UNITS[a.unit].name, CID.agentUrl(a.token)]));
        const csv = '﻿' + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = 'silent-protocol-agents.csv';
        a.click();
        break;
      }
      case 'repick': {
        const list = CID.agentList(S.agents);
        if (list.length) setPixel(list[Math.floor(Math.random() * list.length)].token);
        break;
      }
      case 'setpixel': setPixel(id); break;
      case 'remove': {
        const a = S.agents[id];
        if (!confirm(t('hConfirmRemove', { name: a.name }))) return;
        await store.remove('agents/' + id);
        store.remove('presence/' + id);
        if (a.pixel) { const rest = CID.agentList(S.agents).filter((x) => x.token !== id); if (rest.length) setPixel(rest[Math.floor(Math.random() * rest.length)].token); }
        break;
      }
      case 'reset': {
        if (!confirm(t('hConfirmReset'))) return;
        await store.update('', { game: { status: 'lobby', durationMin: (S.game || {}).durationMin || C.DEFAULT_DURATION_MIN }, solved: null, board: null, feed: null, requests: null, pixel: null, report: null });
        break;
      }
    }
  });

  root.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.act === 'unit') store.update('agents/' + el.dataset.id, { unit: el.value });
    if (el.dataset.actChange === 'hint-task') { modal.taskId = el.value; modal.unit = el.form.unit.value; render(); }
  });

  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.dataset.form === 'add') {
      const name = f.querySelector('input').value.trim();
      if (name) { addAgent(name); f.querySelector('input').value = ''; }
    }
    if (f.dataset.form === 'broadcast') {
      const text = f.text.value.trim();
      if (!text) return;
      store.push('feed', { type: 'broadcast', unit: f.unit.value, text, ts: store.now() });
      modal = null; render();
    }
    if (f.dataset.form === 'hint') {
      const custom = f.text.value.trim();
      const task = CID.TASKS.find((x) => x.id === f.task.value);
      if (!custom && !task) return;
      const item = { type: 'hint', unit: f.unit.value, ts: store.now(), text: custom || task.hint };
      if (task) item.taskId = task.id;
      store.push('feed', item);
      modal = null; render();
      CID.toast(t('hHintSent'), 'ok');
    }
  });
})();
