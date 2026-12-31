/* BodyRefine app. Exercise content lives in exercises.js */
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const READY=10,POS=8,SWAP=8,WU=8,CHG=12,INTRO=25;
/* ---------- storage: this browser, plus the artifact's own database when there is one ---------- */
const mem={},get=(k,d)=>{try{const v=localStorage.getItem('gym.'+k);return v?JSON.parse(v):d}catch{return mem[k]??d}},put=(k,v)=>{mem[k]=v;try{localStorage.setItem('gym.'+k,JSON.stringify(v))}catch{}};
let S={pull:'as',inc:2.5,low:2,bv:true,style:'muscle',mix:0,blk:0,prog:'fb',voice:true,beep:true,len:45,...get('set',{})},H=get('hist',[]),A=get('act',null),pick=null,db=null,back=[];
const live=()=>H.filter(h=>!h.del).sort((a,b)=>a.start-b.start);
const clean=h=>{const o={id:'s'+(+h.start||0),start:+h.start||0,end:+h.end||0,plan:Object.hasOwn(PLANS,h.plan)?h.plan:'A',len:+h.len===60?60:45,log:{}};if(h.del)o.del=true;for(const x in h.log||{})if(Object.hasOwn(X,x)&&Array.isArray(h.log[x]))o.log[x]=h.log[x].map(s=>({w:+s.w||0,r:+s.r||0}));return o};
const merge=l=>{for(const r of l){const h=clean(r);if(!h.start)continue;const i=H.findIndex(q=>q.id===h.id);if(i<0)H.push(h);else if(h.del)H[i]=h}put('hist',H)};
const push=h=>db&&db.doc('sessions/'+h.id).set(h).catch(()=>{});
(async()=>{try{db=await window.claude?.use?.('db');if(!db)return;let first=true;db.collection('sessions').onSnapshot(s=>{const got=s.docs.map(d=>d.data());const dead=new Set(H.filter(h=>h.del).map(h=>h.id));merge(got);
 if(first&&!s.metadata?.fromCache){first=false;const by=new Map(got.map(h=>[h.id,h]));H.forEach(h=>{const g=by.get(h.id);if(!g||(dead.has(h.id)&&!g.del))push(h)})}if(!A)home()},()=>{})}catch{}})();
/* ---------- plan and time ---------- */
const rx=x=>x==='pull'||x==='chin'?x+'_'+S.pull:x;
/* style: rewrite the main lifts from their base values */
const BASE=JSON.parse(JSON.stringify(X));
function style(){const t=STYLES[S.style]||STYLES.muscle;for(const x in X){const b=BASE[x],e=X[x];if(!b.rest)continue;const m=MAIN.includes(x);e.lo=m&&t.lo||b.lo;e.hi=m&&t.hi||b.hi;e.rest=m&&t.rest||Math.round(b.rest*(t.cut||1)/5)*5}}
/* mix: swap support exercises, never one that the plan already has */
function lifts(p,l){const q=PLANS[p][l===60?'l':'s'],M=MIXES[S.mix]||{},used=new Set(q.flatMap(([x])=>x)),sw={};
 for(const x of [...used])if(M[x]&&!used.has(M[x])){sw[x]=M[x];used.add(M[x])}
 let r=q.map(([x,n])=>[Array.isArray(x)?x.map(y=>sw[y]||y):sw[x]||x,n]);
 if(STYLES[S.style]?.pair){const o=[];for(const a of r){const z=o[o.length-1],free=([x])=>!Array.isArray(x)&&x!=='pull'&&x!=='chin';if(z&&free(z)&&free(a)&&z[1]===a[1]&&!X[a[0]].wu&&(MUSCLE[z[0]]||0)!==(MUSCLE[a[0]]||1))o[o.length-1]=[[z[0],a[0]],a[1]];else o.push(a)}r=o}
 return r}
/* with a video: whole loops, about as long as the planned repeats */
const rateOf=c=>c.rate*(S.slow?.7:1),dur=(x,n)=>{const c=CL[x];if(!c)return{s:n*X[x].one,n};const L=(c.end-c.start)/rateOf(c),k=Math.max(1,x==='tj24'?n:Math.round(n*X[x].one/L));return{s:Math.round(k*L),n:k}};
const steps=(p,l)=>{const q=PLANS[p],t=ph=>([x,s,b])=>X[x].kf?{ph,x,...dur(x,s)}:{ph,x,s,b};if(q.soft)return q[l===60?'l':'s'].map(t('flow'));return[...WARM[q.w].map(t('warm')),...lifts(p,l).map(([x,n])=>Array.isArray(x)?{ph:'lift',x:rx(x[0]),pair:x.map(rx),n}:{ph:'lift',x:rx(x),n}),...COOL[q.w].map(t('cool'))]};
style();
const restOf=s=>s.pair?Math.max(...s.pair.map(x=>X[x].rest)):X[s.x].rest;
const phases=e=>{const t=e.t,dn=[t.a,+S.low,'b'],up=[t.b,1,'t'],F=t.end,O=1-F,a=t.up?up:dn,b=t.up?dn:up,br=q=>q===up?'Breathe out':'Breathe in';
 return[{w:a[0],s:a[1],f:F,at:a[2],br:br(a)},{w:t.up?'Squeeze':'Hold',s:t.h,f:F,at:a[2],br:'Stay tight'},{w:b[0],s:b[1],f:O,at:b[2],br:br(b)}].concat(t.z?[{w:'Reset',s:t.z,f:O,at:b[2],br:''}]:[])};
const cyc=e=>phases(e).reduce((a,p)=>a+p.s,0),tempo=e=>phases(e).map(p=>`${p.s} s ${p.w.toLowerCase()}`).join(', ');
const setSecs=x=>{const e=X[x];return POS+5+(e.k==='hold'?e.s:(e.lo+e.hi)/2*cyc(e)*(e.side?2:1)+(e.side&&!e.alt?SWAP:0))};
const secs=s=>{if(s.s)return s.s+READY;const P=s.pair||[s.x],e=X[P[0]];return s.n*(P.reduce((a,x)=>a+setSecs(x),0)+restOf(s)+(s.pair?CHG:0))+(INTRO+10)*P.length+(e.wu?POS+WU*cyc(e)+45:0)};
const total=(p,l)=>Math.round(steps(p,l).reduce((a,s)=>a+secs(s),0)/60);
const mins=(l,ph)=>Math.round(l.filter(s=>s.ph===ph).reduce((a,s)=>a+secs(s),0)/60);
/* ---------- next weight: all sets at the top of the range, then move up ---------- */
const unit=x=>({db:X[x].one?'kg, one dumbbell':'kg each hand',as:'kg of help',cable:'kg on the stack'})[X[x].k];
function sug(x,n){const e=X[x],l=live().filter(h=>h.log[x]?.length).pop(),as=e.k==='as',st=e.k==='db'?+S.inc:5;
 if(!l)return{w:e.k==='db'?5:as?40:e.k==='cable'?20:0,r:e.s||e.lo,first:1,t:e.k==='hold'?'':as?'First time: set enough help for '+e.lo+' clean reps. More kg makes it easier.':e.k==='bw'?'First time: stop with about 2 reps left.':'First time: go light. Finish with 2 or 3 reps left.'};
 const s=l.log[x],w=s[s.length-1].w,all=s.length>=n&&s.every(q=>q.r>=e.hi),low=s[0].r<e.lo,last=(e.k==='bw'?'':w+' kg × ')+s.map(q=>q.r).join(', ');
 if(e.k==='hold')return{w:0,r:e.s,t:'Last time: '+s.map(q=>q.r+' s').join(', ')};
 if(e.k==='bw')return{w:0,r:Math.min(e.hi,s[0].r+(all?0:1)),t:'Last time: '+last+'. '+(all?'Slow the lowering down.':'Try for one more rep.')};
 if(all)return as&&w===0?{w,r:e.hi,t:'Last time: '+last+'. No help needed: switch to the plain bar in Settings.'}:{w:as?Math.max(0,w-st):w+st,r:e.lo,t:'Last time: '+last+'. '+(as?'Use less help today.':'Go heavier today.')};
 if(low)return{w:as?w+st:Math.max(1,w-st),r:e.lo,t:'Last time: '+last+'. '+(as?'Add some help today.':'Go lighter today.')};
 return{w,r:Math.min(e.hi,s[0].r+1),t:'Last time: '+last+'. Same weight, try for one more rep.'}}
