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

  // 30-day rule: starting from payment date, expires on the very next day at 12:00 AM (00:00:00)
  function compute30DayExpiry(paymentDateInput) {
    var base = paymentDateInput ? new Date(paymentDateInput) : new Date();
    if (isNaN(base.getTime())) base = new Date();
    // Day 0 = payment date; 30 active days -> expires at 12:00 AM on Day 31
    var exp = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 31, 0, 0, 0, 0);
    return exp;
  }

  function formatExpiryDisplay(expDate) {
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    return expDate.getFullYear() + '-' + pad(expDate.getMonth() + 1) + '-' + pad(expDate.getDate()) + ' 12:00 AM';
  }

  function checkRenewalReminders(st, expMs) {
    if (!st || st.currentRole !== 'Premium' || !expMs) return;
    var msRemaining = expMs - Date.now();
    if (msRemaining <= 0) return;
    var daysLeft = Math.ceil(msRemaining / 86400000); // 3 = 3rd last day, 2 = 2nd last day, 1 = last day
    if (daysLeft < 1 || daysLeft > 3) return;

    if (!Array.isArray(st.renewalNotifications)) st.renewalNotifications = [];
    var currentMember = (st.members || []).find(function (m) { return m.id === st.currentUserId; }) || { id: st.currentUserId, name: 'Member', mobile: '' };
    var key = currentMember.id + '|' + daysLeft + '|' + new Date(expMs).toISOString().slice(0, 10);
    var alreadySent = st.renewalNotifications.some(function (r) { return r.key === key; });
    if (alreadySent) return;

    var dayLabel = daysLeft === 3 ? '3rd Last Day' : (daysLeft === 2 ? '2nd Last Day' : 'Last Day');
    var msg = 'WhatsApp Reminder (' + dayLabel + '): Renew your ₹199/Monthly Kori Samaj India Premium membership before ' +
      formatExpiryDisplay(new Date(expMs)) + ' to enjoy all premium features.';

    st.renewalNotifications.unshift({
      id: 'RN-' + Date.now(),
      key: key,
      memberId: currentMember.id,
      memberName: currentMember.name,
      mobile: currentMember.mobile,
      dayLabel: dayLabel,
      message: msg,
      sentAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      channel: 'WhatsApp'
    });
    window.KsiStore.addLog('WHATSAPP_RENEWAL_REMINDER', dayLabel + ' reminder sent to ' + currentMember.id + ' (+91 ' + currentMember.mobile + ')', 'System');
    window.KsiStore.persist();
    if (window.KsiToast) {
      window.KsiToast.show('📱 ' + msg, 'warning');
    }
  }

  function checkPremiumExpiry() {
    ensureAdminContactDefaults();
    var st = window.KsiStore.get();
    if (!st) return;
    if (st.currentRole === 'Premium' && (st.premiumExpiryAt || st.premiumExpiry)) {
      var expMs = st.premiumExpiryAt ? Number(st.premiumExpiryAt) : new Date(st.premiumExpiry).getTime();
      if (!isNaN(expMs)) {
        if (Date.now() >= expMs) {
          st.currentRole = 'Free';
          st.premiumExpiry = null;
          st.premiumExpiryAt = null;
          var currentMember = (st.members || []).find(function (m) { return m.id === st.currentUserId; });
          if (currentMember) currentMember.role = 'Free';
          window.KsiStore.addLog('PREMIUM_EXPIRED', 'Auto-downgraded to Free Member at 12:00 AM after 30-day cycle', 'System');
          window.KsiStore.persist();
        } else {
          checkRenewalReminders(st, expMs);
        }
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
    if (role === 'Premium' && !st.premiumExpiryAt) {
      var exp = compute30DayExpiry(new Date());
      st.premiumExpiryAt = exp.getTime();
      st.premiumExpiry = formatExpiryDisplay(exp);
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
      '<h3 class="text-lg font-bold text-slate-900">Upgrade to Premium — ₹199 (30 Days)</h3>' +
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
          '<p><span class="text-slate-500">Validity:</span> <span class="font-bold text-[#059669]">₹199 • 30 Days (ends 12:00 AM next day)</span></p>' +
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
          var exp = compute30DayExpiry(new Date());
          var expDisplay = formatExpiryDisplay(exp);
          st.payments.unshift({
            id: 'PAY-' + Date.now(),
            memberId: currentMember.id,
            memberName: currentMember.name,
            amount: 199,
            utr: utr,
            status: 'Approved',
            date: new Date().toISOString().slice(0, 10),
            expiry: expDisplay,
            expiryAt: exp.getTime()
          });
          if (currentMember) currentMember.role = 'Premium';
          st.currentRole = 'Premium';
          st.premiumExpiry = expDisplay;
          st.premiumExpiryAt = exp.getTime();
          window.KsiStore.addLog('AUTO_APPROVE_PREMIUM', 'Auto-approved ' + currentMember.id + ' (30 days, expires ' + expDisplay + ')', 'System');
          window.KsiStore.persist();
          window.KsiToast.closeModal();
          window.KsiToast.show('Payment successful! Premium active for 30 days (until ' + expDisplay + ')', 'success');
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
    checkPremiumExpiry: checkPremiumExpiry,
    compute30DayExpiry: compute30DayExpiry,
    formatExpiryDisplay: formatExpiryDisplay
  };
})();