
/* ---------- içerik (icerik.js) ---------- */
const CON=window.HAMAMCAN_ICERIK||{bolgeler:[]};
const tpl=s=>String(s).replace(/\{ad\}/g,nm());
const W=CON.bolgeler.map(b=>({name:b.ad,topic:b.konu,c:b.renk,intro:b.giris,done:b.bitis||'',icon:b.ikon||'',lv:(b.bolumler&&b.bolumler.length?b.bolumler:[{tipler:[]},{tipler:[]},{tipler:[]}]),fixed:b.sabitSorular||[]}));
const NL=w=>W[w].lv.length;
const MAXSTARS=()=>W.reduce((a,w)=>a+w.lv.length*3,0);
const LINES=CON.replikler||{};
const QUIP=()=>(LINES.soruArasi||['“Hadi {ad}!”']).map(tpl);
const OOPS=()=>(LINES.yanlis||['“Şöyle düşünelim:”']);
const PRAISE=()=>(LINES.dogru||['Harika!']).map(tpl);
const STORY=()=>((CON.hikaye||{}).giris||[]).map(([h,p,m])=>[tpl(h),tpl(p),m]);
const ENDING=()=>((CON.hikaye||{}).bitis||[]).map(([h,p,m])=>[tpl(h),tpl(p),m]);
const ACCS=CON.aksesuarlar||[['','Sade',0]];

/* ---------- arka plan kayıtları (yalnızca bu cihazda) ---------- */
const KK='hamamcan_kayit_v1',KT='hamamcan_sure_v1',MAXC=20000,MAXO=3000;
let K={v:1,c:[],o:[],ev:[],pin:''};
try{const t=JSON.parse(localStorage.getItem(KK)||'null');if(t&&Array.isArray(t.c))K=Object.assign(K,t)}catch(e){}
let GUN={};try{GUN=JSON.parse(localStorage.getItem(KT)||'{}')||{}}catch(e){}
let kayitHata=false;
const saveK=()=>{if(K.c.length>MAXC)K.c=K.c.slice(-MAXC);if(K.o.length>MAXO)K.o=K.o.slice(-MAXO);try{localStorage.setItem(KK,JSON.stringify(K));kayitHata=false}catch(e){kayitHata=true}};
const saveT=()=>{try{localStorage.setItem(KT,JSON.stringify(GUN))}catch(e){}};
const dkey=t=>{const d=new Date(t);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const plain=h=>String(h||'').replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,' $1/$2').replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<br\s*\/?>|<\/span>/g,' ').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
const rightStr=q=>q.input?F(q.ans):plain((q.opts.find(o=>o.ok)||{}).h);
function event(t){K.ev.push({t:Date.now(),e:t});if(K.ev.length>200)K.ev=K.ev.slice(-200);saveK()}
let persistAsked=false;
function logAns(q,ok,given,ms){
 const r={t:Date.now(),w:P.w,l:P.l,k:q.k||'Diğer',tp:q.tip||'',ok:ok?1:0,ms:Math.min(ms,600000),y:q.input?1:0};
 if(!ok){r.q=plain(q.text).slice(0,160);r.v=given;r.d=rightStr(q)}
 K.c.push(r);const o=K.o.find(x=>x.id===P.sid);if(o){o.son=Date.now();o.n++;o.d+=ok?1:0}saveK();
 if(!persistAsked){persistAsked=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}}
function sesStart(){P.sid=Date.now();K.o.push({id:P.sid,w:P.w,l:P.l,bas:P.sid,son:P.sid,n:0,d:0,yildiz:0,puan:0,durum:'oynuyor'});saveK()}
function sesEnd(durum,yildiz=0,puan=0){const o=K.o.find(x=>x.id===P.sid);if(!o||o.durum!=='oynuyor')return;Object.assign(o,{son:Date.now(),durum,yildiz,puan});saveK()}
/* günlük süre: uygulama açık ve son 90 sn içinde dokunulmuşsa 15 sn'de bir sayılır */
let lastAct=Date.now();['pointerdown','keydown'].forEach(e=>addEventListener(e,()=>{lastAct=Date.now()},{passive:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<90000&&!$('#veli').classList.contains('on')){const k=dkey(Date.now());GUN[k]=(GUN[k]||0)+15;saveT()}},15000);

