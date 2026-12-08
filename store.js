window.KsiStore = (function () {
  var DB_NAME = 'KoriSamajIndiaDB';
  var DB_VER = 1;
  var STORE_NAME = 'app_state';
  var LS_KEY = 'ksi_app_state_v1';
  var dbInstance = null;
  var state = null;

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getInitialState() {
    var seed = clone(window.KSI_SEED_DATA);
    return {
      version: '1.0.0',
      lang: null,
      activeTab: 'home',
      currentRole: 'Free', // 'Admin' | 'Free' | 'Premium'
      currentUserId: 'KSI-1002',
      premiumExpiry: null,
      dnd: false,
      lastSynced: null,
      locations: seed.locations,
      members: seed.members,
      treeLinks: seed.treeLinks,
      leaders: seed.leaders,
      suvicharList: seed.suvicharList,
      news: seed.news,
      connectors: seed.connectors,
      events: seed.events,
      jobs: seed.jobs,
      donations: seed.donations,
      payments: seed.payments,
      logs: seed.logs,
      welcomeQueue: [],
      interestsSent: [],
      acceptedInterests: [],
      settings: seed.settings
    };
  }

  function openIndexedDB() {
    return new Promise(function (resolve) {
      try {
        if (!window.indexedDB) return resolve(null);
        var req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = function (e) { resolve(e.target.result); };
        req.onerror = function () { resolve(null); };
      } catch (err) {
        resolve(null);
      }
    });
  }

  function readFromIDB(db) {
    return new Promise(function (resolve) {
      if (!db) return resolve(null);
      try {
        var tx = db.transaction(STORE_NAME, 'readonly');
        var st = tx.objectStore(STORE_NAME);
        var req = st.get('state');
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  function writeToIDB(db, data) {
    return new Promise(function (resolve) {
      if (!db) return resolve(false);
      try {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        var st = tx.objectStore(STORE_NAME);
        st.put(data, 'state');
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      } catch (e) { resolve(false); }
    });
  }

  async function init() {
    dbInstance = await openIndexedDB();
    var saved = await readFromIDB(dbInstance);
    if (!saved) {
      try {
        var raw = localStorage.getItem(LS_KEY);
        if (raw) saved = JSON.parse(raw);
      } catch (e) { /* sandbox safe */ }
    }
    state = saved ? Object.assign(getInitialState(), saved) : getInitialState();
    try {
      var savedLang = localStorage.getItem('ksi_lang');
      if (savedLang === 'en' || savedLang === 'hi') state.lang = savedLang;
    } catch (e) {}
    await persist();
    return state;
  }

  async function persist() {
    if (!state) return;
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      if (state.lang) localStorage.setItem('ksi_lang', state.lang);
    } catch (e) {}
    await writeToIDB(dbInstance, state);
  }

  function get() { return state; }

  function nextKsiId() {
    var maxNum = 1000;
    (state.members || []).forEach(function (m) {
      var match = /^KSI-(\d+)$/.exec(m.id || '');
      if (match) {
        var n = parseInt(match[1], 10);
        if (n > maxNum) maxNum = n;
      }
    });
    return 'KSI-' + (maxNum + 1);
  }

  function addLog(action, detail, actor) {
    var now = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var ts = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) +
      ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
    state.logs.unshift({
      id: 'LG-' + Date.now(),
      time: ts,
      actor: actor || state.currentRole,
      action: action,
      detail: detail
    });
    if (state.logs.length > 200) state.logs.length = 200;
    persist();
  }

  function exportBackupJson() {
    return JSON.stringify(state, null, 2);
  }

  async function restoreBackupJson(jsonStr) {
    var parsed = JSON.parse(jsonStr);
    if (!parsed || !Array.isArray(parsed.members)) throw new Error('Invalid backup format');
    state = Object.assign(getInitialState(), parsed);
    await persist();
    return state;
  }

  async function resetDemoData() {
    var keepLang = state ? state.lang : 'en';
    state = getInitialState();
    state.lang = keepLang;
    await persist();
    return state;
  }

  return {
    init: init,
    get: get,
    persist: persist,
    nextKsiId: nextKsiId,
    addLog: addLog,
    exportBackupJson: exportBackupJson,
    restoreBackupJson: restoreBackupJson,
    resetDemoData: resetDemoData
  };
})();
