window.KsiDirectory = (function () {
  var stateFilter = { query: '', pin: '', state: '', district: '', city: '', tahsil: '', gram: '', sort: 'new' };
  var selectedIds = {};
  var debounceTimer = null;

  function applyLocationFilter(loc) {
    stateFilter.pin = loc.pin || '';
    stateFilter.state = loc.state || '';
    stateFilter.district = loc.district || '';
    stateFilter.city = loc.city || '';
    stateFilter.tahsil = loc.tahsil || '';
    stateFilter.gram = loc.gram || '';
  }

  function getFilteredMembers() {
    var st = window.KsiStore.get();
    var isAdmin = window.KsiAuth.isAdmin();
    var q = stateFilter.query.trim().toLowerCase();

    var list = (st.members || []).filter(function (m) {
      if (m.status === 'Hidden' && !isAdmin) return false;
      if (q) {
        var hay = (m.name + ' ' + m.mobile + ' ' + m.id + ' ' + m.city + ' ' + m.gotra).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (stateFilter.pin && m.pin !== stateFilter.pin) return false;
      if (stateFilter.state && m.state !== stateFilter.state) return false;
      if (stateFilter.district && m.district !== stateFilter.district) return false;
      if (stateFilter.city && m.city !== stateFilter.city) return false;
      if (stateFilter.tahsil && m.tahsil !== stateFilter.tahsil) return false;
      if (stateFilter.gram && m.gram !== stateFilter.gram) return false;
      return true;
    });

    list.sort(function (a, b) {
      if (stateFilter.sort === 'old') return new Date(a.createdAt) - new Date(b.createdAt);
      if (stateFilter.sort === 'popular') return (b.popular || 0) - (a.popular || 0);
      if (stateFilter.sort === 'relevance' && q) {
        var sa = a.name.toLowerCase().indexOf(q) === 0 ? 1 : 0;
        var sb = b.name.toLowerCase().indexOf(q) === 0 ? 1 : 0;
        return sb - sa;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    return list;
  }

  function render() {
    var el = document.getElementById('tab-directory');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var isAdmin = window.KsiAuth.isAdmin();
    var list = getFilteredMembers();
    var states = window.KsiLocation.getStates();
    var selCount = Object.keys(selectedIds).filter(function (k) { return selectedIds[k]; }).length;

    var cardsHtml = list.length === 0
      ? '<div class="ksi-card p-8 text-center text-sm text-slate-500">No members match your search criteria.</div>'
      : '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' + list.map(function (m) {
        var isOwner = m.id === st.currentUserId;
        var initials = m.name.split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
        var avatarHtml = m.photo
          ? '<img src="' + m.photo + '" alt="' + esc(m.name) + '" class="w-11 h-11 rounded-full object-cover border border-rose-200 shrink-0" />'
          : '<div class="w-11 h-11 rounded-full bg-gradient-to-br from-[#881337] to-[#E11D48] text-white font-bold text-sm flex items-center justify-center shrink-0">' + esc(initials) + '</div>';
        var statusCls = m.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : (m.status === 'Hidden' ? 'bg-slate-200 text-slate-700' : 'bg-amber-100 text-amber-800');
        // STRICT: Admin does NOT see Premium badge on members
        var roleTag = (!isAdmin && m.role === 'Premium') ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FACC15] text-amber-950">★ Premium</span>' : '';

        return '<div class="ksi-card p-4 flex flex-col justify-between gap-3">' +
          '<div>' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div class="flex items-center gap-3 min-w-0 cursor-pointer" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')">' +
                avatarHtml +
                '<div class="min-w-0">' +
                  '<h4 class="font-bold text-slate-900 text-sm truncate hover:text-[#E11D48]">' + esc(m.name) + '</h4>' +
                  '<p class="text-[11px] font-semibold text-[#E11D48]">' + esc(m.id) + ' ' + roleTag + '</p>' +
                '</div>' +
              '</div>' +
              (isAdmin ? '<input type="checkbox" data-sel-id="' + esc(m.id) + '"' + (selectedIds[m.id] ? ' checked' : '') + ' class="dir-bulk-chk w-4 h-4 accent-[#E11D48]" />' : '') +
            '</div>' +
            '<div class="mt-3 text-xs text-slate-600 space-y-1 cursor-pointer" onclick="window.KsiDirectory.openMemberModal(\'' + esc(m.id) + '\')">' +
              '<p>📞 ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
              '<p>📍 ' + esc(m.city) + ', ' + esc(m.district) + ', ' + esc(m.state) + ' - ' + esc(m.pin) + '</p>' +
              '<p>🎓 ' + esc(m.education) + ' • ' + esc(m.profession) + '</p>' +
              '<div class="pt-1 flex items-center gap-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ' + statusCls + '">' + esc(m.status) + '</span><span class="text-[11px] text-slate-400">Gotra: ' + esc(m.gotra) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="flex flex-wrap gap-1.5 pt-2 border-t border-rose-50">' +
            '<button type="button" onclick="window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-50 text-[#E11D48] hover:bg-rose-100">Connect</button>' +
            '<button type="button" onclick="window.KsiFamilyTree.openForMember(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 text-amber-900 hover:bg-amber-100">Tree</button>' +
            ((isOwner && !isAdmin) ? '<button type="button" onclick="window.KsiDirectory.openMemberForm(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' : '') +
            (isAdmin
              ? '<button type="button" onclick="window.KsiDirectory.openMemberForm(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">Edit</button>' +
                '<button type="button" onclick="window.KsiDirectory.toggleHide(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200">' + (m.status === 'Hidden' ? 'Unhide' : 'Hide') + '</button>' +
                '<button type="button" onclick="window.KsiDirectory.deleteMember(\'' + esc(m.id) + '\')" class="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200">Del</button>'
              : '') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-4">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('directory_title')) + ' (' + list.length + ')</h2><p class="text-xs text-slate-500">Search, Filter, Connect & Manage Members</p></div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="window.KsiDirectory.openMemberForm()" class="ksi-btn-primary px-3.5 py-2 text-xs">+ ' + esc(t('add_member')) + '</button>' +
          '<button type="button" onclick="window.KsiDirectory.exportCsv()" class="ksi-btn-success px-3.5 py-2 text-xs">' + esc(t('export_csv')) + '</button>' +
          (isAdmin ? '<label class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white cursor-pointer hover:bg-slate-50">' + esc(t('import_csv')) + '<input id="dir-import-csv" type="file" accept=".csv" class="hidden" /></label>' : '') +
        '</div>' +
      '</div>' +

      '<div class="ksi-card p-4 space-y-3">' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
          '<input id="dir-search" value="' + esc(stateFilter.query) + '" placeholder="' + esc(t('search_dir_placeholder')) + '" class="lg:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
          '<input id="dir-pin" maxlength="6" value="' + esc(stateFilter.pin) + '" placeholder="PIN Code" class="px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
          '<select id="dir-sort" class="px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
            '<option value="new"' + (stateFilter.sort === 'new' ? ' selected' : '') + '>' + esc(t('sort_new')) + '</option>' +
            '<option value="old"' + (stateFilter.sort === 'old' ? ' selected' : '') + '>' + esc(t('sort_old')) + '</option>' +
            '<option value="relevance"' + (stateFilter.sort === 'relevance' ? ' selected' : '') + '>' + esc(t('sort_relevance')) + '</option>' +
            '<option value="popular"' + (stateFilter.sort === 'popular' ? ' selected' : '') + '>' + esc(t('sort_popular')) + '</option>' +
          '</select>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<select id="dir-state" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs">' +
              '<option value="">All States</option>' +
              states.map(function (s) { return '<option value="' + esc(s) + '"' + (s === stateFilter.state ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('') +
            '</select>' +
            '<button type="button" onclick="window.KsiDirectory.clearFilters()" class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs hover:bg-slate-50">' + esc(t('clear_filters')) + '</button>' +
          '</div>' +
          (isAdmin && selCount > 0
            ? '<div class="flex items-center gap-2">' +
                '<span class="text-xs font-semibold text-slate-600">' + selCount + ' selected</span>' +
                '<button type="button" onclick="window.KsiDirectory.bulkHide()" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 text-xs font-semibold">' + esc(t('bulk_hide')) + '</button>' +
                '<button type="button" onclick="window.KsiDirectory.bulkDelete()" class="px-3 py-1.5 rounded-lg bg-rose-100 text-rose-700 text-xs font-semibold">' + esc(t('bulk_delete')) + '</button>' +
              '</div>'
            : '') +
        '</div>' +
      '</div>' +
      cardsHtml +
    '</div>';

    var srch = document.getElementById('dir-search');
    if (srch) {
      srch.addEventListener('input', function () {
        clearTimeout(debounceTimer);
        var val = srch.value;
        debounceTimer = setTimeout(function () {
          stateFilter.query = val;
          render();
          var elAgain = document.getElementById('dir-search');
          if (elAgain) { elAgain.focus(); elAgain.setSelectionRange(val.length, val.length); }
        }, 300);
      });
    }
    var pinEl = document.getElementById('dir-pin');
    if (pinEl) pinEl.addEventListener('input', function () { stateFilter.pin = pinEl.value.trim(); render(); });
    var sortEl = document.getElementById('dir-sort');
    if (sortEl) sortEl.addEventListener('change', function () { stateFilter.sort = sortEl.value; render(); });
    var stEl = document.getElementById('dir-state');
    if (stEl) stEl.addEventListener('change', function () { stateFilter.state = stEl.value; render(); });

    document.querySelectorAll('.dir-bulk-chk').forEach(function (chk) {
      chk.addEventListener('change', function () {
        selectedIds[chk.getAttribute('data-sel-id')] = chk.checked;
        render();
      });
    });

    var imp = document.getElementById('dir-import-csv');
    if (imp) {
      imp.addEventListener('change', function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) { importCsvText(ev.target.result); };
        reader.readAsText(file);
      });
    }
  }

  function clearFilters() {
    stateFilter = { query: '', pin: '', state: '', district: '', city: '', tahsil: '', gram: '', sort: 'new' };
    render();
  }

  function openMemberModal(id) {
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    var esc = window.KsiToast.escapeHtml;
    var photoHtml = '<div style="text-align:center;margin-bottom:14px">' +
  (m.photo
    ? '<img src="' + m.photo + '" onclick="window.KsiMatches.openPhotoViewer(this.src, false)" title="Bada dekhne ke liye click karein" style="width:150px;height:150px;border-radius:50%;object-fit:cover;border:4px solid #a4133c;cursor:zoom-in;display:block;margin:0 auto" />'
    : '<div style="width:150px;height:150px;border-radius:50%;background:#a4133c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:bold;margin:0 auto">' + esc((m.name || '').slice(0, 1)) + '</div>') +
  '<div style="font-size:20px;font-weight:800;color:#7a0c2e;margin-top:10px">' + esc(m.name) + '</div>' +
  '<div style="font-size:13px;color:#666">' + esc(m.id || '') + ' • Verified</div>' +
  '<div style="font-size:12px;color:#888;margin-top:2px">Photo par click karke bada dekhein</div>' +
'</div>';
    var html = '<div class="flex justify-end mb-1">' +
  '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
  '</div>' +
  photoHtml +
  '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-rose-50/50 p-4 rounded-2xl border border-rose-100">' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-rose-50/50 p-4 rounded-2xl border border-rose-100">' +
        '<p><strong>Mobile:</strong> ' + esc(window.KsiAuth.displayMobile(m.mobile)) + '</p>' +
        '<p><strong>Gender / DOB:</strong> ' + esc(m.gender) + ' / ' + esc(m.dob) + '</p>' +
        '<p><strong>Education:</strong> ' + esc(m.education) + '</p>' +
        '<p><strong>Profession:</strong> ' + esc(m.profession) + '</p>' +
        '<p><strong>Gotra:</strong> ' + esc(m.gotra) + '</p>' +
        '<p><strong>Marital Status:</strong> ' + esc(m.maritalStatus) + '</p>' +
        '<p class="sm:col-span-2"><strong>Address:</strong> ' + esc(m.gram + ', ' + m.tahsil + ', ' + m.city + ', ' + m.district + ', ' + m.state + ' - ' + m.pin) + '</p>' +
        (m.bio ? '<p class="sm:col-span-2 text-slate-600 italic">"' + esc(m.bio) + '"</p>' : '') +
      '</div>' +
      '<div class="flex justify-end gap-2 mt-4">' +
        '<button type="button" onclick="window.KsiToast.closeModal();window.KsiMatches.sendInterest(\'' + esc(m.id) + '\')" class="ksi-btn-primary px-4 py-2 text-xs">Connect / Message</button>' +
        '<button type="button" onclick="window.KsiToast.closeModal();window.KsiFamilyTree.openForMember(\'' + esc(m.id) + '\')" class="ksi-btn-secondary px-4 py-2 text-xs">View Family Tree</button>' +
      '</div>';
    window.KsiToast.openModal(html);
  }

  function openMemberForm(memberId) {
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;
    var m = memberId ? st.members.find(function (x) { return x.id === memberId; }) : null;
    var uploadedPhoto = m ? (m.photo || '') : '';
    var previewHtml = uploadedPhoto
      ? '<img id="dm-photo-preview" src="' + uploadedPhoto + '" alt="Photo" class="w-12 h-12 rounded-xl object-cover border border-rose-200" />'
      : '<div id="dm-photo-preview" class="w-12 h-12 rounded-xl bg-rose-100 text-[#881337] text-[10px] font-bold flex items-center justify-center">Photo</div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">' + (m ? 'Edit Member (' + esc(m.id) + ')' : 'Add New Member') + '</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-2xl text-slate-400">&times;</button>' +
      '</div>' +
      '<form id="dir-member-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">' +
        '<div class="sm:col-span-2 flex items-center gap-3 p-2.5 rounded-xl bg-rose-50/60 border border-rose-100">' +
          previewHtml +
          '<div class="flex-1"><label class="block text-xs font-semibold mb-1">Profile Photo</label><input id="dm-photo" type="file" accept="image/*" class="w-full text-xs" /></div>' +
        '</div>' +
        '<input id="dm-name" required placeholder="Full Name *" value="' + esc(m ? m.name : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-mobile" required maxlength="10" placeholder="10-digit Mobile *" value="' + esc(m ? m.mobile : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<select id="dm-gender" class="px-3 py-2 rounded-xl border border-slate-300"><option>Male</option><option>Female</option></select>' +
        '<input id="dm-dob" type="date" value="' + esc(m ? m.dob : '1996-01-01') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-pin" maxlength="6" placeholder="PIN Code (e.g. 284001)" value="' + esc(m ? m.pin : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-state" placeholder="State" value="' + esc(m ? m.state : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-district" placeholder="District" value="' + esc(m ? m.district : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-city" placeholder="City" value="' + esc(m ? m.city : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-edu" placeholder="Education" value="' + esc(m ? m.education : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-prof" placeholder="Profession" value="' + esc(m ? m.profession : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<input id="dm-gotra" placeholder="Gotra" value="' + esc(m ? m.gotra : '') + '" class="px-3 py-2 rounded-xl border border-slate-300" />' +
        '<select id="dm-ms" class="px-3 py-2 rounded-xl border border-slate-300"><option>Unmarried</option><option>Married</option><option>Divorced</option></select>' +
        '<div class="sm:col-span-2 flex justify-end gap-2 pt-2">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 rounded-xl border">Cancel</button>' +
          '<button type="submit" class="ksi-btn-primary px-5 py-2">Save Member</button>' +
        '</div>' +
      '</form>';
    window.KsiToast.openModal(html);
    if (m) {
      document.getElementById('dm-gender').value = m.gender || 'Male';
      document.getElementById('dm-ms').value = m.maritalStatus || 'Unmarried';
    }
    document.getElementById('dm-photo').addEventListener('change', function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        uploadedPhoto = ev.target.result;
        var prev = document.getElementById('dm-photo-preview');
        if (prev) prev.outerHTML = '<img id="dm-photo-preview" src="' + uploadedPhoto + '" alt="Photo" class="w-12 h-12 rounded-xl object-cover border border-rose-200" />';
      };
      reader.readAsDataURL(file);
    });
    document.getElementById('dm-pin').addEventListener('blur', async function () {
      var res = await window.KsiLocation.lookupPin(this.value);
      if (res) {
        document.getElementById('dm-state').value = res.state;
        document.getElementById('dm-district').value = res.district;
        document.getElementById('dm-city').value = res.city;
      }
    });
    document.getElementById('dir-member-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var mob = document.getElementById('dm-mobile').value.replace(/\D/g, '');
      if (mob.length !== 10) { window.KsiToast.show('Valid 10-digit mobile required', 'error'); return; }
      var payload = {
        name: document.getElementById('dm-name').value.trim(),
        mobile: mob,
        gender: document.getElementById('dm-gender').value,
        dob: document.getElementById('dm-dob').value,
        pin: document.getElementById('dm-pin').value.trim(),
        state: document.getElementById('dm-state').value.trim(),
        district: document.getElementById('dm-district').value.trim(),
        city: document.getElementById('dm-city').value.trim(),
        tahsil: document.getElementById('dm-city').value.trim(),
        gram: '',
        education: document.getElementById('dm-edu').value.trim(),
        profession: document.getElementById('dm-prof').value.trim(),
        gotra: document.getElementById('dm-gotra').value.trim(),
        maritalStatus: document.getElementById('dm-ms').value,
        photo: uploadedPhoto
      };
      if (m) {
        Object.assign(m, payload);
        window.KsiStore.addLog('EDIT_MEMBER', 'Updated ' + m.id + ' (' + m.name + ')');
      } else {
        var newId = window.KsiStore.nextKsiId();
        st.members.unshift(Object.assign({
          id: newId, status: 'Verified', role: 'Free',
          createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
        }, payload));
        window.KsiStore.addLog('ADD_MEMBER', 'Added ' + newId + ' (' + payload.name + ')');
      }
      window.KsiStore.persist();
      window.KsiToast.closeModal();
      window.KsiToast.show('Member saved', 'success');
      render();
    });
  }

  function toggleHide(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var m = st.members.find(function (x) { return x.id === id; });
    if (!m) return;
    m.status = m.status === 'Hidden' ? 'Verified' : 'Hidden';
    window.KsiStore.addLog('HIDE_MEMBER', m.id + ' marked ' + m.status);
    window.KsiStore.persist();
    render();
  }

  function deleteMember(id) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    st.members = st.members.filter(function (x) { return x.id !== id; });
    delete selectedIds[id];
    window.KsiStore.addLog('DELETE_MEMBER', 'Deleted member ' + id);
    window.KsiStore.persist();
    window.KsiToast.show('Member deleted', 'info');
    render();
  }

  function bulkHide() {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var count = 0;
    st.members.forEach(function (m) {
      if (selectedIds[m.id]) { m.status = 'Hidden'; count++; }
    });
    selectedIds = {};
    window.KsiStore.addLog('BULK_HIDE', 'Hid ' + count + ' members');
    window.KsiStore.persist();
    render();
  }

  function bulkDelete() {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var before = st.members.length;
    st.members = st.members.filter(function (m) { return !selectedIds[m.id]; });
    var count = before - st.members.length;
    selectedIds = {};
    window.KsiStore.addLog('BULK_DELETE', 'Deleted ' + count + ' members');
    window.KsiStore.persist();
    render();
  }

  function exportCsv() {
    window.KsiAuth.requirePremium('Bulk Directory CSV Export', function () {
      var list = getFilteredMembers();
      var rows = [['KSI-ID', 'Name', 'Mobile', 'Gender', 'State', 'District', 'City', 'PIN', 'Education', 'Profession', 'Gotra', 'Status']];
      list.forEach(function (m) {
        rows.push([m.id, m.name, m.mobile, m.gender, m.state, m.district, m.city, m.pin, m.education, m.profession, m.gotra, m.status]);
      });
      var csv = rows.map(function (r) {
        return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'kori-samaj-directory.csv';
      a.click();
      URL.revokeObjectURL(url);
      window.KsiStore.addLog('EXPORT_CSV', 'Exported ' + list.length + ' members to CSV');
      window.KsiToast.show('CSV downloaded (' + list.length + ' rows)', 'success');
    });
  }

  function importCsvText(text) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var lines = text.split(/\r?\n/).filter(Boolean);
    var added = 0;
    lines.slice(1).forEach(function (line) {
      var cols = line.split(',').map(function (c) { return c.replace(/^"|"$/g, '').trim(); });
      if (cols.length >= 2 && cols[0]) {
        var mob = (cols[1] || '').replace(/\D/g, '').slice(-10);
        if (mob.length === 10) {
          st.members.unshift({
            id: window.KsiStore.nextKsiId(),
            name: cols[0], mobile: mob, gender: cols[2] || 'Male', dob: '1995-01-01',
            state: cols[3] || 'Uttar Pradesh', district: cols[4] || '', city: cols[5] || '',
            tahsil: '', gram: '', pin: cols[6] || '', education: '', profession: '',
            gotra: '', maritalStatus: 'Unmarried', photo: '', status: 'Verified', role: 'Free',
            createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
          });
          added++;
        }
      }
    });
    window.KsiStore.addLog('IMPORT_CSV', 'Imported ' + added + ' members via CSV');
    window.KsiStore.persist();
    window.KsiToast.show('Imported ' + added + ' members', 'success');
    render();
  }

  return {
    render: render,
    applyLocationFilter: applyLocationFilter,
    clearFilters: clearFilters,
    openMemberModal: openMemberModal,
    openMemberForm: openMemberForm,
    toggleHide: toggleHide,
    deleteMember: deleteMember,
    bulkHide: bulkHide,
    bulkDelete: bulkDelete,
    exportCsv: exportCsv
  };
})();
