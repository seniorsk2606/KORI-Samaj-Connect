window.KsiExtras = (function () {
  function render() {
    var el = document.getElementById('tab-extras');
    if (!el) return;
    var st = window.KsiStore.get();
    var esc = window.KsiToast.escapeHtml;

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">Community Hub & Future Modules</h2>' +
        '<p class="text-xs text-slate-500">Parichay Sammelan Events, Samaj Fund, Jobs & Education, Help & Changelog</p></div>' +
        '<span class="px-3 py-1 rounded-full bg-rose-50 text-[#881337] text-xs font-bold">v' + esc(st.version) + '</span>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Events + RSVP
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">📅 Parichay Sammelan & Events</h3>' +
          '<div class="space-y-3">' +
            st.events.map(function (ev) {
              var going = ev.rsvps.indexOf(st.currentUserId) !== -1;
              return '<div class="p-3 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-between gap-2">' +
                '<div><h4 class="font-bold text-sm text-slate-900">' + esc(ev.title) + '</h4>' +
                '<p class="text-xs text-slate-600">' + esc(ev.date) + ' • ' + esc(ev.city) + ' • ' + ev.rsvps.length + ' RSVPs</p></div>' +
                '<button type="button" onclick="window.KsiExtras.toggleRsvp(\'' + esc(ev.id) + '\')" class="' + (going ? 'ksi-btn-success' : 'ksi-btn-primary') + ' px-3 py-1.5 text-xs">' + (going ? '✓ Going' : 'RSVP') + '</button>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Samaj Fund Donation
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">🙏 Samaj Fund & Donations</h3>' +
          '<p class="text-xs text-slate-600 mb-3">UPI: <strong>' + esc(st.settings.upiId) + '</strong> • Bank: ' + esc(st.settings.bankName) + '</p>' +
          '<form id="ex-donate-form" class="flex flex-wrap gap-2 mb-3">' +
            '<input id="ex-don-amt" type="number" min="11" required placeholder="Amount (₹)" class="w-28 px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
            '<input id="ex-don-utr" required placeholder="UTR / Ref No." class="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs" />' +
            '<button type="submit" class="ksi-btn-success px-4 py-2 text-xs">Record Donation</button>' +
          '</form>' +
          '<div class="space-y-1.5 max-h-32 overflow-y-auto">' +
            st.donations.map(function (d) {
              return '<div class="text-xs p-2 rounded-lg bg-slate-50 flex justify-between"><span>' + esc(d.donor) + '</span><strong>₹' + esc(d.amount) + '</strong></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">' +
        // Jobs & Education
        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">💼 Jobs & Education Opportunities</h3>' +
          '<div class="space-y-2.5">' +
            st.jobs.map(function (j) {
              return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">' +
                '<div><h4 class="font-bold text-slate-900">' + esc(j.title) + '</h4><p class="text-slate-600">' + esc(j.org) + ' • ' + esc(j.city) + '</p></div>' +
                '<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-semibold">' + esc(j.type) + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +

        // Help / FAQ & Changelog
        '<div class="ksi-card p-5 space-y-3">' +
          '<h3 class="text-base font-bold text-[#881337]">❓ Help, FAQ & Changelog</h3>' +
          '<div class="text-xs text-slate-600 space-y-1.5">' +
            '<p><strong>Q: How do I get a KSI-ID?</strong> — Add your profile in Directory; KSI-ID is auto-assigned.</p>' +
            '<p><strong>Q: How is Aadhaar handled?</strong> — Only masked last-4 digits (XXXX-XXXX-1234) are stored for family linking.</p>' +
            '<p><strong>Changelog v1.0.0:</strong> Initial release with Directory, Matrimonial Privacy, Family Tree, Connectors, Leaders & Admin Control Center.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    document.getElementById('ex-donate-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var amt = parseInt(document.getElementById('ex-don-amt').value, 10);
      var utr = document.getElementById('ex-don-utr').value.trim();
      if (!amt || !utr) return;
      st.donations.unshift({ id: 'DN-' + Date.now(), donor: st.currentUserId, amount: amt, purpose: 'Samaj Fund', date: new Date().toISOString().slice(0, 10), utr: utr });
      window.KsiStore.addLog('DONATION', 'Recorded ₹' + amt + ' (UTR: ' + utr + ')');
      window.KsiStore.persist();
      window.KsiToast.show('Thank you for your ₹' + amt + ' contribution!', 'success');
      render();
    });
  }

  function toggleRsvp(evId) {
    var st = window.KsiStore.get();
    var ev = st.events.find(function (x) { return x.id === evId; });
    if (!ev) return;
    var idx = ev.rsvps.indexOf(st.currentUserId);
    if (idx === -1) ev.rsvps.push(st.currentUserId);
    else ev.rsvps.splice(idx, 1);
    window.KsiStore.persist();
    render();
  }

  return { render: render, toggleRsvp: toggleRsvp };
})();
