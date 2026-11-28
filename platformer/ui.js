const $=s=>document.querySelector(s);
let U;try{U=JSON.parse(localStorage.getItem('sirkuit4'))}catch(e){}U=U||{users:{},cur:null};
let S={lv:{},xp:0};
const save=()=>{try{if(U.cur&&U.users[U.cur])U.users[U.cur].d=S;localStorage.setItem('sirkuit4',JSON.stringify(U))}catch(e){}};
let AC,TM,SR;
const beep=(f,d=.12,ty='sine')=>{if(S.mute)return;try{AC=AC||new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}};
const sfx={ok:()=>{beep(660);setTimeout(()=>beep(880),90);try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}},no:()=>beep(180,.25,'sawtooth'),win:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.2),i*110))};
function confetti(){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30';c.width=innerWidth;c.height=innerHeight;document.body.append(c);const x=c.getContext('2d'),P=Array.from({length:80},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*14,vy:Math.random()*-14-3,c:['#ffd23f','#2ec4b6','#ff6b6b','#fff'][Math.floor(Math.random()*4)]}));let n=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.4;x.fillStyle=p.c;x.fillRect(p.x,p.y,7,7)});if(++n<90)requestAnimationFrame(f);else c.remove()})()}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),2200)}
function modal(h,noX){const m=$('#modal');m.innerHTML=`<div class="pn">${noX?'':'<button class="x" id="mx" aria-label="Tutup">✕</button>'}${h}</div>`;m.classList.add('on');if(!noX)$('#mx').onclick=closeModal;m.scrollTop=0}
function closeModal(){const m=$('#modal');m.classList.remove('on');m.innerHTML='';clearTimeout(TM);cancelAnimationFrame(SR);resume()}

/* ===== MATERI ===== */
function materi(){const l=LV[idx];let p=0,pb=0,ans=0;
 const exh=e=>`<div class="note">${e.q}</div>${e.s.map((x,k)=>k<2?`<p>${x}</p>`:`<div class="eq sm">${x}</div>`).join('')}`,
  cite=()=>`<p class="cite">Rujukan: ${(l.rf||[]).map(r=>REF[r[0]].s+(r[1]?', '+r[1]:'')).join('; ')}.</p>`,
  q=t=>'https://www.youtube.com/results?search_query='+encodeURIComponent(t),
  pages=[
  ()=>`<h3>Konsep</h3><div class="note">❓ ${l.pem}</div>${l.konsep.map(k=>`<p>${k}</p>`).join('')}${cite()}<div class="pred"><b>Prediksi dulu</b><p>${l.pr[0]}</p>${l.pr[1].map((x,k)=>`<button class="opt pr" data-k="${k}">${x}</button>`).join('')}<div id="pf"></div></div>`,
  ()=>`<h3>Pendalaman (tingkat SMA)</h3>${l.dp.map(k=>`<p>${k}</p>`).join('')}${cite()}`,
  ()=>`<h3>Rumus</h3>${l.eq.map(e=>`<div class="eqb"><h4>${e.t}</h4><div class="eq">${e.f}</div><table class="kt">${e.k.map(r=>`<tr><td><i>${r[0]}</i></td><td>${r[1]}</td><td>${r[2]||''}</td></tr>`).join('')}</table></div>`).join('')}`,
  ()=>`<h3>Contoh soal</h3><h4>Contoh 1</h4>${exh(l.ex)}<h4>Contoh 2 (lebih menantang)</h4>${exh(l.ex2)}`,
  ()=>`<h3>Miskonsepsi &amp; penerapan</h3><h4>⚠️ Kesalahan yang sering terjadi</h4>${l.mk.map(k=>`<div class="note">${k}</div>`).join('')}<h4>🔧 Dalam kehidupan sehari-hari</h4>${l.ap.map(k=>`<p>• ${k}</p>`).join('')}`,
  ()=>{const vs=(l.yt||[]).map(v=>[v[0],'https://www.youtube.com/watch?v='+v[1]]).concat([['Video: '+l.n+' (Fisika SMA kelas 12)',q(l.n+' fisika SMA kelas 12 listrik arus searah')],['Video: Pembahasan soal '+l.n+' (Fisika SMA)',q('pembahasan soal '+l.n+' fisika SMA')]]),rs=(l.rf||[]).map(r=>[REF[r[0]],r[1]]),ln=(R,c)=>R.u?`<a class="src" href="${R.u}" target="_blank" rel="noopener">${R.f}</a>`:`<div class="src">${R.f}${c?' <small>('+c+')</small>':''}</div>`;
   return `<h3>Sumber relevan</h3><h4>🧪 Simulasi</h4>${SRC.map(s=>`<a class="src" href="${s[1]}" target="_blank" rel="noopener">🔗 ${s[0]}</a>`).join('')}<h4>▶️ Video pembelajaran Fisika SMA (YouTube)</h4>${vs.map(s=>`<a class="src yt" href="${s[1]}" target="_blank" rel="noopener">▶ ${s[0]}</a>`).join('')}<h4>📚 Buku (terbitan ≤ 10 tahun)</h4>${rs.filter(r=>r[0].t=='b').map(r=>ln(r[0],r[1])).join('')}<h4>📄 Jurnal (terbitan ≤ 5 tahun)</h4>${rs.filter(r=>r[0].t=='j').map(r=>ln(r[0],r[1])).join('')}`}];
 const show=()=>{modal(`<div class="hd">📘 Materi · ${l.n}</div><div class="dots">${pages.map((_,k)=>`<i class="${k==p?'on':''}"></i>`).join('')}</div><div class="body">${pages[p]()}</div><div class="nv">${p?'<button class="btn ghost" id="pv">◀ Kembali</button>':''}<button class="btn" id="nx">${p==pages.length-1?'Selesai materi ✔':'Lanjut ▶'}</button></div>`);
  if(p==0){const bs=document.querySelectorAll('.pr');bs.forEach((b,k)=>b.onclick=()=>{if(ans)return;ans=1;const r=k==l.pr[2];if(r)pb=200;bs.forEach((x,j)=>{x.disabled=1;if(j==l.pr[2])x.classList.add('ok')});if(!r)b.classList.add('no');r?sfx.ok():sfx.no();$('#pf').innerHTML=`<div class="fb"><b>${r?'Tebakanmu benar! +200':'Hampir!'}</b> ${l.pr[3]}</div>`})}
  if($('#pv'))$('#pv').onclick=()=>{p--;show()};$('#nx').onclick=()=>{if(p<pages.length-1){p++;show()}else done('m',1,pb)}};
 show()}

/* ===== KUIS ===== */
const tx=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent};
function kuis(){const l=LV[idx],qs=shuf(l.qz).slice(0,4),nm=shuf(l.num).slice(0,2),NQ=6;let n=0,hp=3,ok=0,combo=0,bonus=0;
 const show=()=>{const num=n>=4,nq=num?nm[n-4]:null,q=num?null:qs[n],txt=num?nq[0]:q[0],o=num?[]:shuf([q[1],...q[2]]),dur=num?75:35;let fin=0;const t0=Date.now();
  modal(`<div class="hd">📝 Kuis · ${l.n}</div><div class="top"><b>Soal ${n+1}/${NQ}</b><span>${combo>1?'🔥×'+combo+' ':''}${'❤️'.repeat(hp)}</span></div><div class="tbar"><i id="tb" style="width:100%;transition:width ${dur}s linear"></i></div><div class="body"><h3>${txt}</h3>${num?`<input id="ni" type="number" inputmode="decimal" step="any" placeholder="Jawabanmu (${nq[2]})"><button class="btn" id="nb">Jawab</button>`:o.map(x=>`<button class="opt">${x}</button>`).join('')}<div id="fb"></div></div>`);
  setTimeout(()=>{const t=$('#tb');if(t)t.style.width='0%'},60);
  const end=(val,el)=>{if(fin)return;fin=1;clearTimeout(TM);const sec=(Date.now()-t0)/1000,tb=$('#tb');tb.style.transition='none';tb.style.width=Math.max(0,100-sec/dur*100)+'%';
   const r=val!=null&&(num?Math.abs(parseFloat(String(val).replace(',','.'))-nq[1])<=Math.max(.01,Math.abs(nq[1])*.01):val===tx(q[1]));
   if(!num)document.querySelectorAll('.opt').forEach(x=>{x.disabled=1;if(x.textContent===tx(q[1]))x.classList.add('ok')});else{$('#ni').disabled=1;$('#nb').style.display='none'}
   let msg;if(r){ok++;combo++;const b=(sec<8?50:0)+(combo>1?30:0);bonus+=b;sfx.ok();msg='Benar! +100'+(b?' dan bonus +'+b:'')}else{hp--;combo=0;sfx.no();if(el)el.classList.add('no');msg=val==null?'Waktu habis!':'Belum tepat.'}
   $('#fb').innerHTML=`<div class="fb"><b>${msg}</b><br>${num?nq[3]:q[3]}</div><button class="btn" id="qgo">${n==NQ-1||hp==0?'Lihat hasil':'Lanjut ▶'}</button>`;
   $('#qgo').onclick=()=>{if(n==NQ-1||hp==0)res();else{n++;show()}}};
  if(num){$('#nb').onclick=()=>{const v=$('#ni').value;if(v==='')return toast('Isi jawabanmu dulu');end(v)}}else document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>end(b.textContent,b));
  TM=setTimeout(()=>end(null),dur*1000)};
 const res=()=>{const pass=ok>=4,st=ok==6?3:ok==5?2:ok==4?1:0;
  const r0=S.lv[idx]=S.lv[idx]||{};r0.q=Math.max(r0.q||0,Math.round(ok/NQ*100));r0.t=(r0.t||0)+1;save();
  modal(`<div class="center"><div class="big">${pass?'🎉':'🪫'}</div><h2>${pass?'Kuis lulus!':'Baterai habis'}</h2><div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><p>${ok} dari ${NQ} benar.${bonus?' Bonus kecepatan dan kombo: +'+bonus+'.':''}${pass?'':' Perlu minimal 4 benar (maksimal 2 salah). Baca materi lagi lalu coba kembali.'}</p>${pass?'<button class="btn" id="a">Ambil hadiah ▶</button>':'<button class="btn" id="a">Coba lagi</button><button class="btn ghost" id="b">Kembali ke game</button>'}</div>`,pass);
  if(pass){sfx.win();confetti();$('#a').onclick=()=>done('k',st,ok*100+bonus)}else{$('#a').onclick=kuis;$('#b').onclick=closeModal}};
 show()}

