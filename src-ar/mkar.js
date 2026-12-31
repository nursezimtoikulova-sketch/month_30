const fs=require('fs'),S=__dirname+'/',H=require('path').join(__dirname,'..')+'/';const tr=require(H+'translit.js');
const ot=fs.readFileSync(S+'ot.txt','utf8').trim().split(/\r?\n/);let n=0;
const out=[1,2,3].flatMap(i=>fs.readFileSync(S+`ar${i}.txt`,'utf8').trim().split(/\r?\n/)).map(l=>{const k=l.slice(0,2),f=l.slice(2).split('|').map(x=>x.trim());
 if(l[0]==='#')n=+l.match(/\d+/)[0];
 if(k==='W:')return`W: ${f[0]} | | ${f[1]}`;if(k==='D:')return`D: ${f[0]} | ${f[1]} | | ${f[2]}`;if(k==='O:')return`O: ${f[0]} | ${f[1]} | ${ot[n-1]}`;return l});
const t=out.join('\n');if(/[`]|\$\{/.test(t))throw 'bad char';
fs.writeFileSync(H+'data/ar.js','window.RAW=window.RAW||{};RAW.ar=String.raw`\n'+t+'\n`;\n');
// огласовки: согласная без знака, не долгая и не артикль
const M='[\\u064b-\\u0652\\u0670]';let bad=new Set;for(const w of t.match(/[\u0621-\u0652\u0670]+/g)){const x=w.replace(/ـ/g,'');for(const m of x.matchAll(/([\u0621-\u063a\u0641-\u064a])([\u064b-\u0652\u0670]*)/g)){const[,c,h]=m,i=m.index,p=x.slice(0,i),q=x.slice(i+m[0].length);
 if(h.replace('\u0651','')||'اىآ'.includes(c))continue;if(c==='و'&&/\u064f$/.test(p)||c==='ي'&&/\u0650$/.test(p))continue;if(c==='ل'&&/ا$/.test(p)&&/^.\u0651/.test(q))continue;if(c==='ل'&&/لِ$/.test(p)&&/^.\u0651/.test(q))continue;if(/للَّه|اللَّه/.test(x))continue;bad.add(w)}}
console.log(ot.length,'texts; unvowelled:',[...bad].join(' '));
let o='',k=0;for(const l of out){const f=l.slice(2).split('|');if(l.startsWith('D:')||l.startsWith('W:')&&++k%6===0){o+=tr(f[l[0]==='D'?1:0].trim())+'\n'}}fs.writeFileSync(S+'tr.txt',o)
