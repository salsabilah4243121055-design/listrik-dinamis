const cv=$('#cv'),c=cv.getContext('2d'),T=30,VW=360,VH=270,SZ=22,keys={l:0,r:0,j:0};
let L,G,P,PG={},cam=0,idx=0,score=0,lives=3,rings=0,tot=0,cp,run=0,LID=0,tick=0,fin=0,SX=[],armed={},cool=0,ang=0,scr='menu',sky,face=1,PT=[],PU=[],EN=[],sh=0;
function build(d){const g=Array.from({length:9},()=>Array(d.w).fill('.'));
 for(let x=0;x<d.w;x++)g[8][x]='#';
 d.gaps.forEach(([a,n])=>{for(let k=0;k<n;k++)g[8][a+k]='.'});
 d.sp.forEach(x=>g[7][x]='^');
 d.pl.forEach(([a,n,r])=>{for(let k=0;k<n;k++){g[r][a+k]='#';g[r-1][a+k]='o'}});
 d.gaps.forEach(([a,n])=>{for(let k=0;k<n;k++)if(g[6][a+k]=='.')g[6][a+k]='o'});
 d.sp.forEach(x=>{if(g[5][x]=='.')g[5][x]='o'});
 'MKS'.split('').forEach((ch,k)=>g[7][d.st[k]]=ch);g[7][d.xt]='E';return g}
const sol=(q,r)=>q<0||q>=L.w||(r>=0&&r<9&&G[r][q]=='#');
function hit(){const x0=Math.floor(P.x/T),x1=Math.floor((P.x+SZ-1)/T),y0=Math.floor(P.y/T),y1=Math.floor((P.y+SZ-1)/T);for(let r=y0;r<=y1;r++)for(let q=x0;q<=x1;q++)if(sol(q,r))return[q,r];return 0}
function show(id){scr=id;document.querySelectorAll('.scr').forEach(e=>e.classList.toggle('on',e.id==id));if(id!='game')stop()}
function stop(){run=0;LID++}
function resume(){if(scr=='game'&&!fin&&!run)go()}
function respawn(){P={x:cp.x,y:8*T-SZ,vx:0,vy:0,on:1,co:0,jb:0,dj:1};armed={}}
function start(i){idx=i;L=LV[i];G=build(L);tot=0;G.forEach(r=>r.forEach(ch=>{if(ch=='o')tot++}));rings=0;score=0;lives=3;fin=0;
 PG=Object.assign({},S.lv[i]&&S.lv[i].p);SX=[];G.forEach((r,y)=>r.forEach((ch,x)=>{if('MKSE'.includes(ch))SX.push({ch,k:ch.toLowerCase(),x:x*T,y:y*T})}));
 cp={x:T+4};['m','k','s'].forEach(k=>{if(PG[k])cp={x:SX.find(a=>a.k==k).x+4}});mkEn();PT=[];PU=[];respawn();mis();show('game');go()}
function die(){sh=10;sfx.no();lives--;if(lives<=0){lives=3;score=Math.max(0,score-500);toast('Nyawa habis, kembali ke checkpoint (−500)')}respawn()}
function done(k,st,b){PG[k]=st;score+=1000+(b||0);S.lv[idx]=Object.assign(S.lv[idx]||{},{p:PG});save();cp={x:SX.find(a=>a.k==k).x+4};mis();toast('Stasiun selesai! +'+(1000+(b||0)));closeModal()}
function mis(){$('#mis').innerHTML=[['m','📘 Materi'],['k','📝 Kuis'],['s','🧪 Simulasi']].map(([k,t])=>`<span class="${PG[k]?'ok':''}">${PG[k]?'✔':'○'} ${t}</span>`).join('')+`<span class="${PG.m&&PG.k&&PG.s?'ok':''}">🏁 Pintu</span>`}
function finish(){stop();fin=1;const st=PG.k||2,l=S.lv[idx]=S.lv[idx]||{};l.done=1;l.stars=Math.max(l.stars||0,st);l.best=Math.max(l.best||0,score);S.xp+=score;save();try{if(window.parent!==window)window.parent.postMessage({type:'electro-platformer-finish',score:score,level:idx+1},window.location.origin)}catch(e){}sfx.win();confetti();
 modal(`<div class="center"><div class="big">🏁</div><h2>Level selesai!</h2><div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><p>Skor: <b>${score}</b><br>Cincin: ${rings} dari ${tot}</p>${idx<3?'<button class="btn" id="nl">Level berikutnya ▶</button>':'<p>Kamu menamatkan semua level. Hebat!</p>'}<button class="btn ghost" id="rk2">📊 Lihat rekap nilai</button><button class="btn ghost" id="bm2">Peta level</button></div>`,1);
 $('#rk2').onclick=()=>{closeModal();rekap()};
 if($('#nl'))$('#nl').onclick=()=>{closeModal();start(idx+1)};$('#bm2').onclick=()=>{closeModal();levels()}}