/* ---------- ekranlar ---------- */
const scr=id=>{document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0)};
const sk=(w,l)=>`${w}-${l}`;
const wOpen=w=>S.unlockAll||w===0||(S.stars[sk(w-1,1)]||0)>0;
const lOpen=(w,l)=>wOpen(w)&&(S.unlockAll||l===1||(S.stars[sk(w,l-1)]||0)>0);
const wDone=w=>W[w].lv.every((_,i)=>(S.stars[sk(w,i+1)]||0)>0);

function home(){$('#heroBig').innerHTML=hc('happy');$('#hello').textContent=`Merhaba ${S.name||'Demir'}! ★ ${totalStars()} yıldız`+(rozet()?` · ${rozet()} rozet`:'');$('#hOdul').innerHTML=mesajSerit()+odulBanner();const hm=document.getElementById('hMsj');if(hm)hm.onclick=()=>{GV._okunan=0;mesajKontrol()};setTimeout(mesajKontrol,400);$('#bInst').hidden=!DP;scr('home')}

let ST={list:[],i:0,done:null};
function story(list,done){if(!list.length)return done();ST={list,i:0,done};drawStory();scr('story')}
function drawStory(){const[h,p,m]=ST.list[ST.i];$('#stChr').innerHTML=hc(m);$('#stH').innerHTML=h;$('#stP').innerHTML=p;$('#stDots').innerHTML=ST.list.map((_,i)=>`<i class="${i===ST.i?'on':''}"></i>`).join('');$('#stNext').textContent=ST.i===ST.list.length-1?'Haydi başlayalım!':'İleri'}
$('#stNext').onclick=()=>{snd('ok');if(ST.i<ST.list.length-1){ST.i++;drawStory()}else ST.done()};

function compass(){const n=W.length;let s='';for(let i=0;i<n;i++){const a0=i/n*2*Math.PI-Math.PI/2,a1=(i+1)/n*2*Math.PI-Math.PI/2,r=48,c=55;s+=`<path d="M${c},${c}L${(c+r*Math.cos(a0)).toFixed(1)},${(c+r*Math.sin(a0)).toFixed(1)}A${r},${r} 0 0 1 ${(c+r*Math.cos(a1)).toFixed(1)},${(c+r*Math.sin(a1)).toFixed(1)}Z" fill="${wDone(i)?W[i].c:'#e6edf2'}" stroke="#fff" stroke-width="3"/>`}
 return `<svg viewBox="0 0 110 110" width="110" height="110"><circle cx="55" cy="55" r="53" fill="#fff" stroke="#c99400" stroke-width="4"/>${s}<path d="M55 18 L62 55 L55 92 L48 55Z" fill="#1d2b4f"/><path d="M55 18 L62 55 L48 55Z" fill="#e8474b"/><circle cx="55" cy="55" r="6" fill="#ffc83d" stroke="#1d2b4f" stroke-width="2"/></svg>`}
function map(){odulKontrol();const ts=totalStars(),pieces=W.filter((_,i)=>wDone(i)).length;$('#mStars').textContent=ts;$('#mMax').textContent=MAXSTARS();$('#mScore').textContent=F(S.score)+' puan';$('#compass').innerHTML=compass();
 $('#mInfo').textContent=pieces===W.length?'Pusula tamamlandı! Şimdi 3 yıldız avı!':`${pieces} / ${W.length} parça bulundu. Bir bölgenin bütün bölümlerini geçince parça senin!`;
 $('#ward').innerHTML=ACCS.map(([k,l,need])=>`<button data-acc="${k}" class="${S.acc===k?'on':''}" ${ts<need?'disabled':''}>${l}${ts<need?` (${need}★)`:''}</button>`).join('');
 $('#worlds').innerHTML=W.map((w,i)=>{const op=wOpen(i);return `<div class="world ${op?'':'lock'}" style="--c:${w.c}">${wDone(i)?'<span class="piece">Parça ✓</span>':''}<div class="wico">${w.icon}</div><div><h3>${i+1}. ${w.name}</h3><div class="tp">${w.topic}</div><div class="lvls">${w.lv.map((_,j)=>{const l=j+1,st=S.stars[sk(i,l)]||0,o=lOpen(i,l);return `<button class="lv" data-w="${i}" data-l="${l}" ${o?'':'disabled'} aria-label="Bölüm ${l}">${o?l:'🔒'}<small>${'★'.repeat(st)}${'☆'.repeat(3-st)}</small></button>`}).join('')}</div></div></div>`+DUR.filter(d=>d.sonra===i).map(durakKart).join('')}).join('');
 $('#mOdul').innerHTML=odulBanner();
 scr('map')}
