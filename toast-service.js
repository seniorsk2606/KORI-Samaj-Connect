window.KsiToast = (function () {
  function show(message, type) {
    type = type || 'info';
    var root = document.getElementById('toast-root');
    if (!root) return;
    var colors = {
      success: 'bg-[#059669] text-white',
      error: 'bg-[#E11D48] text-white',
      warning: 'bg-[#FACC15] text-slate-900',
      info: 'bg-slate-900 text-white'
    };
    var el = document.createElement('div');
    el.className = (colors[type] || colors.info) + ' px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center justify-between gap-3 transition-all';
    el.innerHTML = '<span>' + escapeHtml(message) + '</span><button type="button" class="opacity-80 hover:opacity-100 font-bold">&times;</button>';
    el.querySelector('button').addEventListener('click', function () { el.remove(); });
    root.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 3800);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function openModal(html) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    root.innerHTML = '<div id="ksi-modal-backdrop" class="fixed inset-0 z-[60] bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">' +
      '<div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 relative border border-rose-100">' +
      html + '</div></div>';
    var bd = document.getElementById('ksi-modal-backdrop');
    if (bd) {
      bd.addEventListener('click', function (e) {
        if (e.target === bd) closeModal();
      });
    }
  }

  function closeModal() {
    var root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  return { show: show, openModal: openModal, closeModal: closeModal, escapeHtml: escapeHtml };
})();
