// Транскрипция арабского по огласовкам. Огласовки должны стоять полностью, васла в начале слова пишется с гласной (اِسْتَخْدَمَ).
function trAr(src){
 const M={ب:'b',ت:'t',ث:'th',ج:'j',ح:'ḥ',خ:'kh',د:'d',ذ:'dh',ر:'r',ز:'z',س:'s',ش:'sh',ص:'ṣ',ض:'ḍ',ط:'ṭ',ظ:'ẓ',ع:'ʿ',غ:'gh',ف:'f',ق:'q',ك:'k',ل:'l',م:'m',ن:'n',ه:'h',و:'w',ي:'y',ء:'ʾ',أ:'ʾ',إ:'ʾ',ؤ:'ʾ',ئ:'ʾ'};
 const V={'\u064e':'a','\u064f':'u','\u0650':'i','\u064b':'an','\u064c':'un','\u064d':'in'},SH='\u0651',SU='\u0652',DA='\u0670',isM=c=>c>='\u064b'&&c<='\u0652'||c===DA;
 let prev='';
 const word=(w,pause)=>{
  w=w.replace(/اللَّه/g,'Ω').replace(/لِلَّه/g,'لِΩ');const L=[];
  for(const ch of w){if(isM(ch)&&L.length){const x=L[L.length-1];if(ch===SH)x.s=1;else if(ch===SU)x.o=1;else if(ch===DA)x.d=1;else x.v=V[ch]}else L.push({c:ch})}
  let o='';const vow=()=>/[aiuāīū]$/.test(o||(prev&&!o?prev:''));
  for(let i=0;i<L.length;i++){const x=L[i],n=L[i+1],end=i===L.length-1,b=o.slice(-1);
   if(x.c==='Ω'){o+=(o?(o.slice(-1)==='i'?'-llāh':'-llāh'):vow()?'llāh':'allāh')+(x.v&&!(pause&&end)?x.v:'');continue}
   if(x.c==='ا'){
    const art=n&&n.c==='ل'&&!n.v&&!n.s&&L[i+2]&&(n.o||L[i+2].s);
    if(art&&!x.v){o+=o?'-':(vow()?'':'a');const m=L[i+2];o+=(m.s&&!n.o?M[m.c]:'l')+'-';if(m.s&&!n.o)m.s=0;i++;continue}
    if(!o&&!x.v&&n&&n.c==='ل'&&n.s){o+=vow()?'':'a';continue}
    if(!o){o+=x.v?(vow()?'':x.v):(vow()?'':'i');continue}
    if(n&&n.o&&/[aiu]$/.test(o)){o+='-';continue}
    if(b==='a'){o=o.slice(0,-1)+'ā'}continue}
   if(x.c==='ى'){if(b==='a')o=o.slice(0,-1)+'ā';continue}
   if(x.c==='آ'){o+=(o?'ʾ':'')+'ā';continue}
   if(x.c==='ة'){if(x.v&&!(pause&&end))o+='t'+x.v;continue}
   if(x.c==='ل'&&!x.v&&!x.s&&!x.o&&n&&n.s){o+='-'+M[n.c]+'-';n.s=0;continue}
   if(x.c==='و'&&b==='u'&&!x.v&&!x.s&&!x.o){o=o.slice(0,-1)+'ū';continue}
   if(x.c==='ي'&&b==='i'&&!x.v&&!x.s&&!x.o){o=o.slice(0,-1)+'ī';continue}
   if(!M[x.c]){o+=x.c;continue}
   let k=M[x.c];if(k==='ʾ'&&!o)k='';o+=x.s?k+k:k;
   if(x.d){o=o.replace(/a$/,'')+'ā'}
   else if(x.v&&!(pause&&end&&x.v!=='an'))o+=x.v==='a'&&n&&n.c==='ا'&&0?'':x.v;
  }
  if(pause){const z=L[L.length-1],y=L[L.length-2];if(z&&z.v&&z.v.length===1&&!z.s&&(L.length===1||z.c==='ك'&&z.v==='i'||z.c==='ت'&&y&&y.o))o+=z.v;o=o.replace(/iyy$/,'ī')}
  return o};
 const P=src.replace(/ـ/g,'').split(/(\s+|[.،؟!؛:«»()"…—,?-]+)/).filter(x=>x),out=[];
 P.forEach((t,i)=>{if(/[\u0621-\u064a]/.test(t)){const nx=P.slice(i+1).find(y=>y.trim()),pause=!nx||!/[\u0621-\u064a]/.test(nx);const r=word(t,pause);out.push(r);prev=pause?'':r}else out.push(t.replace(/،/g,',').replace(/؟/g,'?').replace(/؛/g,';'))});
 return out.join('')}
if(typeof module!=='undefined')module.exports=trAr;