/* ---------- home ---------- */
const figs=x=>CL[x]?`<div class="ph clip" data-clip="${x}"><video muted playsinline preload="auto" aria-label="${X[x].zh}示范"></video></div>`:X[x].vid?'<div class="ph novid"><p>这套需要影片。<br>请到 Settings 导入影片包。</p></div>':`<div class="ph fig" data-fig="${x}">${FIG.still(x)}<em>示意图，只供看节奏</em></div>`;
const thumb=x=>CL[x]?.thumb?`<img src="${CL[x].thumb}" alt="">`:X[x].vid?'':FIG.still(x);
const src=(x,i)=>window.PHOTOS?.[X[x].p+'.'+i]||`img/${X[x].p}.${i}.jpg`,zm=x=>{const z=X[x].z;return z?` style="transform-origin:${z[0]}% ${z[1]}%;transform:scale(${z[2]})"`:''};
const pic=(x,cls='')=>{if(X[x].kf)return figs(x);const f=X[x].f||[0,1],pc=X[x].pc;return`<div class="ph ${f[1]?'two':''} ${cls}"${pc?` style="--c:${pc*2}s"`:''}>${f.map(i=>`<img src="${src(x,i)}"${zm(x)} alt="${i===f[0]?esc(X[x].n):''}">`).join('')}</div>`};
const posture=x=>{const e=X[x],[a,b,k]=e.z||[50,50,1];return`<div class="ph post"><img src="${src(x,e.pf)}"${zm(x)} alt="${esc(e.n)}, key position">${e.pts.map((p,i)=>`<i style="left:${a+(p[0]-a)*k}%;top:${b+(p[1]-b)*k}%">${i+1}</i>`).join('')}</div>`};
const points=x=>`<ol class="pts">${X[x].pts.map(p=>`<li>${esc(p[2])}</li>`).join('')}</ol>`,ul=l=>`<ul>${l.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`;
const guide=x=>{const e=X[x];if(e.kf)return`<h1>${esc(e.n)}</h1><p class="mute">${e.fam}${CL[x]?.src?'，示范：'+esc(CL[x].src):''}</p><h3>动作顺序</h3><ol class="kf">${e.kf.map(k=>`<li>${k[1]}<small>${k[0]} 秒${k[2]?k[2]==='in'?'，吸气':'，呼气':''}</small></li>`).join('')}</ol>${e.mir?'<p>然后换另一边，左右各一次算一遍。</p>':''}${breathText(x)}<h3>要领</h3>${ul(e.c)}<h3>常见错误</h3><p>${e.avoid}</p>${e.vid?'':`<h3>真人示范影片</h3><div id="ownv" data-x="${x}"><label class="file line">${CL[x]?'换成我手机里的影片':'加入我手机里的影片'}<input type="file" id="ownf" accept="video/*"></label>${CL[x]&&!CL[x].built?'<button class="line" id="owndel">移除影片</button>':''}</div>`}`;return e.pts?`<h1>${esc(e.n)}</h1>${points(x)}${breathText(x)}<h3>Get set</h3>${ul(e.set)}<h3>Tempo</h3><p>${e.t?tempo(e)+'.':'Hold still for '+e.s+' s and keep breathing.'}</p><h3>Avoid</h3>${ul(e.bad)}<h3>Feel it in</h3><p>${esc(e.feel)}</p>`:`<h1>${esc(e.n)}</h1>${ul(e.c)}${e.pace?`<h3>Pace</h3><p>${e.pace}</p>`:''}${breathText(x)}`};
const day=t=>{const d=new Date(t);d.setHours(0,0,0,0);return+d};
const fmt=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
let plan='A';
/* next plan in the programme, and the days left this week to do it (Monday to Sunday, one rest day between) */
const seq=()=>PROGS[S.prog],addDay=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return+d};
const nextPlan=(L,skip=0)=>{const q=seq(),z=q&&L.filter(h=>q.includes(h.plan)).pop();return q?q[((z?q.indexOf(z.plan)+1:0)+skip)%q.length]:L.length?PLANS[L[L.length-1].plan].next:'A'};
const SOFT=Object.keys(PLANS).filter(k=>PLANS[k].soft),nextSoft=L=>{const z=L.filter(h=>PLANS[h.plan].soft).pop();return z?PLANS[z.plan].next:'bdj'};
function week(all){const L=all.filter(h=>!PLANS[h.plan].soft);const now=day(Date.now()),mon=addDay(now,-((new Date(now).getDay()+6)%7)),days=[...Array(7)].map((_,i)=>({t:addDay(mon,i)})),z=L[L.length-1];
 for(const h of L){const d=days.find(d=>d.t===day(h.start));if(d)d.done=h.plan}
 for(const h of all)if(PLANS[h.plan].soft){const d=days.find(d=>d.t===day(h.start));if(d&&!d.done)d.soft=1}
 const n=days.filter(d=>d.done).length;let t=z?Math.max(now,addDay(day(z.start),2)):now,k=n;const first=t;
 for(let i=0;seq()&&k<3;i++,k++,t=addDay(t,2)){const d=days.find(d=>d.t===t);if(!d)break;d.plan=nextPlan(L,i);d.opt=k>=2}
 const short=p=>PLANS[p].n.split(':')[0].replace('Full body','Full').replace('Legs + core','Legs').replace('刚柔并济','刚柔');
 $('wk').innerHTML=days.map(d=>{const p=d.done||d.plan,w=new Date(d.t).toLocaleDateString('en-GB',{weekday:'short'});return`<li class="${d.done?'d':d.soft?'f':d.plan?d.opt?'n o':'n':''}${d.t===now?' now':''}"${d.t===now?' aria-current="date"':''}><b>${w}</b><span>${d.soft?'柔功':p?short(p):'Rest'}</span></li>`}).join('');
 const nx=PLANS[nextPlan(L)].n.split(':')[0],wd=first===now?'today':new Date(first).toLocaleDateString('en-GB',{weekday:'long'});
 $('wkt').textContent=n>=3?`${n} days done. Great week, now recover. Next up: ${nx}.`:n===2?`2 days done, target met. A third day is a bonus: ${nx}, from ${wd}.`:`${n} of 2 to 3 days done. Next: ${nx}, ${wd}.`}
