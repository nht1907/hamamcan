
/* ---------- bulut eşitleme (Supabase, isteğe bağlı) ---------- */
const BUL=window.HAMAMCAN_BULUT||{};
const bulutVar=()=>!!(BUL.url&&BUL.anahtar&&/^https?:\/\//.test(BUL.url));
const KB='hamamcan_bulut_v1',KI='hamamcan_izle_v1';
let B={aile:'',dev:'',cSon:0,oSon:0,son:0,hata:''};try{B=Object.assign(B,JSON.parse(localStorage.getItem(KB)||'{}'))}catch(e){}
if(!B.dev){B.dev=Math.random().toString(36).slice(2,8)}
const saveB=()=>{try{localStorage.setItem(KB,JSON.stringify(B))}catch(e){}};saveB();
let IZ={aile:'',rows:{},son:'1970-01-01T00:00:00Z',cekildi:0};try{IZ=Object.assign(IZ,JSON.parse(localStorage.getItem(KI)||'{}'))}catch(e){}
const saveIZ=()=>{try{localStorage.setItem(KI,JSON.stringify(IZ))}catch(e){}};
const yeniKod=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=new Uint8Array(16);crypto.getRandomValues(r);let s='';r.forEach((x,i)=>{s+=A[x%32];if(i%4===3&&i<15)s+='-'});return s};
const kodTemiz=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/(.{4})(?=.)/g,'$1-');
async function rpc(fn,body,keep){const r=await fetch(BUL.url.replace(/\/$/,'')+'/rest/v1/rpc/'+fn,{method:'POST',keepalive:!!keep,headers:{'apikey':BUL.anahtar,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,120));return r.json()}
let syncing=false;
async function bulutGonder(keep){if(!bulutVar()||!B.aile||syncing||!navigator.onLine)return;syncing=true;
 try{const rows=[],dev=B.dev,ad=S.name||'';
  const anon=v=>typeof v==='string'&&ad?v.split(ad).join('Oyuncu'):v;
  K.c.filter(r=>r.t>B.cSon).forEach(r=>{const v=Object.assign({},r);if(v.q)v.q=anon(v.q);rows.push({tur:'c',anahtar:dev+'-'+r.t,veri:v})});
  K.o.filter(o=>o.son>B.oSon-60000).forEach(o=>rows.push({tur:'o',anahtar:dev+'-'+o.id,veri:o}));
  Object.keys(GUN).filter(g=>!B.son||g>=dkey(B.son-3*864e5)).forEach(g=>rows.push({tur:'g',anahtar:dev+'-'+g,veri:{g,sn:GUN[g]}}));
  rows.push({tur:'i',anahtar:dev,veri:{stars:S.stars,score:S.score,surum:CON.surum||'',t:Date.now(),odul:GV._odul||null,okunan:GV._okunan||0}});
  Object.keys(GV).filter(k=>k[0]!=='_'&&(GV[k].t||0)>B.oSon-60000).forEach(k=>{const v=Object.assign({},GV[k]);if(v.cevap)v.cevap=v.cevap.map(anon);rows.push({tur:'i',anahtar:dev+'-g-'+k,veri:Object.assign(v,{id:k})})});
  if(VA.t&&VA.t>(B.vPush||0))rows.push({tur:'i',anahtar:'veli',veri:VA});
  let yeniV=false;const maxC=K.c.reduce((m,r)=>Math.max(m,r.t),B.cSon),now=Date.now();
  for(let i=0;i<rows.length;i+=400)await rpc('hc_yaz',{p_aile:B.aile,p_satirlar:rows.slice(i,i+400)},keep);
  B.cSon=maxC;B.oSon=now;B.son=now;B.hata='';if(VA.t)B.vPush=VA.t;
  const gel=await rpc('hc_oku',{p_aile:B.aile,p_sonra:B.vSon||'1970-01-01T00:00:00Z'});gel.forEach(x=>{if(x.guncel>(B.vSon||''))B.vSon=x.guncel;if(x.tur==='i'&&x.anahtar==='veli'&&x.veri&&(x.veri.t||0)>VA.t){VA=vNorm(x.veri);saveV();B.vPush=VA.t;yeniV=true}});if(yeniV&&$('#home').classList.contains('on'))home()}
 catch(e){B.hata=String(e.message||e).slice(0,140)}
 finally{saveB();syncing=false}}
async function bulutCek(){if(!bulutVar()||!IZ.aile)return;let n=0;
 for(let g=0;g<40;g++){const r=await rpc('hc_oku',{p_aile:IZ.aile,p_sonra:IZ.son});r.forEach(x=>{IZ.rows[x.tur+'|'+x.anahtar]=x.veri;if(x.guncel>IZ.son)IZ.son=x.guncel});n+=r.length;if(r.length<5000)break}
 IZ.cekildi=Date.now();saveIZ();return n}
function bulutVeri(){const c=[],o=[],gun={},G={};let ilr={stars:{},score:0,t:0},V=vDef();
 for(const[k,v]of Object.entries(IZ.rows)){const[t,an]=k.split('|');if(t==='c')c.push(v);else if(t==='o')o.push(v);else if(t==='g')gun[v.g]=(gun[v.g]||0)+v.sn;else if(t==='i'&&an==='veli')V=vNorm(v);else if(t==='i'&&an.includes('-g-')){if(!G[v.id]||(v.t||0)>(G[v.id].t||0))G[v.id]=v}else if(t==='i'){G._okunan=Math.max(G._okunan||0,v.okunan||0);if(v.odul&&v.odul.kazandi&&!(G._odul&&G._odul.kazandi<=v.odul.kazandi))G._odul=v.odul;for(const[s,n]of Object.entries(v.stars||{}))ilr.stars[s]=Math.max(ilr.stars[s]||0,n);ilr.score=Math.max(ilr.score,v.score||0);ilr.t=Math.max(ilr.t,v.t||0)}}
 c.sort((a,b)=>a.t-b.t);o.sort((a,b)=>a.bas-b.bas);return{c,o,gun,ilr,G,V}}
if(bulutVar()){addEventListener('online',()=>bulutGonder());setInterval(()=>bulutGonder(),120000);document.addEventListener('visibilitychange',()=>{bulutGonder(document.visibilityState==='hidden')});setTimeout(()=>bulutGonder(),3000)}

/* ---------- ebeveyn paneli ---------- */
const hsh=s=>{let h=5381;for(const ch of 'hc:'+s)h=(h*33+ch.charCodeAt(0))>>>0;return h.toString(36)};
let VP={kay:'yerel',ara:7};
function pinIste(sonra){const yeni=!K.pin;let p1='';
 const ciz=(msg,val)=>dialog(`<h2>${yeni?(p1?'PIN\'i tekrar gir':'Ebeveyn PIN\'i belirle'):'Ebeveyn PIN\'i'}</h2><p class="note">${msg}</p><div class="disp" id="pinD" style="letter-spacing:12px">${'●'.repeat(val.length)||'&nbsp;'}</div><div class="keys" style="margin-top:10px" id="pinK">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="del" data-k="x" aria-label="Vazgeç">✕</button><button data-k="0">0</button><button class="del" data-k="d" aria-label="Sil">⌫</button></div>${yeni?'':'<p style="text-align:center"><button class="btn sm b2" id="pinU">PIN\'i unuttum</button></p>'}`,()=>{
  let v=val;$('#pinK').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if(k==='x')return closeDlg();if(k==='d')v=v.slice(0,-1);else if(v.length<4)v+=k;$('#pinD').innerHTML='●'.repeat(v.length)||'&nbsp;';
   if(v.length===4)setTimeout(()=>{if(yeni){if(!p1){p1=v;ciz('Aynı 4 rakamı bir kez daha gir.','')}else if(p1===v){K.pin=hsh(v);event('PIN belirlendi');closeDlg();sonra()}else{p1='';ciz('İki PIN aynı değildi. Baştan dene.','')}}
    else if(hsh(v)===K.pin){closeDlg();sonra()}else{$('#pinD').classList.add('no');ciz('PIN yanlış. Tekrar dene.','')}},120)};
  if(!yeni)$('#pinU').onclick=()=>dialog(`<h2>PIN'i sıfırla</h2><p>PIN silinir ve yenisini belirlersin. Kayıtlar silinmez. Sıfırlama, panelde "Olaylar" bölümüne tarihiyle yazılır.</p><div class="homebtns"><button class="btn b2" id="uNo">Vazgeç</button><button class="btn" id="uYes">PIN'i sıfırla</button></div>`,()=>{$('#uNo').onclick=closeDlg;$('#uYes').onclick=()=>{K.pin='';event('PIN sıfırlandı (unutuldu)');pinIste(sonra)}})})
;
 ciz(yeni?'Kayıtları ve ayarları korumak için 4 haneli bir PIN seç. Demir bilmesin.':'Paneli açmak için 4 haneli PIN\'i gir.','')}
