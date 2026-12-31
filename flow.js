/* 东方功法: 八段锦, 五禽戏, 太极基本功, 外丹功入门.
   Original line figures, animated from the keyframes below. No photos or video are copied.
   kf rows: [seconds, word, breath (in, out or ''), pose]. mir 1 = repeat mirrored, 's' = repeat with the other leg and arm.
   Pose, on a 300 x 200 board: p pelvis, t trunk lean in degrees, cv rounded back, hd head turn (-1 to 1), sh shrug,
   L R hands measured from the point between the shoulders, La Ra hands on the board, a b left and right ankle, heel heel lift. v 's' = side view. */
const J={s1:['两手托天','Hold up the sky'],s2:['左右开弓','Draw the bow'],s3:['单举','Raise one hand'],s4:['往后瞧','Look back'],s5:['摇头摆尾','Sway head and hips'],s6:['两手攀足','Reach for the feet'],s7:['攒拳怒目','Punch with focus'],s8:['背后七颠','Heel drops'],
hu1:['虎举','Tiger lifts'],hu2:['虎扑','Tiger pounces'],lu1:['鹿抵','Deer twists'],lu2:['鹿奔','Deer runs'],xi1:['熊运','Bear circles'],xi2:['熊晃','Bear sways'],yu1:['猿提','Monkey lifts'],yu2:['猿摘','Monkey picks fruit'],ni1:['鸟伸','Bird stretches'],ni2:['鸟飞','Bird flies'],
qs:['太极起势','Tai chi opening'],ym:['野马分鬃','Part the horse’s mane'],lx:['搂膝拗步','Brush knee and push'],ys:['云手','Cloud hands'],hy:['浑圆桩','Standing post'],yb:['外丹功预备式','Waitankung stance'],gx:['龟息吐纳','Turtle breathing']};
{
const W={a:[126,184],b:[174,184]},H={a:[104,184],b:[196,184],p:[150,138]},both=(x,y)=>({L:[-x,y],R:[x,y]}),fwd=(x,y)=>({L:[x,y],R:[x-3,y+2]}),LG={a:[186,184],b:[118,184],p:[160,126]};
const F={
s1:{fam:'bdj',kf:[[3,'托掌到胸','in',{...W,p:[150,113],...both(8,18)}],[3,'翻掌上托','in',{...W,p:[150,110],...both(8,-53)}],[2,'向上抻拉','',{...W,p:[150,109],...both(8,-54)}],[3,'两臂侧落','out',{...W,p:[150,113],...both(58,14)}],[2,'屈膝捧掌','out',{...W,p:[150,119],...both(9,44)}]],c:['上托时手臂靠近耳朵，肩膀放松下沉','托到顶时下巴微收，全身向上拉长','下落时先松腰，再慢慢屈膝'],bad:'耸肩、憋气'},
s2:{fam:'bdj',mir:1,kf:[[3,'开步搭腕','in',{...H,p:[150,116],L:[4,14],R:[-4,17]}],[4,'马步开弓','out',{...H,L:[-70,2],R:[34,4],hd:-1}],[2,'定住','',{...H,L:[-70,1],R:[36,4],hd:-1}],[3,'收回捧掌','in',{...W,p:[150,116],...both(9,42)}]],c:['推掌一侧手臂与肩平，眼看食指','另一手像拉弓弦，拉到肩前','膝盖对准脚尖，蹲多低量力而行'],bad:'膝盖内扣、身体前倾'},
s3:{fam:'bdj',mir:1,kf:[[4,'一手上举，一手下按','in',{...W,p:[150,110],L:[-12,-53],R:[27,45]}],[2,'上下对拔','',{...W,p:[150,109],L:[-12,-54],R:[27,47]}],[4,'下落捧掌','out',{...W,p:[150,118],...both(9,44)}]],c:['上手掌根向上撑，下手掌根向下按','两手同时用力，拉长身体侧面','身体保持正直'],bad:'身体歪向一边'},
s4:{fam:'bdj',mir:1,kf:[[4,'起身转头后瞧','in',{...W,p:[150,110],...both(46,38),hd:-1}],[2,'展肩定住','',{...W,p:[150,109],...both(47,37),hd:-1}],[4,'转正下按','out',{...W,p:[150,120],...both(28,42)}]],c:['只转头，不转身体','手臂外旋，胸口打开','眼睛看斜后方，脖子不要用猛力'],bad:'身体跟着转、头向后仰'},
s5:{fam:'bdj',mir:1,kf:[[3,'马步扶膝','in',{...H,La:[109,142],Ra:[191,142]}],[3,'身体右倾','out',{...H,p:[156,139],t:24,La:[109,142],Ra:[191,142],hd:.6}],[4,'俯身转向左','out',{...H,p:[152,141],t:-26,La:[109,142],Ra:[191,142],hd:-.6}],[3,'摇头起身','in',{...H,p:[145,139],t:-8,La:[109,142],Ra:[191,142],hd:-.3}],[3,'回正沉髋','out',{...H,La:[109,142],Ra:[191,142]}]],c:['动作从尾椎带起，慢慢画圈','脖子放松，不要主动甩头','头晕或腰痛时，把幅度减到一半'],bad:'低头太深、转得太快'},
s6:{fam:'bdj',v:'s',kf:[[4,'两臂上举','in',{p:[148,110],...fwd(8,-53)}],[3,'下按到胸前','out',{p:[148,110],...fwd(20,18)}],[5,'俯身，手沿腿后向下','out',{p:[138,113],t:92,cv:9,...fwd(-18,48)}],[4,'抬臂带身体起来','in',{p:[143,111],t:42,...fwd(46,-26)}]],c:['从髋部折叠，手到哪里算哪里','膝盖可以微屈，保护腰','起身时用手臂向前向上带'],bad:'为了碰脚而硬拉腰'},
s7:{fam:'bdj',v:'s',mir:'s',kf:[[3,'马步抱拳','in',{p:[138,132],...fwd(6,36)}],[3,'冲拳怒目','out',{p:[138,133],L:[54,3],R:[5,36]}],[2,'旋腕抓握','',{p:[138,133],L:[52,1],R:[5,36]}],[3,'收拳到腰','in',{p:[138,131],...fwd(6,36)}]],c:['拳从腰间慢慢冲出，与肩同高','冲拳时眼睛睁大，看拳的方向','脚趾抓地，腰背挺直'],bad:'肩膀跟着往前送'},
s8:{fam:'bdj',v:'s',kf:[[3,'提脚跟','in',{p:[151,98],heel:12}],[2,'头向上顶','',{p:[151,97],heel:13}],[1,'轻轻落下','out',{}],[3,'全身放松','out',{p:[149,111]}]],c:['脚趾抓地，提肛收腹','落下时先慢后轻震，不要用力砸','站不稳就扶墙'],bad:'落脚太重'},
hu1:{fam:'wqx',kf:[[3,'握拳上提','in',{...W,...both(10,16)}],[3,'举起撑掌','in',{...W,p:[150,109],...both(14,-52)}],[3,'握拳下拉','out',{...W,...both(10,14)}],[3,'虎爪下按','out',{...W,p:[150,113],...both(16,44)}]],c:['虎爪：五指张开，指节弯曲','上举像托重物，下拉像拉双环','眼睛跟着手走'],bad:'腰向后弯'},
hu2:{fam:'wqx',v:'s',mir:'s',kf:[[3,'提拳展胸','in',{p:[149,111],t:-8,...fwd(8,6)}],[3,'俯身前扑','out',{p:[134,114],t:66,...fwd(51,2)}],[3,'屈膝收回','in',{p:[138,132],t:22,cv:8,...fwd(16,40)}],[3,'虚步下扑','out',{p:[142,126],a:[182,184],b:[146,184],t:34,...fwd(32,40)}],[3,'收脚还原','',{}]],c:['前扑时手向前伸，臀部向后坐，背拉长','脊柱一节一节地动','下扑时呼气，有力但不僵'],bad:'弯腰驼背地扑'},
lu1:{fam:'wqx',mir:1,kf:[[3,'摆臂向右','in',{...W,p:[156,113],L:[14,8],R:[62,6],hd:.7}],[4,'弓步拧腰','out',{a:[102,182],b:[180,184],p:[132,125],t:-13,R:[-24,-32],L:[-30,36],hd:1}],[2,'定住','',{a:[102,182],b:[180,184],p:[132,126],t:-15,R:[-25,-32],L:[-30,37],hd:1}],[3,'收脚还原','',{...W}]],c:['鹿角：中指和无名指弯曲，其余伸直','转腰时眼睛看后脚跟','后脚踩实，拉伸腰的一侧'],bad:'只弯身体，没有转腰'},
lu2:{fam:'wqx',v:'s',mir:'s',kf:[[3,'上步弓步','in',{...LG,...fwd(50,2)}],[4,'后坐弓背','out',{a:[180,184],b:[120,184],p:[134,129],t:38,cv:15,...fwd(50,10)}],[3,'前移起身','in',{...LG,...fwd(50,2)}],[3,'收脚落手','out',{}]],c:['后坐时低头、收腹，背像一张弓','两手向前伸，背向后撑','前移时再抬头挺身'],bad:'膝盖超过脚尖太多'},
xi1:{fam:'wqx',mir:1,kf:[[3,'转向右','in',{...W,p:[152,112],t:9,L:[2,38],R:[22,38]}],[3,'提到上腹','in',{...W,p:[150,109],...both(10,28)}],[3,'转向左','out',{...W,p:[148,112],t:-9,L:[-22,38],R:[-2,38]}],[3,'落到下腹','out',{...W,p:[150,115],...both(10,48)}]],c:['用腰腹画圆，手只是跟着','髋部和腿保持不动','圈子由小到大'],bad:'只有手在转'},
xi2:{fam:'wqx',v:'s',mir:'s',kf:[[3,'提髋抬脚','in',{p:[142,111],a:[160,170]}],[3,'落步前靠','out',{...LG,p:[156,124],a:[182,184],b:[122,184],t:5,L:[32,38],R:[-26,44]}],[3,'后坐换臂','in',{p:[138,128],a:[182,184],b:[122,184],t:-3,L:[-26,44],R:[32,38]}],[3,'再向前靠','out',{...LG,p:[156,124],a:[182,184],b:[122,184],t:5,L:[32,38],R:[-26,44]}],[3,'收脚','',{}]],c:['先提髋，再带起腿','落脚平稳，肩和髋一起晃','笨重但放松，像熊走路'],bad:'用膝盖抬腿，没有动髋'},
yu1:{fam:'wqx',mir:1,kf:[[4,'耸肩提踵，转头','in',{...W,p:[150,101],heel:10,sh:6,...both(8,20),hd:-1}],[2,'定住','',{...W,p:[150,100],heel:11,sh:7,...both(8,20),hd:-1}],[4,'沉肩落下','out',{...W,p:[150,112],...both(24,46)}]],c:['猿钩：五指捏拢，手腕弯曲','顺序：耸肩、收腹、提脚跟、转头','下落时按相反顺序放松'],bad:'先抬脚跟，重心不稳'},
yu2:{fam:'wqx',mir:1,kf:[[3,'退步收手','',{a:[114,184],b:[164,182],p:[134,122],L:[-32,40],R:[-14,-6],hd:-.7}],[4,'上步采摘','in',{a:[122,180],b:[190,184],p:[172,114],L:[12,-43],R:[58,18],hd:.8}],[4,'握桃收回','out',{a:[114,184],b:[164,182],p:[134,122],L:[-26,-10],R:[-22,16],hd:-.8}],[2,'还原','',{...W}]],c:['眼睛先看目标，再伸手','上步伸展到最长，像摘高处的桃','收回时一手托桃在耳旁'],bad:'眼睛不跟手'},
ni1:{fam:'wqx',v:'s',mir:'s',kf:[[3,'叠掌上举','in',{p:[148,109],...fwd(18,-50)}],[3,'屈膝下按','out',{p:[142,122],...fwd(18,44)}],[4,'后伸展翅','in',{p:[152,110],a:[152,184],b:[104,160],t:13,...fwd(-44,20)}],[3,'落脚屈膝','out',{p:[142,122],...fwd(18,44)}]],c:['手向后摆时挺胸、抬头','后腿伸直，抬到舒服的高度','站不稳就让后脚尖点地'],bad:'塌腰'},
ni2:{fam:'wqx',mir:1,kf:[[4,'提膝平举','in',{a:[144,150],b:[162,184],p:[156,109],...both(65,-12)}],[3,'落下合掌','out',{p:[150,117],...both(9,44)}],[4,'提膝上举','in',{a:[144,150],b:[162,184],p:[156,109],...both(14,-52)}],[3,'落下合掌','out',{p:[150,117],...both(9,44)}]],c:['手臂像翅膀：先抬肘，再抬手','支撑腿站直，眼看前方一点','站不稳就把脚尖轻轻点地'],bad:'抬臂时耸肩'},
qs:{fam:'tj',v:'s',kf:[[4,'两臂前举','in',{p:[148,110],...fwd(52,4)}],[4,'屈膝下按','out',{p:[139,125],...fwd(38,36)}],[3,'慢慢起身','',{}]],c:['手抬到与肩同高，手心向下','下按时肘和膝上下对齐','上身始终正直'],bad:'蹲下时弯腰'},
ym:{fam:'tj',v:'s',mir:'s',kf:[[4,'收脚抱球','in',{p:[138,121],a:[154,182],b:[140,184],L:[24,40],R:[27,8]}],[5,'弓步分手','out',{...LG,L:[50,-8],R:[8,48]}],[4,'后坐转腰','',{a:[182,184],b:[118,184],p:[138,128],L:[44,8],R:[20,34]}]],c:['脚跟先着地，再慢慢踏实','用腰带手，前手与眼同高','后腿自然伸直，不要锁死'],bad:'手先到，脚后到'},
lx:{fam:'tj',v:'s',mir:'s',kf:[[4,'转腰提掌','in',{p:[138,121],a:[156,182],b:[140,184],R:[-30,-20],L:[26,10]}],[5,'弓步搂推','out',{...LG,R:[53,-2],L:[6,48]}],[4,'后坐','',{a:[182,184],b:[118,184],p:[138,128],R:[42,8],L:[16,40]}]],c:['一手从膝前搂过，一手从耳旁推出','推掌时松肩、坐腕','前膝不超过脚尖'],bad:'身体前扑'},
ys:{fam:'tj',mir:1,kf:[[4,'云到左侧','out',{a:[114,184],b:[186,184],p:[134,122],L:[-44,-10],R:[-20,38],hd:-.8}],[4,'两手交换','in',{a:[114,184],b:[186,184],p:[150,121],L:[-40,32],R:[6,4]}]],c:['重心左右平移，身体不起伏','上手经过脸前，下手经过腹前','腰先转，手跟着走'],bad:'只有手臂在动'},
hy:{fam:'tj',kf:[[4,'吸气，头向上领','in',{...W,p:[150,117],...both(10,15)}],[6,'呼气，肩和胯下沉','out',{...W,p:[150,119],...both(10,17)}]],c:['两臂像抱着一个大球','膝盖微屈，对准脚尖','全身放松，只保留站住的力'],bad:'耸肩、膝盖超过脚尖'},
yb:{fam:'wd',kf:[[5,'自然吸气','in',{p:[150,113],...both(23,53)}],[5,'呼气松沉','out',{p:[150,115],...both(22,53)}]],c:['两脚与内肩同宽，脚尖向前','手背向前，手指松开，食指微翘','手轻微颤动是正常的，不要追求，也不要用力抖'],bad:'憋气、绷紧手臂'},
gx:{fam:'wd',v:'s',kf:[[4,'屈膝吸气','in',{p:[143,117],t:-5,...fwd(17,42)}],[4,'直膝呼气','out',{p:[147,110],t:19,...fwd(9,44)}]],c:['两手叠放在肚脐下方','鼻子吸气，嘴唇缩小慢慢呼气','吸和呼一样长，中间不憋气'],bad:'呼气时弯腰驼背'}};
const FAM={bdj:['八段锦','#2f6f9f'],wqx:['五禽戏','#a8552a'],tj:['太极','#3c4654'],wd:['外丹功','#7a4b78']};
for(const k in F){const f=F[k],s=f.kf.reduce((a,r)=>a+r[0],0);X[k]={n:J[k][0]+' '+J[k][1],zh:J[k][0],fam:FAM[f.fam][0],col:FAM[f.fam][1],v:f.v,mir:f.mir,kf:f.kf,one:s*(f.mir?2:1),c:f.c,avoid:f.bad}}
}
/* the whole 24 forms: needs a video, so there is no figure */
X.tj24={n:'24式太极拳 24-form tai chi',zh:'二十四式太极拳',fam:'太极',col:'#3c4654',vid:1,one:453.5,kf:[[26.2,'第一式 起势','',{}],[36.9,'第二式 左右野马分鬃','',{}],[10.6,'第三式 白鹤亮翅','',{}],[41.4,'第四式 左右搂膝拗步','',{}],[9.0,'第五式 手挥琵琶','',{}],[44.0,'第六式 左右倒卷肱','',{}],[30.0,'第七式 左揽雀尾','',{}],[31.8,'第八式 右揽雀尾','',{}],[16.2,'第九式 单鞭','',{}],[27.8,'第十式 云手','',{}],[9.8,'第十一式 单鞭','',{}],[10.2,'第十二式 高探马','',{}],[14.2,'第十三式 右蹬脚','',{}],[9.4,'第十四式 双峰贯耳','',{}],[15.3,'第十五式 转身左蹬脚','',{}],[18.7,'第十六式 左下势独立','',{}],[20.1,'第十七式 右下势独立','',{}],[21.2,'第十八式 左右穿梭','',{}],[8.8,'第十九式 海底针','',{}],[5.7,'第二十式 闪通臂','',{}],[18.9,'第二十一式 转身搬拦捶','',{}],[6.4,'第二十二式 如封似闭','',{}],[11.5,'第二十三式 十字手','',{}],[9.4,'第二十四式 收势','',{}]],c:['第一次先完整看一遍，再跟着做','跟不上就停在原地，等下一式接上','步子小一点，膝盖不超过脚尖'],avoid:'赶动作、蹲得太低'};
/* plans. soft = no weights, fine on rest days. Rows are [move, repeats]; left plus right is one repeat */
GROUPS.east='东方功法';
{const all=(l,n)=>l.map(x=>[x,n]),b=['s1','s2','s3','s4','s5','s6','s7','s8'],w=['hu1','hu2','lu1','lu2','xi1','xi2','yu1','yu2','ni1','ni2'];
WARM.soft=[['march',60],['s1',2],['s2',2],['xi1',1],['hu1',2],['bws',40]];COOL.soft=[['s4',2],['lu1',1],['s6',2],['ni1',1],['hy',4]];
Object.assign(PLANS,{
gr1:{n:'刚柔并济 A: 举铁 + 柔功',g:'east',m:['chest','back','legs'],w:'soft',next:'gr2',s:[['squat',3],[['bench','bor'],4],['pull',3]],l:[['squat',4],[['bench','bor'],4],['pull',3],['press',3]]},
gr2:{n:'刚柔并济 B: 举铁 + 柔功',g:'east',m:['chest','back','legs','shoulders'],w:'soft',next:'gr1',s:[['rdl',3],['chin',3],[['inc','lat'],4]],l:[['rdl',4],['chin',3],[['inc','lat'],4],['lunge',2]]},
bdj:{n:'八段锦: 全套八式',g:'east',soft:1,m:[],next:'wqx',s:all(b,3),l:all(b,5)},
wqx:{n:'五禽戏: 虎鹿熊猿鸟',g:'east',soft:1,m:[],next:'taiji',s:all(w,2),l:all(w,3)},
taiji:{n:'太极: 桩、步、劲',g:'east',soft:1,m:[],next:'wdg',s:[['hy',9],['qs',5],['ys',6],['ym',3],['lx',3],['hy',6]],l:[['hy',18],['qs',8],['ys',10],['ym',5],['lx',5],['hy',12]]},
tj24:{n:'24式太极: 影片跟练',g:'east',soft:1,need:'tj24',m:[],next:'wdg',s:[['tj24',1]],l:[['tj24',2]]},
wdg:{n:'站桩吐纳: 腿力 + 深呼吸',g:'east',soft:1,m:[],next:'bdj',s:[['yb',9],['gx',9],['hy',18],['gx',9],['yb',6]],l:[['yb',12],['gx',9],['hy',36],['gx',18],['yb',6]]}})}
/* breathing times inside the demonstration clips cut from the owner's pack: [second, in | out | '' natural] */
const BT={qs:[[0,''],[11,'in'],[17.5,'out']],ym:[[0,'in'],[4,'out'],[10,''],[14,'in'],[17.5,'out']],lx:[[0,'in'],[5,'out'],[11,''],[14.5,'in'],[18.5,'out']],ys:[[0,'out'],[2.5,'in'],[4.5,'out'],[6.8,'in']],
hu2:[[0,''],[1,'in'],[2.1,'out'],[4.3,''],[5.6,'in'],[7.1,'out']],lu1:[[0,'in'],[1.8,'out'],[3.4,'in'],[5.6,'out']],ni2:[[0,'out'],[2.5,'in'],[4.1,'out'],[5.5,'in'],[7.1,'out']]};
/* what each art trains, shown above its moves */
const AIM={wqx:'练脊柱：前后屈伸、左右侧弯和转动，再加单脚平衡。起吸落呼，开吸合呼。',taiji:'练腿力、重心和全身协调，不以拉筋为主。先自然呼吸；动作熟了，再配蓄吸发呼。',wdg:'练腿的耐力、身体端正和深长的呼吸。站桩时自然呼吸就好，吐纳时吸和呼一样长。'};
PROGS.gr=['gr1','gr2'];
/* ---------- the figure ---------- */
const FIG=(()=>{
const TR=48,TH=38,SH=38,UA=28,FA=28,B={p:[150,110],t:0,cv:0,hd:0,sh:0,heel:0,L:[-25,52],R:[25,52],a:[138,184],b:[162,184]},BS={...B,p:[149,110],L:[4,54],R:[1,54],a:[152,184],b:[147,184]};
const full=(e,o)=>{const q={...(e.v?BS:B),...o};return q};
const mx=q=>{const m=p=>p&&[300-p[0],p[1]],r=p=>p&&[-p[0],p[1]];return{...q,p:m(q.p),t:-q.t,cv:-q.cv,hd:-q.hd,L:r(q.R),R:r(q.L),La:m(q.Ra),Ra:m(q.La),a:m(q.b),b:m(q.a)}};
const sw=q=>({...q,L:q.R,R:q.L,La:q.Ra,Ra:q.La,a:q.b,b:q.a});
const frames=e=>{const f=e.kf.map(r=>full(e,r[3]));return e.mir?f.concat(f.map(e.mir==='s'?sw:mx)):f};
const cache={},get=x=>cache[x]??=(()=>{const e=X[x],f=frames(e).map(q=>{const r=q.t*Math.PI/180,s=[q.p[0]+TR*Math.sin(r),q.p[1]-TR*Math.cos(r)];return{...q,La:q.La||[s[0]+q.L[0],s[1]+q.L[1]],Ra:q.Ra||[s[0]+q.R[0],s[1]+q.R[1]]}}),d=[...e.kf,...(e.mir?e.kf:[])];return{f,d}})();
const mix=(a,b,k)=>typeof a==='number'?a+(b-a)*k:[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
/* phase at time t inside one repeat */
const at=(x,t)=>{const{d}=get(x);let i=0;t%=X[x].one;while(t>=d[i][0]&&i<d.length-1){t-=d[i][0];i++}return{i,q:t/d[i][0],left:Math.ceil(d[i][0]-t-1e-6),rem:d[i][0]-t,w:d[i][1],br:d[i][2],half:X[x].mir&&i>=X[x].kf.length?1:0}};
const pose=(x,t)=>{const{f}=get(x),{i,q}=at(x,t),k=(1-Math.cos(Math.PI*Math.min(1,q*1.08)))/2,A=f[(i+f.length-1)%f.length],Z=f[i],o={};for(const n of['p','t','cv','hd','sh','heel','La','Ra','a','b'])o[n]=mix(A[n],Z[n],k);return o};
const ik=(a,b,l,m,score)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const D=Math.min(d,l+m-.4);if(D<d){b=[a[0]+dx/d*D,a[1]+dy/d*D];dx=b[0]-a[0];dy=b[1]-a[1];d=D}const u=(l*l-m*m+d*d)/(2*d),h=Math.sqrt(Math.max(0,l*l-u*u)),cx=a[0]+dx/d*u,cy=a[1]+dy/d*u,p=[cx-dy/d*h,cy+dx/d*h],q=[cx+dy/d*h,cy-dx/d*h];return{j:score(p)>=score(q)?p:q,e:b}};
const n1=v=>v.toFixed(1),pt=p=>n1(p[0])+' '+n1(p[1]);
function svg(x,t){const e=X[x],q=pose(x,t),r=q.t*Math.PI/180,sd=e.v==='s',S=[q.p[0]+TR*Math.sin(r),q.p[1]-TR*Math.cos(r)],nx=Math.cos(r),ny=Math.sin(r),sw=sd?0:16,hw=sd?0:8;
 const sL=[S[0]-sw*nx,S[1]-sw*ny-q.sh],sR=[S[0]+sw*nx,S[1]+sw*ny-q.sh],hL=[q.p[0]-hw,q.p[1]],hR=[q.p[0]+hw,q.p[1]];
 const leg=(h,f,s)=>ik(h,[f[0]+(sd?q.heel*.5:0),f[1]-q.heel],TH,SH,p=>sd?p[0]:p[0]*s),arm=(h,f,s)=>ik(h,f,UA,FA,p=>sd?p[1]-p[0]*.6:p[0]*s+p[1]*.55);
 const lL=leg(hL,q.a,-1),lR=leg(hR,q.b,1),aL=arm(sL,q.La,-1),aR=arm(sR,q.Ra,1);
 const line=(c,w,...p)=>`<path d="M${p.map(pt).join('L')}" stroke="${c}" stroke-width="${w}"/>`,skin='#e2b48c',far='#0000002e';
 const Leg=(h,l,f,s)=>{const toe=sd?[f[0]+16,f[1]+2+(f[1]<180?6:0)]:[l.e[0]+s*7,f[1]+(f[1]<180?9:3)];return line('#26303c',13,h,l.j,l.e)+line('#111',7,l.e,toe)},Arm=(s,a)=>line(e.col,11,s,a.j,a.e)+`<circle cx="${n1(a.e[0])}" cy="${n1(a.e[1])}" r="5.6" fill="${skin}" stroke="none"/>`;
 const m=[(q.p[0]+S[0])/2-q.cv*nx,(q.p[1]+S[1])/2-q.cv*ny-(q.cv?Math.abs(q.cv)*.5:0)],hr=r*(sd?1:.7)+(sd&&q.cv>5?.35:0),hc=[S[0]+23*Math.sin(hr),S[1]-23*Math.cos(hr)+(q.sh?2:0)];
 const trunk=`<path d="M${pt(q.p)}Q${pt(m)} ${pt(S)}" stroke="${e.col}" stroke-width="${sd?21:27}"/>`+(sd?'':line(e.col,12,sL,sR)),belt=line('#111',4,[q.p[0]-(sd?9:12),q.p[1]-7],[q.p[0]+(sd?9:12),q.p[1]-7]);
 const fx=sd?1:q.hd,face=`<circle cx="${n1(hc[0])}" cy="${n1(hc[1])}" r="12" fill="${skin}" stroke="none"/><path d="M${n1(hc[0]-12)} ${n1(hc[1]-1)}a12 12 0 0 1 24 0q-12 ${sd?-7:-8} -24 0" fill="#1c1c1c" stroke="none"/><circle cx="${n1(hc[0]-fx*3)}" cy="${n1(hc[1]-14)}" r="4.5" fill="#1c1c1c" stroke="none"/><circle cx="${n1(hc[0]+fx*11)}" cy="${n1(hc[1]+3)}" r="${n1(1.2+Math.abs(fx)*1.6)}" fill="${skin}" stroke="none"/>`;
 const back=sd?`<g opacity=".55">${Leg(hR,lR,q.b,1)}${Arm(sR,aR)}</g>`:'';
 const neck=line(skin,8,S,hc);
 return`<svg viewBox="0 -8 300 208" role="img" aria-label="${e.zh}"><rect y="-8" width="300" height="208" fill="#eadfc6"/><circle cx="222" cy="58" r="34" fill="#d8694a" opacity=".55"/><path d="M0 150Q48 104 92 142T190 138T300 128V200H0Z" fill="#c9bd9d"/><path d="M0 187H300V200H0Z" fill="#9c8d6c"/><ellipse cx="${n1((q.a[0]+q.b[0])/2)}" cy="190" rx="${n1(26+Math.abs(q.a[0]-q.b[0])*.5)}" ry="4" fill="#00000030"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${back}${sd?Leg(hL,lL,q.a,1):Leg(hL,lL,q.a,-1)+Leg(hR,lR,q.b,1)}${neck}${trunk}${belt}${face}${Arm(sL,aL)}${sd?'':Arm(sR,aR)}</g></svg>`}
/* a still for lists: the end of the second phase */
const still=x=>svg(x,X[x].kf[0][0]+X[x].kf[1][0]*.95);
return{svg,at,still,pose}})();