/* is it working? sets per muscle in the last 7 days, block week, and lifts that have stopped moving */
const base=x=>x.replace(/_(as|bw|pd)$/,'');
function check(L){
 if(!S.blk&&L.length){S.blk=L[0].start;put('set',S)}
 const wk=S.blk?Math.floor((day(Date.now())-day(S.blk))/6048e5)+1:1,due=wk>BLOCK_WEEKS;
 const c={Legs:0,Back:0,Chest:0,Shoulders:0,Biceps:0,Triceps:0},from=addDay(day(Date.now()),-6);
 for(const h of L)if(h.start>=from)for(const x in h.log){const m=MUSCLE[base(x)];if(m)c[m]+=h.log[x].length}
 $('sets').innerHTML=Object.entries(c).map(([m,n])=>`<li><span>${m}</span><i><b style="width:${Math.min(100,n/TARGET*100)}%"></b></i><em>${n}</em></li>`).join('');
 const score=(x,s)=>Math.max(...s.map(q=>X[x].k==='as'?q.r-q.w*2:X[x].k==='bw'||X[x].k==='hold'?q.r:q.w*(1+q.r/30)));
 const stuck=[...new Set(L.flatMap(h=>Object.keys(h.log)))].filter(x=>{const v=L.filter(h=>h.log[x]?.length&&h.start>=S.blk).map(h=>score(x,h.log[x]));return X[x].k!=='hold'&&v.length>=4&&Math.max(...v.slice(-3))<=Math.max(...v.slice(0,-3))}).map(x=>X[x].n.toLowerCase());
 $('blk').textContent=`${STYLES[S.style].n}, exercise mix ${S.mix+1}. ${due?`You have done ${wk-1} weeks. Time for a fresh block: same main lifts, new support exercises.`:`Week ${wk} of ${BLOCK_WEEKS}.`}`;
 $('stuck').textContent=stuck.length?`No progress in your last 3 sessions: ${stuck.join(', ')}. Check sleep and form first, then go down one step in weight and build back up, or start a fresh block.`:'';
 $('fresh').hidden=!(due||stuck.length)}
const newBlock=()=>{S.blk=Date.now();style();save()};
const row=(x,q,s)=>{const e=X[x];return`<button class="row" data-x="${x}">${e.kf?`<span class="mini">${thumb(x)}</span>`:`<img loading="lazy" src="${src(x,(e.f||[1])[0])}" alt="">`}<div><b>${esc(e.n)}</b>${q==='lift'&&unit(x)?`<small>${sug(x,s.n).w} ${unit(x)}</small>`:e.kf?`<small>${e.fam}${CL[x]?'，真人示范':''}</small>`:s.b?'<small>Both sides</small>':''}</div><div class="r">${e.kf?s.n+(CL[x]?' 轮':' 遍'):s.s?s.s+' s':e.k==='hold'?s.n+' × '+e.s+' s':s.n+' × '+e.lo+'–'+e.hi}${e.side?'<br><small>each side</small>':''}</div></button>`};
const cap=t=>t[0].toUpperCase()+t.slice(1);
function home(){
 $('play').hidden=true;$('home').hidden=false;const L=live(),z=L[L.length-1],now=day(Date.now()),ago=h=>Math.round((now-day(h.start))/864e5);
 const p=plan=pick||nextPlan(L),pl=PLANS[p],l=steps(p,S.len),wk=L.filter(h=>Date.now()-h.start<6048e5).length;
 const tired=pl.m.filter(m=>L.some(h=>ago(h)<=1&&Object.keys(h.log).length&&PLANS[h.plan].m.includes(m))),lastP=L.filter(h=>h.plan===p).pop();
 $('ttl').textContent=pl.n.split(':')[0];
 $('sub').textContent=pl.soft?'No weights. Slow, relaxed and fine on rest days.':tired.length?`You trained ${tired.join(' and ')} today or yesterday. Rest, or pick another area.`:!z?'Pick a plan. Aim for 2 to 4 days a week, and rest each area for a day.':lastP?`Last done ${ago(lastP)?ago(lastP)+(ago(lastP)===1?' day':' days')+' ago':'today'}. ${wk} workout${wk===1?'':'s'} in the past week.`:`First time on this plan. ${wk} workout${wk===1?'':'s'} in the past week.`;
 const lock=pl.need&&!CL[pl.need];$('start').disabled=!!lock;$('start').textContent=lock?'先导入影片（见 Settings）':'Start';$('vst').textContent=`已有 ${Object.keys(CL).length} / ${Object.keys(X).filter(k=>X[k].kf&&k!=='tj24').length} 个动作有真人示范。其中 ${Object.values(CL).filter(c=>c.built).length} 个是内置的。你导入的影片只存在这台手机，不会上传。`;$('vclr').hidden=!Object.values(CL).some(c=>!c.built);
 $('soft').hidden=!!pl.soft||!L.some(h=>!PLANS[h.plan].soft&&ago(h)<=1);$('soft').textContent=`休息日练柔功：${PLANS[nextSoft(L)].n.split(':')[0]}，${total(nextSoft(L),45)} min`;$('soft').dataset.v=nextSoft(L);
 $('hph').outerHTML=pic(l.find(s=>s.ph==='lift'||s.ph==='flow').x).replace('class="ph','id="hph" class="ph');
 $('cat').innerHTML=Object.entries(GROUPS).map(([k,t])=>`<button data-v="${k}" aria-pressed="${k===pl.g}">${t}</button>`).join('');
 $('plans').className=pl.g;$('plans').innerHTML=Object.entries(PLANS).filter(([,q])=>q.g===pl.g&&(!q.need||CL[q.need])).map(([k,q])=>`<button data-v="${k}" aria-pressed="${k===p}">${q.n.replace(/: (.*)/,'<small>$1</small>')}</button>`).join('');
 $('len').innerHTML=[45,60].map(v=>`<button data-v="${v}" aria-pressed="${v===S.len}">${total(p,v)} min</button>`).join('');
 const m=['warm','lift','cool','flow'].map(q=>mins(l,q));$('tl').innerHTML=m.map((v,i)=>!v?'':`<span class="${'abce'[i]}" style="flex:${v}">${v} min</span>`).join('');
 $('est').textContent=pl.soft?'Follow the figure and the breath. Left plus right counts as one 遍.':'Warm-up, workout and cool-down, with rests at the set tempo.';
 $('list').innerHTML=[['warm','Warm-up'],['lift','Workout'],['flow','动作'],['cool','Cool-down']].map(([q,t])=>{if(!l.some(s=>s.ph===q))return'';const r=l.filter(s=>s.ph===q).map(s=>s.pair?`<div class="pair"><p>Combo, ${s.n} rounds: no rest between the two</p>${s.pair.map(x=>row(x,q,s)).join('')}</div>`:row(s.x,q,s)).join('');return q==='lift'||q==='flow'?`<h2>${t}</h2>${AIM[plan]?`<p class="aim">${AIM[plan]}</p>`:''}<p class="mute">Tap an exercise for its posture guide.</p>${r}`:`<details><summary>${t}</summary><div class="in">${r}</div></details>`}).join('');
 week(L);check(L);
 $('hist').innerHTML=L.length?[...L].reverse().slice(0,40).map(h=>`<details><summary>${fmt(h.start)}, ${PLANS[h.plan].n.split(':')[0]}, ${Math.max(1,Math.round((h.end-h.start)/6e4))} min</summary><div class="in">${Object.entries(h.log).map(([x,s])=>`<p><b>${esc(X[x].n)}</b><br>${s.map(q=>(q.w?q.w+' kg × ':'')+q.r+(X[x].k==='hold'?' s':'')).join(', ')}</p>`).join('')||`<p>${PLANS[h.plan].soft?'柔功 session.':'No strength sets logged.'}</p>`}<button class="line" data-del="${esc(h.id)}">Delete</button></div></details>`).join(''):'<p class="mute">Nothing yet. Each workout you finish is listed here, and it sets your weights for next time.</p>';
 $('pull').value=S.pull;$('inc').value=S.inc;$('prog').value=S.prog;$('style').value=S.style;$('mix').value=S.mix;$('rev').textContent='Plans last reviewed: '+REVIEW+'.';$('low').value=S.low;$('slow').checked=!!S.slow;$('bv').checked=S.bv;$('voice').checked=S.voice;$('beep').checked=S.beep}
