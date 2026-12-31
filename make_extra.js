// node make_extra.js -> data/extra_audio.json: фразы из слайдов теории, которых нет в словах урока (их озвучивает make_audio.py)
const fs=require('fs'),D=__dirname+'/',src=fs.readFileSync(D+'deck.js','utf8');
const{chunks,voc}=new Function(src.slice(0,src.indexOf('function theorySlides'))+';return{chunks,voc}')();
const CJ='[\\u3000-\\u9fff\\uff00-\\uffef]',cjk=(c,t)=>c==='zh'?t.replace(new RegExp(` +(?=${CJ})|(?<=${CJ}) +`,'g'),''):t;
global.window={};const out=[];
for(const c of ['zh','ko','fr','es','tr','en','ar']){const f=fs.readFileSync(D+`data/${c}.js`,'utf8');
 for(const ln of f.split(/\r?\n/)){const s=ln.trim();if(c==='ar'&&/^[MO]:/.test(s)){const t=s.slice(2).split('|')[1].trim();if(s[0]==='O'||voc(c,t))out.push([c,t]);continue}if(!s.startsWith('T:'))continue;const p=s.slice(2),i=p.indexOf('::');
  for(const x of chunks(p.slice(i+2)))if(x.t==='ex'){const t=cjk(c,voc(c,x.a));if(t)out.push([c,t])}}}
fs.writeFileSync(D+'data/extra_audio.json',JSON.stringify(out));
const n={};out.forEach(x=>n[x[0]]=(n[x[0]]||0)+1);console.log(n);
for(const c in n)console.log(c,out.filter(x=>x[0]===c).filter((_,i)=>i%Math.ceil(n[c]/14)===0).map(x=>x[1]).join(' ¦ '));
