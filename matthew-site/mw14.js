
{
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $=id=>document.getElementById(id);



  
  /* headings: word reveal */
  {const hs=[...document.querySelectorAll('.mw h2')];
   hs.forEach(h=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/( )/).forEach(t=>{if(t===' '){f.appendChild(document.createTextNode(' '))}else if(t){const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.appendChild(i);f.appendChild(w)}});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(h);
     h.querySelectorAll('.w>span').forEach((x,k)=>x.style.transitionDelay=(k*.06)+'s')});
   if(RM)hs.forEach(h=>h.classList.add('on'));
   else{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.2});hs.forEach(h=>o.observe(h))}}
  /* marquee */
  {const mq=document.getElementById('mwMq');const ph=['гречка с курицей и салат','капучино и круассан','два яйца и тост с авокадо','борщ и кусок хлеба','творог с ягодами','плов, примерно 250 г','яблоко и горсть орехов','паста карбонара','сырники со сметаной','салат цезарь'];
   const one=ph.map(p=>`<span>«${p}» <b>✓</b></span>`).join('');mq.innerHTML=one+one;
   let x=0,v=0,ly=scrollY,vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(mq);const f=()=>{if(!vis){ly=scrollY;requestAnimationFrame(f);return}const dy=scrollY-ly;ly=scrollY;v+=(dy-v)*.1;if(!RM){x-=.6+Math.abs(v)*.35;const w=mq.scrollWidth/2;if(-x>w)x+=w;mq.style.transform=`translateX(${x}px)`}requestAnimationFrame(f)};requestAnimationFrame(f)}
  /* comparison: race */
  {const vs=document.getElementById('mwVs'),t1=document.getElementById('mwT1'),t2=document.getElementById('mwT2'),li=[...vs.querySelectorAll('.mw-old li')];
   const fm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
   const run=()=>{if(RM){li.forEach(l=>l.classList.add('x'));t1.textContent='≈ 1:20';t2.textContent='до 1:00';vs.classList.add('done');return}
     const t0=performance.now();const step=t=>{const q=Math.min(1,(t-t0)/3000);t1.textContent=fm(80*q);li.forEach((l,i)=>l.classList.toggle('x',q>(i+1)/(li.length+.5)));if(q>=1){t1.textContent='≈ 1:20';t2.textContent='до 1:00';vs.classList.add('done')}if(q<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
   const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.45});o.observe(vs)}
  /* grams slider */
  {const r=document.getElementById('mwRange');const up=()=>{const g=+r.value;r.style.setProperty('--p',((g-50)/250*100)+'%');document.getElementById('mwG').textContent=g+' г';document.getElementById('mwK').textContent=Math.round(g*2.08);document.getElementById('mwB').textContent=Math.round(g*.2);document.getElementById('mwJ').textContent=Math.round(g*.14)};r.addEventListener('input',up);up()}
  /* pricing spotlight */
  document.querySelectorAll('.mw-t').forEach(c=>c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-b.left)+'px');c.style.setProperty('--my',(e.clientY-b.top)+'px')}));
  

  /* nav: burger + active section */
  {const nav=document.querySelector('.mw-nav'),b=document.getElementById('mwBurg'),m=document.getElementById('mwMenu'),links=[...document.querySelectorAll('#mwLinks a')];
   const D={'mw-how':'Видео: запись обеда','mw-goals':'Похудение, масса, поддержание','mw-feat':'Дневник, вода, вес, награды','mw-acc':'Граммы с весами и без','start-kit':'Что ещё пригодится','mw-price':'Бесплатно и Premium','mw-rev':'Что говорят пользователи','mw-blog':'Посты из канала','mw-faq':'Ответы на частые вопросы','profi':'Кабинет нутрициолога и тренера'};
   const key=h=>(h.split('#')[1]||(h.includes('start-kit')?'start-kit':h.includes('/profi')?'profi':''));
   const home=document.querySelector('.mw-logo').getAttribute('href');
   m.innerHTML=`<div class="mw-mw"><ol class="mw-ml">${links.map((a,i)=>`<li><a href="${a.getAttribute('href')}" style="--i:${i}"${a.classList.contains('on')?' class="on"':''}><b>${a.textContent}</b><small>${D[key(a.getAttribute('href'))]||''}</small><span class="ar"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a></li>`).join('')}</ol>
   <aside class="mw-mc"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/matthew-site/img/matthew-ny.webp" alt=""><div><h3>Начните вести дневник</h3><p>Напишите, что съели, и Мэтью посчитает</p></div><a class="mw-btn" href="https://web.mattheweatbot.ru" target="_blank" rel="noopener" data-goal="menu_start">Начать бесплатно<i><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i></a><div class="mw-ms"><a href="https://t.me/Matthew_Eat_Blog" target="_blank" rel="noopener">Канал</a><a href="https://t.me/MatthewEatBot" target="_blank" rel="noopener">Бот в Telegram</a></div></aside><div class="mw-mb"><h4>Свежее в блоге</h4><a href="https://t.me/Matthew_Eat_Blog/440" target="_blank" rel="noopener"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/matthew-site/img/b-news.webp" alt=""><span><small>Новости Мэтью</small>Веб-версия, установка на экран и замеры</span></a><a href="https://t.me/Matthew_Eat_Blog/439" target="_blank" rel="noopener"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/matthew-site/img/b-coffee.webp" alt=""><span><small>Разбор</small>Сколько калорий в зимнем кофе</span></a></div></div>`;
   const all=[...links,...m.querySelectorAll('.mw-ml a')];
   const fit=()=>{const w=document.getElementById('mwLinks');links.forEach(a=>a.hidden=false);nav.classList.add('more');const narrow=innerWidth<=760;if(!narrow){nav.classList.remove('more');for(let i=links.length-1;i>=0&&w.scrollWidth>w.clientWidth+1;i--){links[i].hidden=true;nav.classList.add('more')}if(links.filter(a=>!a.hidden).length<3)links.forEach(a=>a.hidden=true)}b.querySelector('b').textContent=links.some(a=>!a.hidden)?'Ещё':'Меню'};
   const setO=o=>{nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('mw-lock',o)};b.addEventListener('click',()=>setO(!nav.classList.contains('open')));addEventListener('keydown',e=>{if(e.key==='Escape')setO(false)});
   m.addEventListener('click',e=>{if(e.target.closest('a'))setO(false)});addEventListener('pageshow',()=>setO(false));addEventListener('touchstart',()=>{if(!nav.classList.contains('open'))document.documentElement.classList.remove('mw-lock')},{passive:true});
   const ids=links.filter(a=>a.getAttribute('href')[0]==='#').map(a=>a.getAttribute('href').slice(1));
   const upd=()=>{let cur='';ids.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.4)cur=id});all.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))};
   let rq=0;addEventListener('scroll',()=>{if(!rq){rq=1;requestAnimationFrame(()=>{rq=0;upd()})}},{passive:true});upd()}
  /* new year: snow + garland */
  {const g=document.createElement('div');g.className='mw-gsnow';g.setAttribute('aria-hidden','true');const N=matchMedia('(max-width:700px)').matches?12:24;let h='';
   for(let i=0;i<N;i++){const z=Math.random();h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;width:${(2+z*4).toFixed(1)}px;height:${(2+z*4).toFixed(1)}px;opacity:${(.25+z*.5).toFixed(2)};animation-duration:${(10+(1-z)*14).toFixed(1)}s;animation-delay:${(-Math.random()*24).toFixed(1)}s;--dx:${(Math.random()*90-45).toFixed(0)}px"></i>`}
   g.innerHTML=h;if(!RM)document.querySelector('.mw').appendChild(g);
   const bar=document.querySelector('.mw-bar');if(bar){const gl=document.createElement('div');gl.className='mw-garl';gl.setAttribute('aria-hidden','true');const C=['#FF5A4E','#FFD15C','#7EE06A','#6FA8FF','#C98BFF'];const n=matchMedia('(max-width:700px)').matches?9:22;gl.innerHTML=Array.from({length:n},(_,i)=>`<i style="--c:${C[i%5]};--d:${(i*.37%2.4).toFixed(2)}s"></i>`).join('');bar.appendChild(gl)}}

  /* how-to video synced steps */
  {const v=document.getElementById('mwVid'),L=[...document.querySelectorAll('#mwVs2 li')];if(v){v.defaultPlaybackRate=v.playbackRate=1.7;v.addEventListener('loadedmetadata',()=>{v.playbackRate=1.7});const T=L.map(l=>+l.dataset.t);
   const up=()=>{const t=v.currentTime,d=v.duration||12.6;let a=0;T.forEach((x,i)=>{if(t>=x)a=i});L.forEach((l,i)=>{l.classList.toggle('on',i===a);const e=i<T.length-1?T[i+1]:d;const k=i<a?1:i>a?0:Math.min(1,(t-T[i])/(e-T[i]));l.querySelector('.bar i').style.transform=`scaleX(${k.toFixed(3)})`})};
   v.addEventListener('timeupdate',up);let raf;const loop=()=>{up();raf=requestAnimationFrame(loop)};
   v.addEventListener('play',()=>{cancelAnimationFrame(raf);loop()});v.addEventListener('pause',()=>cancelAnimationFrame(raf));
   L.forEach((l,i)=>l.querySelector('button').addEventListener('click',()=>{v.currentTime=T[i]+.05;v.play().catch(()=>{})}));
   new IntersectionObserver(e=>{if(e[0].isIntersecting){if(!RM)v.play().catch(()=>{})}else v.pause()},{threshold:.35}).observe(v);up()}}

  /* pricing selector */
  {const P={12:{pm:'208&nbsp;₽<small>/мес</small>',old:'<s>399&nbsp;₽</s>при&nbsp;оплате помесячно',tot:'2&nbsp;490&nbsp;₽ за&nbsp;год',save:'Экономия 2&nbsp;298&nbsp;₽',btn:'Подключить на&nbsp;год'},
    3:{pm:'330&nbsp;₽<small>/мес</small>',old:'<s>399&nbsp;₽</s>при&nbsp;оплате помесячно',tot:'990&nbsp;₽ за&nbsp;3&nbsp;месяца',save:'Экономия 207&nbsp;₽',btn:'Подключить на&nbsp;3&nbsp;месяца'},
    1:{pm:'399&nbsp;₽<small>/мес</small>',old:'',tot:'Оплата каждый месяц',save:'На год выйдет почти вдвое дешевле',btn:'Подключить на&nbsp;месяц'}};
   const f=document.getElementById('mwPf'),bs=[...document.querySelectorAll('#mwPl button')],bt=document.getElementById('mwPbtn');
   if(f){const set=k=>{const d=P[k];bs.forEach(b=>{const on=b.dataset.p==k;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});f.classList.add('sw');setTimeout(()=>{f.querySelectorAll('[data-k]').forEach(e=>{e.innerHTML=d[e.dataset.k];e.hidden=!d[e.dataset.k]});bt.dataset.goal='price_'+k;f.classList.remove('sw')},160)};
    bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.p)));
    document.getElementById('mwPl').addEventListener('keydown',e=>{const i=bs.findIndex(b=>b.getAttribute('aria-checked')==='true');let n=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=bs[(i+1)%bs.length];if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=bs[(i+bs.length-1)%bs.length];if(n){e.preventDefault();n.focus();set(n.dataset.p)}})}}



  /* buttons: glow follows cursor + magnetic */
  if(matchMedia('(pointer:fine)').matches&&!RM)document.querySelectorAll('.mw-btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--bx',x+'px');b.style.setProperty('--by',y+'px');if(!b.closest('.mw-bar,.mw-t'))b.style.transform=`translate(${(x-r.width/2)*.12}px,${(y-r.height/2)*.25-3}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
  /* carousel dots */
  document.querySelectorAll('.mw-car').forEach(c=>{const items=[...c.children];const d=document.createElement('div');d.className='mw-dots';d.innerHTML=items.map(()=>'<i></i>').join('');c.after(d);const ds=[...d.children];
    const upd=()=>{const w=items[0].offsetWidth+12;const i=Math.round(c.scrollLeft/(w||1));ds.forEach((x,k)=>x.classList.toggle('on',k===Math.min(i,items.length-1)))};c.addEventListener('scroll',upd,{passive:true});upd()});
  /* hero scene loop */
  {const sc=document.getElementById('mwScene');if(sc){const T=document.getElementById('mwScT'),I=document.getElementById('mwScIn'),S=sc.querySelector('.sd');
   const msg=sc.dataset.msg||'Лосось 150 г, рис 150 г, брокколи 120 г';const wait=ms=>new Promise(r=>setTimeout(r,ms));let vis=false,run=false;
   const fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
   const loop=async()=>{if(run)return;run=true;
     while(vis){sc.classList.remove('new','sheet','res');I.textContent='';I.className='';
       for(let t=0;t<=80;t+=4){T.textContent=fmt(t);await wait(110)}
       await wait(350);sc.classList.add('new');await wait(550);sc.classList.add('sheet');await wait(500);I.className='cur';
       for(const c of msg){I.textContent+=c;await wait(26)}
       await wait(220);S.classList.add('tap');await wait(160);S.classList.remove('tap');I.className='';sc.classList.add('res');
       await wait(2800)}
     run=false};
   if(RM){sc.classList.add('new','sheet','res');I.textContent=msg}else new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)loop()},{threshold:.25}).observe(sc)}}
  /* dialog intros: ask, typing, answer */
  {if(!RM){const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const d=e.target;io2.unobserve(d);d.classList.add('in','typing');setTimeout(()=>{d.classList.remove('typing');d.classList.add('done')},750)}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
   document.querySelectorAll('.mw-dlg').forEach(d=>io2.observe(d))}else document.querySelectorAll('.mw-dlg').forEach(d=>d.classList.add('in','done'))}
  /* perf: pause animations off-screen */
  {const io3=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('mw-off',!e.isIntersecting)),{rootMargin:'100px'});
   document.querySelectorAll('#mwScene,.mw-mq,.mw-fin,.mw-stack,.mw-fx').forEach(el=>io3.observe(el));
   document.addEventListener('visibilitychange',()=>{const g=document.querySelector('.mw-gsnow');if(g)g.style.display=document.hidden?'none':''})}
  /* smooth wheel scroll (desktop mouse wheel only) */
  {if(!RM&&matchMedia('(pointer:fine)').matches){const de=document.documentElement;let tgt=scrollY,cur=scrollY,run=false,lt=0;
   const max=()=>de.scrollHeight-innerHeight;
   const inner=(el,dy)=>{for(;el&&el!==document.body&&el!==de;el=el.parentElement){const o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+1&&(dy>0?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>0))return true}return false};
   const step=t=>{const dt=Math.min(64,t-(lt||t));lt=t;const k=1-Math.pow(.84,dt/16.7||1);cur+=(tgt-cur)*k;if(Math.abs(tgt-cur)<.5){cur=tgt;run=false}window.scrollTo({top:cur,behavior:'instant'});if(run)requestAnimationFrame(step);else lt=0};
   addEventListener('wheel',e=>{if(e.ctrlKey||de.classList.contains('mw-lock')||document.body.classList.contains('mw-lock'))return;
     if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||inner(e.target,e.deltaY))return;
     const mouse=e.wheelDeltaY?Math.abs(e.wheelDeltaY)%120===0&&Math.abs(e.deltaY)>=40:e.deltaMode!==0;if(!mouse){run=false;return}
     e.preventDefault();const d=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
     if(!run){tgt=cur=scrollY}tgt=Math.max(0,Math.min(max(),tgt+d));if(!run){run=true;requestAnimationFrame(step)}},{passive:false});
   addEventListener('scroll',()=>{if(!run)tgt=cur=scrollY},{passive:true});
   ['mousedown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{run=false},{passive:true}));
   document.addEventListener('click',e=>{if(e.target.closest('a[href*="#"],button'))run=false},true)}}
  
/* features: expanding panels */
  {const fx=document.getElementById('mwFx');if(fx){const P=[...fx.querySelectorAll('.fx-p')],n=P.length,MOB=matchMedia('(max-width:860px)');
   let cur=0,auto=!RM,hov=false,vis=false,t0=performance.now(),k=0,last=performance.now(),raf=0;const DUR=6000;
   const go=i=>{cur=(i+n)%n;k=0;P.forEach((p,j)=>{p.classList.toggle('on',j===cur);p.setAttribute('aria-expanded',j===cur);p.querySelector('.fx-bar b').style.transform='scaleX(0)'})};
   P.forEach((p,j)=>{p.addEventListener('click',()=>{if(j===cur)return;go(j);if(MOB.matches)auto=false});
     p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(j)}});
     p.addEventListener('mouseenter',()=>{if(!MOB.matches&&j!==cur)go(j)})});
   fx.addEventListener('mouseenter',()=>{hov=true});fx.addEventListener('mouseleave',()=>{hov=false});
   const tick=now=>{const dt=now-last;last=now;if(auto&&vis&&!hov&&!MOB.matches){k=Math.min(1,k+dt/DUR);P[cur].querySelector('.fx-bar b').style.transform=`scaleX(${k.toFixed(3)})`;if(k>=1)go(cur+1)}raf=requestAnimationFrame(tick)};
   new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){last=performance.now();if(!raf)raf=requestAnimationFrame(tick)}else{cancelAnimationFrame(raf);raf=0}},{threshold:.35}).observe(fx)}}
  
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.mw-rv').forEach(el=>io.observe(el));
  document.querySelectorAll('.mw [data-goal]').forEach(a=>a.addEventListener('click',()=>{try{if(window.ym&&window.MW_YM_ID)ym(window.MW_YM_ID,'reachGoal',a.dataset.goal)}catch(_){}}));
}

(function(){var c=document.querySelector('.mw-hero .mw-cta');if(!c||!('IntersectionObserver' in window)){document.documentElement.classList.add('mw-pastcta');return}new IntersectionObserver(function(e){document.documentElement.classList.toggle('mw-pastcta',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(c)})()
(function(){var f=document.getElementById('mwScr');if(!f)return;if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches){f.classList.add('open');return}new IntersectionObserver(function(e,o){if(e[0].isIntersecting){f.classList.add('open');o.disconnect()}},{threshold:.35}).observe(f)})()