/* Real demonstration videos. They stay in this browser (IndexedDB) and are never uploaded.
   A pack is a .zip (stored, not compressed) with clips.json: {moveId: {file, start, end, rate, src, thumb, bt}}. bt: breathing in the clip, [[second, 'in' | 'out' | ''], ...]. */
const CL={};
const clips=(()=>{
let db,urls={};
const open=()=>db??=new Promise((ok,no)=>{const r=indexedDB.open('bodyrefine-clips',1);r.onupgradeneeded=()=>{r.result.createObjectStore('files');r.result.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(s,m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})};
const put=(s,k,v)=>tx(s,'readwrite',o=>o.put(v,k)),del=(s,k)=>tx(s,'readwrite',o=>o.delete(k)),keys=s=>tx(s,'readonly',o=>o.getAllKeys()),get=(s,k)=>tx(s,'readonly',o=>o.get(k));
const url=async f=>urls[f]??=await get('files',f).then(b=>b?URL.createObjectURL(b):'');
const num=(v,d)=>Number.isFinite(+v)?+v:d;
async function load(){for(const k in CL)delete CL[k];
 /* clips that ship with the app. blob: src() reads it through fetch when it is first shown, so looping works offline too */
 for(const[k,m]of Object.entries(window.CLIPS||{}))CL[k]={...m,built:1,url:'clips/'+m.file,thumb:'clips/'+m.thumb};
 for(const k of await keys('meta')){const m=await get('meta',k);if(!Object.hasOwn(X,k)||!X[k].kf||!m||CL[k]?.built&&!String(m.file).startsWith('own-'))continue;const u=await url(m.file);if(!u)continue;const start=Math.max(0,num(m.start,0)),end=num(m.end,0);if(end-start<1)continue;CL[k]={file:m.file,start,end,rate:Math.min(2,Math.max(.25,num(m.rate,1))),src:String(m.src||'').slice(0,60),bt:Array.isArray(m.bt)?m.bt.filter(b=>Array.isArray(b)&&Number.isFinite(b[0])&&['in','out',''].includes(b[1])):null,url:u,thumb:m.thumb?await url(m.thumb):''}}}
/* read a stored zip without loading it all into memory */
async function pack(f,say){const files={};let p=0;while(p+30<f.size){const h=new DataView(await f.slice(p,p+30).arrayBuffer());if(h.getUint32(0,true)!==0x04034b50)break;const n=h.getUint16(26,true),x=h.getUint16(28,true),z=h.getUint32(18,true);if(h.getUint16(8,true)!==0||h.getUint16(6,true)&8)throw Error('zip');const name=new TextDecoder().decode(await f.slice(p+30,p+30+n).arrayBuffer()),a=p+30+n+x;files[name]=f.slice(a,a+z,/\.jpg$/i.test(name)?'image/jpeg':'video/mp4');p=a+z}
 if(!files['clips.json'])throw Error('json');const m=JSON.parse(await files['clips.json'].text()),ids=Object.keys(m).filter(k=>Object.hasOwn(X,k)&&X[k].kf&&files[m[k].file]);if(!ids.length)throw Error('none');
 const need=[...new Set(ids.flatMap(k=>[m[k].file,m[k].thumb]).filter(q=>files[q]))];let i=0;
 for(const q of need){say(`正在保存 ${++i} / ${need.length}`);await put('files',q,new Blob([await files[q].arrayBuffer()],{type:files[q].type}));if(urls[q]){URL.revokeObjectURL(urls[q]);delete urls[q]}}
 for(const k of await keys('meta')){const o=await get('meta',k);if(!String(o.file).startsWith('own-'))await del('meta',k)}
 for(const k of ids)await put('meta',k,m[k]);await tidy();await load();return ids.length}
async function own(k,f,start,end){const name='own-'+k+'-'+Date.now();await put('files',name,new Blob([await f.arrayBuffer()],{type:f.type||'video/mp4'}));await put('meta',k,{file:name,start,end,rate:1,src:'我的影片'});await tidy();await load()}
async function tidy(){const used=new Set();for(const k of await keys('meta')){const m=await get('meta',k);used.add(m.file);used.add(m.thumb)}for(const f of await keys('files'))if(!used.has(f)){await del('files',f);if(urls[f]){URL.revokeObjectURL(urls[f]);delete urls[f]}}}
const src=async c=>{if(!c.blob)return c.url;try{return urls['*'+c.url]??=URL.createObjectURL(await(await fetch(c.url).then(r=>r.ok?r:Promise.reject())).blob())}catch{return c.url}};
const drop=async k=>{await del('meta',k);await tidy();await load()},clear=async()=>{for(const k of await keys('meta'))await del('meta',k);await tidy();await load()};
return{load,src,pack,own,drop,clear}})();