const save=()=>{put('set',S);home()};
$('cat').onclick=e=>{const v=e.target.dataset.v;if(v&&v!==PLANS[plan].g){pick=Object.keys(PLANS).find(k=>PLANS[k].g===v);home()}};
$('plans').onclick=e=>{const b=e.target.closest('[data-v]');if(b){pick=b.dataset.v;home()}};
$('soft').onclick=e=>{pick=e.target.dataset.v;home();scrollTo(0,0)};
$('vpk').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const m=t=>$('vmsg').textContent=t;m('正在读取影片包');try{await navigator.storage?.persist?.();const n=await clips.pack(f,m);home();m(`完成，加入了 ${n} 个动作的真人示范。`)}catch(x){m(x?.name==='QuotaExceededError'?'手机空间不足，没有完整导入。清出一些空间后再试。':'无法读取这个文件。请选 BodyRefine-videos.zip，不要先解压。')}};
$('vclr').onclick=async e=>{const b=e.target;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='再点一次，全部移除';return}delete b.dataset.ok;b.textContent='移除全部影片';await clips.clear();home();$('vmsg').textContent='影片已移除。'};
/* add one video of your own and mark where the move starts and ends */
const showGuide=x=>{$('fgb').innerHTML=(X[x].kf?figs(x):X[x].pts?posture(x):pic(x))+guide(x);if(!$('fg').open)$('fg').showModal();$('fg').scrollTop=0};
$('fg').addEventListener('close',()=>{$('fgb').innerHTML='';if(!A)home()});
$('fgb').addEventListener('change',e=>{if(e.target.id!=='ownf'||!e.target.files[0])return;const f=e.target.files[0],w=$('ownv'),x=w.dataset.x,u=URL.createObjectURL(f);let a=0,b=0;
 w.innerHTML=`<video controls playsinline src="${u}"></video><p id="ownt"></p><button class="line" id="oa">从这里开始</button><button class="line" id="ob">到这里结束</button><button class="go" id="os">保存</button><p id="om" role="status"></p>`;const v=w.querySelector('video'),t=()=>$('ownt').textContent=`使用 ${a.toFixed(1)} 秒到 ${b.toFixed(1)} 秒`;
 v.onloadedmetadata=()=>{b=v.duration||0;t()};v.onerror=()=>$('om').textContent='这个影片格式在手机浏览器里放不出来，请换成 MP4。';$('oa').onclick=()=>{a=v.currentTime;if(b<=a)b=v.duration;t()};$('ob').onclick=()=>{b=v.currentTime;t()};
 $('os').onclick=async()=>{if(!(b-a>=1)){$('om').textContent='结束时间要比开始时间晚至少 1 秒。';return}$('om').textContent='正在保存';try{await clips.own(x,f,a,b);URL.revokeObjectURL(u);showGuide(x)}catch{$('om').textContent='保存失败，手机空间可能不足。'}}});
$('fgb').addEventListener('click',async e=>{if(e.target.id==='owndel'){const x=$('ownv').dataset.x;await clips.drop(x);showGuide(x)}});
$('len').onclick=e=>{if(e.target.dataset.v){S.len=+e.target.dataset.v;save()}};
$('pull').onchange=e=>{S.pull=e.target.value;save()};$('inc').onchange=e=>{S.inc=+e.target.value;save()};
$('style').onchange=e=>{S.style=e.target.value;newBlock()};$('mix').onchange=e=>{S.mix=+e.target.value;newBlock()};$('fresh').onclick=()=>{S.mix=(S.mix+1)%MIXES.length;newBlock();$('blk').scrollIntoView({block:'center'})};
$('prog').onchange=e=>{S.prog=e.target.value;pick=null;save()};
$('low').onchange=e=>{S.low=+e.target.value;save()};
$('list').onclick=e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(x)showGuide(x)};$('fgx').onclick=()=>$('fg').close();
$('slow').onchange=e=>{S.slow=e.target.checked;save()};
$('bv').onchange=e=>{S.bv=e.target.checked;save()};
$('voice').onchange=e=>{S.voice=e.target.checked;save()};$('beep').onchange=e=>{S.beep=e.target.checked;save()};
$('hist').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Tap again to delete';return}const h=H.find(q=>q.id===b.dataset.del);h.del=true;h.log={};put('hist',H);push(h);home()};
$('exp').onclick=async()=>{const t=JSON.stringify(live());$('bk').value=t;try{await navigator.clipboard.writeText(t);$('bkm').textContent='Copied.'}catch{$('bk').select();$('bkm').textContent='Select the text above and copy it.'}};
$('imp').onclick=()=>{try{const l=JSON.parse($('bk').value);if(!Array.isArray(l))throw 0;const n=live().length;merge(l);H.forEach(push);home();$('bkm').textContent=`Added ${live().length-n} workouts.`}catch{$('bkm').textContent='That text is not a backup from this app.'}};
/* ---------- sound, voice, screen ---------- */
let ac,lock;const tone=(f=880,d=.18)=>{if(!S.beep)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.35,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}};
const buzz=()=>{try{navigator.vibrate?.([200,80,200])}catch{}},say=t=>{if(!S.voice)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);if(/[\u4e00-\u9fff]/.test(t)){u.lang='zh-CN';u.rate=.9}else u.lang='en-US';speechSynthesis.speak(u)}catch{}};
const wake=async()=>{try{if(A&&!document.hidden)lock=await navigator.wakeLock?.request('screen')}catch{}};document.addEventListener('visibilitychange',()=>{wake();if(document.hidden&&A&&A.left==null&&['set','pos','hold','lift'].includes(A.st)){if(A.st==='lift'){A.el=el();A.left=1}else A.left=left();keep();draw()}});
/* ---------- session. A: {start,plan,len,steps,i,st,end,left,log,wu,v,fm}
   st: ready > work (timed moves); set (weight and posture, counts down) > lift or hold > rest > pos > lift ... (strength); done.
   Everything moves on by itself. A.left holds the seconds left while paused ---------- */
