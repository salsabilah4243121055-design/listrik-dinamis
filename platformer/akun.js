const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const rowOf=(d,i)=>{const l=(d.lv&&d.lv[i])||{},p=l.p||{};return{m:!!p.m,q:l.q==null?null:l.q,s:!!p.s,st:l.stars||0,best:l.best||0,t:l.t||0,done:!!l.done}};
const avgOf=d=>Math.round(LV.reduce((a,_,i)=>a+(rowOf(d,i).q||0),0)/LV.length);
const doneOf=d=>LV.filter((_,i)=>rowOf(d,i).done).length;
const tick_=b=>b?'✔':'–';
function csv(rows,fn){const t='\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=fn;document.body.append(a);a.click();a.remove()}
const csvRows=(u)=>LV.map((l,i)=>{const r=rowOf(u.d||{},i);return[u.name,u.kelas,'Level '+(i+1)+': '+l.n,r.m?'Ya':'Belum',r.q==null?'':r.q,r.s?'Ya':'Belum',r.st,r.best,r.t,r.done?'Selesai':'Belum']});
const CSVH=['Nama','Kelas','Level','Materi','Nilai kuis (0-100)','Simulasi','Bintang','Skor terbaik','Percobaan kuis','Status'];
function rekapTable(d){return `<div class="tw"><table class="rk"><tr><th>Level</th><th>Materi</th><th>Kuis</th><th>Simulasi</th><th>★</th><th>Skor</th><th>Status</th></tr>${LV.map((l,i)=>{const r=rowOf(d,i);return `<tr><td class="l">${i+1}. ${l.n}</td><td>${tick_(r.m)}</td><td><b>${r.q==null?'–':r.q}</b>${r.t?`<small> (${r.t}×)</small>`:''}</td><td>${tick_(r.s)}</td><td class="stars">${r.st||'–'}</td><td>${r.best||'–'}</td><td>${r.done?'Selesai':'Belum'}</td></tr>`}).join('')}</table></div>`}
function rekap(){const u=U.users[U.cur];show('rekap');const d=u.d||{};
 $('#rk').innerHTML=`<button class="back" id="r1">◀ Menu</button><h2>Rekap nilai</h2><div class="card"><b>${esc(u.name)}</b> · Kelas ${esc(u.kelas||'-')}<div class="sum"><div>Nilai akhir<b>${avgOf(d)}</b></div><div>Level selesai<b>${doneOf(d)}/${LV.length}</b></div><div>Total XP<b>${d.xp||0}</b></div></div><small>Nilai kuis = persentase jawaban benar dari 6 soal (4 pilihan ganda + 2 hitungan). Nilai akhir = rata-rata nilai kuis terbaik dari 4 level.</small></div>${rekapTable(d)}<button class="btn" id="r2">⬇ Unduh CSV</button><button class="btn alt" id="r4">📤 Berkas untuk guru (.json)</button><button class="btn ghost" id="r3">🖨 Cetak</button>`;
 $('#r1').onclick=menuScr;$('#r2').onclick=()=>csv([CSVH,...csvRows(u)],'rekap-'+u.name.replace(/\s+/g,'_')+'.csv');$('#r3').onclick=()=>window.print();$('#r4').onclick=()=>dl(mine(u),'nilai-'+u.name.replace(/\s+/g,'_')+'.json','application/json')}
const GP=()=>localStorage.getItem('plpin')||GURU_PIN,KKM=()=>+localStorage.getItem('plkkm')||75;
const dl=(t,fn,ty)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:ty}));a.download=fn;document.body.append(a);a.click();a.remove()};
const mine=u=>JSON.stringify({pl:1,users:[{id:(u.name+'|'+(u.kelas||'')).toLowerCase(),name:u.name,kelas:u.kelas,d:u.d}]});
let gf={k:'',q:'',s:'nama'};
function guru(){show('guru');const all=Object.values(U.users),kls=[...new Set(all.map(u=>u.kelas||'-'))].sort(),kk=KKM(),A=u=>avgOf(u.d||{}),D=u=>doneOf(u.d||{});
 const us=all.filter(u=>(!gf.k||(u.kelas||'-')==gf.k)&&u.name.toLowerCase().includes(gf.q.toLowerCase())).sort((x,y)=>gf.s=='nilai'?A(y)-A(x):x.name.localeCompare(y.name));
 const av=us.length?Math.round(us.reduce((t,u)=>t+A(u),0)/us.length):0,fin=us.filter(u=>D(u)==LV.length).length,low=us.filter(u=>D(u)>0&&A(u)<kk).length;
 const la=LV.map((_,i)=>{const q=us.map(u=>rowOf(u.d||{},i).q).filter(x=>x!=null);return q.length?Math.round(q.reduce((t,x)=>t+x,0)/q.length):null});
 const cell=q=>q==null?'<td>–</td>':`<td class="${q>=kk?'ok':'lo'}">${q}</td>`;
 $('#gk').parentElement.innerHTML=`<div class="wrap wide" id="gk"><button class="back" id="g1">◀ Keluar</button><h2>👩‍🏫 Laman Guru</h2><p>Data siswa yang bermain di perangkat ini. Untuk menggabungkan data dari banyak HP, minta siswa mengunduh berkas dari menu <b>Rekap nilaiku</b>, lalu impor di sini.</p>
 <div class="gs"><div>Jumlah siswa<b>${us.length}</b></div><div>Rata-rata nilai<b>${av}</b></div><div>Tamat semua level<b>${fin}</b></div><div class="warn">Di bawah KKM (${kk})<b>${low}</b></div></div>
 <div class="bars"><b>Rata-rata kuis per level</b>${LV.map((l,i)=>`<div class="bar"><span>L${i+1} ${l.n}</span><span class="tr"><i class="${la[i]!=null&&la[i]<kk?'lo':''}" style="width:${la[i]||0}%"></i></span><b>${la[i]==null?'–':la[i]}</b></div>`).join('')}<small>Merah = rata-rata di bawah KKM. Level merah menandakan materi yang perlu diulas di kelas.</small></div>
 <div class="flt"><input id="fq" type="search" placeholder="Cari nama…" value="${esc(gf.q)}"><select id="fk"><option value="">Semua kelas</option>${kls.map(k=>`<option ${k==gf.k?'selected':''}>${esc(k)}</option>`).join('')}</select><select id="fs"><option value="nama">Urut nama</option><option value="nilai" ${gf.s=='nilai'?'selected':''}>Urut nilai tertinggi</option></select></div>
 ${us.length?`<div class="tw"><table class="rk"><tr><th>Nama</th><th>Kelas</th>${LV.map((_,i)=>`<th>L${i+1}</th>`).join('')}<th>Rata²</th><th>Selesai</th></tr>${us.map((u,n)=>`<tr class="cl" data-n="${n}"><td class="l">${esc(u.name)}</td><td>${esc(u.kelas||'-')}</td>${LV.map((_,i)=>cell(rowOf(u.d||{},i).q)).join('')}${cell(D(u)?A(u):null)}<td>${D(u)}/${LV.length}</td></tr>`).join('')}</table></div><small>Ketuk baris siswa untuk melihat rincian (materi, kuis, simulasi, bintang, skor). L1–L4 = nilai kuis terbaik.</small>`:'<div class="card">Belum ada data siswa.</div>'}
 <div class="gb"><button class="btn" id="g2">⬇ Unduh CSV</button><button class="btn alt" id="g5">⬆ Impor berkas siswa</button><button class="btn ghost" id="g3">🖨 Cetak</button><button class="btn ghost" id="g6">🔑 Ubah PIN</button><button class="btn ghost" id="g7">🎯 Ubah KKM (${kk})</button><button class="btn ghost" id="g4">🗑 Hapus semua data</button></div><input id="gi" type="file" accept=".json" multiple style="display:none"></div>`;
 const rf=()=>{gf.q=$('#fq').value;gf.k=$('#fk').value;gf.s=$('#fs').value;guru();const e=$('#fq');e.focus();e.setSelectionRange(99,99)};
 $('#fq').oninput=rf;$('#fk').onchange=rf;$('#fs').onchange=rf;
 document.querySelectorAll('tr.cl').forEach(r=>r.onclick=()=>{const u=us[+r.dataset.n];modal(`<div class="hd">${esc(u.name)} · ${esc(u.kelas||'-')}</div><div class="body"><div class="sum"><div>Nilai akhir<b>${A(u)}</b></div><div>Level selesai<b>${D(u)}/${LV.length}</b></div><div>Total XP<b>${(u.d||{}).xp||0}</b></div></div>${rekapTable(u.d||{})}</div>`)});
 $('#g1').onclick=loginScr;$('#g2').onclick=()=>csv([CSVH,...us.flatMap(csvRows)],'rekap-kelas.csv');$('#g3').onclick=()=>window.print();
 $('#g5').onclick=()=>$('#gi').click();
 $('#gi').onchange=e=>{let n=0,p=[...e.target.files].map(f=>f.text().then(t=>{try{const j=JSON.parse(t);(j.users||[]).forEach(x=>{if(!x.id||!x.name)return;const o=U.users[x.id];if(!o||D(x)+A(x)>=D(o)+A(o)){U.users[x.id]={name:x.name,kelas:x.kelas,d:x.d||{lv:{},xp:0}};n++}})}catch(_){}}));Promise.all(p).then(()=>{save();toast(n+' data siswa diimpor');guru()})};
 $('#g6').onclick=()=>{const p=prompt('PIN guru baru (min. 4 karakter)');if(p&&p.length>=4){localStorage.setItem('plpin',p);toast('PIN diubah')}};
 $('#g7').onclick=()=>{const k=parseInt(prompt('KKM (0-100)',kk));if(k>=0&&k<=100){localStorage.setItem('plkkm',k);guru()}};
 $('#g4').onclick=()=>{if(confirm('Hapus data SEMUA siswa di perangkat ini?')){U={users:{},cur:null};S={lv:{},xp:0};save();guru()}}}
