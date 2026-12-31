# py make_audio.py  -> records missing words/sentences with free Edge voices, rebuilds data/audio_index.js
import asyncio, re, json, hashlib, os, sys, edge_tts
V={'zh':'zh-CN-XiaoxiaoNeural','ko':'ko-KR-SunHiNeural','fr':'fr-FR-DeniseNeural','es':'es-ES-ElviraNeural','tr':'tr-TR-EmelNeural','ar':'ar-SA-ZariyahNeural','en':'en-US-AvaMultilingualNeural'}
H=os.path.dirname(os.path.abspath(__file__)); CJ='[\u3000-\u9fff\uff00-\uffef]'
def norm(c,t): return re.sub(f' +(?={CJ})|(?<={CJ}) +','',t) if c=='zh' else t
jobs={}
for c in V:
    p=f'{H}/data/{c}.js'
    if not os.path.exists(p): continue
    for ln in open(p,encoding='utf-8'):
        k,f=ln.strip()[:2],[x.strip() for x in ln.strip()[2:].split('|')]
        t=f[0] if k in('W:','S:') else f[1] if k=='D:' and len(f)>1 else None
        if t: t=norm(c,t); jobs[f'{c}|{t}']=(c,t,f'audio/{c}/{hashlib.md5(t.encode()).hexdigest()[:12]}.mp3')
x=f'{H}/data/extra_audio.json'  # фразы теории: сначала node make_extra.js
for c,t in (json.load(open(x,encoding='utf-8')) if os.path.exists(x) else []): t=norm(c,t); jobs.setdefault(f'{c}|{t}',(c,t,f'audio/{c}/{hashlib.md5(t.encode()).hexdigest()[:12]}.mp3'))
async def main():
    sem=asyncio.Semaphore(8); bad=[]
    async def one(c,t,f):
        p=f'{H}/{f}'
        if os.path.exists(p) and os.path.getsize(p)>500: return
        os.makedirs(os.path.dirname(p),exist_ok=True)
        async with sem:
            for a in range(3):
                try: await asyncio.wait_for(edge_tts.Communicate(t,V[c]).save(p+'.part'),40); os.replace(p+'.part',p); return
                except Exception as e: err=e; await asyncio.sleep(1+a)
            bad.append((c,t,str(err)[:60]))
    only=sys.argv[1:]
    await asyncio.gather(*[one(*j) for j in jobs.values() if not only or j[0] in only])
    idx={k:j[2] for k,j in jobs.items() if os.path.exists(f'{H}/{j[2]}') and os.path.getsize(f'{H}/{j[2]}')>500}
    open(f'{H}/data/audio_index.js','w',encoding='utf-8').write('window.AUDIO='+json.dumps(idx,ensure_ascii=False)+';')
    print('phrases',len(jobs),'recorded',len(idx),'failed',len(bad),bad[:5])
asyncio.run(main())
