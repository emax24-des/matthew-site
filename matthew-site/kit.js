
{
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* start kit */
  {const I={body:'<path d="M5 20h14l-2-14H7zM9 6a3 3 0 0 1 6 0"/>',food:'<circle cx="12" cy="13" r="7"/><path d="M12 13l3-3M12 3v3"/>',act:'<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',sleep:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>'};
   const C={body:'#5B8CFF',food:'#A6E03A',act:'#FF9A3C',sleep:'#C46BF0'};
   const L=[['body','Умные напольные весы','Вес и состав тела: жир, мышцы, вода'],['body','Сантиметровая лента','Для замеров талии, груди и бёдер в Мэтью'],
    ['food','Кухонные весы','Точные граммы, а значит точные калории'],['food','Бутылка для воды','Норма воды всегда под рукой'],['food','Диспенсер для масла','Масло легко отмерить и не перелить'],['food','Контейнеры для еды','Домашний обед с собой, без перекусов на бегу'],['food','Таблетница','Витамины по графику и без пропусков'],
    ['act','Спортивная форма','Одежда для тренировок и прогулок'],['act','Кроссовки','Для прогулок, бега и тренировок'],['act','Коврик для фитнеса','Зарядка и растяжка дома'],['act','Фитнес-резинки','Силовые упражнения без зала'],['act','Гантели','Базовая силовая нагрузка'],['act','Фитнес-браслет или часы','Шаги, пульс и активность за день'],
    ['sleep','Массажный ролл','Восстановление мышц после нагрузки'],['sleep','Маска для сна','Чтобы высыпаться при любом свете']];
   const g=document.getElementById('mwKg');const T=x=>x.replace(/(^|\s)([а-яёА-ЯЁ]{1,3}|\d+) /g,'$1$2\u00a0').replace(/(^|\s)([а-яёА-ЯЁ]{1,3}|\d+) /g,'$1$2\u00a0');
   g.innerHTML=L.map(([c,t,d])=>`<div class="mw-ki" data-c="${c}"><span class="ic" style="background:${C[c]}1f"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${C[c]}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[c]}</svg></span><b>${T(t)}</b><span>${T(d)}</span></div>`).join('');
   const bs=[...document.querySelectorAll('#mwKf button')];bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;g.querySelectorAll('.mw-ki').forEach(k=>k.classList.toggle('hide',c!=='all'&&k.dataset.c!==c&&k.dataset.c!=='all'))}))}
  /* nav: burger + active section */
  {const nav=document.querySelector('.mw-nav'),b=document.getElementById('mwBurg'),m=document.getElementById('mwMenu'),links=[...document.querySelectorAll('#mwLinks a')];
   const D={'mw-how':'Видео: запись обеда','mw-goals':'Похудение, масса, поддержание','mw-feat':'Дневник, вода, вес, награды','mw-acc':'Граммы с весами и без','start-kit':'Что ещё пригодится','mw-price':'Бесплатно и Premium','mw-rev':'Что говорят пользователи','mw-blog':'Посты из канала','mw-faq':'Ответы на частые вопросы'};
   const key=h=>(h.split('#')[1]||(h.includes('start-kit')?'start-kit':''));
   const home=document.querySelector('.mw-logo').getAttribute('href');
   m.innerHTML=`<div class="mw-mw"><ol class="mw-ml">${links.map((a,i)=>`<li><a href="${a.getAttribute('href')}" style="--i:${i}"${a.classList.contains('on')?' class="on"':''}><b>${a.textContent}</b><small>${D[key(a.getAttribute('href'))]||''}</small><span class="ar"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a></li>`).join('')}</ol>
   <aside class="mw-mc"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/img/matthew-ny.webp" alt=""><div><h3>Начните вести дневник</h3><p>Напишите, что съели, и Мэтью посчитает</p></div><a class="mw-btn" href="https://web.mattheweatbot.ru" target="_blank" rel="noopener" data-goal="menu_start">Начать бесплатно<i><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i></a><div class="mw-ms"><a href="https://t.me/Matthew_Eat_Blog" target="_blank" rel="noopener">Канал</a><a href="https://t.me/MatthewEatBot" target="_blank" rel="noopener">Бот в Telegram</a></div></aside><div class="mw-mb"><h4>Свежее в блоге</h4><a href="https://t.me/Matthew_Eat_Blog/440" target="_blank" rel="noopener"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/img/b-news.webp" alt=""><span><small>Новости Мэтью</small>Веб-версия, установка на экран и замеры</span></a><a href="https://t.me/Matthew_Eat_Blog/439" target="_blank" rel="noopener"><img src="https://cdn.jsdelivr.net/gh/emax24-des/matthew-site@main/img/b-coffee.webp" alt=""><span><small>Разбор</small>Сколько калорий в зимнем кофе</span></a></div></div>`;
   const all=[...links,...m.querySelectorAll('.mw-ml a')];
   const fit=()=>{const w=document.getElementById('mwLinks');links.forEach(a=>a.hidden=false);nav.classList.add('more');const narrow=innerWidth<=760;if(!narrow){nav.classList.remove('more');for(let i=links.length-1;i>=0&&w.scrollWidth>w.clientWidth+1;i--){links[i].hidden=true;nav.classList.add('more')}if(links.filter(a=>!a.hidden).length<3)links.forEach(a=>a.hidden=true)}b.querySelector('b').textContent=links.some(a=>!a.hidden)?'Ещё':'Меню'};
   const setO=o=>{nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('mw-lock',o)};b.addEventListener('click',()=>setO(!nav.classList.contains('open')));addEventListener('keydown',e=>{if(e.key==='Escape')setO(false)});
   m.addEventListener('click',e=>{if(e.target.closest('a'))setO(false)});
   const ids=links.map(a=>a.getAttribute('href').slice(1));
   const upd=()=>{let cur='';ids.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.4)cur=id});};
   addEventListener('scroll',upd,{passive:true});upd()}

  /* new year: snow + garland */
  {const g=document.createElement('div');g.className='mw-gsnow';g.setAttribute('aria-hidden','true');const N=matchMedia('(max-width:700px)').matches?22:38;let h='';
   for(let i=0;i<N;i++){const z=Math.random();h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;width:${(2+z*4).toFixed(1)}px;height:${(2+z*4).toFixed(1)}px;opacity:${(.25+z*.5).toFixed(2)};animation-duration:${(10+(1-z)*14).toFixed(1)}s;animation-delay:${(-Math.random()*24).toFixed(1)}s;--dx:${(Math.random()*90-45).toFixed(0)}px"></i>`}
   g.innerHTML=h;if(!RM)document.querySelector('.mw').appendChild(g);
   const bar=document.querySelector('.mw-bar');if(bar){const gl=document.createElement('div');gl.className='mw-garl';gl.setAttribute('aria-hidden','true');const C=['#FF5A4E','#FFD15C','#7EE06A','#6FA8FF','#C98BFF'];const n=matchMedia('(max-width:700px)').matches?9:22;gl.innerHTML=Array.from({length:n},(_,i)=>`<i style="--c:${C[i%5]};--d:${(i*.37%2.4).toFixed(2)}s"></i>`).join('');bar.appendChild(gl)}}



  /* buttons: glow follows cursor + magnetic */
  if(matchMedia('(pointer:fine)').matches&&!RM)document.querySelectorAll('.mw-btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;b.style.setProperty('--bx',x+'px');b.style.setProperty('--by',y+'px');if(!b.closest('.mw-bar,.mw-t'))b.style.transform=`translate(${(x-r.width/2)*.12}px,${(y-r.height/2)*.25-3}px)`});b.addEventListener('pointerleave',()=>{b.style.transform=''})});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.mw-rv').forEach(el=>io.observe(el));
  document.querySelectorAll('.mw [data-goal]').forEach(a=>a.addEventListener('click',()=>{try{if(window.ym&&window.MW_YM_ID)ym(window.MW_YM_ID,'reachGoal',a.dataset.goal)}catch(_){}}));
}
