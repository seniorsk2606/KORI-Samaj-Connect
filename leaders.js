window.KsiLeaders = (function () {
  function getInitials(name) {
    return String(name || 'L').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) {
      return w[0].toUpperCase();
    }).join('');
  }

  function renderInto(containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var leaders = st.leaders || [];

    var gridCols = leaders.length === 1
      ? 'grid-cols-1 max-w-md'
      : (leaders.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3');

    var cardsHtml = leaders.length === 0
      ? '<div class="text-center py-8 text-sm text-slate-500 bg-rose-50/50 rounded-xl border border-dashed border-rose-200">' + esc(t('leaders_empty')) + '</div>'
      : '<div class="grid ' + gridCols + ' gap-4">' + leaders.map(function (ld) {
        return '<div class="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 flex items-center gap-3.5 justify-between">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold flex items-center justify-center shrink-0 shadow-sm">' + esc(getInitials(ld.name)) + '</div>' +
            '<div class="min-w-0">' +
              '<h4 class="font-bold text-slate-900 text-sm truncate">' + esc(ld.name) + '</h4>' +
              '<span class="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FACC15]/30 text-amber-950 mt-0.5">' + esc(ld.post) + '</span>' +
              '<p class="text-xs text-slate-600 mt-1 truncate">📍 ' + esc(ld.city) + ' • 📞 ' + esc(window.KsiAuth.displayMobile(ld.phone)) + '</p>' +
            '</div>' +
          '</div>' +
          (isAdmin
            ? '<div class="flex flex-col gap-1 shrink-0">' +
                '<button type="button" onclick="window.KsiLeaders.openFormModal(\'' + esc(ld.id) + '\')" class="text-xs px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 font-medium">' + esc(t('edit')) + '</button>' +
                '<button type="button" onclick="window.KsiLeaders.removeLeader(\'' + esc(ld.id) + '\')" class="text-xs px-2.5 py-1 rounded-lg bg-rose-100 text-[#E11D48] hover:bg-rose-200 font-medium">' + esc(t('delete')) + '</button>' +
              '</div>'
            : '') +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="ksi-card p-5">' +
      '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
        '<div>' +
          '<h3 class="text-base sm:text-lg font-bold text-[#881337]">' + esc(t('leaders_title')) + '</h3>' +
          '<p class="text-xs text-slate-500">' + esc(t('leaders_subtitle')) + '</p>' +
        '</div>' +
        (isAdmin
          ? '<button type="button" onclick="window.KsiLeaders.openFormModal()" class="ksi-btn-primary px-3.5 py-2 text-xs sm:text-sm">+ ' + esc(t('leaders_add')) + '</button>'
          : '') +
      '</div>' +
      cardsHtml +
    '</div>';
  }

  function openFormModal(leaderId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var existing = leaderId ? st.leaders.find(function (l) { return l.id === leaderId; }) : null;

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + esc(existing ? t('leaders_edit') : t('leaders_add')) + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400 hover:text-slate-700">&times;</button>' +
      '</div>' +
      '<form id="ksi-leader-form" class="space-y-3">' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_name')) + ' *</label>' +
        '<input id="ld-name" required value="' + esc(existing ? existing.name : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_post')) + ' *</label>' +
        '<select id="ld-post" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
          '<option value="Rashtriya Leader"' + (existing && existing.post === 'Rashtriya Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_national')) + '</option>' +
          '<option value="Pradesh Leader"' + (existing && existing.post === 'Pradesh Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_state')) + '</option>' +
          '<option value="Zila Leader"' + (existing && existing.post === 'Zila Leader' ? ' selected' : '') + '>' + esc(t('leaders_post_district')) + '</option>' +
        '</select></div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_city')) + ' *</label>' +
          '<input id="ld-city" required value="' + esc(existing ? existing.city : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold text-slate-700 mb-1">' + esc(t('leaders_phone')) + ' *</label>' +
          '<input id="ld-phone" required pattern="\\d{10}" maxlength="10" placeholder="10-digit mobile" value="' + esc(existing ? existing.phone : '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
        '</div>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border border-slate-200">' + esc(t('cancel')) + '</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2 text-sm">' + esc(t('save')) + '</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('ksi-leader-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('ld-name').value.trim();
      var post = document.getElementById('ld-post').value;
      var city = document.getElementById('ld-city').value.trim();
      var phone = document.getElementById('ld-phone').value.replace(/\D/g, '').slice(0, 10);
      if (phone.length !== 10) {
        window.KsiToast.show('Enter a valid 10-digit phone number', 'error');
        return;
      }
      if (existing) {
        existing.name = name; existing.post = post; existing.city = city; existing.phone = phone;
        window.KsiStore.addLog('EDIT_LEADER', 'Updated leader ' + name);
      } else {
        st.leaders.push({ id: 'LD-' + Date.now(), name: name, post: post, city: city, phone: phone });
        window.KsiStore.addLog('ADD_LEADER', 'Added leader ' + name + ' (' + post + ')');
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Leader saved', 'success');
      if (window.KsiApp) window.KsiApp.renderAll();
    });
  }

  function removeLeader(leaderId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var target = st.leaders.find(function (l) { return l.id === leaderId; });
    st.leaders = st.leaders.filter(function (l) { return l.id !== leaderId; });
    if (target) window.KsiStore.addLog('DELETE_LEADER', 'Removed leader ' + target.name);
    window.KsiStore.persist();
    window.KsiToast.show('Leader removed', 'info');
    if (window.KsiApp) window.KsiApp.renderAll();
  }

  return { renderInto: renderInto, openFormModal: openFormModal, removeLeader: removeLeader };
})();
