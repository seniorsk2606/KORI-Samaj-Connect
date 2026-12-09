window.KsiMatches = (function () {
  var filters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
  var appliedFilters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };

  function calcAge(dob) {
    if (!dob) return 0;
    var b = new Date(dob);
    if (isNaN(b.getTime())) return 0;
    var diff = Date.now() - b.getTime();
    return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
  }

  // Photo ko full screen me kholne ke liye - blur wali photo nahi khulegi
  function openPhotoViewer(src, isBlurred) {
    if (!src) return;
    if (isBlurred) {
      window.KsiToast.show('Photo private hai. Interest bhejne ke baad dikhegi.', 'info');
      return;
    }
    var viewer = document.getElementById('ksi-photo-viewer');
    if (!viewer) {
      viewer = document.createElement('div');
      viewer.id = 'ksi-photo-viewer';
      viewer.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:16px';
      viewer.innerHTML = '<img id="ksi-photo-viewer-img" src="" style="max-width:92vw;max-height:82vh;border-radius:14px;object-fit:contain" />' +
        '<div style="color:#fff;font-size:13px">Band karne ke liye kahin bhi click karein</div>' +
        '<div style="position:absolute;top:14px;right:18px;color:#fff;font-size:28px">✕</div>';
      viewer.addEventListener('click', function () { viewer.style.display = 'none'; });
      document.body.appendChild(viewer);
    }
    document.getElementById('ksi-photo-viewer-img').src = src;
    viewer.style.display = 'flex';
  }

  // Photo ko 800px tak compress karo taaki save hone me problem na ho
  function compressPhoto(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      try {
        var canvas = document.createElement('canvas');
        var max = 800;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(dataUrl); }
    };
    img.onerror = function () { cb(dataUrl); };
    img.src = dataUrl;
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
      if (appliedFilters.minAge && age < parseInt(appliedFilters.minAge, 10)) return false;
      if (appliedFilters.maxAge && age > parseInt(appliedFilters.maxAge, 10)) return false;
      if (appliedFilters.education && (m.education || '').toLowerCase().indexOf(appliedFilters.education.toLowerCase()) === -1) return false;
      if (appliedFilters.profession && (m.profession || '').toLowerCase().indexOf(appliedFilters.profession.toLowerCase()) === -1) return false;
      if (appliedFilters.gotra && (m.gotra || '').toLowerCase().indexOf(appliedFilters.gotra.toLowerCase()) === -1) return false;
      if (appliedFilters.location) {
        var loc = ((m.state || '') + ' ' + (m.district || '') + ' ' + (m.city || '') + ' ' + (m.pin || '')).toLowerCase();
        if (loc.indexOf(appliedFilters.location.toLowerCase()) === -1) return false;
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
        var isOwner = m.id === st.currentUserId;
        var shouldBlur = m.blurPhoto && !accepted && !isAdmin && !isOwner;
        var initials = m.name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();

        // CORRECTION 1: Card me DP bada - w-24 h-24 (96px), click karke full photo
        var safePhoto = (m.photo || '').replace(/'/g, '');
        var avatarHtml = m.photo
          ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" onclick="window.KsiMatches.openPhotoViewer(\'' + safePhoto + '\', ' + (shouldBlur ? 'true' : 'false') + ')" title="Photo bada dekhne ke liye click karein" class="w-24 h-24 rounded-2xl object-cover border border-rose-100 cursor-zoom-in ' + (shouldBlur ? 'ksi-blur-photo' : '') + '" />'
          : '<div class="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold text-xl flex items-center justify-center shrink-0">' + esc(initials) + '</div>';

        // STRICT: Admin does NOT see Premium badge on members
        var memberBadge = (!isAdmin && m.role === 'Premium')
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-amber-950">★ Priority</span>'
          : '';
        var hiddenBadge = (isAdmin && m.status === 'Hidden')
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700">Hidden</span>'
          : '';

        return '<div class="ksi-card p-5 flex flex-col justify-between gap-4">' +
          '<div>' +
            '<div class="flex items-start gap-3.5">' +
              '<div class="overflow-hidden rounded-2xl shrink-0">' + avatarHtml + '</div>' +
              '<div class="min-w-0 flex-1">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<h4 class="font-bold text-slate-900 text-base truncate">' + esc(m.name) + '</h4>' +
                  memberBadge + hiddenBadge +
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
          '<div class="space-y-2">' +
            '<div class="flex gap-2">' +
              '<button type="button" onclick="window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="' + (sent ? 'bg-slate-200 text-slate-700 rounded-xl font-semibold' : 'ksi-btn-primary') + ' flex-1 py-2 text-xs">' +
                esc(sent ? t('interest_sent') : t('send_interest')) +
              '</button>' +
              '<button type="button" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')" class="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">View</button>' +
              ((isOwner && !isAdmin) ? '<button type="button" onclick="window.KsiMatches.openBiodataModal(\'' + esc(m.id) + '\')" class="px-3 py-2 text-xs font-semibold rounded-xl bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100">Edit</button>' : '') +
            '</div>' +
            (isAdmin
              ? '<div class="flex gap-1.5 pt-2 border-t border-rose-50">' +
                  '<button type="button" onclick="window.KsiMatches.openBiodataModal(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' +
                  '<button type="button" onclick="window.KsiMatches.toggleHide(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-amber-100 text-amber-900 hover:bg-amber-200">' + (m.status === 'Hidden' ? 'Unhide' : 'Hide') + '</button>' +
                  '<button type="button" onclick="window.KsiMatches.deleteProfile(\'' + esc(m.id) + '\')" class="flex-1 py-1.5 text-[11px] font-semibold rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200">Delete</button>' +
                '</div>'
              : '') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('matches_title')) + '</h2><p class="text-xs text-slate-500">Verified Kori Samaj Matrimonial Biodata</p></div>' +
        '<button type="button" onclick="window.KsiMatches.openBiodataModal()" class="ksi-btn-primary px-4 py-2 text-sm">+ ' + esc(t('create_biodata')) + '</button>' +
      '</div>' +
      '<form id="mf-search-form" class="ksi-card p-4 space-y-3">' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">' +
          '<input id="mf-min-age" type="number" placeholder="Min Age" value="' + esc(filters.minAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-max-age" type="number" placeholder="Max Age" value="' + esc(filters.maxAge) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-edu" placeholder="' + esc(t('education')) + '" value="' + esc(filters.education) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-prof" placeholder="' + esc(t('profession')) + '" value="' + esc(filters.profession) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-gotra" placeholder="' + esc(t('gotra')) + '" value="' + esc(filters.gotra) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
          '<input id="mf-loc" placeholder="City / State / PIN" value="' + esc(filters.location) + '" class="px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-end gap-2">' +
          '<button type="button" id="mf-clear-btn" class="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
          '<button type="submit" id="mf-search-btn" class="ksi-btn-primary px-5 py-2 text-xs">🔍 Search</button>' +
        '</div>' +
      '</form>' +
      cardsHtml +
    '</div>';

    var bindInp = function (id, key) {
      var inp = document.getElementById(id);
      if (inp) inp.addEventListener('input', function () { filters[key] = inp.value; });
    };
    bindInp('mf-min-age', 'minAge');
    bindInp('mf-max-age', 'maxAge');
    bindInp('mf-edu', 'education');
    bindInp('mf-prof', 'profession');
    bindInp('mf-gotra', 'gotra');
    bindInp('mf-loc', 'location');

    var form = document.getElementById('mf-search-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        appliedFilters = Object.assign({}, filters);
        render();
      });
    }
    var clr = document.getElementById('mf-clear-btn');
    if (clr) {
      clr.addEventListener('click', function () {
        filters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
        appliedFilters = { minAge: '', maxAge: '', education: '', profession: '', gotra: '', location: '' };
        render();
      });
    }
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

  function toggleHide(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    m.status = m.status === 'Hidden' ? 'Verified' : 'Hidden';
    window.KsiStore.addLog('HIDE_BIODATA', m.id + ' marked ' + m.status);
    window.KsiStore.persist();
    window.KsiToast.show(m.id + ' is now ' + m.status, 'info');
    render();
  }

  function deleteProfile(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    st.members = st.members.filter(function (x) { return x.id !== id; });
    window.KsiStore.addLog('DELETE_BIODATA', 'Deleted profile ' + id);
    window.KsiStore.persist();
    window.KsiToast.show('Profile ' + id + ' deleted', 'info');
    render();
  }

  function openBiodataModal(memberId) {
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var targetId = memberId || st.currentUserId;
    var me = st.members.find(function (m) { return m.id === targetId; }) || st.members[0];
    if (!me) return;
    var uploadedPhoto = me.photo || '';

    // CORRECTION 2: Edit me preview bada - w-28 h-28 (112px) round DP
    var previewHtml = uploadedPhoto
      ? '<img id="bd-photo-preview" src="' + uploadedPhoto + '" alt="Profile" onclick="window.KsiMatches.openPhotoViewer(\'' + uploadedPhoto.replace(/'/g, '') + '\', false)" title="Bada dekhne ke liye click karein" class="w-28 h-28 rounded-full object-cover border-[3px] border-rose-200 cursor-zoom-in shrink-0" />'
      : '<div id="bd-photo-preview" class="w-28 h-28 rounded-full bg-rose-100 text-[#881337] font-bold flex items-center justify-center text-xs shrink-0">No Photo</div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">Edit Biodata & Profile (' + esc(me.id) + ')</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="ksi-biodata-form" class="space-y-3">' +
        '<div class="flex items-center gap-3 p-3 rounded-xl bg-rose-50/60 border border-rose-100">' +
          previewHtml +
          '<div class="flex-1">' +
            '<label class="block text-xs font-semibold mb-1">Upload Profile Photo</label>' +
            '<input id="bd-photo" type="file" accept="image/*" class="w-full text-xs" />' +
            '<p class="text-[11px] text-slate-500 mt-1">Clear face photo chunein. Photo par click karke bada dekh sakte hain.</p>' +
          '</div>' +
          (uploadedPhoto ? '<button type="button" id="bd-photo-remove" class="text-xs text-rose-700 font-semibold px-2 py-1 rounded-lg bg-white border border-rose-200">Remove</button>' : '') +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          '<div><label class="block text-xs font-semibold mb-1">Full Name *</label><input id="bd-name" required value="' + esc(me.name) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Mobile *</label><input id="bd-mobile" required maxlength="10" value="' + esc(me.mobile) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Gotra *</label><input id="bd-gotra" required value="' + esc(me.gotra) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Education *</label><input id="bd-edu" required value="' + esc(me.education) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Profession *</label><input id="bd-prof" required value="' + esc(me.profession) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">Marital Status</label><select id="bd-ms" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"><option>Unmarried</option><option>Married</option><option>Divorced</option><option>Widowed</option></select></div>' +
          '<div><label class="block text-xs font-semibold mb-1">City</label><input id="bd-city" value="' + esc(me.city || '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
          '<div><label class="block text-xs font-semibold mb-1">PIN Code</label><input id="bd-pin" maxlength="6" value="' + esc(me.pin || '') + '" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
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
      reader.onload = function (ev) {
        // CORRECTION 3: Badi photo ko compress karke save karo
        compressPhoto(ev.target.result, function (compressed) {
          uploadedPhoto = compressed;
          var prev = document.getElementById('bd-photo-preview');
          if (prev) prev.outerHTML = '<img id="bd-photo-preview" src="' + uploadedPhoto + '" alt="Profile" onclick="window.KsiMatches.openPhotoViewer(\'' + uploadedPhoto.replace(/'/g, '') + '\', false)" title="Bada dekhne ke liye click karein" class="w-28 h-28 rounded-full object-cover border-[3px] border-rose-200 cursor-zoom-in shrink-0" />';
        });
      };
      reader.readAsDataURL(file);
    });
    var remBtn = document.getElementById('bd-photo-remove');
    if (remBtn) {
      remBtn.addEventListener('click', function () {
        uploadedPhoto = '';
        var prev = document.getElementById('bd-photo-preview');
        if (prev) prev.outerHTML = '<div id="bd-photo-preview" class="w-28 h-28 rounded-full bg-rose-100 text-[#881337] font-bold flex items-center justify-center text-xs shrink-0">No Photo</div>';
      });
    }
    document.getElementById('ksi-biodata-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var mob = document.getElementById('bd-mobile').value.replace(/\D/g, '');
      if (mob.length !== 10) { window.KsiToast.show('Valid 10-digit mobile required', 'error'); return; }
      me.name = document.getElementById('bd-name').value.trim();
      me.mobile = mob;
      me.gotra = document.getElementById('bd-gotra').value.trim();
      me.education = document.getElementById('bd-edu').value.trim();
      me.profession = document.getElementById('bd-prof').value.trim();
      me.maritalStatus = document.getElementById('bd-ms').value;
      me.city = document.getElementById('bd-city').value.trim();
      me.pin = document.getElementById('bd-pin').value.trim();
      me.bio = document.getElementById('bd-bio').value.trim();
      me.blurPhoto = document.getElementById('bd-blur').checked;
      me.photo = uploadedPhoto;
      window.KsiStore.addLog('EDIT_BIODATA', 'Updated biodata & profile for ' + me.id);
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Biodata & profile updated', 'success');
      render();
    });
  }

  return {
    render: render,
    sendInterest: sendInterest,
    openBiodataModal: openBiodataModal,
    openPhotoViewer: openPhotoViewer,
    toggleHide: toggleHide,
    deleteProfile: deleteProfile
  };
})();
