
/* ---------- soru tipleri (icerik.js'deki "tipler" bu anahtarları kullanır) ---------- */
const w1d=L=>{const d=L+3;return[d,10**(d-1),10**d-1]};
const TIP={
 /* Sayılar */
 bas:{k:'Basamak değeri',f(L){const[d,lo,hi]=w1d(L);let n,s,k;do{n=R(lo,hi);s=String(n);k=R(0,d-1)}while(s[k]==='0');const dig=+s[k],p=d-1-k,v=dig*10**p;
  return{text:`<span class="big">${numHL(n,k)}</span>Kırmızı rakamın basamak değeri kaçtır?`,opts:mc(v,[dig*10**(p+1),p>0?dig*10**(p-1):dig*10,dig,dig*10**(p+2)]),ex:`${dig} rakamı ${BN[p]} basamağında. Basamak değeri ${F(v)} olur.`,ans:v}}},
 buy:{k:'Sayıları karşılaştırma',f(L){const[d,lo,hi]=w1d(L);const base=R(lo,hi),set=new Set([base]);while(set.size<4){const s=String(base).split('');const k=R(0,d-1);s[k]=String(k===0?R(1,9):R(0,9));set.add(+s.join(''))}
  const a=[...set],big=Math.random()<.5,ans=big?Math.max(...a):Math.min(...a);
  return{text:`Hangisi en <b>${big?'büyük':'küçük'}</b> sayıdır?`,opts:shuf(a.map(v=>({h:F(v),ok:v===ans}))),ex:`Soldaki basamaktan başlayarak karşılaştır. En ${big?'büyük':'küçük'} sayı ${F(ans)}.`,ans}}},
 yuv:{k:'Yuvarlama',f(L){const[d,lo,hi]=w1d(L);const u=[10,100,1000][L-1],nn=['onluğa','yüzlüğe','binliğe'][L-1];let n;do{n=R(lo,hi)}while(n%u===0);const dn=Math.floor(n/u)*u,up=dn+u,ans=Math.round(n/u)*u;
  return{text:`<span class="big">${F(n)}</span>Bu sayıyı en yakın <b>${nn}</b> yuvarla.`,opts:mc(ans,[ans===up?dn:up,ans+u,Math.max(ans-u,0)||ans+2*u,n]),ex:`${F(n)} sayısı ${F(dn)} ile ${F(up)} arasında. `+(n-dn===u/2?`Tam ortada olduğu için yukarı yuvarlanır: ${F(ans)}.`:`${F(ans)} sayısına daha yakın.`),ans}}},
 oku:{k:'Sayıların okunuşu',f(L){const[d,lo,hi]=w1d(L);const n=R(lo,hi),wr=[];while(wr.length<6){const s=String(n).split('');const k=R(1,d-1);s[k]=String(R(0,9));wr.push(+s.join(''))}wr.push(Math.floor(n/10)*10===n?n+1:Math.floor(n/10)*100+n%10);
  return{text:`<span class="say">“${words(n)}”</span>Bu sayı hangisidir?`,opts:mc(n,wr),ex:`${words(n)} = ${F(n)}`,ans:n}}},
 oru:{k:'Örüntüler',f(L){const[d,lo,hi]=w1d(L);const st=pick(L===1?[10,50,100,200]:L===2?[100,250,500,1000]:[1000,2500,5000,10000]),dir=Math.random()<.7?1:-1;const a=dir>0?R(lo,hi-5*st):R(lo+5*st,hi);const seq=[0,1,2,3].map(i=>a+dir*st*i),ans=a+dir*st*4;
  return NQ(`<span class="big" style="font-size:clamp(22px,5.5vw,34px);white-space:normal">${seq.map(F).join(', ')}, ?</span>Örüntüde sıradaki sayı hangisi?`,ans,[ans+st,ans-st,ans+dir*st*2,ans+dir*(st/10)],`Her adımda ${dir>0?'+':'−'}${F(st)}. ${F(seq[3])} ${dir>0?'+':'−'} ${F(st)} = ${F(ans)}`)}},
 /* Toplama - çıkarma */
 top:{k:'Toplama',f(L){const rg=RG[L-1],a=R(...rg),b=R(rg[0],rg[1]-Math.floor(rg[1]/3)),ans=a+b;return NQ(`<span class="big">${F(a)} + ${F(b)} = ?</span>`,ans,near(ans,[10,-10,100,-100,1,-1000]),`${F(a)} + ${F(b)} = ${F(ans)}. Birler basamağından başla, eldeyi unutma!`)}},
 cik:{k:'Çıkarma',f(L){const rg=RG[L-1],a=R(rg[0]*2,rg[1]),b=R(rg[0],a-rg[0]),ans=a-b;return NQ(`<span class="big">${F(a)} − ${F(b)} = ?</span>`,ans,near(ans,[10,-10,100,-100,1,1000]),`${F(a)} − ${F(b)} = ${F(ans)}. Kontrol: ${F(ans)} + ${F(b)} = ${F(a)}.`)}},
 eks:{k:'Eksik sayıyı bulma',f(L){const rg=RG[L-1],c=R(rg[0]*2,rg[1]),b=R(rg[0],c-rg[0]),a=c-b;return Math.random()<.5?NQ(`<span class="big">? + ${F(b)} = ${F(c)}</span>Eksik sayı kaç?`,a,near(a,[10,-10,100,-100,b-a]),`Eksik toplananı bulmak için çıkarırız: ${F(c)} − ${F(b)} = ${F(a)}.`)
   :NQ(`<span class="big">${F(c)} − ? = ${F(b)}</span>Eksik sayı kaç?`,a,near(a,[10,-10,100,-100,b+c-a]),`${F(c)} − ${F(b)} = ${F(a)}. Kontrol: ${F(c)} − ${F(a)} = ${F(b)}.`)}},
 tah:{k:'Tahmin etme',f(L){const rg=RG[L-1],u=L===3?1000:100,a=R(...rg),b=R(...rg),ra=Math.round(a/u)*u,rb=Math.round(b/u)*u,ans=ra+rb;
  return{text:`<span class="big">${F(a)} + ${F(b)}</span>Sayıları en yakın ${u===100?'yüzlüğe':'binliğe'} yuvarlayarak toplamı tahmin et.`,opts:mc(ans,[ans+u,ans-u,a+b,ans+2*u]),ex:`${F(a)} → ${F(ra)}, ${F(b)} → ${F(rb)}. Tahmin: ${F(ra)} + ${F(rb)} = ${F(ans)}.`,ans}}},
 /* Çarpma */
 ceks:{k:'Eksik çarpan',f(){const a=R(2,10),b=R(2,10),c=a*b;return NQ(`<span class="big">? × ${b} = ${c}</span>Eksik sayı kaç?`,a,near(a,[1,-1,2,-2]),`${a} × ${b} = ${c} olduğu için eksik sayı ${a}. (${c} ÷ ${b} = ${a})`)}},
 ctab:{k:'Çarpım tablosu',f(){return carp('tab',R(2,10),R(2,10))}},
 c21:{k:'İki basamaklı × bir basamaklı',f(){return carp('iki',R(12,49),R(2,9))}},
 c10:{k:'10, 100, 1000 ile çarpma',f(L){return carp('on',R(2,99),pick(L>=3?[10,100,1000]:[10,100]))}},
 c32:{k:'Üç basamaklı × iki basamaklı',f(){return carp('ikiiki',R(101,499),R(11,39))}},
 c22:{k:'İki basamaklı × iki basamaklı',f(){return carp('ikiiki',R(12,39),R(11,25))}},
 c31:{k:'Üç basamaklı × bir basamaklı',f(){return carp('uc',R(101,399),R(2,9))}},
 /* Bölme */
 btab:{k:'Bölme tablosu',f(){const b=R(2,10),q=R(2,10),a=b*q;return NQ(`<span class="big">${a} ÷ ${b} = ?</span>`,q,near(q,[1,-1,2,-2]),`${a} ÷ ${b} = ${q}, çünkü ${q} × ${b} = ${a}.`)}},
 beks:{k:'Eksik bölen',f(){const b=R(2,10),q=R(2,10),a=b*q;return NQ(`<span class="big">${a} ÷ ? = ${q}</span>Eksik sayı kaç?`,b,near(b,[1,-1,2,q-b]),`${a} ÷ ${b} = ${q}, çünkü ${q} × ${b} = ${a}.`)}},
 btam:{k:'Kalansız bölme',f(L){const b=R(2,9),q=R(11,L===3?120:60),a=b*q;return NQ(`<span class="big">${F(a)} ÷ ${b} = ?</span>`,q,near(q,[1,-1,10,-10,2]),`${F(a)} ÷ ${b} = ${q}. Kontrol: ${q} × ${b} = ${F(a)}.`)}},
 b10:{k:'10, 100, 1000 ile bölme',f(L){const b=pick(L>=3?[10,100,1000]:[10,100]),q=R(2,99),a=q*b;return NQ(`<span class="big">${F(a)} ÷ ${F(b)} = ?</span>`,q,[q*10,Math.floor(q/10)||q+10,q+1,q*100],`${F(b)} ile bölerken sağdan ${SIF[b]} sıfır sileriz: ${F(a)} ÷ ${F(b)} = ${q}.`)}},
 b2b:{k:'İki basamaklıya bölme',f(L){const b=R(11,L>=3?35:20),q=R(4,L>=3?60:20),a=b*q;return NQ(`<span class="big">${F(a)} ÷ ${b} = ?</span>`,q,near(q,[1,-1,10,-10,2]),`${F(a)} ÷ ${b} = ${q}. Kontrol: ${q} × ${b} = ${F(a)}. İpucu: ${b} sayısını onluğa yuvarlayıp tahmin et, sonra kontrol et.`)}},
 bkal:{k:'Kalanlı bölme',f(){const b=R(3,9),q=R(10,60),rem=R(1,b-1),a=b*q+rem;return NQ(`<span class="big">${a} ÷ ${b}</span>Bu bölmede <b>kalan</b> kaçtır?`,rem,[rem+1,rem-1,b,q%10,0].filter(x=>x<b+1),`${b} × ${q} = ${b*q}. ${a} − ${b*q} = ${rem}. Kalan her zaman bölenden (${b}) küçüktür.`)}},
 bbol:{k:'Kalanlı bölme',f(){const b=R(3,9),q=R(10,60),rem=R(1,b-1),a=b*q+rem;return NQ(`<span class="big">${a} ÷ ${b}</span>Bu bölmede <b>bölüm</b> kaçtır?`,q,near(q,[1,-1,10,rem]),`${b} × ${q} = ${b*q}, kalan ${rem}. Bölüm ${q}.`)}},
 /* Kesirler */
 kboya:{k:'Kesirleri tanıma',f(L){const d=R(2,L===1?8:12),n=R(1,d-1),vis=Math.random()<.5||d>8?barF(n,d):pie(n,d);
  return FQ(`Boyalı kısım bütünün kaçta kaçıdır?`,`${n}/${d}`,[`${d-n}/${d}`,`${d}/${n}`,`${n}/${d+1}`,`${n+1}/${d}`,`${n}/${d-1||3}`],`Bütün ${d} eş parçaya bölünmüş, ${n} tanesi boyalı: ${n}/${d}.`,vis)}},
 kbirim:{k:'Birim kesirleri karşılaştırma',f(){const ds=shuf([2,3,4,5,6,7,8,9,10]).slice(0,4),big=Math.random()<.5,ans=big?Math.min(...ds):Math.max(...ds);
  return{text:`Hangisi en <b>${big?'büyük':'küçük'}</b> kesirdir?`,opts:shuf(ds.map(d=>({h:fr(1,d),ok:d===ans}))),ex:`Payı 1 olan kesirlerde paydası küçük olan daha büyüktür. Bütün az parçaya bölünürse parçalar büyük olur!`,vis:pie(1,ans),ans:'1/'+ans}}},
 kkac:{k:'Bütün ve birim kesir',f(){const d=R(2,10);return NQ(`Bir bütünde kaç tane ${fr(1,d)} vardır?`,d,[d+1,d-1,1,2*d],`Bütün ${d} eş parçaya bölünür, yani ${d} tane ${fr(1,d)} bir bütün eder.`,pie(1,d))}},
 kcok1:{k:'Bir çokluğun kesri',f(){const d=R(2,6),q=R(2,9),tot=d*q,th=pick(['ceviz','misket','çilek','kurabiye']);return NQ(`${tot} tane ${th} var. Bunların ${fr(1,d)} kadarı kaç tanedir?`,q,near(q,[1,-1,d,q]),`${fr(1,d)} bulmak için ${d}'e böleriz: ${tot} ÷ ${d} = ${q}.`)}},
 kesit:{k:'Kesirleri karşılaştırma',f(){const d=R(5,12),ns=shuf([...Array(d-1)].map((_,i)=>i+1)).slice(0,4),big=Math.random()<.5,ans=big?Math.max(...ns):Math.min(...ns);
  return{text:`Hangisi en <b>${big?'büyük':'küçük'}</b> kesirdir?`,opts:shuf(ns.map(n=>({h:fr(n,d),ok:n===ans}))),ex:`Paydaları eşit kesirlerde payı ${big?'büyük':'küçük'} olan daha ${big?'büyük':'küçük'}tür: ${fr(ans,d)}.`,ans:ans+'/'+d}}},
 kbil:{k:'Basit ve bileşik kesir',f(){const bil=Math.random()<.5,d=R(3,9),list=[];const tgt=bil?`${R(d,d+6)}/${d}`:`${R(1,d-1)}/${d}`;while(list.length<3){const dd=R(3,9),k=bil?`${R(1,dd-1)}/${dd}`:`${R(dd,dd+6)}/${dd}`;if(!list.includes(k))list.push(k)}
  return FQ(`Hangisi <b>${bil?'bileşik':'basit'}</b> kesirdir?`,tgt,list,bil?'Payı paydasına eşit ya da paydasından büyük olan kesirlere bileşik kesir denir.':'Payı paydasından küçük olan kesirlere basit kesir denir.')}},
 ktop:{k:'Kesirlerle toplama',f(){const d=R(5,12),a=R(1,d-2),b=R(1,d-1-a),s=a+b;return FQ(`<span class="big">${fr(a,d)} + ${fr(b,d)} = ?</span>`,`${s}/${d}`,[`${s}/${2*d}`,`${s+1}/${d}`,`${Math.abs(a-b)||s+2}/${d}`,`${a*b}/${d}`],`Paydalar eşitse paylar toplanır, payda aynı kalır: ${fr(a+'+'+b,d)} = ${fr(s,d)}.`,barF(s,d))}},
 kcik:{k:'Kesirlerle çıkarma',f(){const d=R(5,12),a=R(2,d-1),b=R(1,a-1),s=a-b;return FQ(`<span class="big">${fr(a,d)} − ${fr(b,d)} = ?</span>`,`${s}/${d}`,[`${s}/${d+1}`,`${s+1}/${d}`,`${a+b}/${d}`,`${s}/${2*d}`],`Paydalar eşitse paylar çıkarılır, payda aynı kalır: ${fr(a+'−'+b,d)} = ${fr(s,d)}.`)}},
 kcokn:{k:'Bir çokluğun kesri',f(){const d=R(3,8),n=R(2,d-1),q=R(2,9),tot=d*q,ans=n*q;return NQ(`${tot} TL harçlığın ${fr(n,d)} kadarı kaç TL eder?`,ans,near(ans,[q,-q,d,1,-1]),`Önce ${fr(1,d)}: ${tot} ÷ ${d} = ${q}. Sonra ${n} katı: ${q} × ${n} = ${ans} TL.`)}},
 ktam:{k:'Tam sayılı kesir',f(){const d=R(2,6),w=R(1,3),n=R(1,d-1),top=w*d+n;
  return FQ(`${fr(top,d)} kesrini <b>tam sayılı kesir</b> olarak yaz.`,`${w} ${n}/${d}`,[`${w+1} ${n}/${d}`,`${n} ${w}/${d}`,`${w} ${n}/${top}`,`${w+2} ${n}/${d}`],`${top} ÷ ${d} = ${w}, kalan ${n}. Yani ${w} tam ${fr(n,d)}.`)}},
 /* Geometri ve ölçme */
 kenar:{k:'Geometrik şekiller',f(){const k=pick([3,4,5,6,8]),nm={3:'üçgen',4:'dörtgen',5:'beşgen',6:'altıgen',8:'sekizgen'}[k],kos=Math.random()<.5;return NQ(`Bu şeklin kaç ${kos?'köşesi':'kenarı'} var?`,k,[k+1,k-1,k+2],`Bu bir ${nm}. ${k} kenarı ve ${k} köşesi vardır.`,poly(k))}},
 aci:{k:'Açılar',f(){const kind=pick(['dar','dik','genis','dogru','dar','genis']),deg=kind==='dar'?R(3,8)*10:kind==='dik'?90:kind==='genis'?R(11,16)*10:180;
  const nm={dar:'Dar açı',dik:'Dik açı',genis:'Geniş açı',dogru:'Doğru açı'}[kind];return TQ('Bu açının çeşidi nedir?',nm,['Dar açı','Dik açı','Geniş açı','Doğru açı'],'Dik açıdan küçük olan dar, dik açıdan büyük olan geniştir. Dik açı bir köşe gibi, doğru açı düz bir çizgi gibidir.',ang(deg))}},
 uzun:{k:'Uzunluk ölçme',f(){const ty=pick(['mcm','cmm','kmm']);if(ty==='mcm'){const m=R(2,9);return NQ(`${m} metre kaç santimetredir?`,m*100,[m*10,m*1000,m],`1 m = 100 cm. ${m} m = ${m*100} cm.`)}
  if(ty==='cmm'){const m=R(2,9);return NQ(`${m*100} santimetre kaç metredir?`,m,[m*10,m*100,m+1],`100 cm = 1 m. ${m*100} cm = ${m} m.`)}
  const k=R(2,9);return NQ(`${k} kilometre kaç metredir?`,k*1000,[k*100,k*10,k*10000],`1 km = 1.000 m. ${k} km = ${F(k*1000)} m.`)}},
 cevre:{k:'Çevre',f(){const w=R(4,15),h=R(2,w-1),ans=2*(w+h);return NQ('Dikdörtgenin çevresi kaç cm?',ans,[w*h,w+h,2*w+h,ans+2],`Çevre tüm kenarların toplamı: ${w} + ${h} + ${w} + ${h} = ${ans} cm.`,rectV(w,h))}},
 kare:{k:'Çevre',f(){const s=R(3,15),ans=4*s;return NQ('Karenin çevresi kaç cm?',ans,[2*s,s*s,3*s,ans+4],`Karenin 4 kenarı eşittir: ${s} × 4 = ${ans} cm.`,rectV(s,s,'cm',true))}},
 ters:{k:'Çevre',f(){const s=R(3,15);return NQ(`Çevresi ${4*s} cm olan bir karenin bir kenarı kaç cm?`,s,[2*s,s+1,s-1,4*s-4],`Karenin 4 eşit kenarı var: ${4*s} ÷ 4 = ${s} cm.`,rectV(s,s,'cm',true).replace(new RegExp(`>${s} cm<`,'g'),'>? cm<'))}},
 saat:{k:'Saat okuma',f(L){const h=R(1,12),m=L===2?pick([0,15,30,45,0,30]):R(0,11)*5,ans=`${h}:${pad(m)}`;const mh=m/5||12;
  return TQ('Saat kaçı gösteriyor?',ans,[`${mh}:${pad((h*5)%60)}`,`${h%12+1}:${pad(m)}`,`${h}:${pad((m+15)%60)}`,`${h===1?12:h-1}:${pad(m)}`,`${h}:${pad((m+5)%60)}`],`Kısa ok (akrep) saati, uzun kırmızı ok (yelkovan) dakikayı gösterir. Saat ${ans}.`,clockV(h,m))}},
 kg:{k:'Kütle ölçme',f(){const k=R(1,5),g=R(1,9)*100,ans=k*1000+g;return NQ(`${k} kg ${g} g kaç gramdır?`,ans,[k*100+g,k+g,ans+1000,k*1000],`1 kg = 1.000 g. ${k} kg ${g} g = ${F(k*1000)} + ${g} = ${F(ans)} g.`)}},
 alan:{k:'Alan',f(){const w=R(3,7),h=R(2,5),cut=Math.random()<.5,cw=cut?R(1,w-2):0,ch=cut?R(1,h-1):0,ans=w*h-cw*ch;return NQ('Boyalı bölgenin alanı kaç birim karedir?',ans,[ans+1,ans-1,2*(w+h),ans+2],`Boyalı kareleri say: ${cut?`${w} × ${h} = ${w*h}, köşeden eksik ${cw*ch} kare, ${w*h} − ${cw*ch} = ${ans}`:`${w} sıra × ${h} = ${ans}`} birim kare.`,gridV(w,h,cw,ch))}},
 zaman:{k:'Zaman ölçme',f(){const ty=pick([['saat','dakika',60],['dakika','saniye',60],['hafta','gün',7],['yıl','ay',12],['gün','saat',24]]),n=R(2,ty[2]===24?4:6),ans=n*ty[2];return NQ(`${n} ${ty[0]} kaç ${ty[1]}?`,ans,[ans+ty[2],ans-ty[2],n*10,n*100],`1 ${ty[0]} = ${ty[2]} ${ty[1]}. ${n} × ${ty[2]} = ${ans} ${ty[1]}.`)}},
 litre:{k:'Sıvı ölçme',f(){const l=R(1,5),m=R(1,9)*100,ans=l*1000+m;return Math.random()<.5?NQ(`${l} L kaç mL?`,l*1000,[l*100,l*10,l*10000],`1 L = 1.000 mL. ${l} L = ${F(l*1000)} mL.`):NQ(`${l} L ${m} mL kaç mL?`,ans,[l*100+m,l+m,ans+1000,l*1000],`1 L = 1.000 mL. ${F(l*1000)} + ${m} = ${F(ans)} mL.`)}},

 ksay:{k:'Kesirler ve sayı doğrusu',f(){const d=pick([2,3,4,5,6,8,10]),n=R(1,d-1);return FQ('Sayı doğrusunda kırmızı nokta hangi kesri gösteriyor?',`${n}/${d}`,[`${d-n}/${d}`,`${n}/${d+1}`,`${n+1}/${d}`,`${d}/${n}`],`0 ile 1 arası ${d} eş parçaya bölünmüş. Nokta ${n}. çizgide: ${n}/${d}.`,numLine(n,d))}},
 ucgen:{k:'Üçgenler',f(){const kind=pick(['es','ik','ce']);let a,b,c;if(kind==='es'){a=b=c=R(3,12)}else if(kind==='ik'){a=b=R(4,12);c=R(2,a+a-1);if(c===a)c=a>3?a-1:a+1}else{do{a=R(3,12);b=R(3,12);c=R(3,12)}while(a===b||b===c||a===c||a+b<=c||a+c<=b||b+c<=a)}
  const nm={es:'Eşkenar üçgen',ik:'İkizkenar üçgen',ce:'Çeşitkenar üçgen'}[kind];return TQ('Kenar uzunluklarına göre bu üçgen hangisidir?',nm,['Eşkenar üçgen','İkizkenar üçgen','Çeşitkenar üçgen'],'Üç kenarı eşitse eşkenar, iki kenarı eşitse ikizkenar, hiçbir kenarı eşit değilse çeşitkenar üçgendir.',triV(kind,a,b,c))}},
 simetri:{k:'Simetri',f(){if(Math.random()<.6){const S1=['A','H','M','O','T','U','V','W','X','Y'],N1=['F','G','J','L','N','P','R','S','Z'],var_=Math.random()<.6,ans=var_?pick(S1):pick(N1),wr=shuf(var_?N1:S1).slice(0,3);
   return{text:`Hangi harfin <b>dikey simetri doğrusu ${var_?'vardır':'yoktur'}</b>?`,opts:shuf([{h:`<span style="font-size:34px">${ans}</span>`,ok:true}].concat(wr.map(w=>({h:`<span style="font-size:34px">${w}</span>`,ok:false})))),ex:`Harfi ortadan dikey bir çizgiyle katladığını düşün. İki yarısı üst üste geliyorsa simetri doğrusu vardır. ${ans} harfinde ${var_?'var':'yok'}.`,ans}}
  const sh=pick([['kare',4],['dikdörtgen',2],['eşkenar üçgen',3]]);return NQ(`Bir <b>${sh[0]}</b> kaç tane simetri doğrusuna sahiptir?`,sh[1],[1,2,3,4,0].filter(x=>x!==sh[1]),`${sh[0][0].toLocaleUpperCase('tr')+sh[0].slice(1)} şeklini ${sh[1]} farklı çizgi boyunca katlayınca iki yarısı tam üst üste gelir.`,sh[0]==='kare'?rectV(6,6,'cm',true):sh[0]==='dikdörtgen'?rectV(9,5):poly(3))}},
 dogru:{k:'Doğru, ışın, doğru parçası',f(){const k=pick(['dogru','isin','parca']),nm={dogru:'Doğru',isin:'Işın',parca:'Doğru parçası'}[k];return TQ('Şekildeki çizgi hangisidir?',nm,['Doğru','Işın','Doğru parçası'],'Doğru iki yönde sonsuza uzanır (iki ucu oklu). Işın bir noktadan başlar, tek yönde uzanır (tek ok). Doğru parçasının iki ucu da noktadır, ölçülebilir.',lineV(k))}},
 ton:{k:'Kütle ölçme',f(){const ty=pick(['tkg','kgt','gmg']);if(ty==='tkg'){const t=R(2,9);return NQ(`${t} ton kaç kilogramdır?`,t*1000,[t*100,t*10,t*10000],`1 ton = 1.000 kg. ${t} ton = ${F(t*1000)} kg.`)}
  if(ty==='kgt'){const t=R(2,9);return NQ(`${F(t*1000)} kilogram kaç tondur?`,t,[t*10,t*100,t+1],`1.000 kg = 1 ton. ${F(t*1000)} kg = ${t} ton.`)}
  const g=R(2,9);return NQ(`${g} gram kaç miligramdır?`,g*1000,[g*100,g*10,g*10000],`1 g = 1.000 mg. ${g} g = ${F(g*1000)} mg.`)}},
 /* Veri */
 vgraf:{k:'Sütun grafiği okuma',f(L){const d=veriSet(L),G=d.items,ty=pick(L===1?['enc','kac','enc','kac']:L===2?['kac','fark','enc','top']:['fark','top','fark','kat']);const vis=barV(d);
  if(ty==='enc'){const big=Math.random()<.6,ans=G.reduce((a,b)=>(big?b.v>a.v:b.v<a.v)?b:a);if(G.filter(x=>x.v===ans.v).length>1)return TIP.vgraf.f(L);return TQ(`Grafiğe göre en ${big?'çok':'az'} hangisi seçilmiş?`,ans.n,G.map(x=>x.n),`Sütunlara bak: en ${big?'uzun':'kısa'} sütun ${ans.n} (${ans.v}).`,vis)}
  if(ty==='kac'){const x=pick(G);return NQ(`Grafiğe göre <b>${x.n}</b> kaç ${d.birim}?`,x.v,[x.v+d.st,x.v-d.st,x.v+1],`${x.n} sütununun tepesinden soldaki sayılara bak: ${x.v}.`,vis)}
  if(ty==='top'){const t=G.reduce((a,b)=>a+b.v,0);return NQ(`Grafiğe göre toplam kaç ${d.birim}?`,t,[t+d.st,t-d.st,t+10],`${G.map(x=>x.v).join(' + ')} = ${t}.`,vis)}
  const[x,y]=shuf(G).slice(0,2);if(x.v===y.v)return TIP.vgraf.f(L);const a=x.v>y.v?x:y,b=x.v>y.v?y:x;
  if(ty==='kat'&&a.v%b.v===0&&b.v>0&&a.v!==b.v)return NQ(`${a.n} sayısı ${b.n} sayısının kaç katıdır?`,a.v/b.v,[a.v-b.v,a.v/b.v+1,2],`${a.v} ÷ ${b.v} = ${a.v/b.v}.`,vis);
  return NQ(`${a.n}, ${abl(b.n)} kaç fazla?`,a.v-b.v,[a.v+b.v,a.v-b.v+d.st,a.v],`${a.v} − ${b.v} = ${a.v-b.v}.`,vis)}},
 vtablo:{k:'Tablo okuma',f(L){const gun=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma'],v=gun.map(()=>R(1,L===1?9:L===2?25:60)*(L===3?2:1)),ty=pick(['top','fark','enc']);const vis=`<table class="vtab"><tr><th>Gün</th><th>Okunan sayfa</th></tr>${gun.map((g,i)=>`<tr><td>${g}</td><td>${v[i]}</td></tr>`).join('')}</table>`;
  if(ty==='top'){const t=v.reduce((a,b)=>a+b,0);return NQ(`${isim()} bu hafta toplam kaç sayfa okumuş?`,t,[t+10,t-10,t+1],`${v.join(' + ')} = ${t} sayfa.`,vis)}
  if(ty==='enc'){const m=Math.max(...v);if(v.filter(x=>x===m).length>1)return TIP.vtablo.f(L);return TQ('En çok sayfa hangi gün okunmuş?',gun[v.indexOf(m)],gun,`Tablodaki en büyük sayı ${m}, o gün ${gun[v.indexOf(m)]}.`,vis)}
  const i=R(0,4);let j=R(0,4);if(i===j)j=(i+1)%5;const a=Math.max(v[i],v[j]),b=Math.min(v[i],v[j]);return NQ(`${gun[i]} ve ${gun[j]} günlerinde okunan sayfa sayılarının farkı kaçtır?`,a-b,[a+b,a-b+1,a],`${a} − ${b} = ${a-b}.`,vis)}},
 vcetele:{k:'Çetele ve sıklık tablosu',f(){const n=R(3,18);return NQ('Çetelede kaç tane işaret var?',n,[n+1,n-1,n+5,n-5],`Her demet 5'tir. ${Math.floor(n/5)} demet = ${Math.floor(n/5)*5}, artı ${n%5} tek çizgi = ${n}.`,cetV(n))}},
 /* Problemler */
 p1:{k:'Toplama problemi',f(){const a=R(120,480),b=R(110,450);return NQ(`Hamamcan sabah ${a} köpük balonu yaptı, öğleden sonra ${b} balon daha yaptı. Toplam kaç balon yaptı?`,a+b,near(a+b,[10,-10,100,-100]),`Toplam için toplarız: ${a} + ${b} = ${a+b}.`)}},
 p2:{k:'Çıkarma problemi',f(){const a=R(400,950),b=R(120,a-100);return NQ(`Bir kütüphanede ${a} kitap vardı. ${b} kitap ödünç verildi. Kaç kitap kaldı?`,a-b,near(a-b,[10,-10,100,-100]),`Kalanı bulmak için çıkarırız: ${a} − ${b} = ${a-b}.`)}},
 p3:{k:'Çarpma problemi',f(L){const b=R(4,12),a=R(3,L===1?9:25);return NQ(`Her pakette ${b} kurabiye var. ${a} pakette toplam kaç kurabiye vardır?`,a*b,near(a*b,[a,-a,b,-b]),`${a} paket × ${b} kurabiye = ${a*b} kurabiye.`)}},
 p4:{k:'Bölme problemi',f(L){const b=R(3,9),q=R(4,L===1?10:30);return NQ(`${b*q} misket ${b} arkadaşa eşit paylaştırıldı. Her biri kaç misket aldı?`,q,near(q,[1,-1,2,-2,10]),`Eşit paylaştırmak bölmedir: ${b*q} ÷ ${b} = ${q}.`)}},
 p5:{k:'İki işlemli problem',f(){const p=R(8,25),g=R(3,7),T=p*g+R(20,150);return NQ(`${isim()} her gün ${p} sayfa kitap okuyor. ${T} sayfalık kitabı ${g} gün okuduktan sonra kaç sayfası kalır?`,T-p*g,[p*g,T-p,T-p*g+p,T-p*g-10],`Önce okunan: ${p} × ${g} = ${p*g}. Kalan: ${T} − ${p*g} = ${T-p*g} sayfa.`)}},
 p6:{k:'Para problemi',f(){const x=R(6,45),n=R(2,6),tot=x*n,pay=Math.ceil((tot+1)/50)*50+(Math.random()<.5?0:50);return NQ(`Tanesi ${x} TL olan defterden ${n} tane alan ${isim()} kasiyere ${pay} TL verdi. Kaç TL para üstü alır?`,pay-tot,[tot,pay-x,pay-tot+10,pay-tot-10],`Önce toplam fiyat: ${x} × ${n} = ${tot} TL. Para üstü: ${pay} − ${tot} = ${pay-tot} TL.`)}},
 p7:{k:'İki işlemli problem',f(){const a=R(4,25),k=R(3,20),ans=a*2+k*4;return NQ(`Bir çiftlikte ${a} tavuk ve ${k} koyun var. Toplam kaç ayak vardır?`,ans,[a+k,(a+k)*4,(a+k)*2,ans+2],`Tavuklar: ${a} × 2 = ${a*2}. Koyunlar: ${k} × 4 = ${k*4}. Toplam ${a*2} + ${k*4} = ${ans}.`)}},
 p8:{k:'Kat problemi',f(){const a=R(6,40),m=R(2,5),ans=a+a*m;return NQ(`Hamamcan'ın ${a} kalemi var. ${poss(isim())} kalemi onunkinin ${m} katı. İkisinin toplam kaç kalemi var?`,ans,[a*m,a+m,ans+a,ans-1],`${m} katı: ${a} × ${m} = ${a*m}. Toplam: ${a} + ${a*m} = ${ans}.`)}},
 p9:{k:'İki işlemli problem',f(){const s=R(25,60),i=R(5,s-5),b=R(3,30),ans=s-i+b;return NQ(`Bir otobüste ${s} yolcu vardı. Durakta ${i} kişi indi, ${b} kişi bindi. Otobüste kaç yolcu oldu?`,ans,[s-i,s+b,s-i-b,s+i+b],`İnenler çıkar, binenler eklenir: ${s} − ${i} + ${b} = ${ans}.`)}},
 p10:{k:'Kesir problemi',f(){const d=R(3,8),n=R(2,d-1),q=R(5,25),tot=d*q;return NQ(`${isim()} ${tot} TL harçlığının ${fr(n,d)} kadarını harcadı. Kaç TL harcadı?`,n*q,[q,tot-n*q,n*q+q,n*d],`${tot} ÷ ${d} = ${q}, ${q} × ${n} = ${n*q} TL.`)}},
 p11:{k:'Kalanlı bölme problemi',f(){const b=R(3,6),q=R(5,12),r=R(1,b-1),a=b*q+r;return NQ(`${a} öğrenci ${b} kişilik sıralara oturacak. Hepsinin oturması için en az kaç sıra gerekir?`,q+1,[q,q+2,r,a-b],`${a} ÷ ${b} = ${q}, kalan ${r}. Artan ${r} öğrenci için bir sıra daha gerekir: ${q} + 1 = ${q+1}.`)}}
};
const RG=[[100,899],[1000,8999],[10000,59999]];
function numLine(n,d){const x0=20,x1=300,w=(x1-x0)/d;let s=`<line x1="${x0}" y1="40" x2="${x1}" y2="40" stroke="#1d2b4f" stroke-width="3"/>`;for(let i=0;i<=d;i++){const x=x0+i*w;s+=`<line x1="${x}" y1="${i%d===0?28:32}" x2="${x}" y2="${i%d===0?52:48}" stroke="#1d2b4f" stroke-width="${i%d===0?3:2}"/>`}
 s+=`<text x="${x0}" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2b4f">0</text><text x="${x1}" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2b4f">1</text><circle cx="${x0+n*w}" cy="40" r="8" fill="#e8474b" stroke="#fff" stroke-width="2"/>`;return `<svg class="vis w" viewBox="0 0 320 84">${s}</svg>`}
