/* Abi’s Foods — script. Edit the menu list (D0), photo paths (IMG) and default contact (DEFC) below. */
const IMG={
  "bg": "assets/bg.jpg",
  "emblem": "assets/emblem.jpg",
  "g1": "assets/g1.jpg",
  "g2": "assets/g2.jpg",
  "g3": "assets/g3.jpg",
  "g4": "assets/g4.jpg",
  "g5": "assets/g5.jpg",
  "logo": "assets/logo.jpg",
  "m1": "assets/m1.jpg",
  "m10": "assets/m10.jpg",
  "m11": "assets/m11.jpg",
  "m12": "assets/m12.jpg",
  "m13": "assets/m13.jpg",
  "m14": "assets/m14.jpg",
  "m2": "assets/m2.jpg",
  "m3": "assets/m3.jpg",
  "m4": "assets/m4.jpg",
  "m5": "assets/m5.jpg",
  "m6": "assets/m6.jpg",
  "m7": "assets/m7.jpg",
  "m8": "assets/m8.jpg",
  "m9": "assets/m9.jpg"
};
document.documentElement.style.setProperty('--bg',`url(${IMG.bg})`);
const $=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const src=i=>IMG[i]||i,CATS=['Breakfast','Lunch','Dinner','Beverages','Special Dishes'];
const D0=[
{id:'a1',n:'Chapati Meal Tray',d:'Chapati with beetroot poriyal, greens stir-fry, omelette and curd.',c:'Lunch',i:'m1'},
{id:'a2',n:'Sambar Rice Meal',d:'Rice, drumstick sambar, kara kuzhambu, chapati and a vegetable stir-fry.',c:'Lunch',i:'m2'},
{id:'a3',n:'Full Rice Meal Tray',d:'Rice with curd, peas salad, pickle, chapati, cucumber and egg.',c:'Lunch',i:'m3'},
{id:'a4',n:'Curries & Poriyal',d:'Home-style curries, dal, rasam and poriyal in separate bowls.',c:'Dinner',i:'m4'},
{id:'a5',n:'Golden Cutlets',d:'Pan-roasted cutlets, crisp outside and soft inside.',c:'Special Dishes',i:'m5'},
{id:'a6',n:'Cutlets with Chutneys',d:'Cutlets served with chutneys, curd and sides.',c:'Dinner',i:'m6'},
{id:'a7',n:'Chicken Fry',d:'Spiced chicken fry, freshly cooked.',c:'Special Dishes',i:'m7'},
{id:'a8',n:'Spinach Egg Bake',d:'Egg and spinach bake, cut into portions.',c:'Breakfast',i:'m8'},
{id:'a9',n:'Banana Smoothie Bowls',d:'Smoothie bowls topped with banana, seeds and dates.',c:'Breakfast',i:'m9'},
{id:'a10',n:'Avocado Egg Bites',d:'Egg and cucumber bites topped with avocado and tomato.',c:'Breakfast',i:'m10'},
{id:'a11',n:'Beetroot Juice',d:'Fresh beetroot juice with mint.',c:'Beverages',i:'m11'},
{id:'a12',n:'Energy Balls',d:'Seed and nut energy balls.',c:'Special Dishes',i:'m12'},
{id:'a14',n:'Biryani Meal Tray',d:'Biryani with fried chicken, curry, raita and boiled egg.',c:'Lunch',i:'m14'},
{id:'a13',n:'Chocolate Pudding',d:'Chocolate pudding with grape and mint.',c:'Special Dishes',i:'m13'},
{id:'g1',n:'Packed for delivery',d:'',c:'Lunch',i:'g1',m:0},{id:'g2',n:'Kitchen fresh',d:'',c:'Special Dishes',i:'g2',m:0},{id:'g3',n:'Frying',d:'',c:'Special Dishes',i:'g3',m:0},{id:'g4',n:'Meal packs',d:'',c:'Lunch',i:'g4',m:0},{id:'g5',n:'Order ready',d:'',c:'Lunch',i:'g5',m:0}];
const DEF={items:D0,contact:{},pass:'abis2026'};
const DEFC={p:'7010933369',w:'917010933369',e:'abisfoods99@gmail.com'};
const CT=()=>{const c={...DEFC};Object.entries(S.contact||{}).forEach(([k,v])=>{if(v)c[k]=v});return c};
const D10=s=>(s||'').replace(/\D/g,'').slice(-10);
let S;try{S=JSON.parse(localStorage.getItem('abis'))||DEF}catch(e){S=DEF}
const save=()=>{try{localStorage.setItem('abis',JSON.stringify(S))}catch(e){alert('Browser storage is full. Remove some photos or export a backup.')}};
const menuItems=()=>S.items.filter(x=>x.m!==0),galItems=()=>S.items.filter(x=>x.g!==0);
$('#ab').src=IMG.m1;$('#ab2').src=IMG.m14;$('#ab3').src=IMG.m9;$('#sb').src=IMG.m9;$('#co').src=IMG.g4;$('#lg').src=IMG.logo;$('#em').src=IMG.emblem;
function mq(){const m=$('#mq');m.innerHTML='';const l=S.items.filter(x=>x.g!==0).map(x=>src(x.i));[...l,...l].forEach(s=>{const i=el('img');i.src=s;i.alt='';i.loading='lazy';m.appendChild(i)})}
function wall(){const w=$('#wall');w.innerHTML='';const it=S.items.filter(x=>x.m!==0);const n=window.innerWidth<700?4:7;
for(let c=0;c<n;c++){const col=el('div','col'),t=el('div','trk');t.style.setProperty('--d',(34+c*5)+'s');
const list=[];for(let k=0;k<(window.innerWidth<700?4:6);k++)list.push(it[(c*3+k*2)%it.length]);[...list,...list].forEach(x=>{const i=el('img');i.src=src(x.i);i.alt='';i.decoding='async';t.appendChild(i)});col.appendChild(t);w.appendChild(col)}}
let cat='All';
function tabs(){const t=$('#tabs');t.innerHTML='';['All',...CATS].forEach(c=>{const b=el('button',c==cat?'on':'',c);b.onclick=()=>{cat=c;tabs();menu()};t.appendChild(b)})}
function menu(){const m=$('#menu');m.innerHTML='';menuItems().filter(x=>cat=='All'||x.c==cat).forEach(x=>{
const f=el('div','fc rv in');f.innerHTML=`<div class="fi"><div class="fa f"><img src="${src(x.i)}" alt="${x.n}" loading="lazy" decoding="async"><div class="gl"></div><div class="cap"><span>${x.c}</span><h3>${x.n}</h3></div></div><div class="fa b"><small>${x.c}</small><h3>${x.n}</h3><p>${x.d||''}</p><a class="btn cb" href="tel:+91${D10(CT().p)}">Call to Order</a></div></div>`;
f.onclick=e=>{if(e.target.tagName!='A')f.classList.toggle('fl')};
f.onpointermove=e=>{if(e.pointerType!='mouse')return;const r=f.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;f.style.setProperty('--ry',(x-.5)*24+'deg');f.style.setProperty('--rx',(.5-y)*24+'deg');f.style.setProperty('--gx',x*100+'%');f.style.setProperty('--gy',y*100+'%')};
f.onpointerleave=()=>{f.style.setProperty('--ry','0deg');f.style.setProperty('--rx','0deg')};m.appendChild(f)});
if(!m.children.length)m.innerHTML='<p>No items in this category yet.</p>'}
let LI=0,LL=[],LN=[];
function show(n){LI=(n+LL.length)%LL.length;$('#lb img').src=LL[LI];$('#lc').textContent=LN[LI]||'';$('#lb').classList.add('o')}
function gal(){const g=$('#gal');g.innerHTML='';LL=[];LN=[];galItems().forEach((x,k)=>{const s=src(x.i);LL.push(s);LN.push(x.n);const f=el('figure'),i=el('img');i.src=s;i.alt=x.n;i.loading='lazy';i.onclick=()=>show(k);f.append(i,el('figcaption','',x.n));g.appendChild(f)})}
$('#lb').onclick=e=>{if(e.target.tagName!='BUTTON')$('#lb').classList.remove('o')};$('#lp').onclick=()=>show(LI-1);$('#ln').onclick=()=>show(LI+1);let tx=0;$('#lb').addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});$('#lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(LI+(d<0?1:-1))});addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(LI+1);if(e.key=='ArrowLeft')show(LI-1);if(e.key=='Escape'){$('#lb').classList.remove('o');$('#adm').classList.remove('o')}});
function contact(){const c=CT(),n=D10(c.p),r=(l,v,h)=>`<b style="color:var(--gold)">${l}:</b> ${v?(h?`<a style="color:var(--ivory)" href="${h}">${v}</a>`:v):''}<br>`;
$('#ci').innerHTML='<p>Subscriptions, corporate orders, functions or daily meals — just call us. We’ll talk through what you need and take care of the rest.</p>'+r('Phone',n.replace(/(\d{5})(\d{5})/,'$1 $2'),'tel:+91'+n)+r('Email',c.e,'mailto:'+c.e)+r('Location',c.l)+(c.i?r('Instagram','Follow us',c.i):'');
$('#cta').innerHTML=`<div class="cta-box"><div class="eyebrow">Call to order or enquire</div><div class="cta-n">${n.replace(/(\d{5})(\d{5})/,'$1 $2')}</div><a class="btn" href="tel:+91${n}">Call Now</a><a class="btn ghost wa" data-m="Hi Abi’s Foods, I would like to know more." target="_blank" rel="noopener" href="https://wa.me/${D10(c.w)?'91'+D10(c.w):'91'+n}?text=${encodeURIComponent('Hi Abi’s Foods, I would like to know more.')}">Chat on WhatsApp</a><p>Daily meals · Subscriptions · Corporate orders · Functions</p></div>`;
document.querySelectorAll('.tl,.cb').forEach(a=>a.href='tel:+91'+n);const wn='91'+(D10(c.w)||n);document.querySelectorAll('.wa').forEach(a=>{a.href='https://wa.me/'+wn+'?text='+encodeURIComponent(a.dataset.m||'Hi Abi’s Foods, I would like to know more.');a.target='_blank';a.rel='noopener'})}
document.addEventListener('click',e=>{const w=e.target.closest('a.wa');if(w&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)&&w.href.includes('wa.me')){e.preventDefault();const u=new URL(w.href);location.href='whatsapp://send?phone='+u.pathname.slice(1)+'&text='+encodeURIComponent(u.searchParams.get('text')||'');setTimeout(()=>{if(!document.hidden)window.open(w.href,'_blank')},2000)}if(e.target.closest('.links a'))$('#lk').classList.remove('o')});
$('#bg').onclick=()=>$('#lk').classList.toggle('o');
const nv=$('#nv'),secs=[...document.querySelectorAll('main section[id],main h2[id]')];
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{nv.classList.toggle('s',scrollY>60);tk=0})},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id=='hero'?'home':e.target.id;document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+id))}}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section[id],#corp').forEach(s=>so.observe(s));
new IntersectionObserver(es=>document.body.classList.toggle('hoff',!es[0].isIntersecting)).observe($('#hero'));
new IntersectionObserver(es=>document.body.classList.toggle('moff',!es[0].isIntersecting)).observe($('.mq'));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
function obs(){document.querySelectorAll('.rv:not(.in)').forEach(x=>io.observe(x))}
function all(){mq();wall();tabs();menu();gal();contact();obs()}all();
/* ADMIN */
const ad=$('#adm');$('#ao').onclick=()=>ad.classList.add('o');$('#ax').onclick=()=>ad.classList.remove('o');
$('#pb').onclick=()=>{if($('#pw').value==S.pass){$('#lock').style.display='none';$('#pn').style.display='block';alist();const c=CT();$('#c1').value=c.p||'';$('#c2').value=c.w||'';$('#c3').value=c.e||'';$('#c4').value=c.l||'';$('#c5').value=c.i||''}else alert('Wrong passcode')};
function alist(){const l=$('#al');l.innerHTML='';S.items.forEach(x=>{const r=el('div','row');const i=el('img');i.src=src(x.i);const n=el('input');n.value=x.n;n.onchange=()=>{x.n=n.value;save();all()};const b=el('button','btn ghost','Remove');b.style.padding='6px 12px';b.onclick=()=>{S.items=S.items.filter(y=>y!==x);save();alist();all()};r.append(i,n,b);l.appendChild(r)})}
function shrink(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,900/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.75))};i.src=r.result};r.readAsDataURL(f)})}
$('#aa').onclick=async()=>{const f=$('#af').files[0];if(!f)return alert('Choose a photo first');const u=await shrink(f);
S.items.unshift({id:'u'+Date.now(),n:$('#an').value||'New dish',d:$('#ad').value,c:$('#ac').value,i:u,m:$('#am').checked?1:0,g:$('#ag').checked?1:0});save();alist();all();$('#af').value='';$('#an').value='';$('#ad').value=''};
$('#cs').onclick=()=>{S.contact={p:$('#c1').value,w:$('#c2').value,e:$('#c3').value,l:$('#c4').value,i:$('#c5').value};if($('#c6').value)S.pass=$('#c6').value;save();contact();alert('Saved')};
$('#ex').onclick=()=>{const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='abis-backup.json';a.click()};
$('#im').onchange=e=>{const r=new FileReader();r.onload=()=>{try{S=JSON.parse(r.result);save();alist();all()}catch(x){alert('Invalid file')}};r.readAsText(e.target.files[0])};
$('#rs').onclick=()=>{if(confirm('Reset everything to the original?')){S=JSON.parse(JSON.stringify(DEF));try{localStorage.removeItem('abis')}catch(e){}alist();all()}};
/* INTRO */
(async function(){const I=$('#intro'),B=document.body,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let seen=0;try{seen=localStorage.getItem('abis_seen')}catch(e){}
let done=0;const end=()=>{if(done)return;done=1;B.classList.remove('il');I.animate([{opacity:1},{opacity:0}],{duration:1100,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>I.remove();try{localStorage.setItem('abis_seen','1')}catch(e){}};
if(rm){I.remove();B.classList.remove('il');return}$('#skip').onclick=end;
const K=['m1','m2','m3','m7','m9','g3','m4','m5'],P=[[4,6,30,-6],[34,2,26,5],[62,8,32,-4],[8,44,28,4],[38,40,30,-7],[68,46,28,6],[18,72,30,-3],[52,74,32,5]],mob=innerWidth<700,T=[];
K.forEach(k=>{const t=el('img','t');t.src=IMG[k];I.appendChild(t);T.push(t)});
T.forEach((t,i)=>{const p=P[i];t.style.cssText=`left:${p[0]}%;top:${p[1]}%;width:${mob?44:p[2]}%;height:${mob?'22%':'24%'}`});
await Promise.race([Promise.all([...T,$('#lg'),...[...document.querySelectorAll('#wall img')].slice(0,24)].map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,2000))]);
await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));if(done)return;
const E='cubic-bezier(.22,1,.36,1)';
T.forEach((t,i)=>{const p=P[i],sx=(i%2?1:-1)*70,sy=((i%3)-1)*40;t.animate([{transform:`translate3d(${sx}vw,${sy}vh,0) rotate(${(i%2?1:-1)*60}deg) scale(.6)`,opacity:0},{transform:`translate3d(0,0,0) rotate(${p[3]}deg) scale(1)`,opacity:1}],{duration:1900,delay:i*(seen?80:210),easing:E,fill:'both'})});
const d0=seen?1600:3800;
setTimeout(()=>{if(done)return;T.forEach(t=>t.animate([{opacity:1},{opacity:0}],{duration:1300,easing:'ease-in-out',fill:'forwards'}));
$('#i2').animate([{opacity:0},{opacity:1}],{duration:1500,easing:'ease-in-out',fill:'forwards'});
$('#gw').animate([{opacity:0},{opacity:1}],{duration:2200,delay:500,easing:'ease-out',fill:'forwards'});
$('#lg').animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{duration:2000,delay:600,easing:E,fill:'forwards'});
$('#wm').animate([{opacity:0,transform:'translate3d(0,16px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:1500,delay:1300,easing:E,fill:'forwards'});
$('#tg').animate([{opacity:0,transform:'translate3d(0,10px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:1400,delay:1900,easing:E,fill:'forwards'})},d0);
setTimeout(end,d0+5200)})();
