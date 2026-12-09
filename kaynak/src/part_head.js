{
const $=s=>document.querySelector(s);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const F=n=>{const s=String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');return n<0?'−'+s:s};
const pad=n=>String(n).padStart(2,'0');
const fr=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const showK=k=>{k=String(k);if(k.includes(' ')){const[w,f]=k.split(' ');const[n,d]=f.split('/');return `<span class="mx">${w}${fr(n,d)}</span>`}if(k.includes('/')){const[n,d]=k.split('/');return fr(n,d)}return k};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- kayıt ---------- */
const KEY='hamamcan_v1';
let S={name:'Demir',stars:{},score:0,sound:true,unlockAll:false,acc:'',seen:{story:false,w:{},end:false}};
try{const t=JSON.parse(localStorage.getItem(KEY)||'null');if(t)S=Object.assign(S,t,{seen:Object.assign(S.seen,t.seen||{})})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const totalStars=()=>Object.values(S.stars).reduce((a,b)=>a+b,0);
const nm=()=>esc(S.name||'Demir');

/* ---------- ses ---------- */
let AC;
function snd(t){if(!S.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const ns=t==='ok'?[660,880]:t==='no'?[320,220]:[523,659,784,1047];ns.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.22,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.22);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+.25)})}catch(e){}}

