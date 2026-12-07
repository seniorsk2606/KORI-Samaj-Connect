
const LS='kori_v2';
let state=JSON.parse(localStorage.getItem(LS)||'null')||null;
function seed(){
 return {premium:false,dnd:'OFF',members:[
  {id:1001,name:'Aarav Kori',age:27,gender:'Male',education:'B.Tech CS',occupation:'Software Engineer',city:'Arang',district:'Raipur',state:'Chhattisgarh',tahsil:'Arang',gram:'Arang',pincode:'493441',mobile:'9876543210',address:'Arang, Raipur',father:'Ramesh Kori',mother:'Sunita Kori',verified:true,premium:true},
  {id:1002,name:'Priya Verma',age:24,gender:'Female',education:'MBA',occupation:'HR Executive',city:'Bhilai',district:'Durg',state:'Chhattisgarh',tahsil:'Bhilai',gram:'Bhilai',pincode:'490006',mobile:'9876543211',address:'Bhilai, Durg',father:'Suresh Verma',mother:'Geeta Verma',verified:true,premium:false},
  {id:1003,name:'Neha Shakya',age:26,gender:'Female',education:'M.Sc',occupation:'Teacher',city:'Morar',district:'Gwalior',state:'Madhya Pradesh',tahsil:'Morar',gram:'Morar',pincode:'474006',mobile:'9876543212',address:'Morar, Gwalior',father:'Mohan Shakya',mother:'Rekha Shakya',verified:true,premium:false},
  {id:1004,name:'Pooja Kori',age:23,gender:'Female',education:'MBA Finance',occupation:'Accountant',city:'Bhilai',district:'Durg',state:'Chhattisgarh',tahsil:'Bhilai',gram:'Bhilai',pincode:'490006',mobile:'9876543213',address:'Bhilai, Durg',father:'Anil Kori',mother:'Meena Kori',verified:true,premium:true},
 ],news:[{title:'Samajik Milan Samaroh',body:'Is mahine samaj ka milan samaroh Raipur me hoga. Sabhi parivar sader aamantrit hain.'},{title:'Daily Suvichar',body:'Mehnat aur imandari hamari pehchan hai, aur ekta hamari taqat.'}],adhyaksh:[{name:'Shri Rameshwar Kori',role:'Rashtriya Adhyaksh',place:'New Delhi'},{name:'Shri Suresh Mahor',role:'Pradesh Adhyaksh - Chhattisgarh',place:'Raipur'}],oneLiners:[{text:'27 saal, B.Tech, Software Engineer, Raipur - Sushil, sanskari jeevansathi ki talash hai.',name:'Aarav Kori'}],connects:[],shortlist:[],tree:{1001:[{rel:'Father',name:'Ramesh Kori'}]},selected:new Set()};
}
if(!state) state=seed();
function save(){let s={...state,selected:[...state.selected]};localStorage.setItem(LS,JSON.stringify(s));}
function toast(m){let t=document.getElementById('toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2500)}
function ksi(m){return 'KSI-'+m.id}
function showModal(html){document.getElementById('modalContent').innerHTML=html;document.getElementById('modal').classList.remove('hidden')}
document.getElementById('modalClose').onclick=()=>document.getElementById('modal').classList.add('hidden');
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));document.getElementById('tab-'+b.dataset.tab).classList.add('active');renderAll()});
document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>document.querySelector(`[data-tab="${b.dataset.goto}"]`).click());
function fillLocationSelects(){
 let states=[...new Set(state.members.map(m=>m.state))];let opts=(arr)=>arr.map(x=>`<option>${x}</option>`).join('');
 document.getElementById('fState').innerHTML='<option value="">State Chunein</option>'+opts(states);
 document.getElementById('mState').innerHTML='<option value="">All States</option>'+opts(states);
 document.getElementById('dState').innerHTML='<option value="">All States</option>'+opts(states);
}
function renderHome(){
 document.getElementById('statMembers').textContent=state.members.length;
 document.getElementById('statMatches').textContent=state.members.length;
 document.getElementById('statStates').textContent=new Set(state.members.map(m=>m.state)).size;
 document.getElementById('shortCount').textContent=state.shortlist.length;
 document.getElementById('adminMode').textContent=state.premium?'Premium (₹199)':'Free';
 document.getElementById('premiumBtn').textContent=state.premium?'👑 Premium Active':'👑 Premium: ₹199/Month';
 document.getElementById('newsList').innerHTML=state.news.map((n,i)=>`<div style="border-bottom:1px solid #eee;padding:8px 0"><b>${n.title}</b><p>${n.body}</p><button class="btn small danger" onclick="delNews(${i})">Delete</button></div>`).join('')||'Koi news nahi';
 document.getElementById('adhyakshList').innerHTML=state.adhyaksh.map((a,i)=>`<div class="member-card"><div class="avatar">👑</div><b>${a.name}</b><p>${a.role}<br>${a.place}</p><button class="btn small danger" onclick="delAdhyaksh(${i})">Delete</button></div>`).join('');
 document.getElementById('treeMember').innerHTML=state.members.map(m=>`<option value="${m.id}">${m.name} (${ksi(m)})</option>`).join('');
}
function memberCard(m){
 let hidden=!state.premium;
 return `<div class="member-card"><div style="display:flex;gap:10px"><div class="avatar">${m.gender==='Female'?'👩':'👨'}</div><div><b>${m.name}</b><div class="muted">${ksi(m)} • ${m.age} yrs • ${m.gender}</div><span class="badge">✓ Verified</span> ${m.premium?'<span class="badge premium">Premium</span>':''}</div></div><p>${m.education} • ${m.occupation}<br>${m.city}, ${m.district}, ${m.state} - ${m.pincode}<br>Mobile: ${hidden?'🔒 Premium me dikhega':m.mobile}<br>Address: ${hidden?'🔒 Premium me dikhega':m.address}</p><div class="row"><button class="btn small primary" onclick="viewBio(${m.id})">View Biodata</button><button class="btn small" onclick="toggleShort(${m.id})">${state.shortlist.includes(m.id)?'❤️ Shortlisted':'🤍 Shortlist'}</button><button class="btn small gold" onclick="sendConnect(${m.id})">Connect</button><button class="btn small danger" onclick="delMember(${m.id})">Delete</button></div></div>`;
}
function renderMatches(){
 let q=(document.getElementById('mSearch').value||'').toLowerCase();let g=document.getElementById('mGender').value;let min=+document.getElementById('mMinAge').value||0;let max=+document.getElementById('mMaxAge').value||99;let st=document.getElementById('mState').value;
 let list=state.members.filter(m=>(g==='All'||m.gender===g)&&m.age>=min&&m.age<=max&&(!st||m.state===st)&&(!q||(m.name+' '+m.city+' '+m.education+' '+m.occupation+' '+ksi(m)).toLowerCase().includes(q)));
 document.getElementById('matchesGrid').innerHTML=list.map(memberCard).join('')||'<p class="muted">Koi match nahi mila.</p>';
 document.getElementById('oneLiners').innerHTML=state.oneLiners.map((o,i)=>`<div class="card">💬 <b>${o.name}:</b> ${o.text} <button class="btn small danger" onclick="delOne(${i})">Delete</button></div>`).join('');
}
function renderDirectory(){
 let q=(document.getElementById('dSearch').value||'').toLowerCase();let pin=document.getElementById('dPin').value;let st=document.getElementById('dState').value;
 let list=state.members.filter(m=>(!q||(m.name+' '+m.mobile+' '+ksi(m)).toLowerCase().includes(q))&&(!pin||m.pincode===pin)&&(!st||m.state===st));
 document.getElementById('dirCount').textContent=`Total: ${list.length} members dikh rahe hain`;
 document.getElementById('directoryList').innerHTML=list.map(m=>`<div class="card"><label><input type="checkbox" ${state.selected.has(m.id)?'checked':''} onchange="toggleSel(${m.id})"> ${m.name} — ${ksi(m)} — ${m.city}, ${m.state} — ${m.mobile}</label><div class="row"><button class="btn small primary" onclick="viewBio(${m.id})">View</button><button class="btn small" onclick="viewTree(${m.id})">Tree</button><button class="btn small" onclick="editMember(${m.id})">Edit</button><button class="btn small danger" onclick="delMember(${m.id})">Delete</button></div></div>`).join('');
}
function renderTree(){
 let id=+document.getElementById('treeMember').value;let rels=state.tree[id]||[];
 document.getElementById('treeView').innerHTML=`<div class="tree-node"><b>👤 ${state.members.find(m=>m.id===id)?.name||''}</b><br>Main Member</div>`+rels.map((r,i)=>`<div class="tree-node">${r.rel}: <b>${r.name}</b> <button onclick="delTree(${id},${i})">✕</button></div>`).join('')||'<p class="muted">Koi rishtedar add nahi hai.</p>';
}
function renderConnect(){
 document.getElementById('connectList').innerHTML=state.connects.map((c,i)=>`<div class="card"><b>${c.from} → ${c.toName}</b><p>${c.msg||'Namaste, rishta hetu sampark karna chahta/chahti hoon.'}</p><span>${c.status}</span> <div class="row"><button class="btn small primary" onclick="respondConnect(${i},'Accepted')">Accept</button><button class="btn small danger" onclick="respondConnect(${i},'Declined')">Decline</button></div></div>`).join('')||'Koi connect request nahi hai.';
}
function renderAll(){fillLocationSelects();renderHome();renderMatches();renderDirectory();renderTree();renderConnect();save();}
window.viewBio=function(id){let m=state.members.find(x=>x.id===id);let h=!state.premium;showModal(`<h2>${m.name} — Biodata</h2><p><b>${ksi(m)}</b> • ${m.age} yrs • ${m.gender}<br>Education: ${m.education}<br>Job: ${m.occupation}<br>City: ${m.city}, ${m.district}, ${m.state} - ${m.pincode}<br>Father: ${m.father}<br>Mother: ${m.mother}<br>Mobile: ${h?'🔒 Premium Only (₹199/Month me unlock)':m.mobile}<br>Address: ${h?'🔒 Premium Only':m.address}</p><div class="row"><button class="btn primary" onclick="sendConnect(${id})">Send Connect Request</button><button class="btn gold" onclick="upgrade()">Unlock Premium ₹199</button></div>`)}
window.toggleShort=function(id){let i=state.shortlist.indexOf(id);if(i>=0)state.shortlist.splice(i,1);else state.shortlist.push(id);renderAll();toast('Shortlist updated')};
window.sendConnect=function(id){if(state.dnd==='ON')return toast('DND ON hai');let m=state.members.find(x=>x.id===id);state.connects.push({from:'Aap',toName:m.name,msg:'',status:'Pending'});renderAll();toast('Connect request bheji gayi')};
window.delMember=function(id){if(!confirm('Delete karein?'))return;state.members=state.members.filter(m=>m.id!==id);renderAll();toast('Member deleted')};
window.delNews=function(i){state.news.splice(i,1);renderAll()};
window.delAdhyaksh=function(i){state.adhyaksh.splice(i,1);renderAll()};
window.delOne=function(i){state.oneLiners.splice(i,1);renderAll()};
window.toggleSel=function(id){if(state.selected.has(id))state.selected.delete(id);else state.selected.add(id);save()};
window.respondConnect=function(i,s){state.connects[i].status=s;renderAll();toast(s)};
window.viewTree=function(id){document.querySelector('[data-tab="tree"]').click();document.getElementById('treeMember').value=id;renderTree()};
window.editMember=function(id){let m=state.members.find(x=>x.id===id);let name=prompt('Naam',m.name);if(name)m.name=name;renderAll()};
window.delTree=function(id,i){state.tree[id].splice(i,1);renderAll()};
window.upgrade=function(){state.premium=true;renderAll();toast('Premium Activated — ₹199/Month')};
document.getElementById('pinSearchBtn').onclick=()=>{let pin=document.getElementById('pinInput').value;let list=state.members.filter(m=>m.pincode===pin);document.getElementById('pinResult').textContent=list.length?`${list.map(m=>m.name+' - '+m.city).join(', ')} mile (${list.length})`:'Is PIN par koi member nahi mila.'};
document.getElementById('pinClear').onclick=()=>{document.getElementById('pinInput').value='';document.getElementById('pinResult').textContent=''};
document.getElementById('locationSearchBtn').onclick=()=>{let st=document.getElementById('fState').value;let list=state.members.filter(m=>!st||m.state===st);document.getElementById('locationResult').textContent=list.length?`${list.length} members mile: ${list.map(m=>m.name).join(', ')}`:'Koi member nahi mila.'};
document.getElementById('fState').onchange=()=>{let st=document.getElementById('fState').value;let ds=[...new Set(state.members.filter(m=>m.state===st).map(m=>m.district))];document.getElementById('fDistrict').innerHTML='<option>District</option>'+ds.map(d=>`<option>${d}</option>`).join('');let cs=[...new Set(state.members.filter(m=>m.state===st).map(m=>m.city))];document.getElementById('fCity').innerHTML='<option>City</option>'+cs.map(d=>`<option>${d}</option>`).join('')};
document.getElementById('mFilterBtn').onclick=renderMatches;document.getElementById('mResetBtn').onclick=()=>{['mSearch','mMinAge','mMaxAge'].forEach(i=>document.getElementById(i).value='');document.getElementById('mGender').value='All';renderMatches()};
document.getElementById('dFilterBtn').onclick=renderDirectory;
document.getElementById('addNewsBtn').onclick=()=>{showModal(`<h3>News Add Karein</h3><input id="nTitle" placeholder="Title"><textarea id="nBody" placeholder="News likhein"></textarea><button class="btn primary" onclick="saveNews()">Save News</button>`)};window.saveNews=function(){state.news.unshift({title:document.getElementById('nTitle').value||'News',body:document.getElementById('nBody').value});document.getElementById('modal').classList.add('hidden');renderAll();toast('News saved')};
document.getElementById('postOneLinerBtn').onclick=()=>{showModal(`<h3>One Liner / Partner ki Talash</h3><input id="oName" placeholder="Aapka Naam"><textarea id="oText" placeholder="e.g. 27 saal, B.Tech, Software Engineer, Raipur - Sushil jeevansathi ki talash hai."></textarea><button class="btn gold" onclick="saveOne()">Post Karein</button>`)};window.saveOne=function(){state.oneLiners.unshift({name:document.getElementById('oName').value||'Member',text:document.getElementById('oText').value});document.getElementById('modal').classList.add('hidden');renderAll()};
document.getElementById('uploadBiodataBtn').onclick=()=>{showModal(`<h3>Upload Biodata & Register</h3><p class="muted">WhatsApp biodata paste karein — Auto-Fill khud bhar dega.</p><textarea id="bioPaste" placeholder="Naam: ... Age: ... Mobile: ... Education: ... City: ..."></textarea><button class="btn outline" onclick="autoFill()">📋 Read Biodata & Auto-Fill</button><hr><input id="fName" placeholder="Full Name *"><input id="fAge" type="number" placeholder="Age"><select id="fGender"><option>Male</option><option>Female</option></select><input id="fMobile" placeholder="Mobile"><input id="fEdu" placeholder="Education"><input id="fJob" placeholder="Occupation / Job"><input id="fCity" placeholder="City"><input id="fDist" placeholder="District"><input id="fState2" placeholder="State"><input id="fPin" placeholder="PIN Code"><input id="fFather" placeholder="Father Name"><input id="fMother" placeholder="Mother Name"><button class="btn primary" onclick="saveMember()">✅ Save to Matches & Directory</button>`)};window.autoFill=function(){let t=document.getElementById('bioPaste').value;let get=(re)=>{let m=t.match(re);return m?m[1].trim():''};document.getElementById('fName').value=get(/Naam[:\s]*([^\n,]+)/i)||get(/Name[:\s]*([^\n,]+)/i);document.getElementById('fAge').value=get(/Age[:\s]*(\d+)/i);document.getElementById('fMobile').value=get(/(?:Mobile|Phone)[:\s]*([0-9+ ]+)/i);document.getElementById('fEdu').value=get(/Education[:\s]*([^\n]+)/i);document.getElementById('fCity').value=get(/City[:\s]*([^\n,]+)/i);document.getElementById('fState2').value=get(/State[:\s]*([^\n,]+)/i);toast('Auto-Fill ho gaya — check karke Save karein')};window.saveMember=function(){let name=document.getElementById('fName').value;if(!name)return toast('Naam zaroori hai');let nm={id:1000+state.members.length+1+Math.floor(Math.random()*100),name,age:+document.getElementById('fAge').value||25,gender:document.getElementById('fGender').value,mobile:document.getElementById('fMobile').value||'',education:document.getElementById('fEdu').value||'',occupation:document.getElementById('fJob').value||'',city:document.getElementById('fCity').value||'',district:document.getElementById('fDist').value||'',state:document.getElementById('fState2').value||'Chhattisgarh',tahsil:'',gram:'',pincode:document.getElementById('fPin').value||'',address:'',father:document.getElementById('fFather').value||'',mother:document.getElementById('fMother').value||'',verified:true,premium:false};state.members.unshift(nm);document.getElementById('modal').classList.add('hidden');renderAll();toast('Biodata saved! Matches & Directory me aa gaya')};
document.getElementById('addMemberBtn').onclick=()=>document.getElementById('uploadBiodataBtn').click();
document.getElementById('addContactBtn').onclick=()=>{let n=prompt('Contact Naam');if(n){state.members.unshift({id:2000+state.members.length,name:n,age:30,gender:'Male',education:'',occupation:'',city:'',district:'',state:'Chhattisgarh',tahsil:'',gram:'',pincode:'',mobile:'',address:'',father:'',mother:'',verified:false,premium:false});renderAll();toast('Contact added')}};
document.getElementById('exportBtn').onclick=()=>{let csv='Name,KSI-ID,Age,Gender,City,State,Mobile,Education\n'+state.members.map(m=>`${m.name},KSI-${m.id},${m.age},${m.gender},${m.city},${m.state},${m.mobile},${m.education}`).join('\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='kori-samaj-directory.csv';a.click();toast('CSV Export ho gaya')};
document.getElementById('importFile').onchange=(e)=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{r.result.split('\n').slice(1).forEach((line,i)=>{let c=line.split(',');if(c[0])state.members.push({id:3000+i,name:c[0].trim(),age:+c[2]||25,gender:c[3]||'Male',city:c[4]||'',state:c[5]||'',mobile:c[6]||'',education:c[7]||'',occupation:'',district:'',tahsil:'',gram:'',pincode:'',address:'',father:'',mother:'',verified:false,premium:false})});renderAll();toast('CSV Import ho gaya')};r.readAsText(f)};
document.getElementById('selectAllBtn').onclick=()=>{state.members.forEach(m=>state.selected.add(m.id));renderAll()};
document.getElementById('deleteSelectedBtn').onclick=()=>{state.members=state.members.filter(m=>!state.selected.has(m.id));state.selected.clear();renderAll();toast('Selected deleted')};
document.getElementById('hideSelectedBtn').onclick=()=>{state.members=state.members.filter(m=>!state.selected.has(m.id));state.selected.clear();renderAll();toast('Selected hidden')};
document.getElementById('shortlistBtn').onclick=()=>{let list=state.members.filter(m=>state.shortlist.includes(m.id));showModal(`<h3>❤️ Shortlisted</h3>${list.map(memberCard).join('')||'Koi shortlist nahi'}`)};
document.querySelectorAll('[data-rel]').forEach(b=>b.onclick=()=>{let id=+document.getElementById('treeMember').value;let n=prompt(b.dataset.rel+' ka Naam');if(!n)return;if(!state.tree[id])state.tree[id]=[];state.tree[id].push({rel:b.dataset.rel,name:n});renderAll();toast(b.dataset.rel+' added')});
document.getElementById('treeMember').onchange=renderTree;
document.getElementById('dndSelect').onchange=(e)=>{state.dnd=e.target.value;save();toast('DND '+state.dnd)};
document.getElementById('premiumBtn').onclick=()=>document.querySelector('[data-tab="admin"]').click();
document.getElementById('adminBtn').onclick=()=>document.querySelector('[data-tab="admin"]').click();
document.getElementById('upgradeBtn').onclick=()=>{state.premium=true;renderAll();toast('Premium Activated ₹199')};
document.getElementById('downgradeBtn').onclick=()=>{state.premium=false;renderAll();toast('Back to Free')};
document.getElementById('resetBtn').onclick=()=>{if(confirm('Demo data reset karein?')){localStorage.removeItem(LS);location.reload()}};
document.getElementById('aAddBtn').onclick=()=>{let n=document.getElementById('aName').value;if(!n)return toast('Naam likhein');state.adhyaksh.push({name:n,role:document.getElementById('aRole').value,place:document.getElementById('aPlace').value});renderAll();toast('Adhyaksh added')};
renderAll();