function triV(kind,a,b,c){const P=kind==='es'?[[110,18],[30,150],[190,150]]:kind==='ik'?[[110,14],[50,150],[170,150]]:[[70,22],[20,150],[205,150]];const L=[[P[0],P[1],a],[P[0],P[2],b],[P[1],P[2],c]];
 const t=L.map(([p,q,v])=>{const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,cx=(P[0][0]+P[1][0]+P[2][0])/3,cy=(P[0][1]+P[1][1]+P[2][1])/3,dx=mx-cx,dy=my-cy,l=Math.hypot(dx,dy)||1;return `<text x="${(mx+dx/l*22).toFixed(0)}" y="${(my+dy/l*22+6).toFixed(0)}" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2b4f">${v} cm</text>`}).join('');
 return `<svg class="vis w" viewBox="-30 -10 280 190"><polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#ffe3a1" stroke="#1d2b4f" stroke-width="3.5" stroke-linejoin="round"/>${t}</svg>`}
function lineV(k){const ar=(x,dir)=>`<path d="M${x} 40 l${-14*dir} -9 M${x} 40 l${-14*dir} 9" stroke="#1d2b4f" stroke-width="4" stroke-linecap="round" fill="none"/>`,pt=(x,l)=>`<circle cx="${x}" cy="40" r="7" fill="#e8474b"/><text x="${x}" y="72" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2b4f">${l}</text>`;
 const x0=k==='dogru'?14:60,x1=k==='parca'?260:306;let s=`<line x1="${x0}" y1="40" x2="${x1}" y2="40" stroke="#1d2b4f" stroke-width="4"/>`;
 if(k==='dogru')s+=ar(x0,-1)+ar(x1,1)+pt(110,'A')+pt(220,'B');else if(k==='isin')s+=pt(60,'A')+pt(190,'B')+ar(x1,1);else s+=pt(60,'A')+pt(260,'B');return `<svg class="vis w" viewBox="0 0 320 84">${s}</svg>`}
