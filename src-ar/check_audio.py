import json,os,re,sys
sys.stdout.reconfigure(encoding='utf-8')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
s=open('data/audio_index.js',encoding='utf-8').read();D=json.loads(s[s.index('{'):s.rindex('}')+1])
by={};miss=0
for k,f in D.items():
    if not os.path.exists(f): miss+=1;print('MISSING',k);continue
    l,t=k.split('|',1);n=len(re.sub(r'[\u064b-\u0652\s]','',t));by.setdefault(l,[]).append((os.path.getsize(f)/(n+8),os.path.getsize(f),f,t))
for l,v in by.items():
    v.sort();m=v[len(v)//2][0];low=[x for x in v if x[0]<m*.45 or x[1]<4000]
    print(l,len(v),'median',round(m),'suspicious',len(low));[print('   ',x[1],x[2],x[3][:60]) for x in low[:8]]
print('files',len(D),'missing',miss)
