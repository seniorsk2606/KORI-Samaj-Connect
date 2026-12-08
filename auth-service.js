window.KsiAuth = (function () {
  function t(key) {
    var st = window.KsiStore.get();
    var pack = (st && st.lang === 'hi') ? window.KSI_LANG_HI : window.KSI_LANG_EN;
    return pack[key] || window.KSI_LANG_EN[key] || key;
  }

  function ensureAdminContactDefaults() {
    var st = window.KsiStore.get();
    if (!st || !st.settings) return;
    if (!st.settings.adminName) st.settings.adminName = 'Amit Tantuway';
    if (!st.settings.adminEmail) st.settings.adminEmail = 'atantuway@gmail.com';
    if (!st.settings.adminContact || st.settings.adminContact.indexOf('98261') !== -1) {
      st.settings.adminContact = st.settings.adminName + ' • ' + st.settings.adminEmail;
    }
  }

  function checkPremiumExpiry() {
    ensureAdminContactDefaults();
    var st = window.KsiStore.get();
    if (!st) return;
    if (st.currentRole === 'Premium' && st.premiumExpiry) {
      var exp = new Date(st.premiumExpiry);
      if (!isNaN(exp.getTime()) && exp.getTime() < Date.now()) {
        st.currentRole = 'Free';
        st.premiumExpiry = null;
        window.KsiStore.addLog('PREMIUM_EXPIRED', 'Auto-downgraded to Free Member after 1 month expiry', 'System');
        window.KsiStore.persist();
      }
    }
  }

  // STRICT ROLE CHECK: When Admin is active, skip ALL premium checks & hide ALL premium UI
  function isAdmin() {
    var st = window.KsiStore.get();
    return !!(st && st.currentRole === 'Admin');
  }

  function isPremium() {
    checkPremiumExpiry();
    var st = window.KsiStore.get();
    if (!st) return false;
    return st.currentRole === 'Admin' || st.currentRole === 'Premium';
  }

  function isFreeMember() {
    checkPremiumExpiry();
    var st = window.KsiStore.get();
    return !!(st && st.currentRole === 'Free');
  }

  function setRole(role) {
    var st = window.KsiStore.get();
    if (!st) return;
    st.currentRole = role;
    if (role === 'Premium' && !st.premiumExpiry) {
      var d = new Date();
      d.setMonth(d.getMonth() + 1);
      st.premiumExpiry = d.toISOString().slice(0, 10);
    }
    if (role !== 'Admin' && st.activeTab === 'admin') {
      st.activeTab = 'home';
    }
    window.KsiStore.persist();
    if (window.KsiApp) window.KsiApp.renderAll();
  }

  function maskMobile(mobile) {
    var s = String(mobile || '');
    if (s.length < 6) return '+91 ******';
    return '+91 ' + s.slice(0, 2) + '*** **' + s.slice(-3);
  }

  function displayMobile(mobile) {
    if (isAdmin() || isPremium()) {
      return '+91 ' + String(mobile || '');
    }
    return maskMobile(mobile);
  }

  function requirePremium(featureName, onUnlocked) {
    if (isAdmin() || isPremium()) {
      if (typeof onUnlocked === 'function') onUnlocked();
      return true;
    }
    showLockModal(featureName);
    return false;
  }

  function showLockModal(featureName) {
    ensureAdminContactDefaults();
    var esc = window.KsiToast.escapeHtml;
    var st = window.KsiStore.get();
    var benefits = (st.lang === 'hi' ? window.KSI_LANG_HI.lock_benefits : window.KSI_LANG_EN.lock_benefits) || [];
    var html = '<div class="flex items-start justify-between gap-3 mb-4">' +
      '<div class="flex items-center gap-3">' +
        '<div class="w-11 h-11 rounded-full bg-rose-100 text-[#E11D48] flex items-center justify-center text-xl font-bold">🔒</div>' +
        '<div><h3 class="text-lg font-bold text-slate-900">' + esc(t('lock_title')) + '</h3>' +
        (featureName ? '<p class="text-xs text-slate-500 mt-0.5">' + esc(featureName) + '</p>' : '') +
        '</div></div>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-slate-400 hover:text-slate-700 text-2xl leading-none">&times;</button>' +
      '</div>' +
      '<ul class="space-y-2 mb-5 bg-rose-50/70 p-4 rounded-xl border border-rose-100">' +
      benefits.map(function (b) {
        return '<li class="text-sm text-slate-700 flex items-center gap-2"><span class="text-[#059669] font-bold">✓</span><span>' + esc(b) + '</span></li>';
      }).join('') +
      '</ul>' +
      '<div class="flex flex-col sm:flex-row gap-2.5">' +
        '<button type="button" onclick="window.KsiAuth.openUpgradeModal()" class="ksi-btn-primary px-4 py-2.5 text-sm flex-1">' + esc(t('upgrade_btn')) + '</button>' +
        '<button type="button" onclick="window.KsiToast.show(\'' + esc(t('admin_contact_label')) + ': ' + esc(st.settings.adminContact) + '\', \'info\')" class="px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 hover:bg-slate-50">' + esc(t('contact_admin_btn')) + '</button>' +
      '</div>';
    window.KsiToast.openModal(html);
  }

  function openUpgradeModal() {
    if (isAdmin()) return; // Never show upgrade modal to Admin
    ensureAdminContactDefaults();
    var st = window.KsiStore.get();
    var s = st.settings;
    var esc = window.KsiToast.escapeHtml;
    var qrHtml = s.qrDataUrl
      ? '<img src="' + s.qrDataUrl + '" alt="UPI QR" class="w-36 h-36 mx-auto rounded-xl border border-slate-200 object-contain" />'
      : '<div class="w-36 h-36 mx-auto rounded-xl border-2 border-dashed border-rose-200 bg-rose-50 flex flex-col items-center justify-center text-center p-2">' +
          '<span class="text-2xl">📱</span><span class="text-[11px] font-semibold text-rose-800 mt-1">UPI QR</span><span class="text-[10px] text-slate-500">' + esc(s.upiId) + '</span></div>';

    var html = '<div class="flex items-center justify-between mb-4">' +
      '<h3 class="text-lg font-bold text-slate-900">Upgrade to Premium — ₹199/Monthly</h3>' +
      '<button type="button" onclick="window.KsiToast.closeModal()" class="text-slate-400 hover:text-slate-700 text-2xl leading-none">&times;</button>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">' +
        '<div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-center">' +
          qrHtml +
          '<p class="text-xs font-semibold text-slate-700 mt-2">UPI ID: <span class="text-[#E11D48]">' + esc(s.upiId) + '</span></p>' +
          (s.gatewayLink ? '<a href="' + esc(s.gatewayLink) + '" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 text-xs font-semibold text-[#059669] underline">Pay via Payment Gateway ↗</a>' : '') +
        '</div>' +
        '<div class="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-1.5">' +
          '<p class="font-bold text-slate-800 text-sm mb-2">Bank Transfer Details</p>' +
          '<p><span class="text-slate-500">Bank:</span> <span class="font-semibold">' + esc(s.bankName) + '</span></p>' +
          '<p><span class="text-slate-500">Account No:</span> <span class="font-semibold">' + esc(s.accountNo) + '</span></p>' +
          '<p><span class="text-slate-500">IFSC:</span> <span class="font-semibold">' + esc(s.ifsc) + '</span></p>' +
          '<p><span class="text-slate-500">Amount:</span> <span class="font-bold text-[#059669]">₹199 (1 Month Validity)</span></p>' +
          '<p class="text-[11px] text-emerald-700 pt-1">✓ Instant auto-approval on successful payment</p>' +
        '</div>' +
      '</div>' +
      '<form id="ksi-upgrade-form" class="space-y-3">' +
        '<div><label class="block text-xs font-semibold text-slate-700 mb-1">Enter UTR / Transaction ID *</label>' +
        '<input id="ksi-utr-input" required placeholder="e.g. 412890987654" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" /></div>' +
        '<label class="flex items-center gap-2 text-xs text-slate-600">' +
          '<input id="ksi-pay-stuck" type="checkbox" class="w-4 h-4 accent-[#E11D48]" />' +
          '<span>Payment stuck / unsuccessful / not confirmed? (Send to Admin Pending Approval)</span>' +
        '</label>' +
        '<div class="flex gap-2 justify-end">' +
          '<button type="button" onclick="window.KsiToast.closeModal()" class="px-4 py-2 text-sm rounded-xl border border-slate-200">Cancel</button>' +
          '<button type="submit" class="ksi-btn-success px-5 py-2 text-sm">Confirm & Upgrade</button>' +
        '</div>' +
      '</form>';

    window.KsiToast.openModal(html);
    var form = document.getElementById('ksi-upgrade-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var utr = (document.getElementById('ksi-utr-input').value || '').trim();
        var isStuck = !!(document.getElementById('ksi-pay-stuck') && document.getElementById('ksi-pay-stuck').checked);
        if (utr.length < 6) {
          window.KsiToast.show('Please enter a valid UTR / Transaction ID', 'error');
          return;
        }
        var currentMember = st.members.find(function (m) { return m.id === st.currentUserId; }) || { id: st.currentUserId, name: 'Member' };

        if (isStuck) {
          // Only stuck/unsuccessful/unreceived payments go to Admin Pending Approval
          st.payments.unshift({
            id: 'PAY-' + Date.now(),
            memberId: currentMember.id,
            memberName: currentMember.name,
            amount: 199,
            utr: utr,
            status: 'Pending (Stuck)',
            date: new Date().toISOString().slice(0, 10),
            expiry: ''
          });
          window.KsiStore.addLog('PAYMENT_STUCK', 'Stuck payment UTR ' + utr + ' sent to Admin for verification', currentMember.id);
          window.KsiStore.persist();
          window.KsiToast.closeModal();
          window.KsiToast.show('Sent to Admin (' + s.adminName + ') for verification.', 'warning');
        } else {
          // Successful payment -> Automatically approved to Premium Member
          var exp = new Date();
          exp.setMonth(exp.getMonth() + 1);
          var expStr = exp.toISOString().slice(0, 10);
          st.payments.unshift({
            id: 'PAY-' + Date.now(),
            memberId: currentMember.id,
            memberName: currentMember.name,
            amount: 199,
            utr: utr,
            status: 'Approved',
            date: new Date().toISOString().slice(0, 10),
            expiry: expStr
          });
          if (currentMember) currentMember.role = 'Premium';
          st.currentRole = 'Premium';
          st.premiumExpiry = expStr;
          window.KsiStore.addLog('AUTO_APPROVE_PREMIUM', 'Auto-approved ' + currentMember.id + ' (UTR ' + utr + ') until ' + expStr, 'System');
          window.KsiStore.persist();
          window.KsiToast.closeModal();
          window.KsiToast.show('Payment successful! You are now a Premium Member until ' + expStr, 'success');
        }
        if (window.KsiApp) window.KsiApp.renderAll();
      });
    }
  }

  return {
    t: t,
    isAdmin: isAdmin,
    isPremium: isPremium,
    isFreeMember: isFreeMember,
    setRole: setRole,
    displayMobile: displayMobile,
    requirePremium: requirePremium,
    showLockModal: showLockModal,
    openUpgradeModal: openUpgradeModal,
    checkPremiumExpiry: checkPremiumExpiry
  };
})();