const VERI=[['En sevilen meyve','kişi',['Elma','Muz','Çilek','Kiraz']],['Sınıfın evcil hayvanları','öğrenci',['Kedi','Köpek','Kuş','Balık']],['Hamamcan\'ın köpükleri','köpük',['Mavi','Pembe','Sarı','Yeşil']],['En sevilen spor','kişi',['Futbol','Basketbol','Yüzme','Voleybol']]];
function veriSet(L){const[b,birim,ns]=pick(VERI),st=L===1?1:L===2?2:5,mx=L===1?8:8;return{baslik:b,birim,st,items:ns.map(n=>({n,v:R(1,mx)*st}))}}
function barV(d){const W=300,H=190,l=38,t=26,bw=40,mx=Math.max(...d.items.map(x=>x.v)),top=Math.ceil((mx+d.st)/d.st)*d.st,sc=(H-t-34)/top,y0=H-34;let s=`<text x="${W/2}" y="16" text-anchor="middle" font-size="14" font-weight="800" fill="#1d2b4f">${d.baslik}</text>`;
 const lab=top/d.st>10?2:1;for(let v=0;v<=top;v+=d.st){const y=y0-v*sc;s+=`<line x1="${l}" y1="${y.toFixed(1)}" x2="${W-6}" y2="${y.toFixed(1)}" stroke="#d5e2ec" stroke-width="1"/>`;if((v/d.st)%lab===0)s+=`<text x="${l-6}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="#1d2b4f">${v}</text>`}
 const gap=(W-l-10-bw*d.items.length)/(d.items.length+1);d.items.forEach((x,i)=>{const X=l+gap+(bw+gap)*i,h=x.v*sc;s+=`<rect x="${X.toFixed(1)}" y="${(y0-h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="4" fill="#2a9df4"/><text x="${(X+bw/2).toFixed(1)}" y="${y0+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#1d2b4f">${x.n}</text>`});
 s+=`<line x1="${l}" y1="${y0}" x2="${W-6}" y2="${y0}" stroke="#1d2b4f" stroke-width="2"/><line x1="${l}" y1="${t-4}" x2="${l}" y2="${y0}" stroke="#1d2b4f" stroke-width="2"/>`;return `<svg class="vis w" viewBox="0 0 ${W} ${H}">${s}</svg>`}
