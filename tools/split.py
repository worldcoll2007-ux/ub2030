#!/usr/bin/env python3
"""Took the game apart once, on 30 December 2026: the code (base/code.js, readable by build.js) and the packed pictures,
models, sounds and maps (d1.bin … d5.bin). The packed part never changes, so a new version is a download of about 1 MB, not 21 MB.
usage: python3 tools/split.py g1.bin g2.bin g3.bin g4.bin g5.bin"""
import sys,gzip,re,json,io
raw=gzip.decompress(b''.join(open(f,'rb').read() for f in sys.argv[1:]))
t=raw.decode('utf8');parts=[];data=[];last=0
for m in re.finditer(r'(["\'`])([A-Za-z0-9+/=_\-]{4000,})\1',t):
    parts.append(t[last:m.start(2)]);parts.append(f'@@{len(data)}@@');data.append(m.group(2));last=m.end(2)
parts.append(t[last:]);code=''.join(parts)
back=re.sub(r'@@(\d+)@@',lambda m:data[int(m.group(1))],code);assert back==t
open('base/code.js','w',encoding='utf8').write(code)
buf=io.BytesIO()
with gzip.GzipFile(fileobj=buf,mode='wb',compresslevel=9,mtime=0) as g: g.write(''.join(data).encode())
b=buf.getvalue();n=5;k=-(-len(b)//n)
for i in range(n): open(f'd{i+1}.bin','wb').write(b[i*k:(i+1)*k])
json.dump([len(d) for d in data],open('base/data.json','w'))
print('code',len(code),'data',len(data),sum(map(len,data)),'packed',len(b))
