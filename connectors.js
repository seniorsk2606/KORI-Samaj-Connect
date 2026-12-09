// Kori Samaj India - Connectors (CORRECTED)
// 1. Download .VCF Contacts button REMOVED from top header
// 2. Import VCF added INSIDE Bulk Member Import (green box area) with file upload
// Paste this whole file over your old connectors.js / home.js connectors part

(function(){
  "use strict";

  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

  // ---------- VCF PARSER ----------
  // Supports: FN, N, TEL (CELL/MOBILE/WORK), EMAIL, ORG, ADR, NOTE
  // Handles folded lines (line starting with space) and vCard 3.0 / 4.0
  function unfoldVcf(text){
    text = String(text||"").replace(/\r\n/g,"\n").replace(/\r/g,"\n");
    var lines = text.split("\n");
    var out = [];
    for(var i=0;i<lines.length;i++){
      var line = lines[i];
      if((line[0]===" "||line[0]==="\t") && out.length){
        out[out.length-1] += line.slice(1);
      } else {
        out.push(line);
      }
    }
    return out;
  }

  function parseVcf(text){
    var lines = unfoldVcf(text);
    var contacts = [];
    var cur = null;
    function pushCur(){
      if(cur){
        var name = (cur.name||"").trim();
        var mobile = (cur.mobile||"").replace(/\D/g,"");
        // Indian mobile: keep last 10 digits
        if(mobile.length>10) mobile = mobile.slice(-10);
        if(name && mobile && mobile.length===10){
          contacts.push({ name: name, mobile: mobile, city: (cur.city||"").trim(), email: (cur.email||"").trim() });
        }
      }
      cur = null;
    }
    for(var i=0;i<lines.length;i++){
      var line = lines[i].trim();
      if(!line) continue;
      var up = line.toUpperCase();
      if(up==="BEGIN:VCARD"){ cur = { name:"", mobile:"", city:"", email:"" }; continue; }
      if(up==="END:VCARD"){ pushCur(); continue; }
      if(!cur) continue;
      var colon = line.indexOf(":");
      if(colon<0) continue;
      var keyPart = line.slice(0, colon);
      var value = line.slice(colon+1).trim();
      var key = keyPart.split(";")[0].toUpperCase();
      if(key==="FN"){ cur.name = value; }
      else if(key==="N" && !cur.name){
        // N: Last;First;Middle
        var parts = value.split(";");
        cur.name = [parts[1]||"", parts[0]||"", parts[2]||""].join(" ").replace(/\s+/g," ").trim();
      }
      else if(key==="TEL"){
        if(!cur.mobile) cur.mobile = value;
      }
      else if(key==="EMAIL"){ if(!cur.email) cur.email = value; }
      else if(key==="ADR"){
        // ADR: PO;Ext;Street;City;State;PIN;Country
        var ap = value.split(";");
        if(!cur.city && ap[3]) cur.city = ap[3];
      }
      else if(key==="ORG"){ /* ignore */ }
    }
    return contacts;
  }

  // ---------- IMPORT HANDLER ----------
  function importVcfContacts(list, sourceLabel){
    var ok = 0, skipped = 0;
    var existing = {};
    try{
      var all = JSON.parse(localStorage.getItem("ksi_members")||"[]");
      all.forEach(function(m){ if(m.mobile) existing[String(m.mobile).replace(/\D/g,"").slice(-10)] = 1; });
    }catch(e){}
    var toAdd = [];
    list.forEach(function(c){
      if(existing[c.mobile]){ skipped++; return; }
      existing[c.mobile] = 1;
      toAdd.push({ id: "KSI" + Date.now().toString().slice(-6) + Math.floor(Math.random()*90+10), name: c.name, mobile: c.mobile, city: c.city||"", email: c.email||"", role: "Free Member", status: "Active", photo: "", createdAt: new Date().toISOString(), source: sourceLabel||"VCF Import" });
      ok++;
    });
    if(toAdd.length){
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