function step(){tick++;const ax=keys.r-keys.l;if(ax)P.vx+=ax*.5;else P.vx*=.8;P.vx=Math.max(-3.2,Math.min(3.2,P.vx));
 P.co=P.on?6:P.co-1;P.jb--;if(P.jb>0&&P.co>0){P.vy=-9.8;P.jb=0;P.co=0;beep(440,.08,'square')}else if(P.jb>0&&P.dj>0&&!P.on){P.vy=-8.6;P.dj=0;P.jb=0;burst(P.x+11,P.y+SZ,'#fff',8);beep(620,.08,'square')}
 P.vy=Math.min(P.vy+.5,11);
 P.x+=P.vx;let h=hit();if(h){P.x=P.vx>0?h[0]*T-SZ:(h[0]+1)*T;P.vx=0}
 P.y+=P.vy;P.on=0;h=hit();if(h){if(P.vy>0){P.y=h[1]*T-SZ;P.on=1}else P.y=(h[1]+1)*T;P.vy=0}
 if(P.on)P.dj=1;ang+=Math.abs(P.vx)*.22;if(P.vx)face=P.vx>0?1:-1;if(P.y>VH+40)return die();
 if(upd())return;const cx=P.x+SZ/2,cy=P.y+SZ/2,x0=Math.floor(P.x/T)-1,y0=Math.floor(P.y/T)-1;
 for(let r=Math.max(0,y0);r<=Math.min(8,y0+3);r++)for(let q=Math.max(0,x0);q<=Math.min(L.w-1,x0+3);q++){const ch=G[r][q];
  if(ch=='o'&&Math.hypot(cx-(q*T+15),cy-(r*T+15))<19){G[r][q]='.';rings++;score+=100;burst(q*T+15,r*T+15,'#ffd23f',6);pop(q*T,r*T,'+100');beep(900+rings%5*60,.07)}
  else if(ch=='^'&&P.x+SZ-5>q*T+6&&P.x+5<q*T+T-6&&P.y+SZ>r*T+12)return die()}
 for(const s of SX){const n=Math.abs(cx-(s.x+15))<22&&Math.abs(cy-(s.y+15))<70;if(!n){armed[s.k]=1;continue}
  if(s.ch=='E'){if(PG.m&&PG.k&&PG.s)return finish();if(tick>cool){cool=tick+120;toast('Selesaikan 📘 📝 🧪 dulu untuk membuka pintu')}continue}
  if(PG[s.k]||armed[s.k]===0)continue;const need={k:'m',s:'k'}[s.k];
  if(need&&!PG[need]){if(tick>cool){cool=tick+120;toast('Selesaikan stasiun sebelumnya dulu')}continue}
  armed[s.k]=0;stop();({m:materi,k:kuis,s:simu})[s.k]();return}}