$('#bVeli').onclick=()=>pinIste(()=>{VP.kay=IZ.aile&&!B.aile?'bulut':'yerel';veli()});
$('#vBack').onclick=home;
$('#vTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.kay)VP.kay=b.dataset.kay;if(b.dataset.ara)VP.ara=+b.dataset.ara;veli()};

const sure=sn=>{sn=Math.round(sn);if(sn<60)return sn+' sn';const d=Math.round(sn/60);return d<60?d+' dk':Math.floor(d/60)+' sa '+(d%60)+' dk'};
const tarih=t=>{const d=new Date(t);return `${d.getDate()}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const kisa=t=>{const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'numeric',month:'short'})+' '+pad(d.getHours())+':'+pad(d.getMinutes())};
const gunAd=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('tr-TR',{weekday:'short',day:'numeric',month:'short'})};
const wAd=w=>w<0?'Okuma durağı':W[w]?W[w].name:`${w+1}. bölge`;
function veriAl(){if(VP.kay==='bulut'&&IZ.aile){const v=bulutVeri();return{c:v.c,o:v.o,gun:v.gun,stars:v.ilr.stars,score:v.ilr.score,G:v.G,V:v.V,kaynak:'bulut'}}return{c:K.c,o:K.o,gun:GUN,stars:S.stars,score:S.score,G:GV,V:VA,kaynak:'yerel'}}
function analiz(D,ara){const sinir=ara?Date.now()-ara*864e5:0,c=D.c.filter(r=>r.t>=sinir),o=D.o.filter(x=>x.bas>=sinir);
 const kz={};c.forEach(r=>{const k=r.k;const z=kz[k]||(kz[k]={k,n:0,d:0,ms:0,w:{}});z.n++;z.d+=r.ok;z.ms+=r.ms;z.w[sk(r.w,r.l)]=(z.w[sk(r.w,r.l)]||0)+(r.ok?0:1)});
 const konular=Object.values(kz).map(z=>Object.assign(z,{p:z.d/z.n,ort:z.ms/z.n/1000})).sort((a,b)=>a.p-b.p||b.n-a.n);
 const zayif=konular.filter(z=>z.n>=5&&z.p<.7);
 const top=c.length,dog=c.reduce((a,r)=>a+r.ok,0);
 const bug=dkey(Date.now()),gunler=[...Array(14)].map((_,i)=>dkey(Date.now()-(13-i)*864e5));
 const gs=Object.entries(D.gun).filter(([g])=>!ara||g>=dkey(sinir)).reduce((a,[,s])=>a+s,0);
 const qd={};D.c.forEach(r=>{const k=dkey(r.t);qd[k]=(qd[k]||0)+1});
 return{c,o,konular,zayif,top,dog,bug,gunler,gs,qd}}
function veli(){const D=veriAl(),A=analiz(D,VP.ara),bulutAc=bulutVar()&&IZ.aile;
 $('#vTabs').innerHTML=(bulutAc?`<button class="${VP.kay==='yerel'?'on':''}" data-kay="yerel">Bu cihaz</button><button class="${VP.kay==='bulut'?'on':''}" data-kay="bulut">Bulut: ${esc(IZ.aile.slice(0,4))}…</button><span class="sp"></span>`:'')+[[7,'Son 7 gün'],[30,'Son 30 gün'],[0,'Tümü']].map(([v,l])=>`<button class="${VP.ara===v?'on':''}" data-ara="${v}">${l}</button>`).join('');
 const sonO=[...D.o].reverse().find(()=>true);
 const maxG=Math.max(60,...A.gunler.map(g=>D.gun[g]||0));
 const kpi=[['Çözülen soru',F(A.top)],['Doğruluk',A.top?'%'+Math.round(A.dog/A.top*100):'–'],['Bugün oynama',sure(D.gun[A.bug]||0)],[VP.ara?`${VP.ara} günde oynama`:'Toplam oynama',sure(A.gs)],['Son oynama',sonO?kisa(sonO.son):'–'],['Yıldız',`${Object.values(D.stars).reduce((a,b)=>a+b,0)} / ${MAXSTARS()}`]];
 const durumAd={gecti:'Geçti',canbitti:'Canlar bitti',yarida:'Yarıda bıraktı',oynuyor:'Yarıda kaldı'};
 const sesler=[...A.o].reverse().slice(0,15);
 const yanl=A.c.filter(r=>!r.ok&&r.q).slice(-12).reverse();
 const oneri=A.zayif.slice(0,3).map(z=>{const wl=Object.entries(z.w).sort((a,b)=>b[1]-a[1])[0];const[w,l]=wl?wl[0].split('-').map(Number):[0,1];return `<li><b>${esc(z.k)}</b>: ${z.d}/${z.n} doğru (%${Math.round(z.p*100)}). Öneri: <i>${esc(wAd(w))}, Bölüm ${l}</i> tekrar oynansın.</li>`}).join('');
 $('#vBody').innerHTML=`
 ${D.kaynak==='bulut'?`<p class="vnote">Buluttan gelen kayıtlar. Son güncelleme: ${IZ.cekildi?tarih(IZ.cekildi):'henüz yok'} <button class="btn sm b3" id="vCek">Yenile</button></p>`:`<p class="vnote">${bulutVar()&&B.aile?`Bu cihazın kayıtları buluta da gönderiliyor (son gönderim: ${B.son?tarih(B.son):'henüz yok'}${B.hata?', son deneme başarısız, internet gelince tekrar denenecek':''}).`:'Kayıtlar yalnızca bu cihazda tutuluyor. Başka telefondan görmek için aşağıdaki "Bulut eşitleme"yi açın ya da "Dışa aktar" ile dosyayı kendinize gönderin.'}</p>`}
 <div class="kpis">${kpi.map(([l,v])=>`<div class="kpi"><small>${l}</small><b>${v}</b></div>`).join('')}</div>
 <div class="vcard"><h3>Son 14 gün oynama süresi</h3>
  <div class="days">${A.gunler.map(g=>{const s=D.gun[g]||0,h=Math.round(s/maxG*100),lab=g===A.bug||s===maxG&&s>0;return `<div class="day" title="${gunAd(g)}: ${sure(s)}, ${A.qd[g]||0} soru"><span class="dv">${lab&&s?sure(s):''}</span><i style="height:${Math.max(h,s?4:0)}%"></i><small>${+g.slice(8)}</small></div>`}).join('')}</div>
  <p class="note">Çubuğun üstüne dokunun ya da gelin: gün, süre ve soru sayısı.</p></div>
 <div class="vcard"><h3>Zayıf konular</h3>${oneri?`<ul class="tips">${oneri}</ul>`:`<p class="note">${A.top<10?'Değerlendirme için biraz daha soru çözülmeli.':'Şu an %70\'in altında kalan konu yok. Harika!'}</p>`}</div>
 ${mesajKart(D)}
 ${odulKart(D)}
 ${gorevKart(D)}
 <div class="vcard"><h3>Konu bazında başarı</h3>${A.konular.length?`<div class="topics">${A.konular.map(z=>{const p=Math.round(z.p*100),cls=z.n>=5&&z.p<.7?'low':p>=85?'hi':'';return `<div class="tr"><span class="tk">${esc(z.k)}${cls==='low'?' <em>zayıf</em>':''}</span><span class="tb"><i class="${cls}" style="width:${p}%"></i></span><span class="tv">%${p}</span><span class="tn">${z.d}/${z.n} · ${z.ort.toFixed(0)} sn</span></div>`}).join('')}</div><p class="note">Yüzde: doğru oranı. Sağda: doğru/toplam soru ve soru başına ortalama süre.</p>`:'<p class="note">Bu aralıkta çözülmüş soru yok.</p>'}</div>
 <div class="vcard"><h3>Son oturumlar</h3>${sesler.length?`<div class="scroll"><table><thead><tr><th>Tarih</th><th>Bölüm</th><th>Doğru</th><th>Yıldız</th><th>Süre</th><th>Durum</th></tr></thead><tbody>${sesler.map(o=>`<tr><td>${tarih(o.bas)}</td><td>${esc(wAd(o.w))} ${o.l||''}</td><td class="n">${o.d}/${o.n}</td><td>${'★'.repeat(o.yildiz||0)||'–'}</td><td class="n">${sure((o.son-o.bas)/1000)}</td><td>${durumAd[o.durum]||''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Henüz oturum yok.</p>'}</div>
 <div class="vcard"><h3>Son yanlışlar</h3>${yanl.length?`<ul class="wrongs">${yanl.map(r=>`<li><div>${esc(r.q)}</div><small>Verdiği: <b class="bad">${esc(r.v||'?')}</b> · Doğrusu: <b>${esc(r.d||'?')}</b> · ${esc(r.k)} · ${tarih(r.t)}</small></li>`).join('')}</ul>`:'<p class="note">Bu aralıkta yanlış yok.</p>'}</div>
 <div class="vcard"><h3>Dışa aktar ve paylaş</h3>
  <p class="note">CSV dosyası Excel ya da Google E-Tablolar ile açılır. JSON dosyası tam yedektir, başka cihaza "Yedeği geri yükle" ile taşınabilir.</p>
  <div class="vbtns"><button class="btn sm" data-x="rapor">Kısa raporu paylaş</button><button class="btn sm b3" data-x="csv">CSV</button><button class="btn sm b3" data-x="json">JSON yedek</button><button class="btn sm b2" data-x="kopya">Raporu kopyala</button>${D.kaynak==='yerel'?'<label class="btn sm b2">Yedeği geri yükle<input type="file" accept=".json,application/json" id="vImp" hidden></label>':''}</div><p class="note" id="vMsg"></p></div>
 ${bulutVar()?bulutKart():''}
 <div class="vcard"><h3>Oyun ayarları</h3>
  <div class="row"><div><b>Tüm bölümleri aç</b><div class="note">İstediğiniz konuya doğrudan geçilir.</div></div><button class="sw ${S.unlockAll?'on':''}" id="vAll" aria-label="Tüm bölümleri aç"></button></div>
  <div class="row"><div><b>İlerlemeyi sıfırla</b><div class="note">Yıldızlar ve puanlar silinir, kayıtlar kalır.</div></div><button class="btn sm b2" id="vReset">Sıfırla</button></div>
  <div class="row"><div><b>Kayıtları sil</b><div class="note">Bu cihazdaki soru ve oturum kayıtları silinir.</div></div><button class="btn sm b2" id="vDel">Sil</button></div>
  <div class="row"><div><b>PIN'i değiştir</b></div><button class="btn sm b2" id="vPin">Değiştir</button></div>
  ${isStandalone()?'':`<div class="row"><div><b>Uygulama olarak kur</b><div class="note">${kurIpucu()}</div></div></div>`}
  ${K.ev.length?`<details><summary>Olaylar (${K.ev.length})</summary><ul class="note">${K.ev.slice(-20).reverse().map(e=>`<li>${tarih(e.t)}: ${esc(e.e)}</li>`).join('')}</ul></details>`:''}
  <p class="note">Sürüm ${esc(CON.surum||'')} · ${F(K.c.length)} soru kaydı${kayitHata?' · <b>Uyarı: cihaz hafızası dolu, kayıt yazılamadı</b>':''}</p></div>`;
 vBind(D,A);scr('veli')}
function mesajKart(D){const V=D.V,ok=D.G._okunan||0;
 return `<div class="vcard"><h3>Demir'e mesaj gönder</h3><p class="note">Demir uygulamayı açınca Hamamcan bu mesajı gösterir. ${D.kaynak==='bulut'?'Mesaj buluttan gider; Demir\'in cihazı internete bağlanınca ulaşır.':'Bu cihazdan yazılan mesaj burada hemen görünür.'}</p>
 <label class="gl"><span>Mesajın</span><textarea id="msMetin" rows="2" maxlength="200" placeholder="Örn: Seni çok seviyorum, akşam birlikte kitap okuyalım!"></textarea></label>
 <div class="vbtns"><button class="btn sm" id="msGonder">Gönder</button></div><p class="note" id="msMsg"></p>
 ${V.mesajlar.length?`<ul class="wrongs">${V.mesajlar.slice(0,5).map(m=>`<li><div>${esc(m.metin)}</div><small>${tarih(m.t)} · ${ok>=m.t?'<b>Okundu ✓</b>':'Henüz okunmadı'}</small></li>`).join('')}</ul>`:''}
 <h3 style="margin-top:14px">Oyun içi sevgi mesajları</h3>
 <div class="row"><div><b>Ara sıra göster</b><div class="note">Soru aralarında ve "canlar bitti" ekranında rastgele çıkar.</div></div><button class="sw ${V.sevgi.acik?'on':''}" id="svAcik" aria-label="Sevgi mesajları"></button></div>
 <label class="gl"><span>Kimden (balonda görünen ad)</span><input id="svKim" maxlength="20" value="${esc(V.sevgi.kimden)}"></label>
 <label class="gl"><span>Mesajlar (her satıra bir tane)</span><textarea id="svListe" rows="6" maxlength="1500">${esc(V.sevgi.liste.join('\n'))}</textarea></label>
 <div class="vbtns"><button class="btn sm b3" id="svKaydet">Kaydet</button></div><p class="note" id="svMsg"></p></div>`}
function odulKart(D){const o=D.V.odul,kz=D.G._odul&&D.G._odul.kazandi,n=W.filter((_,i)=>(D.stars[sk(i,1)]||0)>0&&W[i].lv.every((_,j)=>(D.stars[sk(i,j+1)]||0)>0)).length;
 return `<div class="vcard"><h3>Aile ödülü</h3>
 <div class="row"><div><b>Ödül gösterilsin</b><div class="note">Ana sayfada hedef olarak, oyun bitince kutlama ekranında görünür.</div></div><button class="sw ${o.acik?'on':''}" id="oAcik" aria-label="Ödül açık"></button></div>
 <label class="gl"><span>Hedef yazısı (ana sayfada)</span><textarea id="oHedef" rows="2" maxlength="160">${esc(o.hedef)}</textarea></label>
 <label class="gl"><span>Kazanınca çıkan yazı ({ad} = oyuncunun adı)</span><textarea id="oKaz" rows="3" maxlength="200">${esc(o.kazandi)}</textarea></label>
 <div class="vbtns"><button class="btn sm b3" id="oKaydet">Kaydet</button></div>
 <p><b>Durum:</b> ${kz?`Kazanıldı (${tarih(kz)})${o.verildi?`, ödül verildi (${tarih(o.verildi)})`:''}`:`Henüz kazanılmadı. Tamamlanan bölge: ${n} / ${W.length}`}</p>
 ${kz&&!o.verildi?'<div class="vbtns"><button class="btn sm" id="oVer">Ödülü verdim</button></div>':''}
 <p class="note" id="oMsg"></p></div>`}
function gorevKart(D){const L=Object.entries(D.G).filter(([k])=>k[0]!=='_').sort((a,b)=>(b[1].t||0)-(a[1].t||0));const k=D.V.kitap;
 return `<div class="vcard"><h3>Okuma ve araştırma görevleri</h3>
 ${L.length?`<ul class="wrongs">${L.map(([id,g])=>{const du=g.durum==='onay'&&D.V.onay[id]?'onaylandi':g.durum;return `<li><div><b>${esc(g.baslik||id)}</b> · ${g.tur==='okuma'?'Okuma':g.tur==='kitap'?'Kitap':'Araştırma'} · ${tarih(g.t)}</div>
  ${g.tur==='okuma'?`<small>Anlama soruları: ${g.dogru}/${g.toplam} doğru</small>`:`<small>${(g.cevap||[]).map((c,i)=>`${esc(((g.etiket||[])[i]||'').replace(/[?.:]\s*$/,''))}: <b>${esc(c)}</b>`).join('<br>')}</small>`}
  ${du==='onay'?`<div class="vbtns" style="margin-top:6px"><button class="btn sm" data-onay="${esc(id)}">Onayla</button></div>`:du==='onaylandi'?'<small>Onaylandı ✓</small>':''}</li>`}).join('')}</ul>`:'<p class="note">Henüz tamamlanan görev yok. Haritada bölgelerin arasındaki duraklarda açılırlar.</p>'}
 <h3 style="margin-top:14px">Gerçek kitap görevi</h3><p class="note">Demir'in okuyacağı kitabı yazın. Okuyunca özetini gönderir, siz onaylarsınız.</p>
 <div class="vbtns"><input id="kAd" placeholder="Kitabın adı" maxlength="80" value="${esc(k.ad)}" style="max-width:260px"><input id="kSay" inputmode="numeric" placeholder="Sayfa" maxlength="4" value="${k.sayfa||''}" style="max-width:100px"><button class="btn sm b3" id="kKaydet">${k.ad?'Yeni kitap ver':'Kitabı ver'}</button></div><p class="note" id="kMsg"></p></div>`}
async function veliKaydet(D,fn){const V=vNorm(D.V);fn(V);V.t=Date.now();
 if(D.kaynak==='bulut'){IZ.rows['i|veli']=V;saveIZ();try{await rpc('hc_yaz',{p_aile:IZ.aile,p_satirlar:[{tur:'i',anahtar:'veli',veri:V}]});return 'Kaydedildi, Demir\'in cihazına internet bağlanınca gider.'}catch(e){return 'Bağlanılamadı, tekrar deneyin.'}}
 VA=V;saveV();if(bulutVar()&&B.aile)bulutGonder();return 'Kaydedildi.'}
function bulutKart(){
 if(B.aile)return `<div class="vcard"><h3>Bulut eşitleme: açık</h3><p>Bu cihazın aile kodu:</p><p class="code">${esc(B.aile)}</p><p class="note">Kendi telefonunuzda bu oyunu açın, Ebeveyn Paneli'nde "Başka cihazı izle"ye bu kodu girin. Ya da şu bağlantıyı kendinize gönderin:</p><div class="vbtns"><button class="btn sm b3" id="bLink">İzleme bağlantısını paylaş</button><button class="btn sm b2" id="bNow">Şimdi gönder</button><button class="btn sm b2" id="bOff">Eşitlemeyi kapat</button></div><p class="note">Buluta yalnızca konu, doğru/yanlış, süre, tarih ve yanlış soruların metni gider. Ad ve kişisel bilgi gitmez. Kodu bilen kayıtları görebilir; kimseyle paylaşmayın.</p></div>`;
 return `<div class="vcard"><h3>Bulut eşitleme</h3><p class="note">Kayıtları kendi telefonunuzdan her yerden görmek için açın. Oyun internetsiz çalışmaya devam eder, internet gelince kayıtlar gönderilir.</p>
  <div class="vbtns"><button class="btn sm" id="bYeni">Bu cihaz Demir'in: eşitlemeyi aç</button></div>
  <p class="note" style="margin-top:12px"><b>Başka cihazı izle</b> (kendi telefonunuz için) ya da Demir'in ikinci cihazını aynı aileye bağla:</p>
  <div class="vbtns"><input id="bKod" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" style="max-width:260px;text-transform:uppercase"><button class="btn sm b3" id="bIzle">İzle</button><button class="btn sm b2" id="bBagla">Bu cihazı bağla</button></div>${IZ.aile?`<p class="note">Şu an izlenen kod: <b>${esc(IZ.aile)}</b> <button class="btn sm b2" id="bIzBir">İzlemeyi bırak</button></p>`:''}</div>`}
const izLink=()=>location.origin+location.pathname+'#izle-'+B.aile.replace(/-/g,'');
function msg(t){const m=$('#vMsg');if(m)m.textContent=t}
async function paylas(ad,tip,icerik,baslik){const blob=new Blob([icerik],{type:tip});
 try{const f=new File([blob],ad,{type:tip});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:baslik});return msg('Paylaşıldı.')}}catch(e){if(e&&e.name==='AbortError')return}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);msg(ad+' indirildi. İndirme olmadıysa "Raporu kopyala"yı kullanın.')}catch(e){msg('Bu ekranda dosya indirilemiyor. "Raporu kopyala"yı kullanın.')}}
