/* SPDX-License-Identifier: AGPL-3.0-or-later
   Copyright (C) 2026 Arshia Rahnama <https://arshiahub.ir> */
(()=>{'use strict';
const RES=typeof GetParentResourceName==='function'?GetParentResourceName():'unique_help';
const $=s=>document.querySelector(s);
const P={book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',briefcase:'<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',flask:'<path d="M10 2v7.5L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-10.5V2M8.5 2h7"/>',shield:'<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2l-5-4.9 6.9-1z"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',back:'<path d="M5 12h14M12 5l7 7-7 7"/>',go:'<path d="M19 12H5M12 19l-7-7 7-7"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',video:'<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11"/><rect width="14" height="12" x="2" y="6" rx="2"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'};
const DEF={train1:'book',job:'briefcase',train2:'info',drug:'flask',robbery:'shield',mechanic1:'wrench',akkbar:'megaphone'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||P.book}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const D={fa:{home:'خانه',fav:'علاقه‌مندی‌ها',recent:'اخیراً دیده‌شده',search:'جستجو در همه راهنماها…',sub:'راهنمای بازی',steps:'مرحله',video:'ویدیو',guides:'راهنما',cats:'دسته‌بندی',saved:'ذخیره‌شده',cont:'ادامه دهید',catsT:'دسته‌بندی‌ها',back:'بازگشت',save:'ذخیره',saved2:'ذخیره شد',next:'بعدی',results:'نتایج جستجو',items:'مورد',none:'چیزی پیدا نشد؛ کلمه‌ی دیگری امتحان کنید',favE:'با ستاره، راهنماهای دلخواه را اینجا ذخیره کنید',recE:'هنوز راهنمایی را باز نکرده‌اید',empty:'موردی وجود ندارد',wtitle:'به راهنمای بازی خوش آمدید',wsubtitle:'هر چیزی که برای شروع و حرفه‌ای شدن نیاز دارید، اینجاست.',close:'بستن',theme:'تم رنگی'},
en:{home:'Home',fav:'Favorites',recent:'Recently viewed',search:'Search all guides…',sub:'Game guide',steps:'steps',video:'Video',guides:'guides',cats:'categories',saved:'saved',cont:'Continue',catsT:'Categories',back:'Back',save:'Save',saved2:'Saved',next:'Next',results:'Search results',items:'results',none:'Nothing found — try another keyword',favE:'Tap the star to save your favorite guides here',recE:"You haven't opened any guide yet",empty:'Nothing here yet',wtitle:'Welcome to the game guide',wsubtitle:'Everything you need to get started and go pro is right here.',close:'Close',theme:'Color theme'}};
const t=k=>(D[S.lang]||D.fa)[k]||D.fa[k];
const tr=(o,k)=>(S.lang!=='fa'&&o&&o[k+'_'+S.lang])||(o&&o[k]);
const uo=k=>S.lang==='fa'?(S.o[k]||t('w'+k)):(S.o[k+'_'+S.lang]||t('w'+k));
const ib=()=>S.lang==='fa'?'back':'go',ig=()=>S.lang==='fa'?'go':'back';
const norm=s=>String(s||'').toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200f]/g,' ');
const fa=n=>Number(n).toLocaleString(S.lang==='fa'?'fa-IR':'en');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('uh_'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('uh_'+k,JSON.stringify(v))}catch{}}};
const post=(n,d={})=>fetch(`https://${RES}/${n}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).catch(()=>{});
const S={lang:'fa',langs:['fa','en'],cfg:null,jobs:[],view:'home',page:null,q:'',o:{},fav:store.get('fav',[]),recent:store.get('recent',[]),theme:store.get('theme','gold')};
const THEMES={gold:'#e0a526',violet:'#7c6cff',cyan:'#22b8e6',rose:'#f0508c',emerald:'#22c58a'};

const ok=a=>!a||!a.length||a.some(j=>S.jobs.includes(j));
const menus=()=>(S.cfg?.menu||[]).filter(m=>ok(m.allowed));
const all=()=>menus().flatMap(m=>(S.cfg.content[m.contentType]||[]).filter(p=>ok(p.allowed)).map(p=>({p,m})));
const find=id=>all().find(e=>e.p.id===id);
const rich=t=>esc(t).replace(/\{\s*([^}]+?)\s*\}/g,(_,k)=>`<kbd>${k}</kbd>`);
const steps=p=>(p.image||[]).filter(s=>s.text).length;

const card=e=>{const{p,m}=e,f=S.fav.includes(p.id);return`<div class="cw"><button class="card" data-open="${esc(p.id)}"><img src="${esc(p.icon)}" alt="" loading="lazy"><div><h3>${esc(tr(p,'title'))}</h3><p>${esc(tr(p,'shortDis'))}</p><div class="meta"><span>${ic('image')}${fa(steps(p))} ${t('steps')}</span>${p.video?`<span>${ic('video')}${t('video')}</span>`:''}<span>${esc(tr(m,'title'))}</span></div></div></button><button class="star ${f?'on':''}" data-fav="${esc(p.id)}" aria-pressed="${f}" aria-label="${t('fav')}">${ic('star')}</button></div>`};
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:'';
const empty=t=>`<div class="empty">${ic('search')}<p>${t}</p></div>`;

function nav(){const L=all(),h=(id,i,t,n)=>`<button class="nv ${S.view===id&&!S.q?'on':''}" data-view="${id}">${ic(i)}<span>${t}</span>${n!=null?`<em>${fa(n)}</em>`:''}</button>`;
 let s=h('home','home',t('home'));
 if(S.o.showFavorites!==false)s+=h('fav','star',t('fav'),S.fav.filter(find).length);
 if(S.o.showRecent!==false)s+=h('recent','clock',t('recent'),S.recent.filter(find).length);
 s+='<div class="sep"></div>'+menus().map(m=>h(m.id,m.icon||DEF[m.id]||'book',esc(tr(m,'title')),(S.cfg.content[m.contentType]||[]).filter(p=>ok(p.allowed)).length)).join('');
 $('#nav').innerHTML=s;
 $('#themes').innerHTML=(S.langs.length>1?`<div class="langs" role="group">${S.langs.map(l=>`<button class="${S.lang===l?'on':''}" data-lang="${l}" aria-pressed="${S.lang===l}">${l.toUpperCase()}</button>`).join('')}</div>`:'')+'<div class="dots">'+Object.entries(THEMES).map(([k,c])=>`<button class="dot ${S.theme===k?'on':''}" data-theme="${k}" style="background:${c}" aria-label="${k}"></button>`).join('')+'</div>'}

function render(){nav();const v=$('#view');$('#prog').style.width='0';let h='';
 if(S.q){const q=norm(S.q).split(/\s+/).filter(Boolean),r=all().filter(e=>{const t=norm([e.p.title,e.p.shortDis,e.p.search,e.p.title_en,e.p.shortDis_en,e.p.search_en].join(' '));return q.every(w=>t.includes(w))});
  h=`<h2 class="t">${ic('search')}${t('results')} <small>${fa(r.length)} ${t('items')}</small></h2>`+(r.length?grid(r):empty(t('none')))}
 else if(S.page){const e=find(S.page);if(!e){S.page=null;return render()}const{p}=e,f=S.fav.includes(p.id);let n=0;
  const L=all().filter(x=>x.m.id===e.m.id),i=L.findIndex(x=>x.p.id===p.id),nx=L[i+1];
  h=`<div class="gh"><button class="btn" data-back>${ic(ib())}${t('back')}</button><h1>${esc(tr(p,'title'))}</h1><button class="btn ${f?'pri':''}" data-fav="${esc(p.id)}">${ic('star')}${f?t('saved2'):t('save')}</button><p>${esc(tr(p,'shortDis'))}</p></div>`
  +(p.video?`<video controls src="${esc(p.video)}"></video>`:'')+`<div class="steps">`+(p.image||[]).map(s=>{let o='';
   if(s.text||s.btn)o+=`<div class="step">${s.text?`<span class="n">${fa(++n)}</span>`:''}<div>${s.text?`<p>${rich(tr(s,'text'))}</p>`:''}${s.btn?`<button class="btn" data-go="${esc(s.btn.id)}">${esc(tr(s.btn,'text'))}${ic(ig())}</button>`:''}</div></div>`;
   if(s.url)o+=`<div class="shot" data-zoom="${esc(s.url)}"><img src="${esc(s.url)}" alt="" loading="lazy"></div>`;return o}).join('')+`</div>`
  +(nx?`<div class="steps" style="margin-top:22px"><button class="btn pri" data-open="${esc(nx.p.id)}" style="justify-content:center">${t('next')}: ${esc(tr(nx.p,'title'))}${ic(ig())}</button></div>`:'');
  S.recent=[p.id,...S.recent.filter(x=>x!==p.id)].slice(0,S.o.recentLimit||8);store.set('recent',S.recent)}
 else if(S.view==='home'){const m=menus(),A=all(),R=S.recent.map(find).filter(Boolean).slice(0,4),F=S.fav.map(find).filter(Boolean).slice(0,4);
  h=`<div class="hero"><h1>${esc(uo('title'))}</h1><p>${esc(uo('subtitle'))}</p><div class="stats"><div class="stat"><b data-n="${A.length}">${fa(A.length)}</b>${t('guides')}</div><div class="stat"><b data-n="${m.length}">${fa(m.length)}</b>${t('cats')}</div><div class="stat"><b data-n="${S.fav.filter(find).length}">${fa(S.fav.filter(find).length)}</b>${t('saved')}</div></div></div>`
  +(R.length&&S.o.showRecent!==false?`<h2 class="t">${ic('clock')}${t('cont')}</h2>${grid(R)}`:'')+(F.length&&S.o.showFavorites!==false?`<h2 class="t">${ic('star')}${t('fav')}</h2>${grid(F)}`:'')
  +`<h2 class="t">${t('catsT')}</h2><div class="grid">${m.map(x=>`<button class="tile" data-view="${x.id}">${ic(x.icon||DEF[x.id]||'book')}<b>${esc(tr(x,'title'))}</b><small>${fa((S.cfg.content[x.contentType]||[]).filter(p=>ok(p.allowed)).length)} ${t('guides')}</small></button>`).join('')}</div>`}
 else if(S.view==='fav'||S.view==='recent'){const l=(S.view==='fav'?S.fav:S.recent).map(find).filter(Boolean);h=`<h2 class="t">${S.view==='fav'?t('fav'):t('recent')}</h2>`+(l.length?grid(l):empty(S.view==='fav'?t('favE'):t('recE')))}
 else{const m=menus().find(x=>x.id===S.view);h=`<h2 class="t">${esc(tr(m,'title'))}</h2>`+(grid(all().filter(e=>e.m.id===S.view))||empty(t('empty')))}
 v.innerHTML=h;if(!S.page)v.scrollTop=0;v.querySelectorAll('.grid>*').forEach((c,i)=>c.style.setProperty('--i',i));v.querySelectorAll('.stat b').forEach(cnt)}
const cnt=b=>{const n=+b.dataset.n;if(!n)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/700);b.textContent=fa(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)})(t0)};
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.card,.tile');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});

function open(id,from){const e=find(id);if(!e)return;S.q='';$('#q').value='';S.hist=from||null;S.view=e.m.id;S.page=id;render();$('#view').scrollTop=0}
function close(){$('#app').hidden=true;$('#lb').hidden=true;post('close')}
function applyLang(){const R=document.documentElement;R.lang=S.lang;R.dir=S.lang==='fa'?'rtl':'ltr';$('#brand').textContent=S.o.brand||'Unique Help';document.querySelector('.brand small').textContent=t('sub');$('#q').placeholder=t('search');$('#x').setAttribute('aria-label',t('close'))}
function setLang(l){S.lang=l;store.set('lang',l);applyLang();render()}
function theme(t){S.theme=t;document.documentElement.dataset.theme=t;store.set('theme',t)}

document.addEventListener('click',ev=>{const t=ev.target.closest('[data-open],[data-fav],[data-view],[data-back],[data-go],[data-zoom],[data-theme],[data-lang]');
 if(!t)return(ev.target.id==='app'&&S.o.closeOnBackdrop!==false)?close():0;const d=t.dataset;
 if('fav'in d){const i=S.fav.indexOf(d.fav);i<0?S.fav.push(d.fav):S.fav.splice(i,1);store.set('fav',S.fav);return render()}
 if('open'in d)return open(d.open);
 if('go'in d)return open(d.go);
 if('view'in d){S.q='';$('#q').value='';S.page=null;S.view=d.view;return render()}
 if('back'in d){S.page=null;return render()}
 if('zoom'in d){$('#lb img').src=d.zoom;$('#lb').hidden=false;return}
 if('lang'in d)return setLang(d.lang);
 if('theme'in d)return theme(d.theme)});
$('#lb').onclick=()=>$('#lb').hidden=true;
$('#x').onclick=close;
$('#q').addEventListener('input',e=>{S.q=e.target.value.trim();S.page=null;render()});
$('#view').addEventListener('scroll',e=>{const v=e.target,m=v.scrollHeight-v.clientHeight;$('#prog').style.width=S.page&&m>0?(v.scrollTop/m*100)+'%':'0'});
document.addEventListener('keydown',e=>{if($('#app').hidden)return;
 if(e.key==='Escape'){e.preventDefault();$('#lb').hidden?close():$('#lb').hidden=true}
 else if((e.key==='/'&&document.activeElement.id!=='q')||(e.key==='k'&&e.ctrlKey)){e.preventDefault();$('#q').focus()}
 else if(e.key==='Backspace'&&document.activeElement.id!=='q'&&S.page){S.page=null;render()}});

window.addEventListener('message',({data:m})=>{if(!m||m.app!==RES)return;
 if(m.method==='close'){$('#app').hidden=true;return}
 if(m.method!=='open')return;const d=m.data||{};S.cfg=d.helpConfig;S.jobs=d.allowed||[];S.o=d.ui||{};S.langs=S.o.languages||['fa','en'];S.lang=store.get('lang',S.o.language||'fa');if(!S.langs.includes(S.lang))S.lang=S.langs[0];S.q='';S.page=null;S.view='home';$('#q').value='';
 applyLang();
 document.querySelector('.win').style.zoom=S.o.scale||1;
 theme(store.get('theme',S.o.theme||'gold'));$('#app').hidden=false;
 d.defaultId&&find(d.defaultId)?open(d.defaultId):render();setTimeout(()=>$('#view').focus(),50)});
{const c=document.createElement('div');c.className='credit';c.innerHTML='<b>Arshia Rahnama</b><small>arshiahub.ir</small><small>github.com/ArshiaRahnama</small>';document.querySelector('.side').appendChild(c)}
$('#sIc').innerHTML=ic('search');$('#x').innerHTML=ic('x');
})();