const burst=(x,y,col,n)=>{for(let i=0;i<n;i++)PT.push({x,y,vx:(Math.random()-.5)*5,vy:-Math.random()*4,l:25+Math.random()*15,c:col})},pop=(x,y,t)=>PU.push({x,y,t,l:40});
function mkEn(){EN=[];const bad=x=>SX.some(a=>Math.abs(a.x/T-x)<3);for(let x=7;x<L.w-4;x++){if(EN.length&&x*T-EN[EN.length-1].x1<T*4)continue;let ok=!bad(x);for(let k=-2;k<=2;k++)if(G[8][x+k]!='#'||G[7][x+k]!='.')ok=0;if(ok)EN.push({x:x*T+4,y:8*T-24,d:-1,x0:(x-2)*T,x1:(x+3)*T-24,a:1})}}
function upd(){for(const e of EN){if(!e.a)continue;e.x+=e.d*.9;if(e.x<e.x0||e.x>e.x1)e.d*=-1;
 if(P.x+SZ-4>e.x&&P.x+4<e.x+24&&P.y+SZ>e.y&&P.y<e.y+24){if(P.vy>0&&P.y+SZ-e.y<16){e.a=0;P.vy=-7.5;P.jb=0;P.dj=1;score+=200;burst(e.x+12,e.y+12,'#ffd23f',14);pop(e.x,e.y,'+200');beep(760,.1,'square')}else{burst(P.x+11,P.y+11,'#ff6b6b',14);die();return 1}}}
 PT.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.l--});PT=PT.filter(p=>p.l>0);PU.forEach(p=>{p.y-=.8;p.l--});PU=PU.filter(p=>p.l>0);if(sh>0)sh--}
function man(bx,fy,f,ph,air){const s=air?.9:Math.sin(ph),k=air?-.7:-s;c.save();c.translate(bx,fy);c.scale(f*.82,.82);c.lineCap='round';
 const lm=(y0,a,l,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,y0);c.lineTo(Math.sin(a)*l,y0+Math.cos(a)*l);c.stroke()};
 lm(-12,k*.9,13,'#24408f',5);lm(-23,s*.9-(air?2:0),11,'#e8b88a',4);
 c.fillStyle='#d71f1f';c.beginPath();c.roundRect(-6,-26,12,15,4);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.moveTo(1,-24);c.lineTo(-3,-18);c.lineTo(0,-18);c.lineTo(-1,-13);c.lineTo(3,-20);c.lineTo(0,-20);c.fill();
 lm(-12,s*.9,13,'#1b2f6b',5);lm(-23,k*.9-(air?1.6:0),11,'#ffcf9f',4);
 c.fillStyle='#ffcf9f';c.beginPath();c.arc(1,-32,6.5,0,7);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(1,-33,7,Math.PI,0);c.fill();c.fillRect(-7,-34,17,3);c.fillStyle='#12303a';c.fillRect(4,-32,2,3);c.restore()}