let key='';
/* ---------- breathing: one guide for every move. The ball grows on the in-breath and shrinks on the out-breath ---------- */
const BALL='<div class="breath" id="bb"><i><u></u></i><p><b></b><span></span></p></div>';
const BTX={in:'吸气 Breathe in',out:'呼气 Breathe out',hold:'稳住 Stay tight','':'自然呼吸 Breathe normally'};
function ball(k,left,id,voice,num){const d=$('bb');if(!d)return;d.querySelector('span').textContent=num||(k?Math.max(1,Math.ceil(left-1e-6)):'');const q=id+k;if(d.dataset.q===q)return;const fresh=!d.dataset.q;d.dataset.q=q;d.querySelector('b').textContent=BTX[k];
 const u=d.querySelector('u');if(fresh&&k==='out'){u.style.transform='scale(1)';u.offsetWidth}if(k!=='hold'){u.style.transition=`transform ${Math.max(.3,left)}s linear`;u.style.transform=`scale(${k==='in'?1:k==='out'?.35:.65})`}if(voice&&S.bv&&k&&k!=='hold')say(voice==='zh'?cueZh(k,left):`${k==='in'?'In':'Out'}, ${Math.round(left)} seconds`)}
/* spoken cue with its length. A phase under 1.5 s is too short to say more than one word */
const secZh=n=>(n===2?'两':n)+'秒',cueZh=(k,s)=>s<1.5?(k==='in'?'吸':'呼'):(k==='in'?'吸气，':'呼气，')+secZh(Math.round(s));
/* a steady rhythm: a seconds in, b seconds out */
const rhythm=(t,a,b,voice)=>{t=Math.max(0,t);const c=t%(a+b),r=Math.floor(t/(a+b));c<a?ball('in',a-c,r,voice):ball('out',a+b-c,r,voice)};
const bOf=p=>p.br==='Breathe in'?'in':p.br==='Breathe out'?'out':'hold';
const breathText=x=>{const e=X[x];if(e.bn)return`<h3>呼吸</h3><p>${e.bn}跟不上就自然呼吸，不要憋气。</p>`;if(e.kf)return'<h3>呼吸</h3><p>起吸落呼，开吸合呼，蓄力时吸，发力时呼。跟不上就自然呼吸，不要憋气。</p>';
 if(e.t)return`<h3>呼吸 Breathing</h3><p>Out on the hard part (${e.t.b.toLowerCase()}), in on the way back (${e.t.a.toLowerCase()}). Do not hold your breath through a whole rep.</p>`;
 if(e.k==='hold')return'<h3>呼吸 Breathing</h3><p>Small, steady breaths: 3 seconds in, 3 seconds out.</p>';const[a,b]=e.b||[4,6];return`<h3>呼吸 Breathing</h3><p>${a} seconds in, ${b} seconds out${e.b?'':', through the nose if you can'}.</p>`};
const cur=()=>A.steps[A.i],keep=()=>put('act',A),snap=()=>{back.push(JSON.stringify(A));if(back.length>60)back.shift()};
const timer=s=>{A.end=Date.now()+s*1000;A.tot=s;A.left=null},left=()=>A.left??Math.max(0,(A.end-Date.now())/1000);
const isWu=x=>X[x].wu&&!A.wu[x]&&cur()?.pair?.[1]!==x,reps=x=>isWu(x)?WU:Math.max(1,Math.round(A.v[x].r));
function enter(){const s=cur();if(!s){A.st='done';A.end=Date.now();keep();say('Workout complete. Well done.');return draw()}
 if(s.s){A.st='ready';timer(READY);say(X[s.x].kf?'下一式，'+X[s.x].zh+'。'+X[s.x].c[0]:'Next, '+X[s.x].n+'. '+X[s.x].c[0]);keep();draw()}else toSet()}
const iv=x=>A.v[x]??=(({w,r})=>({w,r}))(sug(x,cur().n));
/* first set of an exercise: time to load and check posture. later sets: straight into position */
function toSet(rested){const s=cur(),e=X[s.x];iv(s.x);
 if(!A.fm[s.x]){A.fm[s.x]=1;A.st='set';timer(rested?15:INTRO);say(e.n+'. '+(rested?e.pts[0][2]:e.pts.map(p=>p[2]).join('. ')))}else{A.st='pos';timer(POS);say('Get in position')}keep();draw()}
const hold4=()=>{A.st='set';timer(INTRO);A.left=INTRO;keep();draw()};
const next=()=>{A.i++;enter()};
function begin(){if(document.hidden)return hold4();const e=X[cur().x];if(e.k==='hold'){A.st='hold';timer(e.s);say('Hold. '+e.pts[1][2])}else{A.st='lift';A.left=null;A.t0=Date.now()}key='';keep();draw()}
function logSet(r){const s=cur(),e=X[s.x];snap();A.left=null;A.chg=0;if(isWu(s.x)){A.wu[s.x]=1;A.last=null;iv(s.x);A.st='rest';timer(45);say('Good. Load your working weight.');keep();return draw()}
 const v=A.v[s.x];(A.log[s.x]??=[]).push({w:v.w,r:r??v.r});A.last=s.x;
 if(s.pair&&s.x===s.pair[0]){s.x=s.pair[1];A.chg=1;iv(s.x);A.st='rest';timer(CHG);say('No rest. Straight to '+X[s.x].n);keep();return draw()}
 const pause=restOf(s);if(s.pair)s.x=s.pair[0];const over=A.log[A.last].length>=s.n;if(over)A.i++;
 if(over&&cur()?.ph!=='lift')return enter();iv(cur().x);A.st='rest';timer(pause);say(over?'Rest. Next, '+X[cur().x].n:'Rest');keep();draw()}
/* where are we in a paced set? */
const el=()=>A.left!=null?A.el:(Date.now()-A.t0)/1000;
function where(t){const s=cur(),e=X[s.x],P=phases(e),c=cyc(e),r=reps(s.x),two=e.side&&!e.alt,half=r*c;let side=0;
 if(two&&t>=half){if(t<half+SWAP)return{swap:Math.ceil(half+SWAP-t),done:r,r};t-=half+SWAP;side=1}
 const N=e.alt?r*2:r,k=Math.floor(t/c);if(k>=N)return{end:1,done:r,r};let q=t-k*c,i=0;while(q>=P[i].s){q-=P[i].s;i++}
 return{k,i,left:P[i].s-q,p:P[i],n:Math.ceil(P[i].s-q-1e-6),r,rep:e.alt?Math.floor(k/2)+1:k+1,side:e.alt?k%2:side,done:e.alt?Math.floor(k/2):k}}