$('#ward').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;S.acc=b.dataset.acc;save();snd('ok');map()};
$('#worlds').onclick=e=>{const dk=e.target.closest('.durak');if(dk&&!dk.disabled)return durakAc(dk.dataset.d);const b=e.target.closest('.lv');if(!b||b.disabled)return;const w=+b.dataset.w,l=+b.dataset.l;snd('ok');
 if(!S.seen.w[w]){S.seen.w[w]=1;save();dialog(`<div style="display:grid;grid-template-columns:90px minmax(0,1fr);gap:12px;align-items:center"><div class="chr">${hc('wow')}</div><div><h2>${W[w].name}</h2><p>${tpl(W[w].intro)}</p></div></div><div class="homebtns"><button class="btn" id="dGo">Başla!</button></div>`);$('#dGo').onclick=()=>{closeDlg();startLevel(w,l)}}
 else startLevel(w,l)};

/* ---------- oyun ---------- */
const NQS=8;
let P=null;
function buildQs(w,l){const lv=W[w].lv[l-1]||{tipler:[]},tips=(lv.tipler||[]).filter(t=>TIP[t]);
 const fixed=shuf(W[w].fixed.filter(s=>!s.bolum||s.bolum===l));
 const nFix=tips.length?Math.min(fixed.length,2):Math.min(fixed.length,NQS);
 const qs=fixed.slice(0,nFix).map(sabitQ),seen=new Set(qs.map(q=>q.text));let g=0;
 while(tips.length&&qs.length<NQS&&g<200){g++;const t=pick(tips);const q=TIP[t].f(l);q.k=TIP[t].k;q.tip=t;const k=q.text+(q.vis||'');if(seen.has(k))continue;seen.add(k);qs.push(q)}
 return shuf(qs)}
function startLevel(w,l){LV=l;const qs=buildQs(w,l);if(!qs.length){dialog('<h2>Bu bölüm hazırlanıyor</h2><p>Bu bölüme henüz soru eklenmemiş.</p><div class="homebtns"><button class="btn" id="dOk">Tamam</button></div>',()=>{$('#dOk').onclick=closeDlg});return}
 P={w,l,qs,n:qs.length,i:0,hearts:3,wrong:0,score:0,streak:0,locked:false};sesStart();document.documentElement.style.setProperty('--wc',W[w].c);scr('play');showQ()}
