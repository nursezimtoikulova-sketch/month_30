// Доска: урок крупными слайдами. openDeck(хост, слайды, ключ) рисует доску внутри страницы, ⛶ раскрывает на весь экран.
const CYR=/[а-яё]/i;
const lnk=(c,n)=>(window.LINKS||{})[id(c,n)]||{};
// длинный текст теории -> короткие строки (таблица = отдельный блок, предложение = строка)
function chunks(html){
 const out=[],bal=s=>(s.match(/<b>/g)||[]).length===(s.match(/<\/b>/g)||[]).length;
 html.split(/(<table>.*?<\/table>)/s).forEach(p=>{
  if(p.startsWith('<table'))return out.push({t:'table',h:p});
  p.split(/<br\s*\/?>/).forEach(q=>{let buf='';
   q.trim().split(/(?<=[.!?。？！…](?:<\/b>)?)\s+(?=(?:<b>)?["«¿¡(]?[A-ZА-ЯЁÀ-ÝĞİŞÇÖÜ\u3131-\u318e\u4e00-\u9fff\uac00-\ud7a3])/u).forEach(s=>{buf+=(buf?' ':'')+s;if(bal(buf)){if(buf.trim())out.push(line(buf.trim()));buf=''}});
   if(buf.trim())out.push(line(buf.trim()))})});
 // фраза без перевода + короткая русская строка сразу за ней = пара
 return out.reduce((r,x)=>{const a=r[r.length-1],z=r[r.length-2];if(!(z&&z.t==='ex'&&!z.b)&&a&&a.t==='ex'&&!a.b&&x.t==='p'&&x.h.length<=70&&CYR.test(x.h)&&!/[<:]|[a-zà-ÿ\u3131-\u9fff\uac00-\ud7a3]/i.test(x.h))a.b=x.h;else r.push(x);return r},[])}
function line(s){s=s.replace(/^(Примеры|Пример|Например):\s*/,'');
 const m=s.match(/^(.+?)\s+—\s+(.+)$/s),bare=x=>x.replace(/<[^>]+>/g,'');
 if(m&&!CYR.test(bare(m[1]))&&CYR.test(bare(m[2])))return{t:'ex',a:m[1],b:m[2]};
 const m2=s.match(/^(.+?)\s*[«(]([^«»()]+)[»)][.!]?$/s);
 if(m2&&!CYR.test(bare(m2[1]))&&CYR.test(m2[2]))return{t:'ex',a:m2[1],b:m2[2]};
 if(!CYR.test(bare(s))&&/\p{L}{2}.*\p{L}.*[.!?。？！](<\/b>)?$/su.test(s))return{t:'ex',a:s,b:''};
 if(/^(<b>)?(Совет|Исключение|Важно|Внимание|Не путайте|Сравните)/.test(s))return{t:'tip',h:s};
 return{t:'p',h:s}}
// что произнести: без тегов, пиньиня и скобок; формулы и окончания не озвучиваем
function voc(c,h){let t=h.replace(/<[^>]+>/g,'').trim();
 if(c==='zh'||c==='ko')t=t.replace(/\[[^\]]*\]|\([^)]*\)/g,'').replace(/[a-zü\u00c0-\u024f\u0300-\u036f]+/gi,'').replace(/\s+/g,' ').trim();
 return /^[-–]|[+=/→~{}[\]]|\.\.\.|…|V3|:/.test(t)||!/\p{L}/u.test(t)||((c==='zh'||c==='ko')&&!/[\u4e00-\u9fff\uac00-\ud7a3]/.test(t))?'':t}
function theorySlides(T,c){const R=[];
 T.forEach(([title,html])=>{let cur=[],w=0;const flush=()=>{if(cur.length)R.push({k:'Теория',h:`<h2>${esc(title)}</h2>`+cur.join('')});cur=[];w=0};
  chunks(html).forEach(x=>{
   const len=x.t==='table'?260:(x.a?x.a.length+x.b.length+30:x.h.replace(/<[^>]+>/g,'').length);
   if(cur.length&&(w+len>300||cur.length>=5))flush();w+=len;
   cur.push(x.t==='table'?`<div class="scroll">${x.h}</div>`:x.t==='ex'?`<div class="dk-ex">${voc(c,x.a)?spk(voc(c,x.a),c):''}<div><b>${x.a}</b>${c==='ar'?`<small class="tl">${trAr(x.a.replace(/<[^>]+>/g,''))}</small>`:''}${x.b?`<span>${x.b}</span>`:''}</div></div>`:x.t==='tip'?`<div class="dk-tip">${x.h}</div>`:`<p class="dk-p">${x.h}</p>`)});
  flush()});return R}
const cut=(a,n)=>a.reduce((r,x,i)=>(i%n?r[r.length-1].push(x):r.push([x]),r),[]);
const vidSlide=(v,title)=>({k:'Видео',h:`<h2>${esc(title)}</h2><div class="dk-vid" data-vid="${v[0]}"><button class="dk-play" aria-label="Включить видео" style="background-image:url(https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg)"><i>▶</i></button></div><p class="mut">${esc(v[1])} · ${esc(v[2])} · ${esc(v[3])} · <a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener">открыть на YouTube ↗</a></p>`});
const linkList=(c,n)=>{const K=lnk(c,n);return[...(K.v||[]).map(v=>['Видео',v[1],'https://www.youtube.com/watch?v='+v[0]]),...(K.a||[])]};
const linksHTML=(c,n)=>`<div class="lk">${linkList(c,n).map(x=>`<a href="${esc(x[2])}" target="_blank" rel="noopener"><span class="tag">${esc(x[0])}</span><b>${esc(x[1])} ↗</b></a>`).join('')}</div>`;
const linkSlide=(c,n)=>linkList(c,n).length?[{k:'Ссылки',h:`<h2>Закрепить на других сайтах</h2>${linksHTML(c,n)}`}]:[];
const vids=(c,n)=>(lnk(c,n).v||[]).map((v,i)=>vidSlide(v,i?'Ещё одно объяснение':'Посмотри объяснение'));
const qSlide=q=>({k:'Проверь себя',h:`<h2 class="q">${esc(q.q)}</h2><div class="dk-q">${shuf(q.o).map(o=>`<button class="opt" data-ok="${o===q.o[0]?1:0}">${esc(o)}</button>`).join('')}</div><div class="dk-why why" hidden>${esc(q.why||'Верный ответ выделен зелёным.')}</div>`});
const talkS=(l,c)=>[...cut(l.S,3).map(s=>({k:'Talking Club',h:`<h2>Ответь вслух</h2>${s.map(x=>`<div class="dk-ex">${spk(x[0],c)}<div><b>${esc(cjk(c,x[0]))}</b>${c==='ar'?`<small class="tl">${esc(trAr(x[0]))}</small>`:''}<span>${esc(x[1]||'')}</span></div></div>`).join('')}`})),...(c==='ar'?[{k:'Монолог',x:'dk-cover',h:`<h1>Мой монолог</h1><p class="dk-p">${esc(l.O[0][0])}</p><div class="row dk-c"><button class="b" data-tab="6">Записать себя и открыть образец</button></div>`}]:[])];
const hid=(btn,h)=>`<button class="b dk-rev">${btn}</button><div hidden>${h}</div>`;
const wordSlides=(W,c,t)=>cut(W,6).map(w=>({k:'Слова',h:`<h2>${t}</h2><div class="dk-words">${w.map(x=>`<button data-word="${esc(x[0])}" data-lc="${c}"><b>${esc(x[0])}</b><small class="tl">${esc(x[2]&&c!=='ru'?x[1]:'')}</small><span hidden>${esc(x[2]||x[1])}</span></button>`).join('')}</div>`}));
const AR40=[['5 минут','Повтори слова прошлого урока'],['10 минут','Новая конструкция, слова и текст'],['15 минут','Разговор только по-арабски'],['5 минут','Разбор ошибок'],['5 минут','Верные предложения вслух']];
function langDeck(c,l){const n=l.n,P=PLAN[c],ar=c==='ar',pr=ar&&L.ar[n-1];
 return[{k:'Начало',x:'dk-cover',h:`<div class="dk-glyph">${P.f}</div><h1>${esc(l.title)}</h1><p class="dk-p">${esc(l.goal)}</p>`},
  ...(ar?[{k:'План',h:`<h2>40 минут, пять шагов</h2><table>${AR40.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join('')}</table>`}]:[]),...(pr?wordSlides(pr.W,c,'Вспомни слова прошлого урока'):[]),
  ...theorySlides(l.T,c),...vids(c,n),
  ...wordSlides(l.W,c,'Нажми на слово'),
  ...cut(l.D,3).map(d=>({k:'Текст',h:`<h2>Слушай и повторяй</h2>${d.map((x,i)=>`<div class="dk-say ${i%2&&x[0]?'r':''}">${spk(x[1],c)}<div>${x[0]?`<small>${esc(x[0])}</small>`:''}<b>${esc(cjk(c,x[1]))}</b>${x[2]?`<small class="tl">${esc(x[2])}</small>`:''}${x[3]?`<span class="dk-tr" hidden>${esc(x[3])}</span>`:''}</div></div>`).join('')}${d.some(x=>x[3])?'<button class="b dk-alltr">Показать перевод</button>':''}`})),
  ...(ar?talkS(l,c):[]),
  ...cut(l.M,2).map(m=>({k:'Ошибки',h:`<h2>Найди ошибку</h2>${m.map(x=>`<div class="dk-err"><p class="dk-bad">${esc(x[0])}</p>${hid('Показать верно',`<p class="dk-ok">${esc(x[1])}</p><p>${esc(x[2]||'')}</p>`)}</div>`).join('')}`})),
  ...(ar?[{k:'Вслух',h:`<h2>Повтори верные предложения</h2>${l.M.map(x=>`<div class="dk-ex">${voc(c,x[1])?spk(x[1],c):''}<div><b>${esc(x[1])}</b><small class="tl">${esc(trAr(x[1]))}</small></div></div>`).join('')}<p class="mut">Три раза: медленно, в темпе диктора, не глядя на доску.</p>`}]:[]),
  ...shuf(l.G).slice(0,3).map(qSlide),
  ...(ar?[]:talkS(l,c)),
  ...linkSlide(c,n),
  {k:'Дальше',x:'dk-cover',h:`<h1>Теперь игры и тест</h1><p class="dk-p">Сыграй в одну игру, потом сдай тест. С 70% урок засчитан.</p><div class="row dk-c"><button class="b" data-tab="5">Игры</button><button class="b p" data-tab="7">Тест</button></div>`}]}
function mathDeck(n){const m=MATH[n-1],ex=Array.from({length:6},()=>m[2]());
 const st=m[1].split(/(?<=[.:])\s+/);
 return[{k:'Начало',x:'dk-cover',h:`<div class="dk-glyph">🧠</div><h1>${m[0]}</h1><p class="dk-p">Один приём, шесть примеров, потом тест на время.</p>`},
  {k:'Приём',h:`<h2>Как считать</h2>${st.map(s=>/\d/.test(s)?`<div class="dk-num">${s}</div>`:`<p class="dk-p">${s}</p>`).join('')}`},
  ...vids('math',n),
  ...ex.map((q,i)=>({k:`Пример ${i+1}`,x:'dk-cover',h:`<div class="dk-task">${q[0]} = ?</div>${hid('Показать ответ',`<div class="dk-task dk-ok">${q[1]}</div>`)}`})),
  ...linkSlide('math',n),
  {k:'Дальше',x:'dk-cover',h:`<h1>Готова считать на время?</h1><p class="dk-p">Разминка и тест ждут под доской.</p><div class="row dk-c"><button class="b p" data-down="1">К тесту</button></div>`}]}
function boardHTML(g,flip,mark=[]){const b=g.board();let h='';for(let r=0;r<8;r++)for(let x=0;x<8;x++){const R=flip?7-r:r,X=flip?7-x:x,p=b[R][X],sq='abcdefgh'[X]+(8-R);h+=`<button tabindex="-1" class="${(R+X)%2?'d':'l'}${mark.includes(sq)?' s':''}${p?(p.color==='w'?' w':' k'):''}">${p?GL[p.type]:''}${r===7||x===0?`<small>${sq}</small>`:''}</button>`}return`<div class="board">${h}</div>`}
function chessDeck(n){const c=CHESS[n-1],z=PUZZLES[n][9],g=new Chess(z.f),flip=g.turn()==='b',S0=[];
 const th=c[1].match(/<h2>.*?<\/h2>|<p>.*?<\/p>|<ul>.*?<\/ul>/gs)||[c[1]];let head='';const sl=[];
 th.forEach(x=>{if(x.startsWith('<h2'))head=x;else sl.push({k:'Теория',h:head+x.replace(/^<p>/,'<p class="dk-p">')})});
 S0.push({k:'На доске',h:`<div class="dk-two">${boardHTML(g,flip)}<div><h2>${flip?'Ход чёрных':'Ход белых'}</h2><p class="dk-p">Найди решение сама, потом листай дальше.</p></div></div>`});
 z.s.split(' ').forEach((m,i)=>{const r=g.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]||'q'});S0.push({k:'На доске',h:`<div class="dk-two">${boardHTML(g,flip,[m.slice(0,2),m.slice(2,4)])}<div><h2>${i%2?'Ответ соперника':'Наш ход'}: ${r?r.san:m}</h2><p class="dk-p">${m.slice(0,2)} → ${m.slice(2,4)}${g.in_checkmate()?'. Мат!':g.in_check()?'. Шах.':''}</p></div></div>`})});
 return[{k:'Начало',x:'dk-cover',h:`<div class="dk-glyph">♞</div><h1>${c[0]}</h1><p class="dk-p">Идея, пример на доске, затем девять задач.</p>`},...sl,...S0,...vids('chess',n),...linkSlide('chess',n),
  {k:'Дальше',x:'dk-cover',h:`<h1>Теперь задачи</h1><p class="dk-p">Девять позиций по этой теме ждут под доской.</p><div class="row dk-c"><button class="b p" data-down="1">К задачам</button></div>`}]}