/* ---------- Hamamcan (özgün çizim) ---------- */
let HCN=0;
function hc(mood='happy',acc=S.acc){const gid='hb'+(++HCN);
  const brow=mood==='wow'?'M27 49 Q41 41 55 49 M65 49 Q79 41 93 49':mood==='sad'?'M28 55 L54 47 M92 55 L66 47':'M27 51 Q41 47 56 55 M64 55 Q79 47 93 51';
  const ly=mood==='sad'?63:59;
  const lids=mood==='wow'?'':`<path d="M27 61 Q41 48 55 61 Q41 ${ly} 27 61Z" fill="#7d5130"/><path d="M65 61 Q79 48 93 61 Q79 ${ly} 65 61Z" fill="#7d5130"/>`;
  const dy=mood==='sad'?3:0;
  const eyes=acc==='gozluk'?'<rect x="24" y="54" width="34" height="22" rx="9" fill="#1d2b4f"/><rect x="62" y="54" width="34" height="22" rx="9" fill="#1d2b4f"/><path d="M58 62 H62" stroke="#1d2b4f" stroke-width="3"/><path d="M30 59 l8 -2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M68 59 l8 -2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
   :`<ellipse cx="41" cy="64" rx="14" ry="12" fill="#fffaf0" stroke="#4a2e18" stroke-width="3"/><ellipse cx="79" cy="64" rx="14" ry="12" fill="#fffaf0" stroke="#4a2e18" stroke-width="3"/>
   <circle cx="44" cy="${66+dy}" r="6.5" fill="#c08a3e"/><circle cx="76" cy="${66+dy}" r="6.5" fill="#c08a3e"/><circle cx="44" cy="${66+dy}" r="3.2" fill="#1b120b"/><circle cx="76" cy="${66+dy}" r="3.2" fill="#1b120b"/><circle cx="46" cy="${64+dy}" r="1.6" fill="#fff"/><circle cx="78" cy="${64+dy}" r="1.6" fill="#fff"/>${lids}`;
  const mouth=mood==='sad'?'<path d="M49 95 Q60 88 71 95" stroke="#3d2412" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
   :mood==='wow'?'<ellipse cx="60" cy="93" rx="5" ry="6" fill="#3d2412"/>'
   :'<path d="M47 90 Q60 98 73 90" stroke="#3d2412" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M52 93 Q60 96 68 93" stroke="#b07a52" stroke-width="2" fill="none"/>';
  const cape=acc==='pelerin'?'<path d="M18 112 Q2 140 8 160 L112 160 Q118 140 102 112Z" fill="#e8474b"/>':'';
  const crown=acc==='tac'?'<path d="M44 40 L47 24 L54 34 L60 20 L66 34 L73 24 L76 40 Z" fill="#ffc83d" stroke="#c99400" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="33" r="3" fill="#e8474b"/>':'';
  const bumps=[[46,44],[54,40],[66,40],[74,44],[38,50],[82,50],[60,46],[50,48],[70,48],[30,58],[90,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.9" fill="#5a3820" opacity=".7"/>`).join('');
  return `<svg viewBox="0 0 120 160" aria-label="Hamamcan">
  <defs><radialGradient id="${gid}" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#b3865a"/><stop offset="1" stop-color="#6b4226"/></radialGradient></defs>
  ${cape}
  <path d="M50 42 Q40 18 24 2" stroke="#6e4426" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M70 42 Q80 18 96 2" stroke="#6e4426" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M36 114 Q60 124 84 114 L86 160 L34 160 Z" fill="#fbf7f0"/>
  <rect x="47" y="92" width="26" height="30" rx="6" fill="#7d5130"/>
  <path d="M47 100 Q60 106 73 100 M47 108 Q60 114 73 108 M47 116 Q60 122 73 116 M54 96 V122 M66 96 V122" stroke="#5a3820" stroke-width="1.6" fill="none"/>
  <path d="M10 160 Q12 122 40 110 L52 160 Z" fill="#eaa79c"/><path d="M110 160 Q108 122 80 110 L68 160 Z" fill="#eaa79c"/>
  <path d="M40 110 L53 134 L46 138 L34 118 Z" fill="#d98f84"/><path d="M80 110 L67 134 L74 138 L86 118 Z" fill="#d98f84"/>
  <ellipse cx="60" cy="63" rx="34" ry="27" fill="url(#${gid})"/>
  <ellipse cx="60" cy="85" rx="19" ry="14" fill="#93653f"/>
  ${bumps}
  <circle cx="55" cy="80" r="1.6" fill="#3d2412"/><circle cx="65" cy="80" r="1.6" fill="#3d2412"/>
  <path d="M77 90 Q86 95 81 104 Q79 99 76 98" fill="#6b4226"/>
  ${eyes}
  <path d="${brow}" stroke="#5a3820" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${crown}${mouth}</svg>`}
const heart=(full)=>`<svg viewBox="0 0 32 30"><path d="M16 28 C2 18 1 10 5 5 C9 0 15 2 16 7 C17 2 23 0 27 5 C31 10 30 18 16 28Z" fill="${full?'#ff5a6e':'#d8dde3'}" stroke="${full?'#c23347':'#aab3bd'}" stroke-width="2"/></svg>`;
const starSvg=(on)=>`<svg viewBox="0 0 50 48"><path d="M25 2 L31.5 17 L47.5 18 L35 28.5 L39 45 L25 36 L11 45 L15 28.5 L2.5 18 L18.5 17 Z" fill="${on?'#ffc83d':'#dfe6ec'}" stroke="${on?'#c99400':'#aab3bd'}" stroke-width="3" stroke-linejoin="round"/></svg>`;

/* ---------- soru araçları ---------- */
function mc(ans,wr,show=F){const seen=new Set([String(ans)]);const o=[{h:show(ans),ok:true}];
  for(const w of wr){if(o.length>=4)break;if(typeof w==='number'&&(w<0||!Number.isInteger(w)))continue;const k=String(w);if(seen.has(k))continue;seen.add(k);o.push({h:show(w),ok:false})}
  let s=1;while(o.length<4&&typeof ans==='number'&&s<50){for(const v of[ans+s,ans-s]){if(o.length<4&&v>=0&&!seen.has(String(v))){seen.add(String(v));o.push({h:show(v),ok:false})}}s++}
  return shuf(o)}
const near=(a,st)=>shuf(st).map(s=>a+s);
let LV=1;
const useInp=()=>LV>=2&&Math.random()<(LV===3?.55:.3);
function NQ(text,ans,wr,ex,vis=''){return useInp()?{text,ans,input:true,ex,vis}:{text,opts:mc(ans,wr),ex,vis}}
const TQ=(text,ans,wr,ex,vis='')=>({text,opts:mc(ans,wr,x=>x).map(o=>(o.c='txt',o)),ex,vis});
const FQ=(text,ans,wr,ex,vis='')=>({text,opts:mc(ans,wr,showK),ex,vis});

/* sayıların okunuşu */
const ON=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],TN=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
const h3w=n=>{const h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10,p=[];if(h)p.push((h>1?ON[h]+' ':'')+'yüz');if(t)p.push(TN[t]);if(o)p.push(ON[o]);return p.join(' ')};
const words=n=>{const th=Math.floor(n/1000),r=n%1000;let s='';if(th)s=(th===1?'':h3w(th)+' ')+'bin';if(r)s+=(s?' ':'')+h3w(r);return s.charAt(0).toLocaleUpperCase('tr')+s.slice(1)};
const BN=['birler','onlar','yüzler','binler','on binler','yüz binler'];
function numHL(n,k){const s=String(n);let o='';for(let i=0;i<s.length;i++){o+=i===k?`<u>${s[i]}</u>`:s[i];const r=s.length-1-i;if(r>0&&r%3===0)o+='.'}return o}

/* ---------- çizimler ---------- */
function pie(n,d){let s='';const c=60,r=54;for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2;s+=`<path d="M${c},${c}L${(c+r*Math.cos(a0)).toFixed(1)},${(c+r*Math.sin(a0)).toFixed(1)}A${r},${r} 0 0 1 ${(c+r*Math.cos(a1)).toFixed(1)},${(c+r*Math.sin(a1)).toFixed(1)}Z" fill="${i<n?'#ff8fb1':'#fff8e8'}" stroke="#8a3d5c" stroke-width="2.5" stroke-linejoin="round"/>`}return `<svg class="vis" viewBox="0 0 120 120">${s}</svg>`}
function barF(n,d){const W=240,w=W/d;let s='';for(let i=0;i<d;i++)s+=`<rect x="${4+i*w}" y="6" width="${w}" height="60" fill="${i<n?'#ffc83d':'#fff8e8'}" stroke="#8a6a1c" stroke-width="2.5"/>`;return `<svg class="vis w" viewBox="0 0 248 72">${s}</svg>`}
function poly(k){const c=70,r=58;let p=[];for(let i=0;i<k;i++){const a=i/k*2*Math.PI-Math.PI/2;p.push(`${(c+r*Math.cos(a)).toFixed(1)},${(c+r*Math.sin(a)+4).toFixed(1)}`)}return `<svg class="vis" viewBox="0 0 140 140"><polygon points="${p.join(' ')}" fill="#9be3ff" stroke="#1a6fb0" stroke-width="4" stroke-linejoin="round"/>${p.map(q=>{const[x,y]=q.split(',');return `<circle cx="${x}" cy="${y}" r="5" fill="#e8474b"/>`}).join('')}</svg>`}
function ang(deg){const x0=40,y0=110,L=110,a=deg*Math.PI/180,x1=x0+L*Math.cos(a),y1=y0-L*Math.sin(a),r=28;const ax=x0+r*Math.cos(a),ay=y0-r*Math.sin(a);
  const mark=deg===90?`<path d="M${x0+18},${y0} V${y0-18} H${x0}" fill="none" stroke="#e8474b" stroke-width="3"/>`:`<path d="M${x0+r},${y0} A${r},${r} 0 0 0 ${ax.toFixed(1)},${ay.toFixed(1)}" fill="none" stroke="#e8474b" stroke-width="3"/>`;
  const vx=deg>=150?140:x0;return `<svg class="vis w" viewBox="${deg>=150?-80:0} 0 ${deg>=150?260:200} 130"><path d="M${x0},${y0} H${x0+L}" stroke="#1d2b4f" stroke-width="5" stroke-linecap="round"/><path d="M${x0},${y0} L${x1.toFixed(1)},${y1.toFixed(1)}" stroke="#1d2b4f" stroke-width="5" stroke-linecap="round"/>${mark}<circle cx="${x0}" cy="${y0}" r="5" fill="#1d2b4f"/></svg>`}
