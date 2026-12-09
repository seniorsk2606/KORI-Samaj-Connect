window.KsiHome = (function () {
  var filters = { pin: '', state: '', district: '', city: '', tahsil: '', gram: '' };

  async function render() {
    var el = document.getElementById('tab-home');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var isFree = window.KsiAuth.isFreeMember();
    var suvichar = window.KsiSync.getDailySuvichar();
    var suvicharText = st.lang === 'hi' ? suvichar.hi : suvichar.en;
         if (window.KsiLocation && window.KsiLocation.loadPinData) {
           await window.KsiLocation.loadPinData();
         }
    var states = window.KsiLocation.getStates();
    var districts = filters.state ? window.KsiLocation.getDistricts(filters.state) : [];
    var cities = (filters.state && filters.district) ? window.KsiLocation.getCities(filters.state, filters.district) : [];
    var tahsils = (filters.state && filters.district && filters.city) ? window.KsiLocation.getTahsils(filters.state, filters.district, filters.city) : [];
    var grams = (filters.state && filters.district && filters.city && filters.tahsil) ? window.KsiLocation.getGrams(filters.state, filters.district, filters.city, filters.tahsil) : [];

    var opt = function (arr, selected, placeholder) {
      return '<option value="">' + esc(placeholder) + '</option>' +
        arr.map(function (v) { return '<option value="' + esc(v) + '"' + (v === selected ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
    };

    // STRICT: Upgrade banner is ONLY shown to Free Members (never Admin, and Premium already has it)
    var upgradeHtml = (!isAdmin && isFree)
      ? '<div class="ksi-card p-5 bg-gradient-to-r from-amber-50 to-rose-50 border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
          '<div>' +
            '<h3 class="text-base font-bold text-[#881337]">' + esc(t('upgrade_banner_title')) + '</h3>' +
            '<p class="text-xs sm:text-sm text-slate-600 mt-1">' + esc(t('upgrade_banner_sub')) + '</p>' +
          '</div>' +
          '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="ksi-btn-primary px-4 py-2.5 text-sm shrink-0">' + esc(t('upgrade_btn')) + '</button>' +
        '</div>'
      : '';

    var newsListHtml = (st.news || []).length === 0
      ? '<div class="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-500 text-center">No news or updates posted yet.</div>'
      : st.news.map(function (n) {
          var title = st.lang === 'hi' ? (n.titleHi || n.titleEn) : (n.titleEn || n.titleHi);
          return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3">' +
            '<div class="min-w-0 flex-1">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<h4 class="font-bold text-sm text-slate-900">' + esc(title) + '</h4>' +
                '<span class="text-[11px] text-slate-400 shrink-0">' + esc(n.date) + '</span>' +
              '</div>' +
              '<p class="text-xs text-slate-600 mt-1">' + esc(n.body) + '</p>' +
            '</div>' +
            (isAdmin
              ? '<div class="flex items-center gap-1.5 shrink-0">' +
                  '<button type="button" onclick="window.KsiHome.openNewsModal(\'' + esc(n.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-white border border-slate-200 hover:bg-slate-100">' + esc(t('edit')) + '</button>' +
                  '<button type="button" onclick="window.KsiHome.deleteNews(\'' + esc(n.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-100 text-[#E11D48] hover:bg-rose-200">' + esc(t('delete')) + '</button>' +
                '</div>'
              : '') +
          '</div>';
        }).join('');

    el.innerHTML = '<div class="space-y-5">' +
      // Hero Banner
      '<div class="ksi-header-gradient rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5">' +
        '<div class="max-w-2xl">' +
          '<span class="inline-block px-3 py-1 rounded-full bg-white/15 text-[#FACC15] text-xs font-bold mb-2">' + esc(t('app_tagline')) + '</span>' +
          '<h2 class="text-2xl sm:text-3xl font-extrabold leading-snug">' + esc(t('hero_title')) + '</h2>' +
          '<p class="text-sm text-rose-100 mt-2">' + esc(t('hero_sub')) + '</p>' +
          '<div class="flex flex-wrap gap-2.5 mt-4">' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'directory\')" class="ksi-btn-secondary px-4 py-2 text-sm">' + esc(t('nav_directory')) + ' (' + st.members.length + ')</button>' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'matches\')" class="px-4 py-2 text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25">' + esc(t('nav_matches')) + '</button>' +
            '<button type="button" onclick="window.KsiApp.switchTab(\'extras\')" class="px-4 py-2 text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25">' + esc(t('nav_extras')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0">' +
          '<div class="bg-white/10 rounded-xl p-3 text-center border border-white/15"><div class="text-xl font-extrabold">' + st.members.length + '</div><div class="text-[11px] text-rose-100">Members</div></div>' +
          '<div class="bg-white/10 rounded-xl p-3 text-center border border-white/15"><div class="text-xl font-extrabold">' + states.length + '</div><div class="text-[11px] text-rose-100">States</div></div>' +
        '</div>' +
      '</div>' +

      upgradeHtml +

      // PIN + Cascading Location Search
      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-3">📍 ' + esc(t('search_by_pin_state')) + '</h3>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">' +
          '<div class="lg:col-span-2 flex gap-2">' +
            '<input id="home-pin-input" maxlength="6" value="' + esc(filters.pin) + '" placeholder="' + esc(t('pin_placeholder')) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '<button type="button" id="home-pin-btn" class="ksi-btn-primary px-3 py-2 text-xs shrink-0">' + esc(t('lookup_pin')) + '</button>' +
          '</div>' +
          '<select id="home-state" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(states, filters.state, t('state_label')) + '</select>' +
          '<select id="home-district" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(districts, filters.district, t('district_label')) + '</select>' +
          '<select id="home-city" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(cities, filters.city, t('city_label')) + '</select>' +
          '<select id="home-tahsil" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(tahsils, filters.tahsil, t('tahsil_label')) + '</select>' +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 items-center">' +
          '<select id="home-gram" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' + opt(grams, filters.gram, t('gram_label')) + '</select>' +
          '<div class="sm:col-span-2 flex flex-wrap gap-2 justify-end">' +
            '<button type="button" id="home-clear-loc" class="px-4 py-2 text-sm rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
            '<button type="button" id="home-search-go" class="ksi-btn-success px-5 py-2 text-sm">' + esc(t('search_members_btn')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Inspiration Banner: Jhalkari Bai Kori + Dr. B.R. Ambedkar
      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('inspiration_title')) + '</h3>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          '<div class="flex items-start gap-3.5 p-4 rounded-2xl bg-rose-50/70 border border-rose-100">' +
            '<div class="w-14 h-14 rounded-2xl bg-[#881337] text-[#FACC15] flex items-center justify-center font-extrabold text-lg shrink-0">JB</div>' +
            '<div><h4 class="font-bold text-slate-900 text-sm">' + esc(t('jhalkari_name')) + '</h4><p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(t('jhalkari_desc')) + '</p></div>' +
          '</div>' +
          '<div class="flex items-start gap-3.5 p-4 rounded-2xl bg-amber-50/70 border border-amber-100">' +
            '<div class="w-14 h-14 rounded-2xl bg-blue-900 text-white flex items-center justify-center font-extrabold text-lg shrink-0">BA</div>' +
            '<div><h4 class="font-bold text-slate-900 text-sm">' + esc(t('ambedkar_name')) + '</h4><p class="text-xs text-slate-600 mt-1 leading-relaxed">' + esc(t('ambedkar_desc')) + '</p></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // Daily Suvichar + Samajik News
      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">' +
        '<div class="ksi-card p-5 bg-gradient-to-br from-rose-50 to-white">' +
          '<span class="text-xs font-bold uppercase tracking-wider text-[#E11D48]">✨ ' + esc(t('suvichar_title')) + '</span>' +
          '<p class="text-sm sm:text-base font-semibold text-slate-800 mt-3 leading-relaxed">“' + esc(suvicharText) + '”</p>' +
        '</div>' +
        '<div class="ksi-card p-5 lg:col-span-2">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
            '<h3 class="text-base font-bold text-[#881337]">📰 ' + esc(t('news_title')) + '</h3>' +
            (isAdmin
              ? '<button type="button" onclick="window.KsiHome.openNewsModal()" class="ksi-btn-primary px-3.5 py-1.5 text-xs">+ Add News</button>'
              : '') +
          '</div>' +
          '<div class="space-y-3">' + newsListHtml + '</div>' +
        '</div>' +
      '</div>' +

      // Reusable Leaders Component (includes Admin "+ Add Leader" button)
      '<div id="home-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('home-leaders-slot');
    bindEvents();
  }

  function openNewsModal(newsId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var existing = newsId ? (st.news || []).find(function (n) { return n.id === newsId; }) : null;

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + (existing ? 'Edit News & Update' : 'Add News & Update') + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="home-news-form" class="space-y-3 text-sm">' +
        '<div><label class="block text-xs font-semibold mb-1">Title (English) *</label>' +
        '<input id="nw-title-en" required value="' + esc(existing ? existing.titleEn : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Title (Hindi)</label>' +
        '<input id="nw-title-hi" value="' + esc(existing ? existing.titleHi : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Date *</label>' +
        '<input id="nw-date" type="date" required value="' + esc(existing ? existing.date : new Date().toISOString().slice(0, 10)) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
        '<div><label class="block text-xs font-semibold mb-1">Details *</label>' +
        '<textarea id="nw-body" rows="3" required class="w-full px-3 py-2 rounded-xl border border-slate-300">' + esc(existing ? existing.body : '') + '</textarea></div>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2">Save News</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('home-news-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var titleEn = document.getElementById('nw-title-en').value.trim();
      var titleHi = document.getElementById('nw-title-hi').value.trim() || titleEn;
      var date = document.getElementById('nw-date').value;
      var body = document.getElementById('nw-body').value.trim();
      if (existing) {
        existing.titleEn = titleEn;
        existing.titleHi = titleHi;
        existing.date = date;
        existing.body = body;
        window.KsiStore.addLog('EDIT_NEWS', 'Updated news: ' + titleEn);
      } else {
        st.news.unshift({
          id: 'NW-' + Date.now(),
          date: date,
          titleEn: titleEn,
          titleHi: titleHi,
          body: body
        });
        window.KsiStore.addLog('ADD_NEWS', 'Added news: ' + titleEn);
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('News saved', 'success');
      render();
    });
  }

  function deleteNews(newsId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var target = (st.news || []).find(function (n) { return n.id === newsId; });
    st.news = (st.news || []).filter(function (n) { return n.id !== newsId; });
    if (target) window.KsiStore.addLog('DELETE_NEWS', 'Deleted news: ' + target.titleEn);
    window.KsiStore.persist();
    window.KsiToast.show('News deleted', 'info');
    render();
  }

  function bindEvents() {
    var pinInput = document.getElementById('home-pin-input');
    var pinBtn = document.getElementById('home-pin-btn');
    if (pinBtn) {
      pinBtn.addEventListener('click', async function () {
        var pin = (pinInput.value || '').trim();
        filters.pin = pin;
      
        if (window.KsiLocation.loadPinData) await window.KsiLocation.loadPinData();
           var res = await window.KsiLocation.lookupPin(pin);
        if (res) {
          filters.state = res.state;
          filters.district = res.district;
          filters.city = res.city;
          filters.tahsil = res.tahsil;
          filters.gram = res.gram;
          window.KsiToast.show('PIN ' + pin + ' matched: ' + res.city + ', ' + res.state, 'success');
          render();
        } else {
          window.KsiToast.show('PIN not found in cache or offline', 'warning');
        }
      });
    }
    var bindSel = function (id, key, resets) {
      var s = document.getElementById(id);
      if (!s) return;
      s.addEventListener('change', function () {
        filters[key] = s.value;
        resets.forEach(function (rk) { filters[rk] = ''; });
        render();
      });
    };
    bindSel('home-state', 'state', ['district', 'city', 'tahsil', 'gram']);
    bindSel('home-district', 'district', ['city', 'tahsil', 'gram']);
    bindSel('home-city', 'city', ['tahsil', 'gram']);
    bindSel('home-tahsil', 'tahsil', ['gram']);
    bindSel('home-gram', 'gram', []);

    var clr = document.getElementById('home-clear-loc');
    if (clr) clr.addEventListener('click', function () {
      filters = { pin: '', state: '', district: '', city: '', tahsil: '', gram: '' };
      render();
    });

    var go = document.getElementById('home-search-go');
    if (go) go.addEventListener('click', function () {
      if (window.KsiDirectory) {
        window.KsiDirectory.applyLocationFilter(Object.assign({}, filters));
      }
      window.KsiApp.switchTab('directory');
    });
  }

  return {
    render: render,
    openNewsModal: openNewsModal,
    deleteNews: deleteNews
  };
})();