function brick(x,y){c.fillStyle='#d8431c';c.fillRect(x,y,T,T);c.fillStyle='#f06a3a';c.fillRect(x,y,T,3);c.fillRect(x,y,3,T);c.fillStyle='#8f2a10';c.fillRect(x,y+T-3,T,3);c.fillRect(x+T-3,y,3,T);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x+6,y+T/2-1,T-12,2)}
function draw(){c.save();if(sh>0)c.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh);cam=Math.max(0,Math.min(L.w*T-VW,P.x+SZ/2-VW/2));
 if(!sky){sky=c.createLinearGradient(0,0,0,VH);sky.addColorStop(0,'#6cc0ee');sky.addColorStop(1,'#cdeefb')}
 c.fillStyle=sky;c.fillRect(0,0,VW,VH);c.fillStyle='rgba(255,255,255,.6)';
 for(let k=0;k<5;k++){const x=((k*150-cam*.3)%750+750)%750-80;c.beginPath();c.ellipse(x,40+k%2*40,34,12,0,0,7);c.ellipse(x+22,34+k%2*40,22,10,0,0,7);c.fill()}
 c.fillStyle='#a9dfa4';c.beginPath();c.moveTo(0,VH);for(let x=0;x<=VW;x+=10)c.lineTo(x,205+Math.sin((x+cam*.5)/48)*16);c.lineTo(VW,VH);c.fill();
 const a=Math.floor(cam/T),b=a+Math.ceil(VW/T)+1;
 for(let r=0;r<9;r++)for(let q=a;q<=Math.min(b,L.w-1);q++){const ch=G[r][q],x=q*T-cam,y=r*T;
  if(ch=='#')brick(x,y);
  else if(ch=='^'){c.fillStyle='#ff9b2f';c.strokeStyle='#8f2a10';c.lineWidth=2;c.beginPath();c.moveTo(x+3,y+T);c.lineTo(x+T/2,y+6);c.lineTo(x+T-3,y+T);c.closePath();c.fill();c.stroke();c.fillStyle='#ffe066';c.fillRect(x+T/2-2,y+4,4,5)}
  else if(ch=='o'){c.strokeStyle='#ffc400';c.lineWidth=3;c.beginPath();c.ellipse(x+15,y+15+Math.sin(tick/12+q)*2,5,9,0,0,7);c.stroke();c.strokeStyle='#fff3a0';c.lineWidth=1;c.beginPath();c.ellipse(x+15,y+15+Math.sin(tick/12+q)*2,3,7,0,0,7);c.stroke()}
  else if(ch=='E'){const ok=PG.m&&PG.k&&PG.s;c.fillStyle=ok?'#2fbf5b':'#8a96a3';c.fillRect(x+2,y-6,T-4,T+6);c.strokeStyle='#14404a';c.lineWidth=2;c.strokeRect(x+2,y-6,T-4,T+6);c.font='18px sans-serif';c.textAlign='center';c.fillText(ok?'🏁':'🔒',x+15,y+16)}
  else if('MKS'.includes(ch)){const k=ch.toLowerCase(),d=PG[k];c.fillStyle=d?'#2fbf5b':'#17707a';c.fillRect(x+1,y+1,T-2,T-2);c.strokeStyle='#ffd23f';c.lineWidth=2;c.strokeRect(x+1,y+1,T-2,T-2);c.font='17px sans-serif';c.textAlign='center';c.fillText(d?'✅':{M:'📘',K:'📝',S:'🧪'}[ch],x+15,y+21);
   if(!d){const bob=Math.sin(tick/10)*3;c.fillStyle='#2fbf5b';c.strokeStyle='#14602d';c.lineWidth=2;c.beginPath();c.moveTo(x+9,y-26+bob);c.lineTo(x+21,y-26+bob);c.lineTo(x+21,y-14+bob);c.lineTo(x+27,y-14+bob);c.lineTo(x+15,y-3+bob);c.lineTo(x+3,y-14+bob);c.lineTo(x+9,y-14+bob);c.closePath();c.fill();c.stroke()}}}
 for(const e of EN)if(e.a){const p=1+Math.sin(tick/5)*.1;c.save();c.translate(e.x-cam+12,e.y+12);c.scale(p,p);c.fillStyle='#ffe066';c.strokeStyle='#b8860b';c.lineWidth=2;c.beginPath();for(let i=0;i<16;i++){const r=i%2?7:13,a=i*Math.PI/8+tick/20;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();c.stroke();c.fillStyle='#12303a';c.fillRect(-6,-3,4,5);c.fillRect(2,-3,4,5);c.restore()}
 man(P.x+SZ/2-cam,P.y+SZ+1,face,ang,!P.on);
 PT.forEach(p=>{c.fillStyle=p.c;c.fillRect(p.x-cam,p.y,3,3)});c.font='bold 12px sans-serif';c.textAlign='center';c.lineWidth=3;PU.forEach(p=>{c.strokeStyle='#12303a';c.strokeText(p.t,p.x-cam+15,p.y);c.fillStyle='#fff';c.fillText(p.t,p.x-cam+15,p.y)});c.restore()}
