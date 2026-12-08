window.KsiApp = (function () {
  function renderLangSetup() {
    var st = window.KsiStore.get();
    var setupEl = document.getElementById('lang-setup-screen');
    var shellEl = document.getElementById('app-shell');
    if (st.lang === 'en' || st.lang === 'hi') {
      setupEl.classList.add('hidden');
      shellEl.classList.remove('hidden');
      return false;
    }
    setupEl.classList.remove('hidden');
    shellEl.classList.add('hidden');
    setupEl.innerHTML = '<div class="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7 text-center border border-rose-100">' +
      '<div class="w-16 h-16 mx-auto rounded-2xl ksi-header-gradient text-white flex items-center justify-center text-2xl font-extrabold shadow-md mb-4">KS</div>' +
      '<h1 class="text-2xl font-extrabold text-[#881337]">Kori Samaj India</h1>' +
      '<p class="text-sm text-rose-600 font-medium mt-1">स्वागत है • एकता, परिवार और रिश्ते</p>' +
      '<p class="text-xs text-slate-500 mt-4 mb-5">Please select your preferred language / कृपया अपनी भाषा चुनें</p>' +
      '<div class="grid grid-cols-2 gap-3">' +
        '<button type="button" onclick="window.KsiApp.chooseLanguage(\'hi\')" class="p-4 rounded-2xl border-2 border-rose-200 hover:border-[#E11D48] hover:bg-rose-50 transition text-center">' +
          '<div class="text-lg font-bold text-slate-900">हिन्दी</div>' +
          '<div class="text-xs text-slate-500 mt-0.5">Hindi</div>' +
        '</button>' +
        '<button type="button" onclick="window.KsiApp.chooseLanguage(\'en\')" class="p-4 rounded-2xl border-2 border-rose-200 hover:border-[#E11D48] hover:bg-rose-50 transition text-center">' +
          '<div class="text-lg font-bold text-slate-900">English</div>' +
          '<div class="text-xs text-slate-500 mt-0.5">अंग्रेज़ी</div>' +
        '</button>' +
      '</div>' +
    '</div>';
    return true;
  }

  function chooseLanguage(lang) {
    var st = window.KsiStore.get();
    st.lang = lang;
    window.KsiStore.persist();
    renderAll();
  }

  function toggleLanguage() {
    var st = window.KsiStore.get();
    st.lang = st.lang === 'hi' ? 'en' : 'hi';
    window.KsiStore.persist();
    renderAll();
  }

  function toggleDnd() {
    var st = window.KsiStore.get();
    st.dnd = !st.dnd;
    window.KsiStore.addLog('DND_TOGGLE', 'DND turned ' + (st.dnd ? 'ON' : 'OFF'));
    window.KsiStore.persist();
    window.KsiToast.show('DND is now ' + (st.dnd ? 'ON (Messages & Connect paused)' : 'OFF'), 'info');
    renderHeader();
  }

  function switchTab(tabId) {
    var st = window.KsiStore.get();
    if (tabId === 'admin' && !window.KsiAuth.isAdmin()) {
      window.KsiToast.show('Admin access required', 'error');
      return;
    }
    st.activeTab = tabId;
    window.KsiStore.persist();
    renderAll();
  }

  function renderHeader() {
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var isPremium = window.KsiAuth.isPremium();

    // STRICT ROLE VISIBILITY:
    // Admin sees NO Premium/Free tag and NO "Messaging: Premium Only (₹199/Monthly)" bar.
    var roleBadgeHtml = '';
    if (!isAdmin) {
      if (isPremium) {
        roleBadgeHtml = '<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-amber-950 shadow-xs">★ ' + esc(t('role_premium')) + '</span>';
      } else {
        roleBadgeHtml = '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/30 hover:bg-white/25">' + esc(t('role_free')) + '</button>';
      }
    }

    var secondBarHtml = isAdmin ? '' :
      '<div class="bg-rose-950/95 text-rose-100 text-xs py-1.5 px-3 sm:px-6 border-t border-white/10">' +
        '<div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">' +
          '<span class="font-medium">' + esc(t('messaging_bar')) + '</span>' +
          '<span>' + esc(t('admin_contact_label')) + ': <strong class="text-[#FACC15]">' + esc(st.settings.adminContact) + '</strong></span>' +
        '</div>' +
      '</div>';

    var tabs = [
      { id: 'home', label: t('nav_home') },
      { id: 'matches', label: t('nav_matches') },
      { id: 'directory', label: t('nav_directory') },
      { id: 'family-tree', label: t('nav_family_tree') },
      { id: 'connectors', label: t('nav_connectors') }
    ];
    if (isAdmin) {
      tabs.push({ id: 'admin', label: t('nav_admin') });
    }
    tabs.push({ id: 'extras', label: t('nav_extras') });

    var headerEl = document.getElementById('app-header');
    headerEl.innerHTML = '<div class="ksi-header-gradient text-white shadow-md">' +
      '<div class="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">' +
        '<div class="flex items-center gap-3 cursor-pointer" onclick="window.KsiApp.switchTab(\'home\')">' +
          '<div class="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center font-extrabold text-lg text-[#FACC15]">KS</div>' +
          '<div>' +
            '<h1 class="text-lg sm:text-xl font-extrabold tracking-tight leading-tight">' + esc(t('app_name')) + '</h1>' +
            '<p class="text-[11px] sm:text-xs text-rose-100">' + esc(t('app_tagline')) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          roleBadgeHtml +
          '<button type="button" onclick="window.KsiApp.toggleLanguage()" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold border border-white/20">' + (st.lang === 'hi' ? 'EN' : 'हिन्दी') + '</button>' +
          '<button type="button" onclick="window.KsiApp.toggleDnd()" class="px-2.5 py-1 rounded-lg text-xs font-bold border ' + (st.dnd ? 'bg-amber-400 text-slate-900 border-amber-300' : 'bg-white/15 text-white border-white/20 hover:bg-white/25') + '">' +
            esc(t('dnd_label')) + ': ' + esc(st.dnd ? t('dnd_on') : t('dnd_off')) +
          '</button>' +
          '<div class="relative">' +
            '<select id="ksi-header-role-select" aria-label="Role Switcher" class="px-2.5 py-1 rounded-lg bg-rose-950/70 text-white text-xs font-semibold border border-white/25 cursor-pointer focus:outline-none">' +
              '<option value="Free"' + (st.currentRole === 'Free' ? ' selected' : '') + '>View: Free Member</option>' +
              '<option value="Premium"' + (st.currentRole === 'Premium' ? ' selected' : '') + '>View: Premium</option>' +
              '<option value="Admin"' + (st.currentRole === 'Admin' ? ' selected' : '') + '>View: Admin</option>' +
            '</select>' +
          '</div>' +
        '</div>' +
      '</div>' +
      secondBarHtml +
      '<nav class="max-w-7xl mx-auto px-3 sm:px-6 pb-2.5 pt-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
        tabs.map(function (tb) {
          return '<button type="button" onclick="window.KsiApp.switchTab(\'' + tb.id + '\')" class="ksi-nav-tab ' + (st.activeTab === tb.id ? 'active' : '') + '">' + esc(tb.label) + '</button>';
        }).join('') +
      '</nav>' +
    '</div>';

    var sel = document.getElementById('ksi-header-role-select');
    if (sel) {
      sel.addEventListener('change', function (e) {
        window.KsiAuth.setRole(e.target.value);
      });
    }
  }

  function renderFooter() {
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var footerEl = document.getElementById('app-footer');
    if (!footerEl) return;
    footerEl.innerHTML = '<div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">' +
      '<span>© 2026 ' + esc(t('app_name')) + ' • v' + esc(st.version) + '</span>' +
      '<div class="flex items-center gap-3">' +
        '<span>' + esc(t('last_synced')) + ': <strong>' + esc(st.lastSynced || 'Pending...') + '</strong></span>' +
        (!navigator.onLine ? '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold">' + esc(t('offline_mode')) + '</span>' : '') +
      '</div>' +
    '</div>';
  }

  function renderActiveTab() {
    var st = window.KsiStore.get();
    var panels = ['home', 'matches', 'directory', 'family-tree', 'connectors', 'admin', 'extras'];
    panels.forEach(function (id) {
      var el = document.getElementById('tab-' + id);
      if (!el) return;
      if (st.activeTab === id) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });

    if (st.activeTab === 'home' && window.KsiHome) window.KsiHome.render();
    if (st.activeTab === 'matches' && window.KsiMatches) window.KsiMatches.render();
    if (st.activeTab === 'directory' && window.KsiDirectory) window.KsiDirectory.render();
    if (st.activeTab === 'family-tree' && window.KsiFamilyTree) window.KsiFamilyTree.render();
    if (st.activeTab === 'connectors' && window.KsiConnectors) window.KsiConnectors.render();
    if (st.activeTab === 'admin' && window.KsiAdmin) window.KsiAdmin.render();
    if (st.activeTab === 'extras' && window.KsiExtras) window.KsiExtras.render();
  }

  function renderAll() {
    if (renderLangSetup()) return;
    window.KsiAuth.checkPremiumExpiry();
    renderHeader();
    renderActiveTab();
    renderFooter();
  }

  async function init() {
    await window.KsiStore.init();
    window.KsiSync.startScheduler();
    renderAll();
  }

  return {
    init: init,
    renderAll: renderAll,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    switchTab: switchTab,
    chooseLanguage: chooseLanguage,
    toggleLanguage: toggleLanguage,
    toggleDnd: toggleDnd
  };
})();
