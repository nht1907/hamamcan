
/* ---------- ara duraklar, görevler ve aile ödülü ---------- */
const DUR=CON.duraklar||[];
const KG='hamamcan_gorev_v1',KV='hamamcan_veli_v1';
let GV={};try{GV=JSON.parse(localStorage.getItem(KG)||'{}')||{}}catch(e){}
const saveG=()=>{GV._t=Date.now();try{localStorage.setItem(KG,JSON.stringify(GV))}catch(e){}};
const SV=CON.sevgi||{acik:false,kimden:'Babandan',liste:[]};
const vDef=()=>({t:0,odul:{acik:!!(CON.odul&&CON.odul.acik),hedef:(CON.odul||{}).hedef||'',kazandi:(CON.odul||{}).kazandi||'',verildi:0},kitap:{id:'',ad:'',sayfa:0},onay:{},mesajlar:[],sevgi:{acik:!!SV.acik,kimden:SV.kimden||'Babandan',liste:(SV.liste||[]).slice()}});
const vNorm=v=>{const d=vDef();v=v||{};return{t:v.t||0,odul:Object.assign(d.odul,v.odul||{}),kitap:Object.assign(d.kitap,v.kitap||{}),onay:Object.assign({},v.onay||{}),mesajlar:Array.isArray(v.mesajlar)?v.mesajlar.slice(0,10):[],sevgi:Object.assign(d.sevgi,v.sevgi||{})}};
let VA=vDef();try{VA=vNorm(JSON.parse(localStorage.getItem(KV)||'null'))}catch(e){}
const saveV=()=>{try{localStorage.setItem(KV,JSON.stringify(VA))}catch(e){}};
const gKey=d=>d.tur==='kitap'?'kitap-'+(VA.kitap.id||'yok'):d.id;
const dOpen=d=>S.unlockAll||(wOpen(d.sonra)&&(S.stars[sk(d.sonra,1)]||0)>0);
const gDurum=(id,G=GV,V=VA)=>{const g=G[id];if(!g)return '';if(g.durum==='onay'&&V.onay[id])return 'onaylandi';return g.durum};
const rozet=()=>DUR.filter(d=>['bitti','onaylandi'].includes(gDurum(gKey(d)))).length;
const allDone=()=>W.every((_,i)=>wDone(i));
function odulKontrol(){if(allDone()&&!(GV._odul&&GV._odul.kazandi)){GV._odul={kazandi:Date.now()};saveG();event('Aile ödülü kazanıldı');return true}return false}
function odulBanner(){const o=VA.odul;if(!o.acik)return '';const kz=GV._odul&&GV._odul.kazandi;
 if(o.verildi&&kz)return `<div class="odul ok">${giftSvg()}<div><b>Ödülün verildi!</b><br>Afiyetle oyna, ${esc(S.name||'Demir')}.</div></div>`;
 if(kz)return `<div class="odul">${giftSvg()}<div><b>Ödülü kazandın!</b><br>Bu ekranı babana göster.</div></div>`;
 const n=W.filter((_,i)=>wDone(i)).length;return `<div class="odul">${giftSvg()}<div><b>Aile ödülü</b><br>${esc(tpl(o.hedef))}<small>${n} / ${W.length} parça</small></div></div>`}
function giftSvg(){return '<svg viewBox="0 0 64 64" class="gift" aria-hidden="true"><rect x="8" y="26" width="48" height="32" rx="5" fill="#ff6b6b"/><rect x="4" y="18" width="56" height="12" rx="4" fill="#ff8f8f"/><rect x="28" y="18" width="8" height="40" fill="#ffc83d"/><path d="M32 18 C22 4 10 10 18 18 M32 18 C42 4 54 10 46 18" stroke="#ffc83d" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'}
function odulEkrani(sonra){if(!VA.odul.acik)return sonra();snd('win');
 dialog(`<div style="text-align:center">${giftSvg().replace('class="gift"','class="gift big"')}<h2>Aile ödülü!</h2><div class="chr" style="width:110px;margin:0 auto">${hc('wow')}</div><p style="font-size:20px">${esc(tpl(VA.odul.kazandi))}</p><p class="note">${tarih(GV._odul.kazandi)}</p><div class="homebtns"><button class="btn" id="oOk">Harika!</button></div></div>`,()=>{$('#oOk').onclick=()=>{closeDlg();sonra()}})}

/* babandan mesajlar */
const sonMesaj=()=>VA.mesajlar[0]||null;
function sevgiSoz(){const s=VA.sevgi;if(!s.acik||!s.liste.length)return '';return `<b>${esc(s.kimden||'Babandan')}:</b> “${esc(pick(s.liste))}”`}
function mesajKontrol(){const m=sonMesaj();if(!m||(GV._okunan||0)>=m.t||!$('#home').classList.contains('on')||$('#dlg').classList.contains('on'))return;snd('win');
 dialog(`<div style="display:grid;grid-template-columns:100px minmax(0,1fr);gap:12px;align-items:center"><div class="chr">${hc('wow')}</div><div><h2>${esc(VA.sevgi.kimden||'Babandan')} bir mesaj var!</h2><p class="note">${tarih(m.t)}</p></div></div><div class="mesaj">${esc(m.metin)}</div><div class="homebtns"><button class="btn" id="mOk">Teşekkürler!</button></div>`,()=>{$('#mOk').onclick=()=>{GV._okunan=m.t;saveG();closeDlg();home();bulutGonder()}})}
