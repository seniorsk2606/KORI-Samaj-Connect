// Kori Samaj India - Connectors (CORRECTED)
// 1. Download .VCF Contacts button REMOVED from top header
// 2. Import VCF added INSIDE Bulk Member Import (green box area) with file upload
// Paste this whole file over your old connectors.js / home.js connectors part
window.KsiConnectors = (function () {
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

  function importVcfText(text) {
    var st = window.KsiStore.get();
    var blocks = String(text || '').split(/BEGIN:VCARD/i).slice(1);
    var added = 0;
    var plus2 = new Date(Date.now() + 2 * 60 * 60 * 1000);
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var sched = pad(plus2.getHours()) + ':' + pad(plus2.getMinutes()) + ' (' + plus2.toISOString().slice(0, 10) + ')';

    blocks.forEach(function (blk) {
      var fnMatch = /^FN[^:]*:(.+)$/im.exec(blk);
      var nMatch = /^N[^:]*:([^;\r\n]*);([^;\r\n]*)/im.exec(blk);
      var telMatch = /^TEL[^:]*:(.+)$/im.exec(blk);
      var adrMatch = /^ADR[^:]*:([^;\r\n]*;){3}([^;\r\n]*)/im.exec(blk);

      var name = fnMatch ? fnMatch[1].trim() : (nMatch ? (nMatch[2] + ' ' + nMatch[1]).trim() : '');
      var mob = telMatch ? telMatch[1].replace(/\D/g, '').slice(-10) : '';
      var city = (adrMatch && adrMatch[2]) ? adrMatch[2].trim() : '';

      if (name && mob.length === 10) {
        var newId = window.KsiStore.nextKsiId();
        st.members.unshift({
          id: newId, name: name, mobile: mob, gender: 'Male', dob: '1995-01-01',
          state: 'Uttar Pradesh', district: city, city: city, tahsil: city, gram: '', pin: '',
          education: '', profession: '', gotra: '', maritalStatus: 'Unmarried',
          photo: '', status: 'Verified', role: 'Free', createdAt: new Date().toISOString(),
          popular: 1, bio: '', blurPhoto: false
        });
        st.welcomeQueue.unshift({ id: newId, name: name, mobile: mob, scheduledFor: sched, status: 'Scheduled (+2 Hr)' });
        added++;
      }
    });

    if (added > 0) {
      window.KsiStore.addLog('IMPORT_VCF', 'Imported ' + added + ' contacts from .VCF & queued +2 Hr welcome');
      window.KsiStore.persist();
      window.KsiToast.show('Imported ' + added + ' contacts from .VCF', 'success');
      render();
    } else {
      window.KsiToast.show('No valid contacts (Name + 10-digit mobile) found in .VCF file', 'error');
    }
  }

  function render() {
    var el = document.getElementById('tab-connectors');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;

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

    var queueHtml = st.welcomeQueue.length === 0
      ? '<p class="text-xs text-slate-400">No pending +2 Hr welcome messages in queue.</p>'
      : '<div class="space-y-2">' + st.welcomeQueue.map(function (q) {
        return '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-between text-xs">' +
          '<span><strong>' + esc(q.name) + '</strong> (' + esc(q.id) + ')</span>' +
          '<span class="text-emerald-800 font-semibold">Scheduled: ' + esc(q.scheduledFor) + '</span>' +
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
              '<label class="ksi-btn-primary px-4 py-2 text-sm cursor-pointer inline-flex items-center gap-1.5">📁 Import .VCF<input id="cn-import-vcf" type="file" accept=".vcf,.vcard,text/vcard" class="hidden" /></label>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>' +

      '<div class="ksi-card p-5">' +
        '<h3 class="text-base font-bold text-[#881337] mb-2">⏱️ ' + esc(t('connectors_welcome_q')) + '</h3>' +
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
        reader.onload = function (ev) { importVcfText(ev.target.result); };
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
            photo: '', status: 'Verified', role: 'Free', createdAt: new Date().toISOString(),
            popular: 1, bio: '', blurPhoto: false
          });
          st.welcomeQueue.unshift({ id: newId, name: name, mobile: mob, scheduledFor: sched, status: 'Scheduled (+2 Hr)' });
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

  return { render: render, syncConnector: syncConnector, copyText: copyText };
})();
      try{
        var arr = JSON.parse(localStorage.getItem("ksi_members")||"[]");
        arr = toAdd.concat(arr);
        localStorage.setItem("ksi_members", JSON.stringify(arr));
      }catch(e){}
    }
    return { added: ok, skipped: skipped, total: list.length };
  }

  function handleVcfFile(file){
    var statusEl = document.getElementById("vcfImportStatus");
    var previewEl = document.getElementById("vcfPreview");
    if(!file) return;
    if(statusEl) statusEl.innerHTML = "File padhi ja rahi hai...";
    var reader = new FileReader();
    reader.onload = function(e){
      try{
        var contacts = parseVcf(e.target.result);
        if(!contacts.length){
          if(statusEl) statusEl.innerHTML = '<span style="color:#b91c1c">Is VCF me koi valid Name + 10-digit Mobile nahi mila. File check karke dobara try karein.</span>';
          return;
        }
        // Preview first 5
        if(previewEl){
          var html = '<div style="margin-top:10px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px;font-size:13px">'
            + '<b>'+contacts.length+' contacts mile.</b> Pehle 5 ka preview:<br>'
            + contacts.slice(0,5).map(function(c){ return esc(c.name)+' - '+esc(c.mobile)+(c.city?' - '+esc(c.city):''); }).join("<br>")
            + '</div><button id="vcfConfirmBtn" style="margin-top:10px;background:#059669;color:#fff;border:none;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer">Confirm & Import '+contacts.length+' Members</button>';
          previewEl.innerHTML = html;
          var btn = document.getElementById("vcfConfirmBtn");
          if(btn) btn.onclick = function(){
            var res = importVcfContacts(contacts, "VCF Import");
            if(statusEl) statusEl.innerHTML = '<span style="color:#047857"><b>Ho gaya!</b> '+res.added+' add hue, '+res.skipped+' pehle se the (duplicate skip).</span>';
            previewEl.innerHTML = "";
            var inp = document.getElementById("vcfFileInput");
            if(inp) inp.value = "";
            // Refresh directory / connectors if function exists
            if(window.KsiDirectory && window.KsiDirectory.render) window.KsiDirectory.render();
            if(window.renderDirectory) window.renderDirectory();
          };
        }
        if(statusEl) statusEl.innerHTML = "Preview ready hai - neeche Confirm dabayein.";
      }catch(err){
        if(statusEl) statusEl.innerHTML = '<span style="color:#b91c1c">File read nahi hui: '+esc(err.message)+'</span>';
      }
    };
    reader.readAsText(file);
  }

  // ---------- RENDER ----------
  // Call this where you earlier rendered Connectors. If your app already has its own
  // render function, copy ONLY the two marked blocks below into it.
  function renderConnectors(){
    var el = document.getElementById("connectorsPage") || document.getElementById("connectors");
    if(!el) return;

    // NOTE: TOP HEADER - NO Download .VCF button here anymore (removed as asked)
    var html = ''
    + '<div style="background:#fff;border-radius:16px;padding:16px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px">'
    +   '<div><div style="font-size:20px;font-weight:800;color:#7a0c2e">Community Connectors & Bulk Sync</div>'
    +   '<div style="font-size:13px;color:#666">WhatsApp Groups, Facebook Pages, Instagram & Bulk Member Import</div></div>'
    +   '<!-- Download .VCF REMOVED -->'
    + '</div>'

    // ... your existing WhatsApp / Facebook / Instagram cards stay as-is above this ...

    + '<div style="background:#fff;border-radius:16px;padding:16px;margin-bottom:14px">'
    +   '<div style="font-size:17px;font-weight:800;color:#7a0c2e;margin-bottom:10px">Bulk Member Import (Name, Mobile required)</div>'
    +   '<textarea id="bulkImportText" rows="4" style="width:100%;border:1px solid #ddd;border-radius:10px;padding:10px;font-size:13px" placeholder="Paste one per line: Name, 10-digit Mobile, City\nRamesh Kori, 9826109901, Jhansi\nAnita Kori, 9826109902, Bhopal"></textarea>'

    // ===== GREEN BOX AREA - IMPORT VCF HERE (NEW) =====
    +   '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px">'
    +     '<button id="bulkImportBtn" style="background:#059669;color:#fff;border:none;padding:11px 18px;border-radius:10px;font-weight:700;cursor:pointer">Bulk Import & Queue +2 Hr Welcome</button>'
    +     '<label for="vcfFileInput" style="background:#059669;color:#fff;padding:11px 18px;border-radius:10px;font-weight:700;cursor:pointer;display:inline-block">Import VCF</label>'
    +     '<input type="file" id="vcfFileInput" accept=".vcf,text/vcard,text/x-vcard,.txt" style="display:none" />'
    +     '<span style="font-size:12px;color:#666">.vcf file choose karein - contacts se import hoga</span>'
    +   '</div>'
    +   '<div id="vcfImportStatus" style="font-size:13px;margin-top:8px;color:#333"></div>'
    +   '<div id="vcfPreview"></div>'
    // ===== END GREEN BOX AREA =====

    + '</div>'
    + '<div style="background:#fff;border-radius:16px;padding:16px"><div style="font-weight:800;color:#7a0c2e">+2 Hr Welcome Queue</div><div style="font-size:13px;color:#666;margin-top:6px">No pending +2 Hr welcome messages in queue.</div></div>';

    el.innerHTML = html;

    // Wire up VCF input
    var inp = document.getElementById("vcfFileInput");
    if(inp) inp.onchange = function(){ if(inp.files && inp.files[0]) handleVcfFile(inp.files[0]); };

    // Wire up old Bulk text import (keep your old logic if you have it)
    var bulkBtn = document.getElementById("bulkImportBtn");
    if(bulkBtn) bulkBtn.onclick = function(){
      var ta = document.getElementById("bulkImportText");
      var st = document.getElementById("vcfImportStatus");
      var lines = (ta?ta.value:"").split("\n").map(function(l){return l.trim();}).filter(Boolean);
      var list = [];
      lines.forEach(function(l){
        var p = l.split(",");
        var m = (p[1]||"").replace(/\D/g,"").slice(-10);
        if(p[0] && m.length===10) list.push({name:p[0].trim(), mobile:m, city:(p[2]||"").trim(), email:""});
      });
      if(!list.length){ if(st) st.innerHTML = '<span style="color:#b91c1c">Koi valid line nahi mili. Format: Name, 10-digit Mobile, City</span>'; return; }
      var res = importVcfContacts(list, "Bulk Text Import");
      if(st) st.innerHTML = '<span style="color:#047857"><b>Ho gaya!</b> '+res.added+' add hue, '+res.skipped+' duplicate skip.</span>';
      if(ta) ta.value = "";
    };
  }

  // Expose
  window.KsiConnectors = { render: renderConnectors, parseVcf: parseVcf, handleVcfFile: handleVcfFile, importVcfContacts: importVcfContacts };

  // Auto-render if page container exists on load
  document.addEventListener("DOMContentLoaded", function(){ renderConnectors(); });
})();