function csv(D){const q=v=>{v=String(v==null?'':v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 const h=['tarih','saat','bolge','bolum','konu','sonuc','sure_sn','cevap_turu','soru','verilen','dogru_cevap'];
 return '﻿'+[h.join(';')].concat(D.c.map(r=>{const d=new Date(r.t);return[dkey(r.t),`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,wAd(r.w),r.l,r.k,r.ok?'dogru':'yanlis',(r.ms/1000).toFixed(1).replace('.',','),r.y?'yazma':'secmeli',r.q||'',r.v||'',r.d||''].map(q).join(';')})).join('\r\n')}
function rapor(D,A){const ad=S.name||'Demir';const L=[`Hamamcan raporu (${ad}) - ${tarih(Date.now())}`,`Aralık: ${VP.ara?'son '+VP.ara+' gün':'tümü'}`,`Çözülen soru: ${A.top}, doğru: ${A.dog} (%${A.top?Math.round(A.dog/A.top*100):0})`,`Oynama süresi: ${sure(A.gs)} (bugün ${sure(D.gun[A.bug]||0)})`];
 if(A.zayif.length)L.push('Zayıf konular: '+A.zayif.slice(0,4).map(z=>`${z.k} %${Math.round(z.p*100)}`).join(', '));
 const iyi=A.konular.filter(z=>z.n>=5&&z.p>=.85).slice(-3);if(iyi.length)L.push('Güçlü konular: '+iyi.map(z=>`${z.k} %${Math.round(z.p*100)}`).join(', '));
 return L.join('\n')}
function vBind(D,A){
 $('#vBody').querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{const x=b.dataset.x,gun=dkey(Date.now());
  if(x==='csv')paylas(`hamamcan-kayitlar-${gun}.csv`,'text/csv',csv(D),'Hamamcan kayıtları');
  if(x==='json')paylas(`hamamcan-yedek-${gun}.json`,'application/json',JSON.stringify({app:'hamamcan',surum:CON.surum,tarih:Date.now(),ilerleme:D.kaynak==='yerel'?S:{stars:D.stars,score:D.score},kayit:{c:D.c,o:D.o,ev:K.ev},sure:D.gun}),'Hamamcan yedek');
  if(x==='rapor'){const t=rapor(D,A);try{if(navigator.share){await navigator.share({title:'Hamamcan raporu',text:t});return msg('Paylaşıldı.')}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);msg('Rapor panoya kopyalandı, WhatsApp\'a yapıştırabilirsiniz.')}catch(e){msg(t)}}
  if(x==='kopya'){const t=rapor(D,A);try{await navigator.clipboard.writeText(t);msg('Rapor panoya kopyalandı.')}catch(e){msg(t)}}});
 const m2=(id,t)=>{const e=document.getElementById(id);if(e)e.textContent=t};
 $('#msGonder').onclick=async()=>{const t=$('#msMetin').value.trim();if(!t)return m2('msMsg','Önce mesajı yazın.');const r=await veliKaydet(D,V=>{V.mesajlar.unshift({t:Date.now(),metin:t.slice(0,200)});V.mesajlar=V.mesajlar.slice(0,10)});veli();m2('msMsg',r)};
 $('#svAcik').onclick=async e=>{const on=!D.V.sevgi.acik;e.target.classList.toggle('on',on);await veliKaydet(D,V=>{V.sevgi.acik=on});veli()};
 $('#svKaydet').onclick=async()=>{const k=$('#svKim').value.trim()||'Babandan',L=$('#svListe').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,30);m2('svMsg',await veliKaydet(D,V=>{V.sevgi.kimden=k;V.sevgi.liste=L}))};
 $('#oAcik').onclick=async e=>{const on=!D.V.odul.acik;e.target.classList.toggle('on',on);m2('oMsg',await veliKaydet(D,V=>{V.odul.acik=on}));veli()};
 $('#oKaydet').onclick=async()=>{const h=$('#oHedef').value.trim(),k=$('#oKaz').value.trim();m2('oMsg',await veliKaydet(D,V=>{if(h)V.odul.hedef=h;if(k)V.odul.kazandi=k}))};
 if($('#oVer'))$('#oVer').onclick=async()=>{m2('oMsg',await veliKaydet(D,V=>{V.odul.verildi=Date.now()}));veli()};
 $('#vBody').querySelectorAll('[data-onay]').forEach(b=>b.onclick=async()=>{const id=b.dataset.onay;await veliKaydet(D,V=>{V.onay[id]=Date.now()});veli()});
 $('#kKaydet').onclick=async()=>{const ad=$('#kAd').value.trim(),sy=parseInt($('#kSay').value,10)||0;if(!ad)return m2('kMsg','Kitabın adını yazın.');m2('kMsg',await veliKaydet(D,V=>{if(V.kitap.ad!==ad||!V.kitap.id)V.kitap.id=String(Date.now());V.kitap.ad=ad;V.kitap.sayfa=sy}))};
 const imp=$('#vImp');if(imp)imp.onchange=()=>{const f=imp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const j=JSON.parse(rd.result);if(j.app!=='hamamcan'||!j.kayit)throw 0;
   dialog(`<h2>Yedek geri yüklensin mi?</h2><p>${F(j.kayit.c.length)} soru kaydı ve ilerleme bu cihazdakilerle birleştirilecek.</p><div class="homebtns"><button class="btn b2" id="iNo">Vazgeç</button><button class="btn" id="iYes">Geri yükle</button></div>`,()=>{$('#iNo').onclick=closeDlg;$('#iYes').onclick=()=>{
    const ts=new Set(K.c.map(r=>r.t));K.c=K.c.concat(j.kayit.c.filter(r=>!ts.has(r.t))).sort((a,b)=>a.t-b.t);const os=new Set(K.o.map(o=>o.id));K.o=K.o.concat((j.kayit.o||[]).filter(o=>!os.has(o.id))).sort((a,b)=>a.bas-b.bas);
    if(j.ilerleme&&j.ilerleme.stars){for(const[k,v]of Object.entries(j.ilerleme.stars))S.stars[k]=Math.max(S.stars[k]||0,v);S.score=Math.max(S.score,j.ilerleme.score||0);save()}
    for(const[g,s]of Object.entries(j.sure||{}))GUN[g]=Math.max(GUN[g]||0,s);saveT();event('Yedek geri yüklendi');B.cSon=0;saveB();closeDlg();veli()}})}catch(e){msg('Bu dosya bir Hamamcan yedeği değil.')}};rd.readAsText(f)};
 $('#vAll').onclick=e=>{S.unlockAll=!S.unlockAll;e.target.classList.toggle('on',S.unlockAll);save();event(S.unlockAll?'Tüm bölümler açıldı':'Bölüm kilitleri geri açıldı')};
 const iki=(btn,yap)=>{btn.onclick=()=>{if(btn.dataset.sure){yap();btn.textContent='Tamam';btn.disabled=true}else{btn.dataset.sure=1;btn.textContent='Emin misiniz? Evet';btn.classList.remove('b2')}}};
 iki($('#vReset'),()=>{S.stars={};S.score=0;S.seen={story:false,w:{},end:false};S.acc='';save();event('İlerleme sıfırlandı')});
 iki($('#vDel'),()=>{K.c=[];K.o=[];GUN={};saveT();event('Kayıtlar silindi');B.cSon=0;saveB()});
 $('#vPin').onclick=()=>{K.pin='';saveK();pinIste(()=>{event('PIN değiştirildi');veli()})};
 const cek=$('#vCek');if(cek)cek.onclick=async()=>{cek.disabled=true;cek.textContent='Yükleniyor…';try{await bulutCek();veli()}catch(e){cek.textContent='Bağlanılamadı, tekrar dene';cek.disabled=false}};
 const q=id=>document.getElementById(id);
 if(q('bYeni'))q('bYeni').onclick=()=>{B.aile=yeniKod();B.cSon=0;B.oSon=0;B.son=0;saveB();event('Bulut eşitleme açıldı');bulutGonder().then(()=>veli());veli()};
 if(q('bBagla'))q('bBagla').onclick=()=>{const k=kodTemiz(q('bKod').value);if(k.length<19)return msg('Kod 16 harf/rakam olmalı.');B.aile=k;B.cSon=0;B.oSon=0;B.son=0;saveB();event('Cihaz aileye bağlandı');bulutGonder().then(()=>veli());veli()};
 if(q('bIzle'))q('bIzle').onclick=async()=>{const k=kodTemiz(q('bKod').value);if(k.length<19)return alertMsg('Kod 16 harf/rakam olmalı.');izle(k)};
 if(q('bIzBir'))q('bIzBir').onclick=()=>{IZ={aile:'',rows:{},son:'1970-01-01T00:00:00Z',cekildi:0};saveIZ();VP.kay='yerel';veli()};
 if(q('bOff'))q('bOff').onclick=()=>{B.aile='';saveB();event('Bulut eşitleme kapatıldı');veli()};
 if(q('bNow'))q('bNow').onclick=async()=>{q('bNow').textContent='Gönderiliyor…';await bulutGonder();veli()};
 if(q('bLink'))q('bLink').onclick=async()=>{const u=izLink();try{if(navigator.share){await navigator.share({title:'Hamamcan ebeveyn bağlantısı',url:u});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(u);msg('Bağlantı kopyalandı: '+u)}catch(e){msg(u)}};}
function alertMsg(t){msg(t)}
async function izle(k){if(IZ.aile!==k)IZ={aile:k,rows:{},son:'1970-01-01T00:00:00Z',cekildi:0};saveIZ();VP.kay='bulut';msg('Kayıtlar yükleniyor…');try{await bulutCek()}catch(e){}veli()}
/* izleme bağlantısı: ...#izle-KOD */
if(/^#izle-[A-Z0-9]{16}$/i.test(location.hash)){const k=kodTemiz(location.hash.slice(6));history.replaceState(null,'',location.pathname);setTimeout(()=>pinIste(()=>izle(k)),300)}