function hud(){$('#lv').textContent=lives;$('#sc2').textContent=String(score).padStart(7,'0');const f=tot?Math.round(rings/tot*7):0;$('#rs').innerHTML=Array.from({length:7},(_,k)=>`<i class="${k<f?'f':''}"></i>`).join('')}
function go(){const my=++LID;run=1;let last=performance.now(),acc=0;const f=t=>{if(my!==LID||!run)return;requestAnimationFrame(f);acc+=Math.min(50,t-last);last=t;while(acc>=16.67&&my===LID&&run){step();acc-=16.67}draw();hud()};requestAnimationFrame(f)}
function levels(){show('levels');$('#ll').innerHTML=LV.map((l,i)=>{const open=i==0||(S.lv[i-1]&&S.lv[i-1].done),s=(S.lv[i]&&S.lv[i].stars)||0;return `<button class="lvb ${open?'':'lock'}" data-i="${i}"><span class="ic">${open?l.ic:'🔒'}</span><span><b>Level ${i+1}: ${l.n}</b><br><small class="stars">${'★'.repeat(s)}${'☆'.repeat(3-s)}</small>${S.lv[i]&&S.lv[i].best?` <small>Skor ${S.lv[i].best}</small>`:''}</span></button>`}).join('');
 document.querySelectorAll('.lvb').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(b.classList.contains('lock'))toast('Selesaikan level sebelumnya dulu');else start(i)})}
function bind(id,k){const e=$(id),on=ev=>{ev.preventDefault();keys[k]=1;if(k=='j')P&&(P.jb=7)},off=ev=>{ev.preventDefault();keys[k]=0};['pointerdown'].forEach(n=>e.addEventListener(n,on));['pointerup','pointerleave','pointercancel'].forEach(n=>e.addEventListener(n,off));e.oncontextmenu=ev=>ev.preventDefault()}
bind('#bl','l');bind('#br','r');bind('#bj','j');
addEventListener('keydown',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j'}[e.key];if(m&&scr=='game'){e.preventDefault();if(!keys[m]&&m=='j'&&P)P.jb=7;keys[m]=1}});
addEventListener('keyup',e=>{const m={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j'}[e.key];if(m)keys[m]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run){stop();modal('<div class="center"><h2>Jeda</h2><button class="btn" id="rm">▶ Lanjutkan</button></div>');$('#rm').onclick=closeModal}});
$('#play').onclick=levels;$('#bm').onclick=()=>show('menu');$('#bk').onclick=levels;
$('#how').onclick=()=>modal('<div class="hd">Cara bermain</div><div class="body"><p>◀ ▶ menggerakkan si pelari, ▲ melompat — tekan ▲ lagi di udara untuk lompat ganda (keyboard: panah atau A/D/W/Spasi).</p><p>Injak ⚡ percikan listrik dari atas untuk mengalahkannya (+200). Jika tersentuh dari samping, kamu kehilangan nyawa.</p><p>Kumpulkan cincin 💛 (+100), hindari duri dan jangan jatuh ke jurang.</p><p>Sentuh stasiun 📘 Materi, 📝 Kuis, dan 🧪 Simulasi berurutan. Setelah ketiganya selesai, masuk ke pintu 🏁.</p><p>Tips: putar HP ke mode landscape agar layar lebih luas.</p></div>');
$('#ps').onclick=()=>{stop();modal('<div class="center"><h2>Jeda</h2><button class="btn" id="a">▶ Lanjutkan</button><button class="btn alt" id="b">↻ Ulangi level</button><button class="btn ghost" id="d">Peta level</button><button class="btn ghost" id="s">'+(S.mute?'🔇 Suara mati':'🔊 Suara nyala')+'</button></div>',1);$('#a').onclick=()=>{fin=0;closeModal()};$('#b').onclick=()=>{closeModal();start(idx)};$('#d').onclick=()=>{closeModal();levels()};$('#s').onclick=e=>{S.mute=!S.mute;save();e.target.textContent=S.mute?'🔇 Suara mati':'🔊 Suara nyala'}};