function rectV(w,h,u='cm',sq=false){const sc=Math.min(170/w,90/h),W=w*sc,H=h*sc,x=(240-W)/2,y=(130-H)/2+4;return `<svg class="vis w" viewBox="0 0 240 140"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${sq?'#ffe3a1':'#c8f2d6'}" stroke="#1d2b4f" stroke-width="3.5"/><text x="120" y="${y-6}" text-anchor="middle" font-size="15" font-weight="800" fill="#1d2b4f">${w} ${u}</text><text x="${x+W+6}" y="${y+H/2+5}" font-size="15" font-weight="800" fill="#1d2b4f">${h} ${u}</text></svg>`}
function clockV(h,m){let t='';for(let i=1;i<=12;i++){const a=i/12*2*Math.PI-Math.PI/2;t+=`<text x="${(70+46*Math.cos(a)).toFixed(1)}" y="${(70+46*Math.sin(a)+6).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="800" fill="#1d2b4f">${i}</text>`}
  for(let i=0;i<60;i++){const a=i/60*2*Math.PI;if(i%5)t+=`<circle cx="${(70+57*Math.cos(a)).toFixed(1)}" cy="${(70+57*Math.sin(a)).toFixed(1)}" r="1.3" fill="#7a8aa0"/>`}
  const ha=((h%12)+m/60)*30,ma=m*6;return `<svg class="vis" viewBox="0 0 140 140"><circle cx="70" cy="70" r="64" fill="#fff" stroke="#2a9df4" stroke-width="7"/>${t}<line x1="70" y1="70" x2="70" y2="38" stroke="#1d2b4f" stroke-width="7" stroke-linecap="round" transform="rotate(${ha} 70 70)"/><line x1="70" y1="70" x2="70" y2="18" stroke="#e8474b" stroke-width="4" stroke-linecap="round" transform="rotate(${ma} 70 70)"/><circle cx="70" cy="70" r="5" fill="#1d2b4f"/></svg>`}
function gridV(w,h,cw,ch){const c=24,W=(w+2)*c,H=(h+2)*c;let s='';for(let y=0;y<h+2;y++)for(let x=0;x<w+2;x++){const inside=x>=1&&x<=w&&y>=1&&y<=h&&!(x>w-cw&&y<=ch);s+=`<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}" fill="${inside?'#ff8fb1':'#fff'}" stroke="#b9c7d4" stroke-width="1.5"/>`}return `<svg class="vis w" viewBox="0 0 ${W} ${H}">${s}</svg>`}