function hud(){$('#hearts').innerHTML=[0,1,2].map(i=>heart(i<P.hearts)).join('');$('#pBar').style.width=(P.i/P.n*100)+'%';$('#pScore').textContent=P.score+' puan'}
function say(t,cls='',mood='happy'){$('#bub').className='bub '+cls;$('#bub').innerHTML=t;$('#pChr').innerHTML=hc(mood)}
function showQ(){const q=P.qs[P.i];P.locked=false;P.inp='';P.t0=Date.now();hud();const sv=P.i>0&&Math.random()<.14?sevgiSoz():'';say(P.i===0?`${W[P.w].name}, Bölüm ${P.l}. “Hadi ${nm()}, gösterelim şu Bulut'a!”`:`Soru ${P.i+1} / ${P.n}`+(sv?'<br>'+sv:Math.random()<.5?'<br>'+pick(QUIP()):''));
 $('#qt').innerHTML=q.text;$('#qv').innerHTML=q.vis||'';$('#pNext').hidden=true;
 if(q.input){$('#ans').innerHTML=`<div class="kp"><div class="disp" id="disp">?</div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="del" data-k="d" aria-label="Sil">⌫</button><button data-k="0">0</button><button class="go" data-k="ok" aria-label="Tamam">✓</button></div></div>`}
 else $('#ans').innerHTML=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${o.c||''}" data-i="${i}">${o.h}</button>`).join('')}</div>`}
$('#ans').onclick=e=>{if(!P||P.locked)return;const q=P.qs[P.i];const b=e.target.closest('button');if(!b)return;
 if(q.input){const k=b.dataset.k;if(k==='d'){P.inp=P.inp.slice(0,-1)}else if(k==='ok'){if(!P.inp)return;judge(+P.inp===q.ans,null);return}else if(P.inp.length<7){P.inp=(P.inp==='0'?'':P.inp)+k}$('#disp').textContent=P.inp?F(+P.inp):'?';return}
 const o=q.opts[+b.dataset.i];judge(o.ok,b)};
function judge(ok,b){P.locked=true;const q=P.qs[P.i];
 const given=q.input?F(+P.inp):plain(b?b.innerHTML:'');logAns(q,ok,given,Date.now()-P.t0);
 if(ok){P.streak++;const add=10+(P.streak>=3?5:0);P.score+=add;snd('ok');if(b)b.classList.add('ok');else $('#disp').classList.add('ok');say(pick(PRAISE())+(P.streak>=3?` ${P.streak} doğru üst üste! +5 bonus`:''),'ok','happy');hud();setTimeout(nextQ,1100)}
 else{P.streak=0;P.hearts--;P.wrong++;snd('no');if(b){b.classList.add('no');document.querySelectorAll('.opt').forEach((x,i)=>{if(q.opts[i].ok)x.classList.add('ok')})}else{const d=$('#disp');d.classList.add('no');d.innerHTML=`<s style="opacity:.6">${F(+P.inp)}</s>&nbsp;→&nbsp;<span style="color:var(--ok)">${F(q.ans)}</span>`}
  $('.card').classList.remove('shake');void $('.card').offsetWidth;$('.card').classList.add('shake');say(`${pick(OOPS())} ${q.ex}`,'no','sad');hud();$('#pNext').hidden=false;$('#pNext').textContent=P.hearts<=0?'Sonucu gör':'Devam et';$('#pNext').focus()}}
function nextQ(){P.i++;if(P.hearts<=0||P.i>=P.n)return finish();showQ()}
$('#pNext').onclick=()=>{snd('ok');nextQ()};
$('#pBack').onclick=()=>dialog(`<h2>Bölümden çıkılsın mı?</h2><p>Bu bölümdeki ilerleme kaydedilmez.</p><div class="homebtns"><button class="btn b2" id="dNo">Oynamaya devam</button><button class="btn" id="dYes">Haritaya dön</button></div>`,()=>{$('#dNo').onclick=closeDlg;$('#dYes').onclick=()=>{closeDlg();sesEnd('yarida');map()}});

function finish(){const pass=P.hearts>0,stars=pass?Math.max(1,3-P.wrong):0,key=sk(P.w,P.l),before=wDone(P.w),allBefore=W.every((_,i)=>wDone(i));
 if(pass){S.stars[key]=Math.max(S.stars[key]||0,stars);S.score+=P.score;save()}
 sesEnd(pass?'gecti':'canbitti',stars,P.score);
 const newPiece=pass&&!before&&wDone(P.w),allNow=W.every((_,i)=>wDone(i));
 $('#rStars').innerHTML=[0,1,2].map(i=>starSvg(i<stars)).join('');
 $('#rH').textContent=!pass?'Canlar bitti!':stars===3?'Mükemmel!':stars===2?'Çok iyi!':'Bölüm geçildi!';
 $('#rChr').innerHTML=hc(pass?(stars===3?'wow':'happy'):'sad');
 const svr=sevgiSoz();$('#rP').innerHTML=!pass?`<b>Hamamcan:</b> “Üzülme ${nm()}! Hamamböcekleri asla pes etmez. Bir daha deneyelim!”`+(svr?`<br><br>${svr}`:''):`${P.score} puan kazandın.`+(newPiece?` <b>Bir pusula parçası buldun!</b><br><b>Hamamcan:</b> ${tpl(W[P.w].done)}`:stars===3?' <b>Hamamcan:</b> “Üç yıldız! Antenlerim gururdan dimdik!”':'')+(stars<3?' 3 yıldız için tekrar deneyebilirsin.':'');
 const hasNext=pass&&P.l<NL(P.w);
 $('#rBtns').innerHTML=`<button class="btn b2" id="rMap">Harita</button><button class="btn ${hasNext?'b2':''}" id="rAgain">Tekrar oyna</button>${hasNext?'<button class="btn" id="rNext">Sonraki bölüm</button>':''}`;
 $('#rMap').onclick=()=>{const yeni=odulKontrol();if(allNow&&!allBefore&&!S.seen.end){S.seen.end=true;save();story(ENDING(),()=>odulEkrani(map))}else if(yeni)odulEkrani(map);else map()};
 $('#rAgain').onclick=()=>startLevel(P.w,P.l);
 if(hasNext)$('#rNext').onclick=()=>startLevel(P.w,P.l+1);
 snd(pass?'win':'no');scr('res')}

/* ---------- pencere ---------- */
function dialog(html,after){$('#box').innerHTML=html;$('#dlg').classList.add('on');if(after)after()}
function closeDlg(){$('#dlg').classList.remove('on')}
$('#dlg').onclick=e=>{if(e.target.id==='dlg')closeDlg()};
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
const isHW=()=>/huawei|harmony|hmscore|honor/i.test(navigator.userAgent);
const kurIpucu=()=>isIOS()?'Safari’de Paylaş düğmesine dokun, “Ana Ekrana Ekle”yi seç.':isHW()?'Huawei Tarayıcı menüsünden (⋮ ya da ≡) “Ana ekrana ekle” ya da “Masaüstüne ekle”yi seç.':'Chrome menüsünden (⋮) “Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç.';
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function settings(){dialog(`<h2>Ayarlar</h2>
 <div class="row"><label for="sName"><b>Oyuncunun adı</b></label><input id="sName" maxlength="14" value="${esc(S.name)}"></div>
 <div class="row"><b>Ses</b><button class="sw ${S.sound?'on':''}" id="sSnd" aria-label="Ses"></button></div>
 <p class="note">Bölüm kilitlerini açma ve ilerlemeyi sıfırlama artık Ebeveyn Paneli'nde.</p>
 ${isStandalone()?'':`<p class="note"><b>Uygulama gibi kullanmak için:</b> ${kurIpucu()}</p>`}
 <p class="note">Oyun internetsiz çalışır ve ilerleme bu cihazda saklanır. Hamamcan çizimi bu oyun için özel olarak elle çizilmiştir. Sürüm ${esc(CON.surum||'')}</p>
 <div class="homebtns"><button class="btn" id="sOk">Tamam</button></div>`,()=>{
  $('#sSnd').onclick=e=>{S.sound=!S.sound;e.target.classList.toggle('on',S.sound);save();snd('ok')};
  $('#sOk').onclick=()=>{S.name=($('#sName').value||'').trim().slice(0,14)||'Demir';save();closeDlg();home()}})}
$('#bSet').onclick=settings;
$('#bPlay').onclick=()=>{snd('ok');if(!S.seen.story){story(STORY(),()=>{S.seen.story=true;save();map()})}else map()};
$('#mBack').onclick=home;
document.addEventListener('keydown',e=>{if(!$('#play').classList.contains('on')||!P||$('#dlg').classList.contains('on'))return;if(!$('#pNext').hidden&&e.key==='Enter'){nextQ();return}const q=P.qs[P.i];if(!q||P.locked)return;
 if(q.input){if(/^\d$/.test(e.key)&&P.inp.length<7){P.inp=(P.inp==='0'?'':P.inp)+e.key;$('#disp').textContent=F(+P.inp)}else if(e.key==='Backspace'){P.inp=P.inp.slice(0,-1);$('#disp').textContent=P.inp?F(+P.inp):'?'}else if(e.key==='Enter'&&P.inp)judge(+P.inp===q.ans,null)}
 else if(/^[1-4]$/.test(e.key)){const b=document.querySelectorAll('.opt')[+e.key-1];if(b)judge(q.opts[+e.key-1].ok,b)}});

/* ---------- uygulama (PWA) ---------- */
let DP=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();DP=e;if($('#home').classList.contains('on'))$('#bInst').hidden=false});
addEventListener('appinstalled',()=>{DP=null;$('#bInst').hidden=true;event('Uygulama ana ekrana yüklendi')});
$('#bInst').onclick=async()=>{if(!DP)return;DP.prompt();try{await DP.userChoice}catch(e){}DP=null;$('#bInst').hidden=true};
if(window.HC_PWA&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}