function mesajSerit(){const m=sonMesaj();if(!m||Date.now()-m.t>7*864e5)return '';return `<button class="msj" id="hMsj"><b>${esc(VA.sevgi.kimden||'Babandan')}:</b> ${esc(m.metin.length>90?m.metin.slice(0,90)+'…':m.metin)}</button>`}

/* haritadaki durak kartı */
function durakKart(d){const id=gKey(d),du=gDurum(id),op=dOpen(d),lab={okuma:'Okuma durağı',arastirma:'Araştırma görevi',kitap:'Kitap görevi'}[d.tur];
 const st=du==='onaylandi'||du==='bitti'?'<span class="dst ok">Tamamlandı ✓</span>':du==='onay'?'<span class="dst">Babanın onayı bekleniyor</span>':'';
 return `<button class="durak ${op?'':'lock'}" data-d="${esc(d.id)}" ${op?'':'disabled'}><span class="dico">${durakIkon(d.tur)}</span><span><small>${lab} · isteğe bağlı · ${esc(d.sure||'')}</small><b>${op?esc(d.baslik):'Önceki bölgenin 1. bölümünü geç'}</b>${st}</span></button>`}
function durakIkon(t){return t==='okuma'?'<svg viewBox="0 0 40 40"><path d="M4 9 Q12 5 20 10 Q28 5 36 9 V32 Q28 28 20 33 Q12 28 4 32Z" fill="#fff" stroke="#1d2b4f" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 10 V33" stroke="#1d2b4f" stroke-width="2.5"/></svg>':t==='kitap'?'<svg viewBox="0 0 40 40"><rect x="8" y="5" width="24" height="30" rx="3" fill="#ffc83d" stroke="#1d2b4f" stroke-width="2.5"/><path d="M13 12 H27 M13 18 H27 M13 24 H22" stroke="#1d2b4f" stroke-width="2.5" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 40 40"><circle cx="17" cy="17" r="10" fill="#d9f6ff" stroke="#1d2b4f" stroke-width="3"/><path d="M25 25 L35 35" stroke="#1d2b4f" stroke-width="4" stroke-linecap="round"/></svg>'}