/* ===== SIMULASI ===== */
const SIMS=[
{sl:[['Q','Muatan Q',1,60,1,12,'C'],['t','Waktu t',1,20,1,4,'s']],f:v=>{const I=v.Q/v.t;return{I,val:I,b:Math.min(1,I/6),rows:[['I = Q / t',I.toFixed(2)+' A']]}},tg:()=>({t:pick([1,2,3,4,6])}),tx:g=>`Atur Q dan t agar kuat arus tepat <b>${g.t} A</b>.`,tol:.01},
{sl:[['V','Tegangan V',1,12,1,6,'V'],['R','Hambatan R',1,20,1,3,'Ω']],f:v=>{const I=v.V/v.R;return{I,val:I,b:Math.min(1,I*v.V/36),rows:[['Arus I',I.toFixed(2)+' A'],['Daya P',(I*v.V).toFixed(1)+' W']]}},tg:()=>({t:pick([1,1.5,2,3,4])}),tx:g=>`Atur V dan R agar arus tepat <b>${g.t} A</b>.`,tol:.02},
{tog:['Seri','Paralel'],sl:[['a','R₁',1,12,1,2,'Ω'],['b','R₂',1,12,1,4,'Ω'],['c','R₃',1,12,1,6,'Ω']],f:v=>{const Rt=v.m?1/(1/v.a+1/v.b+1/v.c):v.a+v.b+v.c,I=12/Rt;return{I,val:Rt,b:Math.min(1,144/Rt/50),rows:[['R total',Rt.toFixed(2)+' Ω'],['Arus total (12 V)',I.toFixed(2)+' A']]}},tg:()=>pick([{m:1,t:2},{m:0,t:9},{m:1,t:1.5},{m:0,t:15}]),tx:g=>`Susun secara <b>${g.m?'paralel':'seri'}</b> agar R total = <b>${g.t} Ω</b>.`,tol:.02},
{sl:[['V','Tegangan V',1,24,1,12,'V'],['I','Arus I',.5,10,.5,2,'A']],f:v=>{const P=v.V*v.I;return{I:v.I,val:P,b:Math.min(1,P/120),rows:[['Daya P = V × I',P.toFixed(0)+' W'],['Energi 1 jam',P.toFixed(0)+' Wh']]}},tg:()=>({t:pick([24,36,60,100])}),tx:g=>`Atur V dan I agar daya tepat <b>${g.t} W</b>.`,tol:.5}];
function simu(){const d=SIMS[idx];let v={m:0},on=1,g=d.tg(),won=0,off=0,lt=0,o;d.sl.forEach(s=>v[s[0]]=s[5]);
 modal(`<div class="hd">🧪 Simulasi · ${LV[idx].n}</div><div class="body"><canvas id="sc" width="320" height="160"></canvas>${d.tog?`<div class="tabs" id="tg">${d.tog.map((x,k)=>`<button class="${k?'':'on'}">${x}</button>`).join('')}</div>`:''}${d.sl.map(s=>`<label class="sl">${s[1]} = <b id="o${s[0]}">${s[5]}</b> ${s[6]}</label><input type="range" data-k="${s[0]}" min="${s[2]}" max="${s[3]}" step="${s[4]}" value="${s[5]}">`).join('')}<button class="btn ghost" id="sw">Saklar: NYALA</button><div class="read" id="rd"></div><div class="note">🎯 <span id="ch">${d.tx(g)}</span></div><button class="btn" id="ck">Periksa jawaban</button></div>`);
 const c=$('#sc').getContext('2d'),pt=t=>{let q=(t%1)*740;if(q<260)return[30+q,25];q-=260;if(q<110)return[290,25+q];q-=110;if(q<260)return[290-q,135];q-=260;return[30,135-q]};
 const upd=()=>{o=d.f(v);$('#rd').innerHTML=o.rows.map(r=>`<div>${r[0]}<b>${r[1]}</b></div>`).join('')};upd();
 document.querySelectorAll('input[type=range]').forEach(i=>i.oninput=e=>{v[i.dataset.k]=+i.value;$('#o'+i.dataset.k).textContent=i.value;upd()});
 if(d.tog)document.querySelectorAll('#tg button').forEach((b,k)=>b.onclick=()=>{v.m=k;document.querySelectorAll('#tg button').forEach((x,j)=>x.classList.toggle('on',j==k));beep(500,.08);upd()});
 $('#sw').onclick=e=>{on=!on;e.target.textContent='Saklar: '+(on?'NYALA':'MATI');beep(on?700:300,.08)};
 const draw=ts=>{if(!$('#sc'))return;const I=on?o.I:0,b=on?o.b:0,dt=(ts-lt)/1000||0;lt=ts;off=(off+Math.min(I,6)*.05*dt)%1;c.clearRect(0,0,320,160);
  c.strokeStyle='#2ec4b6';c.lineWidth=3;c.strokeRect(30,25,260,110);c.fillStyle='#fff';c.fillRect(18,70,24,24);c.strokeStyle='#ffd23f';c.beginPath();c.moveTo(22,76);c.lineTo(38,76);c.moveTo(26,88);c.lineTo(34,88);c.stroke();
  c.fillStyle=`rgba(255,210,63,${.15+.85*b})`;c.shadowColor='#ffd23f';c.shadowBlur=30*b;c.beginPath();c.arc(290,80,15,0,7);c.fill();c.shadowBlur=0;
  c.fillStyle='#6fe3d8';for(let k=0;k<26;k++){const p=pt(off+k/26);c.beginPath();c.arc(p[0],p[1],3.2,0,7);c.fill()}SR=requestAnimationFrame(draw)};SR=requestAnimationFrame(draw);
 $('#ck').onclick=()=>{if(won)return done('s',1,300);if(on&&Math.abs(o.val-g.t)<d.tol&&(g.m===undefined||v.m===g.m)){won=1;sfx.win();confetti();$('#ck').textContent='Selesaikan simulasi ✔';$('#ch').innerHTML='<b>Tepat!</b> Misi simulasi berhasil.'}else{sfx.no();toast(on?'Belum tepat, coba atur lagi':'Nyalakan saklar dulu')}}}