function enter(id){U.cur=id;S=U.users[id].d=U.users[id].d||{lv:{},xp:0};save();menuScr()}
function menuScr(){show('menu');$('#hi').textContent='Halo, '+U.users[U.cur].name+'!'}
function loginScr(){U.cur=null;show('login');const us=Object.entries(U.users);$('#old').style.display=us.length?'block':'none';
 $('#ol').innerHTML=us.map(([id,u])=>`<button class="opt" data-id="${esc(id)}">👤 ${esc(u.name)} <small>· ${esc(u.kelas||'-')}</small></button>`).join('');
 document.querySelectorAll('#ol .opt').forEach(b=>b.onclick=()=>enter(b.dataset.id))}
$('#go').onclick=()=>{const n=$('#nm').value.trim(),k=$('#kl').value.trim();if(!n)return toast('Isi namamu dulu');const id=(n+'|'+k).toLowerCase();if(!U.users[id])U.users[id]={name:n,kelas:k,d:{lv:{},xp:0}};enter(id)};
$('#gr').onclick=()=>{const p=prompt('Masukkan PIN guru');if(p===null)return;p===GP()?guru():toast('PIN salah')};
$('#rkb').onclick=rekap;$('#rk3').onclick=rekap;$('#lo').onclick=loginScr;
(U.cur&&U.users[U.cur])?enter(U.cur):loginScr();