/* durak ekranı */
let DZ=null;
function durakAc(did){const d=DUR.find(x=>x.id===did);if(!d)return;DZ={d,id:gKey(d),adim:0,qi:0,dogru:0,cev:{}};snd('ok');durakCiz();scr('durak')}
function durakCiz(){const{d,id}=DZ,g=GV[id],du=gDurum(id);let h='';
 const bas=`<div class="talk"><div class="chr">${hc(du?'happy':'wow')}</div><div class="bub">${esc(tpl(d.giris||(d.tur==='okuma'?'“Birlikte okuyalım mı? Sonunda birkaç soru soracağım, kolay olacak!”':'“Hadi başlayalım!”')))}</div></div>`;
 if(d.tur==='okuma'&&DZ.adim===0){h=bas+`<article class="okuma"><h2>${esc(d.baslik)}</h2>${(d.metin||[]).map(p=>`<p>${esc(tpl(p))}</p>`).join('')}</article><button class="btn next" id="dzGo">Okudum, sorulara geç</button>`}
 else if(d.tur==='okuma'){const q=d.sorular[DZ.qi];if(!q){return durakBitir()}
  if(!DZ.opts)DZ.opts=shuf([{h:esc(q.dogru),ok:true}].concat((q.yanlislar||[]).map(y=>({h:esc(y),ok:false}))));
  h=`<div class="talk"><div class="chr">${hc('happy')}</div><div class="bub" id="dzBub">Soru ${DZ.qi+1} / ${d.sorular.length}</div></div><div class="card"><div class="qt">${esc(q.soru)}</div></div><div class="opts one">${DZ.opts.map((o,i)=>`<button class="opt txt" data-i="${i}">${o.h}</button>`).join('')}</div><button class="btn b3 next" id="dzNext" hidden>Devam et</button><button class="btn b2 sm" id="dzMetin" style="margin-top:8px">Metne tekrar bak</button>`}
 else if(d.tur==='kitap'&&!VA.kitap.ad){h=bas+`<div class="card"><h2>${esc(d.baslik)}</h2><p>Henüz bir kitap seçilmedi. Babanla birlikte okumak istediğin bir kitap seçin. Baban kitabı Ebeveyn Paneli'nden ekleyince görev burada açılır.</p></div>`}
 else{const sonuc=du?`<div class="card ok2"><b>${du==='onay'?'Gönderildi! Baban onaylayınca rozetin gelecek.':'Görev tamamlandı! Rozetini kazandın.'}</b>${d.bilgi&&du!=='onay'?`<p><b>Biliyor musun?</b> ${esc(d.bilgi)}</p>`:''}</div>`:'';
  h=bas+sonuc+`<div class="card gorev"><h2>${esc(d.tur==='kitap'?VA.kitap.ad:d.baslik)}</h2>${d.tur==='kitap'?`<p>Hedef: <b>${VA.kitap.sayfa||'?'} sayfa</b> oku, sonra aşağıyı doldur.</p>`:`<ol>${(d.adimlar||[]).map(a=>`<li>${esc(a)}</li>`).join('')}</ol>`}</div>
  <form class="card gform" id="dzForm">${(d.alanlar||[]).map((a,i)=>{const v=g&&g.cevap?g.cevap[i]:'';return `<label class="gl"><span>${esc(a.etiket)}</span>${a.tip==='secim'?`<span class="sec">${a.secenekler.map(s=>`<button type="button" class="${v===s?'on':''}" data-a="${i}" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</span>`:a.tip==='uzun'?`<textarea data-a="${i}" maxlength="300" rows="3">${esc(v||'')}</textarea>`:`<span class="inp"><input data-a="${i}" ${a.tip==='sayi'?'inputmode="numeric" pattern="[0-9]*" maxlength="5"':'maxlength="120"'} value="${esc(v||'')}">${a.birim?`<em>${esc(a.birim)}</em>`:''}</span>`}</label>`}).join('')}
  <p class="note" id="dzMsg"></p><button class="btn next" type="submit">${du?'Güncelle':d.tur==='kitap'?'Babama gönder':'Görevi bitir'}</button></form>`}
 $('#dzBody').innerHTML=h;durakBagla()}
function durakBagla(){const{d}=DZ,q=id=>document.getElementById(id);
 if(q('dzGo'))q('dzGo').onclick=()=>{DZ.adim=1;DZ.opts=null;snd('ok');durakCiz();scrollTo(0,0)};
 if(q('dzMetin'))q('dzMetin').onclick=()=>{DZ.adim=0;durakCiz()};
 const opts=$('#dzBody').querySelector('.opts');if(opts)opts.onclick=e=>{const b=e.target.closest('button');if(!b||DZ.kilit)return;DZ.kilit=true;const o=DZ.opts[+b.dataset.i],q2=d.sorular[DZ.qi];
  K.c.push({t:Date.now(),w:-1,l:0,k:'Okuma anlama',tp:d.id,ok:o.ok?1:0,ms:0,y:0,...(o.ok?{}:{q:q2.soru,v:plain(o.h),d:q2.dogru})});saveK();
  if(o.ok){DZ.dogru++;snd('ok');b.classList.add('ok');$('#dzBub').innerHTML=pick(PRAISE())}else{snd('no');b.classList.add('no');opts.querySelectorAll('.opt').forEach((x,i)=>{if(DZ.opts[i].ok)x.classList.add('ok')});$('#dzBub').innerHTML='“Olsun! Metinde bu kısmı birlikte bulalım, doğrusu yeşil olan.”'}
  q('dzNext').hidden=false};
 if(q('dzNext'))q('dzNext').onclick=()=>{DZ.qi++;DZ.opts=null;DZ.kilit=false;durakCiz()};
 const f=q('dzForm');if(f){f.querySelectorAll('.sec').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b)return;s.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
  f.onsubmit=e=>{e.preventDefault();const cev=(d.alanlar||[]).map((a,i)=>{if(a.tip==='secim'){const b=f.querySelector(`.sec button.on[data-a="${i}"]`);return b?b.dataset.v:''}const el=f.querySelector(`[data-a="${i}"]`);return(el.value||'').trim().slice(0,a.tip==='uzun'?300:120)});
   const bos=cev.filter(x=>!x).length;if(bos){$('#dzMsg').textContent=`${bos} kutu boş kaldı. Hepsini doldurursan görev tamamlanır.`;return}
   const kitap=d.tur==='kitap';GV[DZ.id]={durum:kitap?'onay':'bitti',t:Date.now(),tur:d.tur,baslik:kitap?VA.kitap.ad:d.baslik,cevap:cev,etiket:(d.alanlar||[]).map(a=>a.etiket)};saveG();snd('win');bulutGonder();durakCiz();scrollTo(0,0)}}}
function durakBitir(){const{d}=DZ;GV[DZ.id]={durum:'bitti',t:Date.now(),tur:'okuma',baslik:d.baslik,dogru:DZ.dogru,toplam:d.sorular.length};saveG();snd('win');bulutGonder();
 $('#dzBody').innerHTML=`<div class="card" style="text-align:center"><div class="chr" style="width:140px;margin:0 auto">${hc('wow')}</div><h2>Okuma rozeti kazandın!</h2><p style="font-size:19px">${DZ.dogru} / ${d.sorular.length} soruyu doğru yanıtladın. <b>Hamamcan:</b> “Okuyan böcek, kaybolmaz!”</p><div class="homebtns"><button class="btn" id="dzMap">Haritaya dön</button></div></div>`;$('#dzMap').onclick=map}
$('#dzBack').onclick=map;