function pace(){const s=cur(),e=X[s.x],w=where(el());if(w.end){tone(990,.4);buzz();return logSet(reps(s.x))}
 const id=w.swap?'swap':w.side+'.'+w.k+'.'+w.i;if(w.swap)ball('',0,'sw',0,w.swap);else ball(bOf(w.p),w.left,id);if(id===key)return;
 const fresh=key==='';key=id;
 if(w.swap){$('wrd').textContent='Switch sides';tone(660,.3);buzz();say('Switch sides');return}
 const sd=e.side?(w.side?', second side':', first side'):'';$('wrd').textContent=w.p.w;$('rep').textContent=`Rep ${w.rep} of ${w.r}${sd}`;
 const d=w.p.s*.9+'s',im=document.querySelectorAll('#mid .ph img')[1];if(im){im.style.transition=fresh?'none':`opacity ${d} linear`;im.style.opacity=w.p.f}
 const m=$('dot');m.style.transition=`top ${d} linear`;m.style.top=w.p.at==='t'?'0%':'100%';
 tone(w.p.at==='t'?(w.i===1?580:780):w.i===1?580:430,.1);
 if(w.i===0){const c=e.pts[w.k%3][2];$('tip').textContent=c;const b=S.bv&&bOf(w.p)!=='hold'?', '+bOf(w.p):'';say(w.rep===w.r&&!e.alt?'Last one'+b:w.k===1?w.rep+'. '+c:w.rep+b)}else if(S.bv&&w.k!==1&&bOf(w.p)!=='hold')say(bOf(w.p)==='in'?'In':'Out')}
const mmss=n=>n>=60?Math.floor(n/60)+':'+String(n%60).padStart(2,'0'):n;
function tick(){if(!A||$('play').hidden)return;const t=Math.floor(((A.st==='done'?A.end:Date.now())-A.start)/1000);$('clock').textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
 if(A.left!=null)return;if(A.st==='lift')return pace();if(!['ready','work','set','pos','hold','rest'].includes(A.st))return;
 const l=left(),n=Math.ceil(l),b=$('big');if(b)b.textContent=mmss(n);const s=cur(),e=X[s.x],q=A.tot-l;
 if(A.st==='work'){if(s.b&&!A.sw&&l<=A.tot/2){A.sw=1;tone(660,.3);buzz();say('Switch sides');$('sw').textContent='Now the other side'}
  if(e.kf&&CL[s.x]){const c=CL[s.x],L=A.tot/s.n,r=Math.min(s.n,Math.floor(q/L)+1);$('fr').textContent=`跟着影片做，第 ${r} 轮，共 ${s.n} 轮`;$('fb').textContent=mmss(n);
   if(s.x==='tj24'){const v=document.querySelector('#mid video'),p=FIG.at('tj24',Math.max(0,(v?.currentTime||0)-c.start));$('fw').textContent=p.w;if(p.i!==key){key=p.i;say(p.w)}}else{const i=Math.floor(q/12);if(i!==key){key=i;if(i&&n>4&&!(S.bv&&c.bt?.length))say(e.c[i%e.c.length])}}}
  else if(e.kf){const p=FIG.at(s.x,q),r=Math.min(s.n,Math.floor(q/e.one)+1),id=r+'.'+p.i;$('fw').textContent=p.w;$('fb').textContent=(p.br==='in'?'吸气 ':p.br==='out'?'呼气 ':'停 ')+p.left;$('fr').textContent=`第 ${r} 遍，共 ${s.n} 遍${e.mir?p.half?'，另一边':'，第一边':''}`;if(id!==key){key=id;tone(p.br==='in'?520:p.br==='out'?390:450,.12);say(p.w+(p.br&&S.bv?'，'+cueZh(p.br,p.len):''))}}
  else if(e.pc){const b=Math.floor(q/e.pc);if(b!==key){key=b;if(n>3)tone(b%2?520:430,.05)}}else rhythm(q,4,6,'en');
  if(e.b)rhythm(q,e.b[0],e.b[1],e.b[0]>2&&'en');
  if(e.kf){const c=CL[s.x],L=c?.bt;if(!c){const p=FIG.at(s.x,q);ball(p.br,p.rem,Math.floor(q/e.one)+'.'+p.i)}else if(L?.length){const v=document.querySelector('#mid video'),t=Math.max(0,(v?.currentTime||0)-c.start),z=L.length-1,wrap=z>0&&L[0][1]===L[z][1],R=rateOf(c);let i=z;while(i&&L[i][0]>t)i--;
   /* a breath that runs over the loop point is one breath */
   const end=i<z?L[i+1][0]:c.end-c.start+(wrap?L[1][0]:0);ball(L[i][1],(end-t)/R,wrap&&i===0&&q*R>L[1][0]+.5?z:i,'zh')}else ball('',0,'n')}}
 if(A.st==='rest'&&!A.chg)rhythm(q,4,6);
 if(A.st==='hold'){rhythm(q,3,3);const i=Math.floor(q/8)%3;if(i!==key){key=i;$('tip').textContent=e.pts[i][2];if(q>2)say(e.pts[i][2])}}
 if(n!==A.n){A.n=n;if(n<=3&&n>0)tone(600,.1);if(A.st==='rest'&&n===10&&A.tot>20)say('Ten seconds. Get ready')}
 if(l<=0){tone(990,.4);buzz();if(A.st==='ready'){snap();A.st='work';A.sw=0;key='';timer(s.s);if(!X[s.x].kf)say('Go');keep();draw()}else if(A.st==='work'){snap();next()}else if(A.st==='pos'||A.st==='set')begin();else if(A.st==='hold')logSet(A.tot);else{snap();toSet(1)}}}
setInterval(tick,100);
/* moving figures: in a session they follow the timer, elsewhere they loop */
const calm=matchMedia('(prefers-reduced-motion:reduce)');let ff=0;
const reel=()=>document.querySelectorAll('[data-clip]').forEach(d=>{const c=CL[d.dataset.clip],v=d.firstElementChild;if(!c||!v)return;if(!d.dataset.on){d.dataset.on=1;v.onloadedmetadata=()=>{d.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;const L=(c.end-c.start)/rateOf(c),on=d.closest('#play')&&A&&A.st==='work';v.currentTime=c.start+(on?Math.max(0,A.tot-left())%L*rateOf(c):0)};clips.src(c).then(u=>v.src=u)}
 const stop=!d.offsetParent||(d.closest('#play')&&A&&A.st==='work'&&A.left!=null);v.playbackRate=rateOf(c);if(v.readyState&&(v.ended||v.currentTime>=c.end-.05||v.currentTime<c.start-.5))v.currentTime=c.start;if(stop){if(!v.paused)v.pause()}else if(v.paused&&v.readyState>1)v.play().catch(()=>{})});
