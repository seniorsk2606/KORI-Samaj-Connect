window.KsiAdmin = (function () {
  function render() {
    var el = document.getElementById('tab-admin');
    if (!el || !window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var s = st.settings;
    if (!s.adminName) s.adminName = 'Amit Tantuway';
    if (!s.adminEmail) s.adminEmail = 'atantuway@gmail.com';
    if (!s.adminContact || s.adminContact.indexOf('98261') !== -1) {
      s.adminContact = s.adminName + ' • ' + s.adminEmail;
    }

    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;

    var pendingOnly = st.payments.filter(function (p) {
      return p.status && p.status.indexOf('Pending') === 0;
    });
    var recentApproved = st.payments.filter(function (p) {
      return p.status === 'Approved' || p.status === 'Rejected';
    });

    var approvalsHtml = (pendingOnly.length === 0 && recentApproved.length === 0)
      ? '<p class="text-xs text-slate-400">No stuck or unverified payments.</p>'
      : '<div class="space-y-2">' +
          (pendingOnly.length === 0
            ? '<p class="text-xs text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">✓ No stuck/unsuccessful payments pending. All successful payments auto-approve for 30 days (ending 12:00 AM next day).</p>'
            : pendingOnly.map(function (p) {
              return '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
                '<div><p class="font-bold text-slate-900">' + esc(p.memberName) + ' (' + esc(p.memberId) + ')</p>' +
                '<p class="text-slate-600">UTR: <strong>' + esc(p.utr) + '</strong> • ₹' + esc(p.amount) + ' • ' + esc(p.date) + '</p></div>' +
                '<div class="flex items-center gap-2">' +
                  '<span class="px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">' + esc(p.status) + '</span>' +
                  '<button type="button" onclick="window.KsiAdmin.approvePayment(\'' + esc(p.id) + '\')" class="ksi-btn-success px-2.5 py-1">Approve</button>' +
                  '<button type="button" onclick="window.KsiAdmin.rejectPayment(\'' + esc(p.id) + '\')" class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-semibold">Not Received</button>' +
                '</div>' +
              '</div>';
            }).join('')) +
          recentApproved.slice(0, 5).map(function (p) {
            var badge = p.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800';
            return '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
              '<div><span class="font-semibold text-slate-800">' + esc(p.memberName) + '</span> • UTR: <strong>' + esc(p.utr) + '</strong>' + (p.expiry ? ' • Exp: ' + esc(p.expiry) : '') + '</div>' +
              '<div class="flex items-center gap-2">' +
                '<span class="px-2 py-0.5 rounded-full font-bold ' + badge + '">' + esc(p.status) + '</span>' +
                (p.status === 'Approved' ? '<button type="button" onclick="window.KsiAdmin.rejectPayment(\'' + esc(p.id) + '\')" class="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 font-medium">Mark Unreceived</button>' : '') +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

    var renewalList = st.renewalNotifications || [];
    var renewalHtml = renewalList.length === 0
      ? '<p class="text-xs text-slate-400">WhatsApp renewal reminders automatically trigger on the 3rd last day, 2nd last day, and last day before a member\'s 30-day expiry (12:00 AM).</p>'
      : '<div class="space-y-2 max-h-48 overflow-y-auto">' + renewalList.slice(0, 15).map(function (r) {
          return '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs flex items-center justify-between gap-2">' +
            '<div><strong>' + esc(r.memberName) + '</strong> (' + esc(r.dayLabel) + ') — ' + esc(r.message) + '</div>' +
            '<span class="text-[11px] text-emerald-800 shrink-0">' + esc(r.sentAt) + '</span>' +
          '</div>';
        }).join('') + '</div>';

    var logsHtml = st.logs.slice(0, 25).map(function (lg) {
      return '<div class="py-1.5 border-b border-slate-100 flex items-start justify-between gap-2 text-xs">' +
        '<div><span class="font-bold text-[#881337]">[' + esc(lg.action) + ']</span> <span class="text-slate-700">' + esc(lg.detail) + '</span></div>' +
        '<span class="text-[11px] text-slate-400 shrink-0">' + esc(lg.time) + '</span>' +
      '</div>';
    }).join('');

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('admin_title')) + '</h2><p class="text-xs text-slate-500">Full Control: Members, OTP, Banking, Approvals, Logs & Sync</p></div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="window.KsiAdmin.manualSync()" class="ksi-btn-success px-3.5 py-2 text-xs">' + esc(t('admin_sync_now')) + '</button>' +
          '<button type="button" onclick="window.KsiDirectory.exportCsv()" class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white">' + esc(t('export_csv')) + '</button>' +
          '<button type="button" onclick="window.KsiAdmin.downloadBackup()" class="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-300 bg-white">Backup JSON</button>' +
          '<button type="button" onclick="window.KsiAdmin.resetAll()" class="px-3.5 py-2 text-xs font-semibold rounded-xl bg-rose-100 text-rose-800">' + esc(t('admin_reset_data')) + '</button>' +
        '</div>' +
      '</div>' +

      // Demo Role Switcher
      '<div class="ksi-card p-4 bg-amber-50/60 border-amber-200 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h3 class="text-sm font-bold text-slate-900">' + esc(t('admin_role_switcher')) + '</h3><p class="text-xs text-slate-600">Test Admin vs Free Member vs Premium Member UI visibility</p></div>' +
        '<div class="flex gap-2">' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Admin\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#881337] text-white">Admin</button>' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Free\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300">Free Member</button>' +
          '<button type="button" onclick="window.KsiAuth.setRole(\'Premium\')" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FACC15] text-amber-950">Premium Member</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Payment & Banking Settings
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('admin_payment_title')) + '</h3>' +
          '<form id="adm-pay-form" class="space-y-2.5 text-xs">' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
              '<div><label class="font-semibold block mb-1">Admin Name</label><input id="ap-name" value="' + esc(s.adminName) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Admin Email</label><input id="ap-email" type="email" value="' + esc(s.adminEmail) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">UPI ID</label><input id="ap-upi" value="' + esc(s.upiId) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Bank Name</label><input id="ap-bank" value="' + esc(s.bankName) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">Account No</label><input id="ap-acc" value="' + esc(s.accountNo) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
              '<div><label class="font-semibold block mb-1">IFSC Code</label><input id="ap-ifsc" value="' + esc(s.ifsc) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
            '</div>' +
            '<div><label class="font-semibold block mb-1">Gateway Link</label><input id="ap-gw" value="' + esc(s.gatewayLink) + '" class="w-full px-3 py-2 rounded-xl border border-slate-300" /></div>' +
            '<div><label class="font-semibold block mb-1">Upload UPI QR Image</label><input id="ap-qr" type="file" accept="image/*" class="text-xs" /></div>' +
            '<button type="submit" class="ksi-btn-primary px-4 py-2 text-xs">Save Banking Settings</button>' +
          '</form>' +
        '</div>' +

        // OTP & WhatsApp Controls
        '<div class="ksi-card p-5 space-y-4">' +
          '<h3 class="text-base font-bold text-[#881337]">' + esc(t('admin_otp_title')) + '</h3>' +
          '<div class="space-y-3 text-xs">' +
            '<label class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">' +
              '<span><strong>OTP Live Mode</strong> (OFF = Demo OTP <code>123456</code>)</span>' +
              '<input id="adm-otp-live" type="checkbox"' + (s.otpLiveMode ? ' checked' : '') + ' class="w-4 h-4 accent-[#E11D48]" />' +
            '</label>' +
            '<label class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">' +
              '<span><strong>WhatsApp +2 Hr Auto-Welcome</strong></span>' +
              '<input id="adm-wa-welcome" type="checkbox"' + (s.whatsappAutoWelcome ? ' checked' : '') + ' class="w-4 h-4 accent-[#E11D48]" />' +
            '</label>' +
            '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">' +
              '<span>Restore Data from JSON Backup</span>' +
              '<label class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold cursor-pointer">Upload JSON<input id="adm-restore-json" type="file" accept=".json" class="hidden" /></label>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      // WhatsApp Renewal Notifications Log (3rd last, 2nd last, Last day)
      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-2">📱 WhatsApp Premium Renewal Reminders (3rd Last, 2nd Last & Last Day)</h3>' +
        renewalHtml +
      '</div>' +

      // Approvals & Audit Logs
      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337]">' + esc(t('admin_approvals_title')) + '</h3>' +
          '<p class="text-[11px] text-slate-500 mb-3">Only needed when payment is stuck, unsuccessful, or money not received. Successful payments auto-approve for 30 days.</p>' +
          approvalsHtml +
        '</div>' +
        '<div class="ksi-card p-5"><h3 class="text-base font-bold text-[#881337] mb-3">' + esc(t('admin_logs_title')) + '</h3><div class="max-h-64 overflow-y-auto">' + logsHtml + '</div></div>' +
      '</div>' +

      '<div id="admin-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('admin-leaders-slot');

    var qrData = s.qrDataUrl || '';
    document.getElementById('ap-qr').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function (ev) { qrData = ev.target.result; };
      r.readAsDataURL(f);
    });
    document.getElementById('adm-pay-form').addEventListener('submit', function (e) {
      e.preventDefault();
      s.adminName = document.getElementById('ap-name').value.trim();
      s.adminEmail = document.getElementById('ap-email').value.trim();
      s.adminContact = s.adminName + ' • ' + s.adminEmail;
      s.upiId = document.getElementById('ap-upi').value.trim();
      s.bankName = document.getElementById('ap-bank').value.trim();
      s.accountNo = document.getElementById('ap-acc').value.trim();
      s.ifsc = document.getElementById('ap-ifsc').value.trim();
      s.gatewayLink = document.getElementById('ap-gw').value.trim();
      s.qrDataUrl = qrData;
      window.KsiStore.addLog('UPDATE_PAYMENT_SETTINGS', 'Updated Admin/UPI/Bank details');
      window.KsiStore.persist();
      window.KsiToast.show('Admin & Banking settings saved', 'success');
      if (window.KsiApp) window.KsiApp.renderHeader();
    });

    document.getElementById('adm-otp-live').addEventListener('change', function () {
      s.otpLiveMode = this.checked;
      window.KsiStore.addLog('OTP_MODE', 'OTP Live Mode: ' + (s.otpLiveMode ? 'ON' : 'OFF (Demo 123456)'));
      window.KsiStore.persist();
      window.KsiToast.show('OTP Live Mode ' + (s.otpLiveMode ? 'ON' : 'OFF (Demo: 123456)'), 'info');
    });

    document.getElementById('adm-wa-welcome').addEventListener('change', function () {
      s.whatsappAutoWelcome = this.checked;
      window.KsiStore.persist();
    });

    document.getElementById('adm-restore-json').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = async function (ev) {
        try {
          await window.KsiStore.restoreBackupJson(ev.target.result);
          window.KsiToast.show('Backup restored successfully', 'success');
          window.KsiApp.renderAll();
        } catch (err) {
          window.KsiToast.show('Invalid JSON backup', 'error');
        }
      };
      r.readAsText(f);
    });
  }

  function approvePayment(payId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var p = st.payments.find(function (x) { return x.id === payId; });
    if (!p) return;
    var exp = window.KsiAuth.compute30DayExpiry(p.date || new Date());
    var expDisplay = window.KsiAuth.formatExpiryDisplay(exp);
    p.status = 'Approved';
    p.expiry = expDisplay;
    p.expiryAt = exp.getTime();
    var m = st.members.find(function (x) { return x.id === p.memberId; });
    if (m) m.role = 'Premium';
    if (p.memberId === st.currentUserId) {
      st.premiumExpiry = expDisplay;
      st.premiumExpiryAt = exp.getTime();
    }
    window.KsiStore.addLog('APPROVE_PREMIUM', 'Approved stuck payment for ' + p.memberId + ' (30 days, expires ' + expDisplay + ')');
    window.KsiStore.persist();
    window.KsiToast.show('Approved Premium for ' + p.memberName + ' (until ' + expDisplay + ')', 'success');
    render();
  }

  function rejectPayment(payId) {
    if (!window.KsiAuth.isAdmin()) return;
    var st = window.KsiStore.get();
    var p = st.payments.find(function (x) { return x.id === payId; });
    if (!p) return;
    p.status = 'Rejected';
    var m = st.members.find(function (x) { return x.id === p.memberId; });
    if (m && m.role === 'Premium') m.role = 'Free';
    if (p.memberId === st.currentUserId && st.currentRole === 'Premium') {
      st.currentRole = 'Free';
      st.premiumExpiry = null;
      st.premiumExpiryAt = null;
    }
    window.KsiStore.addLog('REJECT_PREMIUM', 'Marked payment ' + p.utr + ' as not received for ' + p.memberId);
    window.KsiStore.persist();
    window.KsiToast.show('Payment marked as not received', 'info');
    render();
  }

  async function manualSync() {
    var ts = await window.KsiSync.syncNow(true);
    window.KsiToast.show('Synced at ' + ts, 'success');
    render();
  }

  function downloadBackup() {
    var json = window.KsiStore.exportBackupJson();
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'kori-samaj-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    window.KsiToast.show('Backup JSON downloaded', 'success');
  }

  async function resetAll() {
    if (!window.KsiAuth.isAdmin()) return;
    await window.KsiStore.resetDemoData();
    window.KsiToast.show('Demo data reset', 'info');
    window.KsiApp.renderAll();
  }

  return {
    render: render,
    approvePayment: approvePayment,
    rejectPayment: rejectPayment,
    manualSync: manualSync,
    downloadBackup: downloadBackup,
    resetAll: resetAll
  };
})();