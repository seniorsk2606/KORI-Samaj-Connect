window.KsiSync = (function () {
  var timer = null;

  function formatDateTime(d) {
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    return pad(d.getDate()) + '-' + pad(d.getMonth() + 1) + '-' + d.getFullYear() + ' ' +
      pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function getDailySuvichar() {
    var st = window.KsiStore.get();
    var list = (st && st.suvicharList && st.suvicharList.length) ? st.suvicharList : [];
    if (!list.length) return { hi: '', en: '' };
    var dayIdx = Math.floor(Date.now() / 86400000) % list.length;
    return list[dayIdx];
  }

  async function syncNow(manual) {
    var st = window.KsiStore.get();
    if (!st) return;
    // Try a lightweight live PIN check if online to refresh cache
    if (navigator.onLine) {
      try {
        await window.KsiLocation.lookupPin('284001');
      } catch (e) {}
    }
    st.lastSynced = formatDateTime(new Date());
    if (manual) {
      window.KsiStore.addLog('DAILY_SYNC', 'Manual sync completed at ' + st.lastSynced, 'Admin');
    }
    await window.KsiStore.persist();
    if (window.KsiApp) window.KsiApp.renderFooter();
    return st.lastSynced;
  }

  function startScheduler() {
    var st = window.KsiStore.get();
    if (!st.lastSynced) {
      syncNow(false);
    }
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      syncNow(false);
    }, 24 * 60 * 60 * 1000);
  }

  return {
    syncNow: syncNow,
    startScheduler: startScheduler,
    getDailySuvichar: getDailySuvichar
  };
})();