const abl=n=>{const v=(n.toLocaleLowerCase('tr').match(/[aeıioöuü]/g)||['e']).pop(),bk='aıou'.includes(v),hard=/[fstkçşhp]$/i.test(n);return n+"'"+(hard?'t':'d')+(bk?'an':'en')};
function cetV(n){let s='',x=12;for(let g=0;g<Math.ceil(n/5);g++){const k=Math.min(5,n-g*5);for(let i=0;i<Math.min(k,4);i++)s+=`<line x1="${x+i*11}" y1="14" x2="${x+i*11}" y2="62" stroke="#1d2b4f" stroke-width="4" stroke-linecap="round"/>`;if(k===5)s+=`<line x1="${x-6}" y1="52" x2="${x+40}" y2="22" stroke="#e8474b" stroke-width="4" stroke-linecap="round"/>`;x+=62}return `<svg class="vis w" viewBox="0 0 ${Math.max(x,120)} 76">${s}</svg>`}
function carp(t,a,b){const ans=a*b;let ex;
 if(t==='tab')ex=`Çarpım tablosu: ${a} × ${b} = ${ans}. ${b} tane ${a} topla: ${Array(b).fill(a).join('+')} = ${ans}`;
 else if(t==='on')ex=`${F(b)} ile çarparken sayının sağına ${SIF[b]} sıfır ekleriz: ${a} × ${F(b)} = ${F(ans)}.`;
 else if(t==='ikiiki'){const tt=Math.floor(b/10)*10,o=b%10;ex=`${a} × ${b} = ${a} × ${tt} + ${a} × ${o} = ${F(a*tt)} + ${F(a*o)} = ${F(ans)}`}
 else{const s=String(a);const parts=s.split('').map((c,i)=>+c*10**(s.length-1-i)).filter(x=>x);ex=parts.length<2?`${a} × ${b} = ${F(ans)}. İpucu: önce ${a/10} × ${b} = ${a/10*b}, sonra sağına bir sıfır ekle.`:`${F(a)} × ${b} = ${parts.map(p=>`${p} × ${b}`).join(' + ')} = ${parts.map(p=>F(p*b)).join(' + ')} = ${F(ans)}`}
 return NQ(`<span class="big">${F(a)} × ${F(b)} = ?</span>`,ans,near(ans,[a,-a,b,-b,10,-10]),ex)}
const SIF={10:'bir',100:'iki',1000:'üç'};
const ADLAR=['Demir','Elif','Mert','Zeynep','Can','Ayşe','Ali'];
const isim=()=>{const a=pick(ADLAR);return a==='Demir'?nm():a};
/* elle yazılmış soru (icerik.js > sabitSorular) */
function sabitQ(s){const sh=x=>String(x);return{text:s.soru,opts:mc(sh(s.dogru),(s.yanlislar||[]).map(sh),x=>esc(x)).map(o=>(o.c='txt',o)),ex:s.aciklama||`Doğru cevap: ${esc(s.dogru)}`,vis:s.gorsel||'',k:s.konu||'Diğer',tip:'sabit',ans:s.dogru}}
