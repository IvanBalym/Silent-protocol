// Storage adapter with one API for two backends:
//   Local  — localStorage + BroadcastChannel (demo, single computer)
//   Firebase Realtime Database (real multiplayer game)
// API: init(), watch(path, cb) -> unsubscribe, set(path, v), update(path, obj), push(path, v) -> key, remove(path), now()
(function () {
  const C = window.CID_CONFIG;
  const CID = (window.CID = window.CID || {});

  const split = (p) => (p ? String(p).split('/').filter(Boolean) : []);
  const clone = (v) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  function getAt(tree, parts) {
    let cur = tree;
    for (const p of parts) {
      if (cur == null || typeof cur !== 'object') return null;
      cur = cur[p];
    }
    return cur === undefined ? null : cur;
  }
  function setAt(tree, parts, val) {
    if (!parts.length) return val == null ? {} : val;
    let cur = tree;
    for (let i = 0; i < parts.length - 1; i++) {
      if (cur[parts[i]] == null || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    const last = parts[parts.length - 1];
    if (val === null || val === undefined) delete cur[last];
    else cur[last] = val;
    return tree;
  }
  function pushId() {
    return Date.now().toString(36).padStart(9, '0') + Math.random().toString(36).slice(2, 8);
  }

  const Local = {
    kind: 'local',
    key: 'cid:' + C.GAME_ID,
    tree: {},
    watchers: new Set(),
    pending: false,
    async init() {
      this.load();
      try {
        this.bc = new BroadcastChannel(this.key);
        this.bc.onmessage = () => { this.load(); this.emit(); };
      } catch (e) { /* old browser */ }
      window.addEventListener('storage', (e) => {
        if (e.key === this.key) { this.load(); this.emit(); }
      });
    },
    load() {
      try { this.tree = JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { this.tree = {}; }
    },
    commit() {
      localStorage.setItem(this.key, JSON.stringify(this.tree));
      if (this.bc) this.bc.postMessage(1);
      this.emit();
    },
    emit() {
      if (this.pending) return;
      this.pending = true;
      queueMicrotask(() => {
        this.pending = false;
        for (const w of this.watchers) w.cb(clone(getAt(this.tree, w.parts)));
      });
    },
    watch(path, cb) {
      const w = { parts: split(path), cb };
      this.watchers.add(w);
      queueMicrotask(() => { if (this.watchers.has(w)) cb(clone(getAt(this.tree, w.parts))); });
      return () => this.watchers.delete(w);
    },
    async set(path, val) { this.tree = setAt(this.tree, split(path), clone(val)); this.commit(); },
    async update(path, obj) {
      const base = split(path);
      for (const [k, v] of Object.entries(obj)) this.tree = setAt(this.tree, base.concat(split(k)), clone(v));
      this.commit();
    },
    push(path, val) { const id = pushId(); this.set(path + '/' + id, val); return id; },
    async remove(path) { this.tree = setAt(this.tree, split(path), null); this.commit(); },
    now() { return Date.now(); },
  };

  const FB_VERSION = '10.12.2';
  const Firebase = {
    kind: 'firebase',
    offset: 0,
    async init() {
      const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}/`;
      const appM = await import(base + 'firebase-app.js');
      const m = await import(base + 'firebase-database.js');
      this.m = m;
      const app = appM.initializeApp(C.FIREBASE);
      this.db = m.getDatabase(app);
      m.onValue(m.ref(this.db, '.info/serverTimeOffset'), (s) => { this.offset = s.val() || 0; });
    },
    r(path) { return this.m.ref(this.db, 'games/' + C.GAME_ID + (path ? '/' + path : '')); },
    watch(path, cb) { return this.m.onValue(this.r(path), (s) => cb(s.val())); },
    set(path, v) { return this.m.set(this.r(path), v); },
    update(path, obj) { return this.m.update(this.r(path), obj); },
    push(path, v) { const p = this.m.push(this.r(path)); this.m.set(p, v); return p.key; },
    remove(path) { return this.m.remove(this.r(path)); },
    now() { return Date.now() + this.offset; },
  };

  CID.initStore = async function () {
    const wantFirebase = C.MODE === 'firebase' && C.FIREBASE && C.FIREBASE.databaseURL;
    if (C.MODE === 'firebase' && !wantFirebase) console.warn('[CID] MODE=firebase but FIREBASE.databaseURL is empty — falling back to local demo mode');
    CID.store = wantFirebase ? Firebase : Local;
    await CID.store.init();
    return CID.store;
  };
})();