const film=t=>{requestAnimationFrame(film);if(t-ff<33||document.hidden)return;ff=t;reel();document.querySelectorAll('[data-fig]').forEach(d=>{if(!d.offsetParent)return;const x=d.dataset.fig,run=A&&A.st==='work'&&d.closest('#play');if(calm.matches&&!run)return;const u=run?Math.max(0,A.tot-left()):t/1000;d.firstElementChild.outerHTML=FIG.svg(x,calm.matches?u-u%1:u)})};
requestAnimationFrame(film);
/* where we are and how much is left */
const xsOf=s=>s.pair||[s.x],nLog=x=>A.log[x]?.length||0;
function ahead(){const L=A.steps.slice(A.i).filter(s=>s.ph==='lift'),sets=L.reduce((a,s)=>a+xsOf(s).reduce((b,x)=>b+Math.max(0,s.n-nLog(x)),0),0);
 const t=A.steps.slice(A.i).reduce((a,s,i)=>{const T=secs(s);if(i)return a+T;if(s.s)return a+(A.st==='work'?left():T);const all=s.n*xsOf(s).length;return a+T*xsOf(s).reduce((b,x)=>b+s.n-nLog(x),0)/all},0);return{sets,min:Math.max(1,Math.round(t/60))}}
function plan2(){const s=cur(),g=A.steps.filter(q=>q.ph===s.ph),k=g.indexOf(s)+1,a=ahead();let h;
 if(s.ph==='lift')h=`<b>${s.pair?'Combo':'Exercise'} ${k} of ${g.length}, ${isWu(s.x)?'warm-up set':s.pair?`round ${Math.min(s.n,nLog(s.x)+1)} of ${s.n}`:`set ${Math.min(s.n,nLog(s.x)+1)} of ${s.n}`}</b><span>${a.sets} set${a.sets===1?'':'s'} to go, about ${a.min} min</span>`;
 else h=`<b>${{warm:'Warm-up',cool:'Cool-down',flow:'动作'}[s.ph]} ${k} of ${g.length}</b><span>${a.sets?a.sets+' sets to go, ':''}about ${a.min} min</span>`;return h}
const later=()=>{const L=A.steps.slice(A.i+1).filter(q=>q.ph==='lift');return L.length?`<p class="then"><b>After this:</b> ${L.map(q=>xsOf(q).map(x=>esc(X[x].n)).join(' + ')+' × '+q.n).join(', ')}</p>`:'<p class="then"><b>After this:</b> cool-down. This is the last exercise.</p>'};
function draw(){const P=$('play'),s=cur();$('home').hidden=true;P.hidden=false;
 P.dataset.p=A.st==='rest'?'rest':A.st==='done'?'cool':s.ph;$('undo').style.visibility=back.length?'':'hidden';
 $('bar').innerHTML=A.steps.map((q,i)=>{const n=q.ph==='lift'?q.n*xsOf(q).length:1,d=i<A.i?n:q.ph==='lift'&&i===A.i?xsOf(q).reduce((a,x)=>a+nLog(x),0):0;return`<span style="flex:${n}">${Array.from({length:n},(_,j)=>`<i class="${j<d?'d':i===A.i&&j===d?'cu':''}"></i>`).join('')}</span>`}).join('');$('where').innerHTML=s?plan2():'';const M=$('mid'),B=$('act');M.scrollTop=0;
 const go2=A.left!=null,main=()=>btn('pause',go2?'Resume':'Pause',1);
 const btn=(a,t,m)=>`<button${m?' class="m"':''} data-a="${a}">${t}</button>`;
 if(A.st==='done'){const n=Object.values(A.log).reduce((a,l)=>a+l.length,0);M.innerHTML=`<div class="txt"><h1>Workout complete</h1><p class="num big">${Math.max(1,Math.round((A.end-A.start)/6e4))} min</p><p>${PLANS[A.plan].soft?PLANS[A.plan].n.split(':')[0]+' 完成。慢慢走动一两分钟再坐下。':n+' strength sets logged.'}</p>${Object.entries(A.log).map(([x,l])=>`<p style="margin-top:10px"><b>${esc(X[x].n)}</b><br>${l.map(q=>(q.w?q.w+' kg × ':'')+q.r+(X[x].k==='hold'?' s':'')).join(', ')}</p>`).join('')}</div>`;
  B.innerHTML=btn('save','Save workout',1);return tick()}
 const e=X[s.x],done=A.log[s.x]||[],wu=!s.s&&isWu(s.x),hold=e.k==='hold',v=A.v[s.x]||sug(s.x,s.n),num=`<p class="num big" id="big">${mmss(Math.ceil(left()))}</p>`,sets=wu?'Warm-up set':`Set ${done.length+1} of ${s.n}`;
 if(e.kf){const bb=A.st==='work';M.innerHTML=figs(s.x)+`<div class="txt${bb?' hasb':''}">${bb?BALL:''}<p class="sug" id="fr">${A.left!=null?'Paused':A.st==='ready'?`Get ready: ${s.n} ${CL[s.x]?'轮':'遍'}`:''}</p><h1 id="fw">${A.st==='ready'||CL[s.x]?esc(e.n):''}</h1>${A.st==='ready'?num:CL[s.x]?'<p class="num fb" id="fb"></p><span id="big" hidden></span>':'<p class="num fb" id="fb"></p><p class="mute2"><span id="big"></span> left, '+esc(e.n)+'</p>'}${ul(e.c)}<p style="margin-top:8px"><b>避免：</b>${e.avoid}</p></div>`;
  B.innerHTML=main()+`<div>${A.st==='ready'?btn('now','Start now'):''}${btn('skip','Skip this one')}</div>`}
 else if(s.s){M.innerHTML=pic(s.x)+`<div class="txt"><h1>${esc(e.n)}</h1>${num}${A.st==='work'?BALL:''}<p class="sug" id="sw">${A.left!=null?'Paused':A.st==='ready'?'Get into position':s.b?(A.sw?'Now the other side':'First side, switch halfway'):'Go'}</p>${e.pace?`<p class="pc">${e.pace}</p>`:''}${ul(e.c)}</div>`;
  B.innerHTML=main()+`<div>${A.st==='ready'?btn('now','Start now'):''}${btn('skip','Skip this one')}</div>`}
 else if(A.st==='rest'){const l=A.last&&A.log[A.last]?.at(-1),lh=l&&X[A.last].k==='hold',nw=!A.fm[s.x];
  M.innerHTML=`<div class="txt"><h1>${go2?'Paused':A.chg?'Change over':'Rest'}</h1>${num}${A.chg?'':BALL}<p class="sug">Next: ${esc(e.n)}, ${sets.toLowerCase()}</p><div class="steps">${unit(s.x)?st('w',iv(s.x).w,(wu?'Working weight, ':'Next weight, ')+unit(s.x)):''}${l?st('f',l.r,`Last set, ${lh?'seconds held':'reps done'}`):''}</div>${later()}</div>${posture(s.x)}<div class="txt">${nw?points(s.x):`<p><b>Watch for:</b> ${esc(e.bad[done.length%3].toLowerCase())}</p>`}</div>`;
  B.innerHTML=main()+`<div>${btn('m15','−15 s')}${btn('p15','+15 s')}${btn('go',A.chg?'I’m ready':'Skip rest')}</div>`}
 else if(A.st==='pos'){M.innerHTML=posture(s.x)+`<div class="txt"><h1>${go2?'Paused':'Get in position'}</h1>${num}${points(s.x)}</div>`;B.innerHTML=main()+`<div>${btn('now2','Start now')}</div>`}
 else if(A.st==='hold'){M.innerHTML=posture(s.x)+`<div class="txt"><h1>${esc(e.n)}</h1>${num}<p class="sug" id="tip">${esc(e.pts[0][2])}</p>${go2?'<p>Paused</p>':BALL}</div>`;B.innerHTML=main()+`<div>${btn('stop','Stop early')}</div>`}
 else if(A.st==='lift'){key='';M.innerHTML=pic(s.x,'paced')+`<div class="txt lift"><div><p class="sug" id="rep"></p><h1 id="wrd"></h1>${BALL}</div><div class="rail"><b>Up</b><span><i id="dot"></i></span><b>Down</b></div></div><p class="tip" id="tip"></p>`;
  B.innerHTML=main()+`<div>${btn('stopl','Stop set here')}</div>`;if(go2){const t=A.left;A.left=null;const z=A.t0;A.t0=Date.now()-A.el*1000;const k=S.voice,b=S.beep;S.voice=S.beep=false;pace();S.voice=k;S.beep=b;A.t0=z;A.left=t;const d=$('bb');d.querySelector('b').textContent='Paused';d.querySelector('span').textContent='';d.querySelector('u').style.transition='none'}}
 else{const g=sug(s.x,s.n);
  M.innerHTML=posture(s.x)+`<div class="txt"><h1>${esc(e.n)}</h1><p class="auto">${go2?'Paused. Starts':'Starts'} by itself in <b class="num" id="big">${Math.ceil(left())}</b></p>${wu?`<p class="sug">Warm-up set: ${WU} easy reps with about half the weight, around ${Math.max(1,Math.round(v.w/2))} kg.</p>`:g.t&&!done.length?`<p class="sug">${esc(g.t)}</p>`:''}
  <div class="steps">${unit(s.x)?st('w',v.w,wu?'Working weight, '+unit(s.x):unit(s.x)):''}${hold||wu?'':st('r',v.r,`reps${e.side?' each side':''}, aim ${e.lo}–${e.hi}`)}</div>${s.pair?`<p class="pc">Combo: ${s.x===s.pair[0]?'go straight to '+esc(X[s.pair[1]].n.toLowerCase())+' after this set':'rest after this set'}.</p>`:''}${points(s.x)}<h3>Get set</h3>${ul(e.set)}<h3>Avoid</h3>${ul(e.bad)}${e.t?`<h3>Tempo</h3><p>${tempo(e)}</p>`:''}${later()}<div class="more">${A.steps.slice(A.i+1).some(q=>q.ph==='lift')?btn('later','Do later'):''}${btn('skip',s.pair?'Skip combo':'Skip exercise')}</div></div>`;
  B.innerHTML=main()+`<div>${btn('now2','Start now')}${btn('done','Log, no pacing')}</div>`}
 tick()}
