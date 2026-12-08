window.KsiMatches = (function () {
  var filters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };

  function calcAge(dob) {
    if (!dob) return 0;
    var b = new Date(dob);
    if (isNaN(b.getTime())) return 0;
    var diff = Date.now() - b.getTime();
    return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
  }

  function render() {
    var el = document.getElementById('tab-matches');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();

    var candidates = (st.members || []).filter(function (m) {
      if (m.status === 'Hidden' && !isAdmin) return false;
      if (m.maritalStatus !== 'Unmarried' && m.maritalStatus !== 'Divorced' && m.maritalStatus !== 'Widowed') return false;
      var age = calcAge(m.dob);
      if (filters.minAge && age < parseInt(filters.minAge, 10)) return false;
      if (filters.maxAge && age > parseInt(filters.maxAge, 10)) return false;
      if (filters.education && m.education.toLowerCase().indexOf(filters.education.toLowerCase()) === -1) return false;
      if (filters.profession && m.profession.toLowerCase().indexOf(filters.profession.toLowerCase()) === -1) return false;
      if (filters.gotra && m.gotra.toLowerCase().indexOf(filters.gotra.toLowerCase()) === -1) return false;
      if (filters.location) {
        var loc = (m.state + ' ' + m.district + ' ' + m.city + ' ' + m.pin).toLowerCase();
        if (loc.indexOf(filters.location.toLowerCase()) === -1) return false;
      }
      return true;
    });

    // Priority listing for Premium members
    candidates.sort(function (a, b) {
      var pa = a.role === 'Premium' ? 1 : 0;
      var pb = b.role === 'Premium' ? 1 : 0;
      return pb - pa;
    });

    var cardsHtml = candidates.length === 0
      ? '<div class="ksi-card p-8 text-center text-sm text-slate-500">No matching biodata profiles found. Try clearing filters.</div>'
      : '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' + candidates.map(function (m) {
        var age = calcAge(m.dob);
        var sent = st.interestsSent.indexOf(m.id) !== -1;
        var accepted = st.acceptedInterests.indexOf(m.id) !== -1;
        var shouldBlur = m.blurPhoto && !accepted && !isAdmin;
        var initials = m.name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
        var avatarHtml = m.photo
          ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" class="w-16 h-16 rounded-2xl object-cover border border-rose-100 ' + (shouldBlur ? 'ksi-blur-photo' : '') + '" />'
          : '<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold text-lg flex items-center justify-center shrink-0">' + esc(initials) + '</div>';

        // STRICT: Admin does NOT see Premium badge on members
        var memberBadge = (!isAdmin && m.role === 'Premium')
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-amber-950">★ Priority</span>'
          : '';

        return '<div class="ksi-card p-5 flex flex-col justify-between gap-4">' +
          '<div>' +
            '<div class="flex items-start gap-3.5">' +
              '<div class="overflow-hidden rounded-2xl shrink-0">' + avatarHtml + '</div>' +
              '<div class="min-w-0 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<h4 class="font-bold text-slate-900 text-base truncate">' + esc(m.name) + '</h4>' +
                  memberBadge +
                '</div>' +
                '<p class="text-xs text-[#E11D48] font-semibold">' + esc(m.id) + ' • ' + age + ' yrs • ' + esc(m.gender) + '</p>' +
                '<p class="text-xs text-slate-600 mt-1">🎓 ' + esc(m.education) + '</p>' +
                '<p class="text-xs text-slate-600">💼 ' + esc(m.profession) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="mt-3 pt-3 border-t border-rose-50 text-xs text-slate-600 space-y-1">' +
              '<p>🏷️ <strong>' + esc(t('gotra')) + ':</strong> ' + esc(m.gotra) + ' • ' + esc(m.maritalStatus) + '</p>' +
              '<p>📍 ' + esc(m.city) + ', ' + esc(m.state) + ' (' + esc(m.pin) + ')</p>' +
              '<p>📞 ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
              (m.bio ? '<p class="text-slate-500 italic mt-1">"' + esc(m.bio) + '"</p>' : '') +
            '</div>' +
          '</div>' +
          '<div class="flex gap-2">' +
            '<button type="button" onclick="window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="' + (sent ? 'bg-slate-200 text-slate-700 rounded-xl font-semibold' : 'ksi-btn-primary') + ' flex-1 py-2 text-xs">' +
              esc(sent ? t('interest_sent') : t('send_interest')) +
            '</button>' +
            '<button type="button" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')" class="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">View</button>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('matches_title')) + '</h2><p class="text-xs text-slate-500">Verified Kori Samaj Matrimonial Biodata</p></div>' +
        '<button type="button" onclick="window.KsiMatches.openBiodataModal()" class="ksi-btn-primary px-4 py-2 text-sm">+ ' + esc(t('create_biodata')) + '</button>' +
      '</div>' +
      '<div class="ksi-card p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
        '<input id="mf-min-age" type="number" placeholder="Min Age" value="' + esc(filters.minAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '<input id="mf-max-age" type="number" placeholder="Max Age" value="' + esc(filters.maxAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '<input id="mf-edu" placeholder="' + esc(t('education')) + '" value="' + esc(filters.education) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '<input id="mf-prof" placeholder="' + esc(t('profession')) + '" value="' + esc(filters.profession) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '<input id="mf-gotra" placeholder="' + esc(t('gotra')) + '" value="' + esc(filters.gotra) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '<input id="mf-loc" placeholder="City / State / PIN" value="' + esc(filters.location) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
      '</div>' +
      cardsHtml +
    '</div>';

    var bindInp = function (id, key) {
      var inp = document.getElementById(id);
      if (inp) inp.addEventListener('input', function () { filters[key] = inp.value; render(); });
    };
    bindInp('mf-min-age', 'minAge');
    bindInp('mf-max-age', 'maxAge');
    bindInp('mf-edu', 'education');
    bindInp('mf-prof', 'profession');
    bindInp('mf-gotra', 'gotra');
    bindInp('mf-loc', 'location');
  }

  function sendInterest(targetId) {
    var st = window.KsiStore.get();
    if (st.dnd || st.settings.dndGlobal) {
      window.KsiToast.show('DND is ON — Cannot send Connect / Interest right now.', 'warning');
      return;
    }
    window.KsiAuth.requirePremium('Send Matrimonial Interest & Connect', function () {
      if (st.interestsSent.indexOf(targetId) === -1) {
        st.interestsSent.push(targetId);
        st.acceptedInterests.push(targetId);
        window.KsiStore.addLog('SEND_INTEREST', 'Sent matrimonial interest to ' + targetId);
        window.KsiStore.persist();
        window.KsiToast.show('Interest sent & photo privacy unlocked for ' + targetId, 'success');
        render();
      } else {
        window.KsiToast.show('Interest already sent to ' + targetId, 'info');
      }
    });
  }

  function openBiodataModal() {
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var me = st.members.find(function (m) { return m.id === st.currentUserId; }) || st.members[0];
    var uploadedPhoto = me ? me.photo : '';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">Create / Edit Biodata (' + esc(me.id) + ')</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="ksi-biodata-form" class="space-y-3">' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div><label class="block text-xs font-semibold mb-1">Full Name *</label><input id="bd-name" required value="' + esc(me.name) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Gotra *</label><input id="bd-gotra" required value="' + esc(me.gotra) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Education *</label><input id="bd-edu" required value="' + esc(me.education) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Profession *</label><input id="bd-prof" required value="' + esc(me.profession) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Marital Status</label><select id="bd-ms" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"><option>Unmarried</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Upload Photo</label><input id="bd-photo" type="file" accept="image/*" class="w-full text-xs" /></div>' +
        '</div>' +
        '<div><label class="block text-xs font-semibold mb-1">About / Bio</label><textarea id="bd-bio" rows="2" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' + esc(me.bio || '') + '</textarea></div>' +
        '<label class="flex items-center gap-2 text-xs font-medium text-slate-700"><input id="bd-blur" type="checkbox"' + (me.blurPhoto ? ' checked' : '') + ' /> ' + esc(window.KsiAuth.t('privacy_blur_label')) + '</label>' +
        '<div class="flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2 text-sm">Save Biodata</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    document.getElementById('bd-ms').value = me.maritalStatus || 'Unmarried';
    document.getElementById('bd-photo').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) { uploadedPhoto = ev.target.result; };
      reader.readAsDataURL(file);
    });
    document.getElementById('ksi-biodata-form').addEventListener('submit', function (e) {
      e.preventDefault();
      me.name = document.getElementById('bd-name').value.trim();
      me.gotra = document.getElementById('bd-gotra').value.trim();
      me.education = document.getElementById('bd-edu').value.trim();
      me.profession = document.getElementById('bd-prof').value.trim();
      me.maritalStatus = document.getElementById('bd-ms').value;
      me.bio = document.getElementById('bd-bio').value.trim();
      me.blurPhoto = document.getElementById('bd-blur').checked;
      me.photo = uploadedPhoto;
      window.KsiStore.addLog('EDIT_BIODATA', 'Updated biodata for ' + me.id);
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Biodata updated', 'success');
      render();
    });
  }

  return { render: render, sendInterest: sendInterest, openBiodataModal: openBiodataModal };
})();
