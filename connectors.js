window.KsiConnectors = (function () {
  var pendingVcf = null; // { fileName, contacts: [...] }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.KsiToast.show('Link copied to clipboard', 'success');
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); window.KsiToast.show('Link copied', 'success'); }
    catch (e) { window.KsiToast.show('Copy failed', 'error'); }
    ta.remove();
  }

  function parseVcfText(text) {
    var blocks = String(text || '').split(/BEGIN:VCARD/i).slice(1);
    var parsed = [];
    blocks.forEach(function (blk) {
      var fnMatch = /^FN[^:]*:(.+)$/im.exec(blk);
      var nMatch = /^N[^:]*:([^;\r\n]*);([^;\r\n]*)/im.exec(blk);
      var telMatch = /^TEL[^:]*:(.+)$/im.exec(blk);
      var adrMatch = /^ADR[^:]*:([^;\r\n]*);([^;\r\n]*);([^;\r\n]*);([^;\r\n]*);([^;\r\n]*);([^;\r\n]*)/im.exec(blk);
      var orgMatch = /^(?:ORG|TITLE)[^:]*:(.+)$/im.exec(blk);
      var bdayMatch = /^BDAY[^:]*:(\d{4}-\d{2}-\d{2})/im.exec(blk);

      var name = fnMatch ? fnMatch[1].trim() : (nMatch ? (nMatch[2] + ' ' + nMatch[1]).trim() : '');
      var mob = telMatch ? telMatch[1].replace(/\D/g, '').slice(-10) : '';
      var city = (adrMatch && adrMatch[4]) ? adrMatch[4].trim() : '';
      var state = (adrMatch && adrMatch[5]) ? adrMatch[5].trim() : 'Uttar Pradesh';
      var pin = (adrMatch && adrMatch[6]) ? adrMatch[6].replace(/\D/g, '').slice(0, 6) : '';
      var prof = orgMatch ? orgMatch[1].replace(/;/g, ' ').trim() : '';
      var dob = bdayMatch ? bdayMatch[1] : '1995-01-01';

      if (name && mob.length === 10) {
        parsed.push({ name: name, mobile: mob, city: city, state: state, pin: pin, profession: prof, dob: dob });
      }
    });
    return parsed;
  }

  function confirmVcfUpload() {
    if (!pendingVcf || !pendingVcf.contacts.length) return;
    var st = window.KsiStore.get();
    var plus2 = new Date(Date.now() + 2 * 60 * 60 * 1000);
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var sched = pad(plus2.getHours()) + ':' + pad(plus2.getMinutes()) + ' (' + plus2.toISOString().slice(0, 10) + ')';
    var added = 0;

    pendingVcf.contacts.forEach(function (c) {
      var newId = window.KsiStore.nextKsiId();
      st.members.unshift({
        id: newId, name: c.name, mobile: c.mobile, gender: 'Male', dob: c.dob || '1995-01-01',
        state: c.state || 'Uttar Pradesh', district: c.city || '', city: c.city || '', tahsil: c.city || '', gram: '', pin: c.pin || '',
        education: '', profession: c.profession || '', gotra: '', maritalStatus: 'Unmarried',
        photo: '', status: 'Details Pending', biodataVerified: false, importedFrom: 'vcf', role: 'Free',
        createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
      });
      st.welcomeQueue.unshift({
        id: newId, name: c.name, mobile: c.mobile, scheduledFor: sched,
        status: st.welcomeQueuePaused ? 'Paused' : 'Scheduled (+2 Hr)', paused: !!st.welcomeQueuePaused
      });
      added++;
    });

    window.KsiStore.addLog('IMPORT_VCF', 'Uploaded ' + added + ' contacts from ' + pendingVcf.fileName + ' (Directory added, Biodata pending WhatsApp OTP)');
    pendingVcf = null;
    window.KsiStore.persist();
    window.KsiToast.show('Uploaded ' + added + ' contacts to Directory & +2 Hr Welcome Queue', 'success');
    render();
  }

  function cancelVcfUpload() {
    pendingVcf = null;
    render();
  }

  function togglePauseAll() {
    var st = window.KsiStore.get();
    st.welcomeQueuePaused = !st.welcomeQueuePaused;
    (st.welcomeQueue || []).forEach(function (q) {
      q.paused = st.welcomeQueuePaused;
      q.status = q.paused ? 'Paused' : 'Scheduled (+2 Hr)';
    });
    window.KsiStore.addLog('WELCOME_QUEUE_ALL', (st.welcomeQueuePaused ? 'Paused' : 'Resumed') + ' all WhatsApp welcome messages');
    window.KsiStore.persist();
    window.KsiToast.show(st.welcomeQueuePaused ? 'All WhatsApp welcome messages paused' : 'All WhatsApp welcome messages resumed', 'info');
    render();
  }

  function togglePauseItem(memberId) {
    var st = window.KsiStore.get();
    var q = (st.welcomeQueue || []).find(function (x) { return x.id === memberId; });
    if (!q) return;
    q.paused = !q.paused;
    q.status = q.paused ? 'Paused' : 'Scheduled (+2 Hr)';
    window.KsiStore.addLog('WELCOME_QUEUE_ITEM', (q.paused ? 'Paused' : 'Resumed') + ' welcome message for ' + q.id);
    window.KsiStore.persist();
    render();
  }

  function removeQueueItem(memberId) {
    var st = window.KsiStore.get();
    var target = (st.welcomeQueue || []).find(function (x) { return x.id === memberId; });
    st.welcomeQueue = (st.welcomeQueue || []).filter(function (x) { return x.id !== memberId; });
    // Also remove from directory if it was an unverified/wrongly imported contact
    var m = (st.members || []).find(function (x) { return x.id === memberId; });
    if (m && m.biodataVerified === false) {
      st.members = st.members.filter(function (x) { return x.id !== memberId; });
    }
    if (target) {
      window.KsiStore.addLog('REMOVE_QUEUE_CONTACT', 'Removed wrongly added contact ' + target.name + ' (' + memberId + ')');
    }
    window.KsiStore.persist();
    window.KsiToast.show('Removed ' + (target ? target.name : memberId), 'info');
    render();
  }

  function deleteAllQueue() {
    var st = window.KsiStore.get();
    var queueIds = (st.welcomeQueue || []).map(function (x) { return x.id; });
    var count = queueIds.length;
    if (count === 0) return;
    st.welcomeQueue = [];
    st.welcomeQueuePaused = false;
    st.members = (st.members || []).filter(function (m) {
      return !(queueIds.indexOf(m.id) !== -1 && m.biodataVerified === false);
    });
    window.KsiStore.addLog('DELETE_ALL_QUEUE', 'Deleted all ' + count + ' contacts from +2 Hr Welcome Queue');
    window.KsiStore.persist();
    window.KsiToast.show('Deleted all ' + count + ' contacts from +2 Hr Welcome Queue', 'info');
    render();
  }

  function render() {
    var el = document.getElementById('tab-connectors');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var allPaused = !!st.welcomeQueuePaused;

    var cardsHtml = st.connectors.map(function (c) {
      var badge = c.platform === 'WhatsApp' ? 'bg-emerald-100 text-emerald-800' : (c.platform === 'Facebook' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800');
      return '<div class="ksi-card p-4 flex flex-col justify-between gap-3">' +
        '<div>' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ' + badge + '">' + esc(c.platform) + '</span>' +
            '<span class="text-[11px] text-slate-400">Synced: ' + esc(c.syncedCount) + '</span>' +
          '</div>' +
          '<h4 class="font-bold text-slate-900 text-sm mt-2">' + esc(c.name) + '</h4>' +
          '<p class="text-xs text-slate-500 truncate mt-0.5">' + esc(c.url) + '</p>' +
          '<p class="text-[11px] text-slate-400 mt-1">Last sync: ' + esc(c.lastSync) + '</p>' +
        '</div>' +
        '<div class="flex gap-2">' +
          '<button type="button" onclick="window.KsiConnectors.syncConnector(\'' + esc(c.id) + '\')" class="ksi-btn-primary flex-1 py-1.5 text-xs">Sync</button>' +
          '<button type="button" onclick="window.KsiConnectors.copyText(\'' + esc(c.url) + '\')" class="px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">Copy Link</button>' +
        '</div>' +
      '</div>';
    }).join('');

    var vcfPreviewHtml = pendingVcf
      ? '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
          '<span>📄 <strong>' + esc(pendingVcf.fileName) + '</strong> — ' + pendingVcf.contacts.length + ' contacts ready</span>' +
          '<div class="flex gap-2">' +
            '<button type="button" onclick="window.KsiConnectors.confirmVcfUpload()" class="ksi-btn-success px-3.5 py-1.5 text-xs">⬆ Upload & Import Contacts</button>' +
            '<button type="button" onclick="window.KsiConnectors.cancelVcfUpload()" class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs">Cancel</button>' +
          '</div>' +
        '</div>'
      : '';

    var queueHtml = st.welcomeQueue.length === 0
      ? '<p class="text-xs text-slate-400">No pending +2 Hr welcome messages in queue.</p>'
      : '<div class="space-y-2 max-h-96 overflow-y-auto pr-1">' + st.welcomeQueue.map(function (q) {
        var isPaused = !!q.paused;
        var rowCls = isPaused ? 'bg-amber-50/70 border-amber-200' : 'bg-emerald-50 border-emerald-100';
        var statusTxt = isPaused ? 'Paused' : ('Scheduled: ' + q.scheduledFor);
        return '<div class="p-2.5 rounded-xl border ' + rowCls + ' flex flex-wrap items-center justify-between gap-2 text-xs">' +
          '<div class="min-w-0">' +
            '<span class="font-bold text-slate-900">' + esc(q.name) + '</span> <span class="text-slate-500">(' + esc(q.id) + ')</span>' +
            '<span class="ml-2 font-semibold ' + (isPaused ? 'text-amber-800' : 'text-emerald-800') + '">' + esc(statusTxt) + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-1.5 shrink-0">' +
            '<button type="button" onclick="window.KsiConnectors.togglePauseItem(\'' + esc(q.id) + '\')" class="px-2.5 py-1 rounded-lg font-semibold ' + (isPaused ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900') + '">' + (isPaused ? 'Resume' : 'Pause') + '</button>' +
            '<button type="button" onclick="window.KsiConnectors.removeQueueItem(\'' + esc(q.id) + '\')" class="px-2.5 py-1 rounded-lg bg-rose-100 text-[#E11D48] font-semibold hover:bg-rose-200">Remove</button>' +
          '</div>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('connectors_title')) + '</h2><p class="text-xs text-slate-500">WhatsApp Groups, Facebook Pages, Instagram & Bulk Member Import</p></div>' +
      '</div>' +

      '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' + cardsHtml + '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">Add Social / WhatsApp Connector</h3>' +
          '<form id="conn-add-form" class="space-y-3">' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<select id="cn-platform" class="px-3 py-2 rounded-xl border border-slate-300 text-sm"><option>WhatsApp</option><option>Facebook</option><option>Instagram</option></select>' +
              '<input id="cn-name" required placeholder="Group / Page Name *" class="px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '</div>' +
            '<input id="cn-url" required type="url" placeholder="https://chat.whatsapp.com/..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />' +
            '<label class="flex items-center gap-2 text-xs text-slate-700"><input id="cn-perm" type="checkbox" required /> I confirm Admin permission to sync this community link</label>' +
            '<button type="submit" class="ksi-btn-primary px-4 py-2 text-sm">Add & Sync Connector</button>' +
          '</form>' +
        '</div>' +

        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('connectors_bulk')) + '</h3>' +
          '<form id="conn-bulk-form" class="space-y-3">' +
            '<textarea id="cn-bulk-text" rows="4" placeholder="Paste one per line: Name, 10-digit Mobile, City&#10;Ramesh Kori, 9826109901, Jhansi&#10;Anita Kori, 9826109902, Bhopal" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"></textarea>' +
            '<div class="flex flex-wrap items-center gap-2.5">' +
              '<button type="submit" class="ksi-btn-success px-4 py-2 text-sm">Bulk Import & Queue +2 Hr Welcome</button>' +
              '<label class="ksi-btn-primary px-4 py-2 text-sm cursor-pointer inline-flex items-center gap-1.5">📁 Select .VCF<input id="cn-import-vcf" type="file" accept=".vcf,.vcard,text/vcard" class="hidden" /></label>' +
            '</div>' +
            vcfPreviewHtml +
          '</form>' +
        '</div>' +
      '</div>' +

      '<div class="ksi-card p-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
          '<h3 class="text-base font-bold text-[#881337]">⏱️ ' + esc(t('connectors_welcome_q')) + ' (' + st.welcomeQueue.length + ')</h3>' +
          (st.welcomeQueue.length > 0
            ? '<div class="flex flex-wrap items-center gap-2">' +
                '<button type="button" onclick="window.KsiConnectors.togglePauseAll()" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ' + (allPaused ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-amber-400 text-slate-900 hover:bg-amber-500') + '">' +
                  (allPaused ? '▶️ Resume All Welcome' : '⏸️ Pause All Welcome') +
                '</button>' +
                '<button type="button" onclick="window.KsiConnectors.deleteAllQueue()" class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition">🗑️ Delete All</button>' +
              '</div>'
            : '') +
        '</div>' +
        queueHtml +
      '</div>' +

      '<div id="connectors-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('connectors-leaders-slot');

    var vcfInput = document.getElementById('cn-import-vcf');
    if (vcfInput) {
      vcfInput.addEventListener('change', function (e) {
        var file = e.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (ev) {
          var contacts = parseVcfText(ev.target.result);
          if (contacts.length === 0) {
            window.KsiToast.show('No valid contacts (Name + 10-digit mobile) found in .VCF', 'error');
            return;
          }
          pendingVcf = { fileName: file.name, contacts: contacts };
          render();
        };
        reader.readAsText(file);
      });
    }

    document.getElementById('conn-add-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var platform = document.getElementById('cn-platform').value;
      var name = document.getElementById('cn-name').value.trim();
      var url = document.getElementById('cn-url').value.trim();
      var perm = document.getElementById('cn-perm').checked;
      if (!perm) return;
      st.connectors.unshift({
        id: 'CN-' + Date.now(), platform: platform, name: name, url: url,
        syncedCount: 0, permission: true, lastSync: new Date().toISOString().slice(0, 16).replace('T', ' ')
      });
      window.KsiStore.addLog('ADD_CONNECTOR', 'Added ' + platform + ': ' + name);
      window.KsiStore.persist();
      window.KsiToast.show('Connector added', 'success');
      render();
    });

    document.getElementById('conn-bulk-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = document.getElementById('cn-bulk-text').value.trim();
      if (!raw) return;
      var lines = raw.split(/\r?\n/).filter(Boolean);
      var added = 0;
      var plus2 = new Date(Date.now() + 2 * 60 * 60 * 1000);
      var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
      var sched = pad(plus2.getHours()) + ':' + pad(plus2.getMinutes()) + ' (' + plus2.toISOString().slice(0, 10) + ')';

      lines.forEach(function (line) {
        var parts = line.split(',').map(function (p) { return p.trim(); });
        var name = parts[0];
        var mob = (parts[1] || '').replace(/\D/g, '').slice(-10);
        var city = parts[2] || 'Jhansi';
        if (name && mob.length === 10) {
          var newId = window.KsiStore.nextKsiId();
          st.members.unshift({
            id: newId, name: name, mobile: mob, gender: 'Male', dob: '1995-01-01',
            state: 'Uttar Pradesh', district: city, city: city, tahsil: city, gram: '', pin: '',
            education: '', profession: '', gotra: '', maritalStatus: 'Unmarried',
            photo: '', status: 'Details Pending', biodataVerified: false, importedFrom: 'vcf', role: 'Free',
            createdAt: new Date().toISOString(), popular: 1, bio: '', blurPhoto: false
          });
          st.welcomeQueue.unshift({
            id: newId, name: name, mobile: mob, scheduledFor: sched,
            status: st.welcomeQueuePaused ? 'Paused' : 'Scheduled (+2 Hr)', paused: !!st.welcomeQueuePaused
          });
          added++;
        }
      });
      if (added > 0) {
        window.KsiStore.addLog('BULK_IMPORT', 'Imported ' + added + ' members & queued +2 Hr welcome');
        window.KsiStore.persist();
        window.KsiToast.show('Imported ' + added + ' members (+2 Hr Welcome queued)', 'success');
        render();
      } else {
        window.KsiToast.show('Provide valid "Name, 10-digit Mobile" lines', 'error');
      }
    });
  }

  function syncConnector(id) {
    window.KsiAuth.requirePremium('Sync Community Connector', function () {
      var st = window.KsiStore.get();
      var c = st.connectors.find(function (x) { return x.id === id; });
      if (!c) return;
      c.syncedCount += 5;
      c.lastSync = new Date().toISOString().slice(0, 16).replace('T', ' ');
      window.KsiStore.addLog('SYNC_CONNECTOR', 'Synced ' + c.name + ' (' + c.syncedCount + ' total)');
      window.KsiStore.persist();
      window.KsiToast.show('Synced ' + c.name, 'success');
      render();
    });
  }

  return {
    render: render,
    syncConnector: syncConnector,
    copyText: copyText,
    confirmVcfUpload: confirmVcfUpload,
    cancelVcfUpload: cancelVcfUpload,
    togglePauseAll: togglePauseAll,
    togglePauseItem: togglePauseItem,
    removeQueueItem: removeQueueItem,
    deleteAllQueue: deleteAllQueue
  };
})();