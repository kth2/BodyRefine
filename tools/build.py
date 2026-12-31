"""Run after changing any file: rewrites sw.js so phones fetch the new version."""
import hashlib,json,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
F=['index.html','style.css','bundle.js','exercises.js','flow.js','clips.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png']+['img/'+f for f in sorted(os.listdir('img'))]
C={'clips/'+f:hashlib.sha1(open('clips/'+f,'rb').read()).hexdigest()[:8] for f in sorted(os.listdir('clips'))}
v=hashlib.sha1(b''.join(open(f,'rb').read() for f in F)+json.dumps(C).encode()).hexdigest()[:8]
open('sw.js','w').write("""// Made by tools/build.py. Do not edit.
const V='bodyrefine-%s',F=%s;
/* videos live in their own cache, by content, so an app update downloads only the ones that changed */
const M='bodyrefine-media',C=%s;
const media=async()=>{const c=await caches.open(M);for(const u in C){const k=u+'?'+C[u];if(await c.match(k))continue;const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await c.put(k,r)}};
const prune=async()=>{const c=await caches.open(M),ok=new Set(Object.keys(C).map(u=>new URL(u+'?'+C[u],self.location).href));for(const q of await c.keys())if(!ok.has(q.url))await c.delete(q)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(media).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bodyrefine-')&&n!==V&&n!==M).map(n=>caches.delete(n)))).then(prune).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const p=new URL(e.request.url).pathname.split('/').slice(-2).join('/');
 if(e.request.url.startsWith(self.registration.scope)&&C[p])return e.respondWith(caches.open(M).then(c=>c.match(p+'?'+C[p])).then(r=>r||fetch(e.request)));
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:e.request.mode==='navigate'})).then(r=>r||fetch(e.request).then(q=>{if(q.ok&&/fonts\\.(googleapis|gstatic)/.test(e.request.url)){const c=q.clone();caches.open(V).then(k=>k.put(e.request,c))}return q})))});
"""%(v,json.dumps(['./']+F),json.dumps(C)))
print(v)
