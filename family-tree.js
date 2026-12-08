window.KsiFamilyTree = (function () {
  var selectedMemberId = 'KSI-1001';

  function openForMember(id) {
    selectedMemberId = id;
    window.KsiApp.switchTab('family-tree');
  }

  function maskAadhaar(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length < 4) return '';
    return 'XXXX-XXXX-' + digits.slice(-4);
  }

  function hasCircularPath(links, startId, targetId) {
    var visited = {};
    var queue = [targetId];
    while (queue.length) {
      var curr = queue.shift();
      if (curr === startId) return true;
      if (visited[curr]) continue;
      visited[curr] = true;
      links.forEach(function (lk) {
        if (lk.fromId === curr) queue.push(lk.toId);
      });
    }
    return false;
  }

  function render() {
    var el = document.getElementById('tab-family-tree');
    if (!el) return;
    var st = window.KsiStore.get();
    var t = window.KsiAuth.t;
    var esc = window.KsiToast.escapeHtml;
    var members = st.members || [];
    var current = members.find(function (m) { return m.id === selectedMemberId; }) || members[0];
    if (current) selectedMemberId = current.id;

    var links = (st.treeLinks || []).filter(function (lk) {
      return lk.fromId === selectedMemberId || lk.toId === selectedMemberId;
    });

    var parents = links.filter(function (lk) {
      return lk.fromId === selectedMemberId && (lk.relation === 'Father' || lk.relation === 'Mother');
    });

    var others = links.filter(function (lk) {
      return !(lk.fromId === selectedMemberId && (lk.relation === 'Father' || lk.relation === 'Mother'));
    });

    var findName = function (id) {
      var m = members.find(function (x) { return x.id === id; });
      return m ? (m.name + ' (' + m.id + ')') : id;
    };

    var parentsHtml = parents.length === 0
      ? '<div class="p-4 rounded-xl bg-amber-50 border border-dashed border-amber-300 text-xs text-amber-900 text-center">' + esc(t('tree_no_parents')) + '</div>'
      : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + parents.map(function (lk) {
        return '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-2">' +
          '<div><span class="text-[10px] font-bold uppercase text-[#E11D48]">' + esc(lk.relation) + '</span>' +
          '<p class="text-sm font-bold text-slate-900">' + esc(findName(lk.toId)) + '</p>' +
          (lk.aadhaarMasked ? '<p class="text-[11px] text-slate-500">Aadhaar: ' + esc(lk.aadhaarMasked) + '</p>' : '') + '</div>' +
          '<button type="button" onclick="window.KsiFamilyTree.removeLink(\'' + esc(lk.id) + '\')" class="text-xs text-rose-700 hover:underline">Remove</button>' +
        '</div>';
      }).join('') + '</div>';

    var othersHtml = others.length === 0
      ? '<p class="text-xs text-slate-400">No spouse, children, or siblings linked yet.</p>'
      : '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + others.map(function (lk) {
        var relLabel = lk.fromId === selectedMemberId ? lk.relation : ('Linked as ' + lk.relation);
        var targetId = lk.fromId === selectedMemberId ? lk.toId : lk.fromId;
        return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">' +
          '<div><span class="text-[10px] font-bold uppercase text-slate-500">' + esc(relLabel) + '</span>' +
          '<p class="text-sm font-semibold text-slate-900 cursor-pointer hover:text-[#E11D48]" onclick="window.KsiFamilyTree.openForMember(\'' + esc(targetId) + '\')">' + esc(findName(targetId)) + '</p>' +
          (lk.aadhaarMasked ? '<p class="text-[11px] text-slate-500">Aadhaar: ' + esc(lk.aadhaarMasked) + '</p>' : '') + '</div>' +
          '<button type="button" onclick="window.KsiFamilyTree.removeLink(\'' + esc(lk.id) + '\')" class="text-xs text-rose-700 hover:underline">Remove</button>' +
        '</div>';
      }).join('') + '</div>';

    el.innerHTML = '<div class="space-y-5">' +
      '<div class="ksi-card p-5 flex flex-wrap items-center justify-between gap-3">' +
        '<div><h2 class="text-xl font-extrabold text-[#881337]">' + esc(t('tree_title')) + '</h2><p class="text-xs text-slate-500">Link parents, spouse, children & siblings safely</p></div>' +
        '<div class="flex items-center gap-2">' +
          '<label class="text-xs font-semibold text-slate-600">' + esc(t('tree_select_member')) + ':</label>' +
          '<select id="tree-member-select" class="px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold">' +
            members.map(function (m) { return '<option value="' + esc(m.id) + '"' + (m.id === selectedMemberId ? ' selected' : '') + '>' + esc(m.name + ' (' + m.id + ')') + '</option>'; }).join('') +
          '</select>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 lg:grid-cols-3 gap-5">' +
        '<div class="ksi-card p-5 lg:col-span-2 space-y-4">' +
          '<div class="text-center pb-3 border-b border-rose-100">' +
            '<span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Selected Profile</span>' +
            '<h3 class="text-lg font-extrabold text-[#881337]">' + esc(current ? current.name : '') + ' (' + esc(selectedMemberId) + ')</h3>' +
          '</div>' +
          '<div><h4 class="text-xs font-bold uppercase text-slate-500 mb-2">Parents</h4>' + parentsHtml + '</div>' +
          '<div><h4 class="text-xs font-bold uppercase text-slate-500 mb-2">Spouse / Children / Siblings</h4>' + othersHtml + '</div>' +
        '</div>' +

        '<div class="ksi-card p-5">' +
          '<h3 class="text-base font-bold text-[#881337] mb-3">+ ' + esc(t('tree_add_relative')) + '</h3>' +
          '<form id="tree-add-form" class="space-y-3">' +
            '<div><label class="block text-xs font-semibold mb-1">Relation *</label>' +
              '<select id="tr-relation" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm">' +
                '<option>Father</option><option>Mother</option><option>Spouse</option><option>Son</option><option>Daughter</option><option>Brother</option><option>Sister</option>' +
              '</select></div>' +
            '<div><label class="block text-xs font-semibold mb-1">Relative KSI-ID or 10-digit Mobile *</label>' +
              '<input id="tr-lookup" required placeholder="e.g. KSI-1003 or 9826101003" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
            '<div><label class="block text-xs font-semibold mb-1">' + esc(t('tree_aadhaar_label')) + '</label>' +
              '<input id="tr-aadhaar" maxlength="12" placeholder="12 digits (stored masked only)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" /></div>' +
            '<button type="submit" class="ksi-btn-primary w-full py-2.5 text-sm">Link Relative</button>' +
          '</form>' +
        '</div>' +
      '</div>' +

      '<div id="tree-leaders-slot"></div>' +
    '</div>';

    window.KsiLeaders.renderInto('tree-leaders-slot');

    document.getElementById('tree-member-select').addEventListener('change', function (e) {
      selectedMemberId = e.target.value;
      render();
    });

    document.getElementById('tree-add-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var rel = document.getElementById('tr-relation').value;
      var q = document.getElementById('tr-lookup').value.trim().toLowerCase();
      var aadhaar = maskAadhaar(document.getElementById('tr-aadhaar').value);
      var target = members.find(function (m) {
        return m.id.toLowerCase() === q || m.mobile === q;
      });
      if (!target) {
        window.KsiToast.show('No member found with that KSI-ID or Mobile', 'error');
        return;
      }
      if (target.id === selectedMemberId) {
        window.KsiToast.show('Cannot link a member to themselves', 'error');
        return;
      }
      var dup = st.treeLinks.some(function (lk) {
        return lk.fromId === selectedMemberId && lk.toId === target.id && lk.relation === rel;
      });
      if (dup) {
        window.KsiToast.show('This relative link already exists', 'warning');
        return;
      }
      if (hasCircularPath(st.treeLinks, selectedMemberId, target.id)) {
        window.KsiToast.show('Circular family link prevented!', 'error');
        return;
      }
      st.treeLinks.push({
        id: 'TR-' + Date.now(),
        fromId: selectedMemberId,
        toId: target.id,
        relation: rel,
        aadhaarMasked: aadhaar
      });
      window.KsiStore.addLog('TREE_LINK', 'Linked ' + target.id + ' as ' + rel + ' of ' + selectedMemberId);
      window.KsiStore.persist();
      window.KsiToast.show('Relative linked successfully', 'success');
      render();
    });
  }

  function removeLink(linkId) {
    var st = window.KsiStore.get();
    st.treeLinks = st.treeLinks.filter(function (lk) { return lk.id !== linkId; });
    window.KsiStore.addLog('TREE_UNLINK', 'Removed family link ' + linkId);
    window.KsiStore.persist();
    window.KsiToast.show('Link removed', 'info');
    render();
  }

  return { render: render, openForMember: openForMember, removeLink: removeLink };
})();