let DK=null;
function openDeck(h,slides,key,onTab){
 h.innerHTML=`<div class="deck" tabindex="0" aria-label="Доска урока"><div class="dk-line"><i></i></div><div class="dk-stage" aria-live="polite"></div><div class="dk-bar"><button class="b" data-d="-1" aria-label="Назад">←</button><span class="dk-n"></span><span class="sp"></span><button class="b" data-full="1" aria-label="На весь экран">⛶ <span>На весь экран</span></button><button class="b p" data-d="1">Дальше →</button></div></div>`;
 const d=$('.deck',h),st=$('.dk-stage',d);let i=Math.min((S.deck||{})[key]||0,slides.length-1);
 const full=v=>{d.classList.toggle('full',v);document.body.style.overflow=v?'hidden':'';$('[data-full] span',d).textContent=v?'Свернуть':'На весь экран';if(v&&d.requestFullscreen)d.requestFullscreen().catch(()=>{});if(!v&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});fit()};
 const fit=()=>{const q=st.firstElementChild;if(!q)return;let z=1;q.style.zoom=1;while(st.scrollHeight>st.clientHeight+2&&z>.66)q.style.zoom=z=+(z-.05).toFixed(2)};
 if(window.dkFit)removeEventListener('resize',dkFit);addEventListener('resize',window.dkFit=fit);
 const go=k=>{i=Math.max(0,Math.min(slides.length-1,k));const s=slides[i];st.className='dk-stage '+(s.x||'');st.innerHTML=`<div class="dk-in">${s.h}</div>`;st.scrollTop=0;fit();$('.dk-line i',d).style.width=(i+1)/slides.length*100+'%';$('.dk-n',d).textContent=`${s.k} · ${i+1} / ${slides.length}`;$('[data-d="-1"]',d).disabled=!i;$('.dk-bar [data-d="1"]',d).disabled=i===slides.length-1;(S.deck=S.deck||{})[key]=i===slides.length-1?0:i;localStorage.setItem('m30',JSON.stringify(S))};
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.d)go(i+ +D.d);else if(D.full)full(!d.classList.contains('full'));
  else if(D.word){say(D.word,D.lc);$('span',b).hidden=false;b.classList.add('on')}
  else if(b.classList.contains('dk-rev')){b.nextElementSibling.hidden=false;b.remove()}
  else if(b.classList.contains('dk-alltr')){const t=$$('.dk-tr',st),v=t[0].hidden;t.forEach(x=>x.hidden=!v);b.textContent=v?'Скрыть перевод':'Показать перевод'}
  else if(D.ok){$$('.opt',st).forEach(x=>{x.disabled=true;if(x.dataset.ok==='1')x.classList.add('ok')});if(D.ok==='0')b.classList.add('no');$('.dk-why',st).hidden=false}
  else if(b.classList.contains('dk-play')){const v=b.parentNode.dataset.vid;if(location.protocol==='file:')window.open('https://www.youtube.com/watch?v='+v,'_blank','noopener');else b.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v}?autoplay=1" title="Видео урока" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}
  else if(D.tab){full(false);onTab(+D.tab)}
  else if(D.down){full(false);h.nextElementSibling&&h.nextElementSibling.scrollIntoView({behavior:'smooth'})}};
 let x0=null;st.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>70&&!e.target.closest('.scroll'))go(i+(dx<0?1:-1))},{passive:true});
 DK={d,go:k=>go(i+k),full};go(i)}
document.addEventListener('keydown',e=>{if(!DK||!DK.d.isConnected||/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();DK.go(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();DK.go(-1)}else if(e.key==='Escape'&&DK.d.classList.contains('full'))DK.full(false)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&DK&&DK.d.isConnected&&DK.d.classList.contains('full'))DK.full(false)});
addEventListener('hashchange',()=>document.body.style.overflow='');