const st=(k,v,t)=>`<div class="st"><span id="l${k}">${t}</span><button data-s="${k}-" aria-label="Less">−</button><input id="i${k}" data-k="${k}" type="number" inputmode="decimal" min="0" step="any" value="${v}" aria-labelledby="l${k}"><button data-s="${k}+" aria-label="More">+</button></div>`;
const setv=(k,f)=>{const x=k==='f'?A.last:cur().x,o=k==='f'?A.log[x].at(-1):A.v[x],q=k==='f'?'r':k;o[q]=f(o[q],x);if(A.st==='set'&&A.left==null&&left()<12)A.end=Date.now()+12e3;keep();return o[q]};
$('mid').onclick=e=>{const k=e.target.dataset.s;if(!k)return $('act').onclick(e);$('i'+k[0]).value=setv(k[0],(v,x)=>{const d=k[0]!=='w'?1:X[x].k==='db'?+S.inc:5;return Math.max(k[0]==='w'?0:1,+(v+(k[1]==='+'?d:-d)).toFixed(2))})};
$('mid').oninput=e=>{const k=e.target.dataset.k;if(k&&e.target.value!=='')setv(k,()=>Math.max(k==='w'?0:1,+e.target.value||0))};
$('act').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;const s=cur();
 if(a==='now'){snap();A.st='work';A.sw=0;key='';timer(s.s);keep();draw()}
 if(a==='pause'&&A.st==='lift'){if(A.left!=null){A.t0=Date.now()-A.el*1000;A.left=null}else{A.el=el();A.left=1}keep();draw()}
 else if(a==='pause'){if(A.left!=null){A.end=Date.now()+A.left*1000;A.left=null}else A.left=left();keep();draw()}
 if(a==='skip'){snap();next()}
 if(a==='go'){snap();toSet(1)}
 if(a==='now2')begin();
 if(a==='stopl'){const n=where(el()).done;if(n)logSet(n);else hold4()}
 if(a==='m15'||a==='p15'){const d=a==='p15'?15:-15;if(A.left!=null){A.left=Math.max(1,A.left+d);draw()}else A.end+=d*1e3;keep();tick()}
 if(a==='done'){tone(700,.08);logSet()}
 if(a==='stop')logSet(Math.max(1,Math.round(A.tot-left())));
 if(a==='later'){snap();A.steps.splice(A.i,1);let j=A.steps.length;while(j&&A.steps[j-1].ph!=='lift')j--;A.steps.splice(j,0,s);enter()}
 if(a==='save')finish()};
$('undo').onclick=()=>{if(!back.length)return;const t=A.start;let p=JSON.parse(back.pop());p.start=t;A=p;if(['set','pos','lift','hold'].includes(A.st)){key='';return hold4()}else if(['ready','work','rest'].includes(A.st)&&left()<3)timer(A.tot);key='';keep();draw()};
function finish(){const h=clean({start:A.start,end:A.st==='done'?A.end:Date.now(),plan:A.plan,len:A.len,log:A.log});H.push(h);put('hist',H);push(h);stop()}
function stop(){A=null;back=[];pick=null;put('act',null);try{lock?.release();speechSynthesis.cancel()}catch{}home();scrollTo(0,0)}
$('quit').onclick=()=>{const n=Object.values(A.log).reduce((a,l)=>a+l.length,0);$('dlgt').textContent=n?`You have logged ${n} sets. Saving keeps them in your history.`:'You have not logged any strength sets yet.';const sf=PLANS[A.plan].soft&&A.i>1;if(sf)$('dlgt').textContent='Save this 柔功 session to your history?';$('dsave').hidden=!n&&!sf;$('dlg').showModal()};
$('dgo').onclick=()=>$('dlg').close();$('dsave').onclick=()=>{$('dlg').close();finish()};$('ddrop').onclick=()=>{$('dlg').close();stop()};
$('start').onclick=()=>{const p=plan;A={start:Date.now(),plan:p,len:S.len,steps:steps(p,S.len),i:0,log:{},wu:{},v:{},fm:{}};back=[];tone(700,.08);wake();enter()};
if(A&&Date.now()-A.start<144e5&&A.steps.every(q=>X[q.x])){A.fm??={};if(['form','set','pos','lift','hold'].includes(A.st)){iv(cur().x);hold4()}else draw();wake()}else{if(A&&Object.keys(A.log||{}).length){A.end=Date.now();H.push(clean({...A,end:A.start+36e5}));put('hist',H)}A=null;put('act',null);home()}
clips.load().then(()=>{if(!A)home();else if(cur()&&X[cur().x].kf)draw()}).catch(()=>{});
}
