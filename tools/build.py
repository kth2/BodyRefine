"""Run after changing any file: rewrites sw.js so phones fetch the new version."""
import hashlib,json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
F=['index.html','style.css','bundle.js','exercises.js','flow.js','clips.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png']+['img/'+f for f in sorted(os.listdir('img'))]+['clips/'+f for f in sorted(os.listdir('clips'))]
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F)).hexdigest()[:8]
open('sw.js','w').write("""// Made by tools/build.py. Do not edit.
const V='bodyrefine-%s',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bodyrefine-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:e.request.mode==='navigate'})).then(r=>r||fetch(e.request).then(q=>{if(q.ok&&/fonts\\.(googleapis|gstatic)/.test(e.request.url)){const c=q.clone();caches.open(V).then(k=>k.put(e.request,c))}return q})))});
"""%(v,json.dumps(['./']+F)))
print(v)
