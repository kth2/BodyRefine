/* Exercise data. Edit here to change moves, posture notes, tempo or the plans.
   n name, p photo, f photo frames, k load type (db dumbbell, as assisted, bw bodyweight, cable, hold)
   lo-hi rep range, rest seconds, wu light warm-up set, side one side then the other, alt alternate sides
   t tempo: a lowering word, b lifting word, h hold, z pause between reps, end photo frame at the end of the first move, up 1 if the lift comes first
   z zoom [x%, y%, scale], pf photo frame for posture points, pts [x%, y%, cue], set how to set up, bad mistakes, feel muscles */
const T=(a,b,end,up=0,h=1,z=0)=>({a,b,end,up,h,z});
const X={
march:{b:[4,4],n:'High-knee march',p:'Standing_Hip_Circles',pc:1,pace:'One knee every second',c:['Stand tall, do not lean back','Knee to hip height, foot flexed','Swing the opposite arm']},
shc:{b:[1.5,1.5],n:'Shoulder circles',p:'Shoulder_Circles',pc:1.5,pace:'3 seconds per circle',c:['Lift up, roll back, press down','Keep your chin level','Change direction halfway']},
arm:{b:[4,4],n:'Arm circles',p:'Arm_Circles',pc:1,pace:'2 seconds per circle',c:['Arms straight out, shoulders low','Ribs down, do not arch your back','Small circles first, then bigger']},
chest:{b:[2,2],n:'Chest openers',p:'Dynamic_Chest_Stretch',pc:1,pace:'1 second open, 1 second crossed',c:['Arms at chest height','Move from the shoulder blades','Smooth swing, no jerking']},
cat:{b:[3,3],n:'Cat stretch',p:'Cat_Stretch',pc:3,pace:'3 seconds up, 3 seconds down',c:['Hands under shoulders, knees under hips','Breathe out and round your back','Breathe in and relax it flat']},
wgs:{b:[3,3],n:'Lunge and reach',p:'Worlds_Greatest_Stretch',pc:3,pace:'3 seconds down, 3 seconds up',c:['Long step, front foot flat','Back leg strong and straight','Lower your elbow inside the front foot']},
bws:{b:[2,2],n:'Bodyweight squat',p:'Bodyweight_Squat',pc:2,pace:'2 seconds down, 2 seconds up',c:['Feet shoulder-width, toes slightly out','Sit down and back, chest up','Knees follow your toes']},
inch:{b:[4,4],n:'Inchworm',p:'Inchworm',pc:4,pace:'4 seconds out, 4 seconds back',c:['Bend from the hips, legs nearly straight','Walk your hands to a push-up position','Do not let your hips sag at the bottom']},
squat:{n:'Dumbbell squat',p:'Dumbbell_Squat',k:'db',lo:8,hi:12,rest:75,wu:1,t:T('Lower','Stand up',1),z:[50,80,1.1],pf:1,
 pts:[[48,53,'Chest up, eyes forward'],[43,73,'Knees follow your toes'],[44,90,'Whole foot flat on the floor']],
 set:['Feet shoulder-width, toes turned out a little','Dumbbells hang at your sides, palms in','Big breath in, brace as if for a poke in the belly'],bad:['Knees falling inwards','Heels lifting','Rounding your lower back at the bottom'],feel:'front of thighs and glutes'},
bench:{n:'Dumbbell bench press',p:'Dumbbell_Bench_Press',k:'db',lo:8,hi:12,rest:75,wu:1,t:T('Lower','Press up',0),z:[55,30,1.1],pf:0,
 pts:[[46,53,'Shoulder blades squeezed back and down'],[57,38,'Wrists straight, stacked over elbows'],[76,74,'Feet flat, push into the floor']],
 set:['Sit with the dumbbells on your thighs, then lie back','Kick them up one at a time to arm’s length','Head, upper back and hips stay on the bench'],bad:['Elbows flared straight out to the sides','Banging the weights at the top','Lifting your hips'],feel:'chest, with help from triceps'},
row:{n:'One-arm dumbbell row',p:'One-Arm_Dumbbell_Row',k:'db',lo:8,hi:12,rest:45,side:1,t:T('Lower','Pull',1,1),pf:1,
 pts:[[45,23,'Back flat like a table'],[59,29,'Elbow drives towards your hip'],[30,54,'Support arm straight, hand under shoulder']],
 set:['One hand and the same-side knee on the bench','Other foot flat, a little out to the side','Let the dumbbell hang under your shoulder'],bad:['Twisting your body to lift','Shrugging the shoulder up','Pulling with the hand, not the elbow'],feel:'side and middle of your back'},
lat:{n:'Side lateral raise',p:'Side_Lateral_Raise',k:'db',lo:10,hi:15,rest:45,t:T('Lower','Raise',1,1),z:[50,45,1.2],pf:1,
 pts:[[35,24,'Stop at shoulder height'],[44,33,'Shoulders low, away from ears'],[49,48,'Ribs down, body still']],
 set:['Pick a light pair','Stand with soft knees, arms by your sides','Bend your elbows slightly and keep that bend'],bad:['Swinging the weights up','Lifting above shoulder height','Shrugging'],feel:'the outer part of your shoulders'},
curl:{n:'Hammer curl',p:'Hammer_Curls',k:'db',lo:10,hi:15,rest:45,t:T('Lower','Curl up',1,1),z:[50,50,1.1],pf:1,
 pts:[[40,38,'Elbows pinned by your ribs'],[47,29,'Palms face each other, wrists straight'],[49,48,'Stand tall, no leaning back']],
 set:['Feet hip-width, soft knees','Arms long, palms facing your thighs','Shoulders back and down'],bad:['Elbows drifting forward','Rocking your body','Dropping the weight fast'],feel:'front of your upper arms and forearms'},
rdl:{n:'Stiff-legged deadlift',p:'Stiff-Legged_Dumbbell_Deadlift',k:'db',lo:8,hi:12,rest:75,wu:1,t:T('Hinge down','Stand tall',1),z:[52,50,1.1],pf:1,
 pts:[[51,37,'Back flat from head to hips'],[43,48,'Push your hips back'],[57,66,'Weights stay close to your legs']],
 set:['Feet hip-width, knees slightly bent','Dumbbells in front of your thighs','Shoulders back, then fold from the hips'],bad:['Rounding your back','Turning it into a squat','Going lower than your hamstrings allow'],feel:'back of your thighs and glutes, not your lower back'},
press:{n:'Standing shoulder press',p:'Standing_Dumbbell_Press',k:'db',lo:8,hi:12,rest:75,wu:1,t:T('Lower','Press up',1,1),pf:0,
 pts:[[29,37,'Forearms vertical, wrists over elbows'],[43,57,'Ribs down, abs tight'],[43,83,'Squeeze your glutes']],
 set:['Feet hip-width, knees soft','Dumbbells at ear height, palms forward','Brace before every press'],bad:['Arching your lower back','Pushing with your legs','Pressing forward, not overhead'],feel:'shoulders and triceps'},
lunge:{n:'Dumbbell lunge',p:'Dumbbell_Lunges',k:'db',lo:8,hi:12,rest:60,side:1,t:T('Lower','Push up',1),pf:1,
 pts:[[50,40,'Body upright'],[35,60,'Front knee over the middle of your foot'],[59,87,'Back knee drops straight down']],
 set:['Take a long step and keep both feet there','Feet hip-width apart for balance, not on one line','Front heel stays down'],bad:['Front knee caving in','Leaning forward','Banging the back knee on the floor'],feel:'thigh and glute of the front leg'},
tri:{n:'Overhead triceps extension',p:'Standing_Dumbbell_Triceps_Extension',k:'db',one:1,lo:10,hi:15,rest:45,t:T('Lower','Straighten',1),z:[50,60,1.1],pf:1,
 pts:[[43,19,'Elbows forward, close to your head'],[48,37,'Ribs down, no arch'],[48,54,'Squeeze your glutes']],
 set:['Hold one dumbbell with both hands under the top plate','Lift it overhead, arms straight','Stand with one foot slightly forward if you wobble'],bad:['Elbows spreading wide','Arching your back','Moving your upper arms'],feel:'back of your upper arms'},
inc:{n:'Incline dumbbell press',p:'Incline_Dumbbell_Press',k:'db',lo:8,hi:12,rest:60,t:T('Lower','Press up',0),pf:0,
 pts:[[57,45,'Shoulder blades pinned to the bench'],[72,31,'Wrists stacked over elbows'],[49,91,'Feet flat on the floor']],
 set:['Set the bench to about 30°','Dumbbells on your thighs, then lean back','Kick them up one at a time'],bad:['Bench too steep','Lower back arching off the bench','Elbows flared wide'],feel:'upper chest and front of shoulders'},
plank:{n:'Plank',p:'Plank',f:[1],k:'hold',s:30,rest:30,z:[38,80,1.35],pf:1,
 pts:[[61,76,'Elbows right under your shoulders'],[42,62,'Hips level with your shoulders'],[71,57,'Neck long, eyes on the floor']],
 set:['Forearms down, feet hip-width','Lift your knees and squeeze your glutes','Pull your elbows gently towards your toes'],bad:['Hips sagging','Bottom high in the air','Holding your breath'],feel:'your whole belly, not your lower back'},
bug:{n:'Dead bug',p:'Dead_Bug',k:'bw',lo:6,hi:10,rest:30,side:1,alt:1,t:T('Extend','Return',1),pf:1,
 pts:[[42,79,'Lower back pressed into the floor'],[80,63,'Leg goes only as low as your back stays flat'],[48,47,'Other knee stays above your hip']],
 set:['Lie down, arms straight up','Knees above hips, bent to 90°','Breathe out and flatten your back'],bad:['Back lifting off the floor','Rushing','Holding your breath'],feel:'deep in your belly'},
fly:{n:'Dumbbell fly',p:'Dumbbell_Flyes',k:'db',lo:10,hi:15,rest:60,t:T('Open wide','Squeeze closed',1),z:[52,45,1.2],pf:1,
 pts:[[37,41,'Hands stop level with your chest'],[56,47,'Elbows softly bent, keep that angle'],[70,68,'Feet flat on the floor']],
 set:['Go lighter than your bench press','Start with the dumbbells over your chest, palms facing','Shoulder blades squeezed into the bench'],bad:['Dropping your hands below the bench','Bending your elbows into a press','Going too heavy'],feel:'a wide stretch across your chest'},
pushup:{n:'Push-up',p:'Pushups',k:'bw',lo:6,hi:15,rest:60,t:T('Lower','Push up',1),pf:1,
 pts:[[58,45,'Hips in line with your shoulders'],[48,67,'Hands just wider than shoulders'],[28,58,'Neck long, eyes slightly ahead']],
 set:['Hands under your shoulders or slightly wider','Squeeze your glutes, body like a plank','Too hard? Put your hands on a bench'],bad:['Hips sagging or sticking up','Elbows flared straight out','Half reps'],feel:'chest, triceps and belly'},
cgp:{n:'Close-grip dumbbell press',p:'Close-Grip_Dumbbell_Press',k:'db',lo:8,hi:12,rest:60,t:T('Lower','Press up',1),pf:1,
 pts:[[61,29,'Dumbbells together, palms face in'],[53,46,'Elbows stay close to your body'],[18,87,'Feet flat on the floor']],
 set:['Lie on a flat bench, dumbbells over your chest','Press the two dumbbells against each other','Shoulder blades down'],bad:['Elbows opening out','Bouncing off your chest','Bent wrists'],feel:'back of your upper arms and inner chest'},
bor:{n:'Two-dumbbell row',p:'Bent_Over_Two-Dumbbell_Row',k:'db',lo:8,hi:12,rest:75,t:T('Lower','Pull',1,1),pf:1,
 pts:[[50,20,'Back flat, chest proud'],[62,32,'Elbows drive back past your ribs'],[56,63,'Knees bent, weight on your heels']],
 set:['Feet hip-width, soft knees','Fold from the hips until your chest faces the floor','Let your arms hang, then brace'],bad:['Rounding your back','Standing up as you pull','Jerking the weight'],feel:'middle of your back'},
rfly:{n:'Reverse fly on bench',p:'Reverse_Flyes',k:'db',lo:10,hi:15,rest:45,t:T('Lower','Open wide',1,1),pf:1,
 pts:[[26,20,'Arms open to shoulder height'],[58,28,'Squeeze between your shoulder blades'],[44,20,'Neck long, chin tucked']],
 set:['Lie chest down on an incline bench','Use very light dumbbells, palms facing','Soft bend in your elbows'],bad:['Shrugging towards your ears','Swinging','Going too heavy'],feel:'back of your shoulders'},
shrug:{n:'Dumbbell shrug',p:'Dumbbell_Shrug',k:'db',lo:10,hi:15,rest:45,t:T('Lower','Shrug up',1,1),z:[48,50,1.15],pf:1,
 pts:[[44,19,'Shoulders straight up to your ears'],[41,47,'Arms long, elbows straight'],[49,33,'Stand tall']],
 set:['Feet hip-width, dumbbells at your sides','Shoulders relaxed and low to start','Look straight ahead'],bad:['Rolling your shoulders','Bending your elbows','Pushing your head forward'],feel:'top of your shoulders and neck base'},
arn:{n:'Arnold press',p:'Arnold_Dumbbell_Press',k:'db',lo:8,hi:12,rest:75,t:T('Lower and turn in','Press and turn out',1,1),pf:0,
 pts:[[47,41,'Start with palms facing you'],[69,50,'Upper back against the bench'],[58,64,'Ribs down, no arch']],
 set:['Set the bench nearly upright','Dumbbells in front of your shoulders, palms in','Feet flat and wide'],bad:['Arching off the bench','Rushing the turn','Shrugging at the top'],feel:'front and side of your shoulders'},
bcurl:{n:'Biceps curl',p:'Dumbbell_Bicep_Curl',k:'db',lo:8,hi:12,rest:45,t:T('Lower','Curl up',1,1),z:[46,50,1.15],pf:1,
 pts:[[38,33,'Elbows stay by your ribs'],[49,25,'Palms up, wrists straight'],[44,43,'Stand tall, no leaning back']],
 set:['Feet hip-width, soft knees','Arms long, then turn your palms up as you curl','Shoulders back and down'],bad:['Elbows drifting forward','Rocking your body','Not straightening your arms'],feel:'front of your upper arms'},
conc:{n:'Concentration curl',p:'Concentration_Curls',k:'db',one:1,lo:8,hi:12,rest:45,side:1,t:T('Lower','Curl up',1,1),pf:1,
 pts:[[43,51,'Elbow braced on your inner thigh'],[49,36,'Curl towards your shoulder'],[62,21,'Back long, body still']],
 set:['Sit on the end of a bench, knees wide','One dumbbell, elbow against your inner thigh','Other hand rests on the other thigh'],bad:['Lifting the elbow off your thigh','Swinging your body','Dropping the weight fast'],feel:'peak of your biceps'},
kick:{n:'Triceps kickback',p:'Tricep_Dumbbell_Kickback',k:'db',one:1,lo:10,hi:15,rest:45,side:1,t:T('Bend','Straighten',0,1),pf:0,
 pts:[[39,15,'Upper arm level with your body, kept still'],[52,25,'Back flat'],[64,65,'Support hand under your shoulder']],
 set:['One hand and knee on the bench','Use a light dumbbell','Lift your elbow up beside your body first'],bad:['Elbow dropping','Swinging the weight','Twisting your body'],feel:'back of your upper arm'},
plie:{n:'Wide dumbbell squat',p:'Plie_Dumbbell_Squat',k:'db',one:1,lo:10,hi:15,rest:60,t:T('Lower','Stand up',1),pf:1,
 pts:[[45,50,'Chest up, back straight'],[33,66,'Knees push out over your toes'],[29,88,'Toes turned out, heels down']],
 set:['Feet wide, toes turned out','Hold one dumbbell with both hands between your legs','Brace your belly'],bad:['Knees falling in','Leaning forward','Heels lifting'],feel:'inner thighs and glutes'},
bridge:{n:'Glute bridge',p:'Butt_Lift_Bridge',k:'bw',lo:12,hi:20,rest:45,t:T('Lower','Lift hips',1,1),pf:1,
 pts:[[47,38,'Straight line from knees to shoulders'],[17,72,'Push through your heels'],[72,58,'Ribs down, do not over-arch']],
 set:['Lie down, knees bent, feet flat','Heels close to your hips','Press your lower back down before you lift'],bad:['Arching your lower back','Pushing through your toes','Knees falling apart'],feel:'your glutes'},
calf:{n:'Standing calf raise',p:'Standing_Dumbbell_Calf_Raise',k:'db',lo:12,hi:20,rest:45,t:T('Lower','Rise up',1,1),pf:1,
 pts:[[47,83,'Weight over your big toes'],[47,65,'Knees straight, not locked'],[48,31,'Stand tall, no rocking']],
 set:['Balls of your feet on a step or a plate','Heels hang free','Stand near a wall if you wobble'],bad:['Bouncing','Rolling onto your little toes','Short, fast reps'],feel:'your calves'},
crunch:{n:'Crunch',p:'Crunches',k:'bw',lo:12,hi:20,rest:30,t:T('Lower','Curl up',1,1),z:[52,52,1.35],pf:1,
 pts:[[37,43,'Fingertips light, chin off your chest'],[46,58,'Lower back stays down'],[73,57,'Feet flat, knees bent']],
 set:['Lie down, knees bent','Fingertips behind your ears','Breathe out as you curl your ribs to your hips'],bad:['Pulling on your neck','Sitting all the way up','Using momentum'],feel:'front of your belly'},
twist:{n:'Seated twist',p:'Russian_Twist',k:'bw',lo:8,hi:12,rest:30,side:1,alt:1,t:T('Return','Twist',0,1),z:[62,52,1.2],pf:1,
 pts:[[76,50,'Lean back with a long spine'],[65,40,'Turn your ribs, not just your arms'],[41,64,'Heels stay on the floor']],
 set:['Sit with knees bent, heels down','Lean back until your belly switches on','Hands together, or hold a light weight'],bad:['Rounding your back','Swinging fast','Holding your breath'],feel:'the sides of your belly'},
legr:{n:'Lying leg raise',p:'Flat_Bench_Lying_Leg_Raise',k:'bw',lo:8,hi:15,rest:45,t:T('Lower','Raise legs',1,1),z:[52,55,1.15],pf:1,
 pts:[[54,28,'Legs nearly straight'],[48,55,'Lower back pressed into the bench'],[36,53,'Head down, hold the bench']],
 set:['Lie on a bench or the floor','Hold the bench beside your head or hips','Press your lower back down'],bad:['Back arching: bend your knees if it does','Swinging your legs','Dropping them fast'],feel:'your lower belly'},
trs:{n:'Triceps stretch',p:'Triceps_Stretch',f:[1],c:['Hand behind your head','Ease the elbow back with your other hand','Ribs down, stand tall']},
quad:{n:'Side-lying quad stretch',p:'On_Your_Side_Quad_Stretch',f:[1],c:['Pull your heel towards your glutes','Keep your knees close together','Squeeze the glute of that leg']},
child:{n:"Child's pose",p:'Childs_Pose',c:['Knees wide, sit back on your heels','Forehead down, arms long','Breathe into your lower back']},
wall:{n:'Lat stretch on wall',p:'One_Arm_Against_Wall',c:['Forearm high on the wall','Lean your hips away gently','Keep your ribs in']},
shs:{n:'Shoulder stretch',p:'Shoulder_Stretch',f:[1],c:['Arm across your chest','Shoulder low, away from your ear','Stand tall, do not twist']},
ham:{n:'Seated hamstring stretch',p:'Seated_Floor_Hamstring_Stretch',c:['One leg long, toes up','Fold from the hips with a long back','Reach for your shin or foot, no bouncing']},
hip:{n:'Kneeling hip flexor stretch',p:'Kneeling_Hip_Flexor',c:['Back knee on something soft','Tuck your tailbone first','Then ease forward, staying tall']}};
/* pull-up machine: three versions of two moves */
{const up=T('Lower','Pull up',1,1),pd=T('Let it rise','Pull down',1,1),
P={p:'Pullups',t:up,pf:0,pts:[[41,9,'Hands just wider than your shoulders'],[43,30,'Shoulders down, away from ears'],[50,52,'Ribs down, body still']],bad:['Swinging or kicking','Half reps: straighten your arms each time','Dropping down fast'],feel:'the sides of your back, then your arms'},
C={p:'Chin-Up',t:up,z:[50,10,1.1],pf:1,pts:[[50,30,'Chest up towards the bar'],[43,24,'Elbows down to your sides'],[49,60,'Legs still, no kicking']],bad:['Craning your neck to reach the bar','Swinging','Dropping down fast'],feel:'back and front of upper arms'},
as={k:'as',lo:6,hi:10,rest:75},bw={k:'bw',lo:3,hi:10,rest:105},cb={k:'cable',lo:8,hi:12,rest:75},
pad=g=>['Set the help on the stack. More kg is easier',g,'Knees or feet on the pad, then let your arms go long'],bar=g=>[g,'Hang with long arms, legs slightly in front','Pull your shoulders down before you bend your elbows'],seat=g=>['Set the pad snug on your thighs',g,'Sit tall with long arms, shoulders down'];
const pts=(a,b,c)=>[[...a,'Chest up, lean back only a little'],[...b,'Elbows drive down to your ribs'],[...c,'Thighs locked under the pad']],bad=['Leaning far back and swinging','Pulling behind your neck','Letting the stack yank your arms up'],over='Palms face away, just wider than shoulders',under='Palms face you, hands shoulder-width';
Object.assign(X,{pull_as:{n:'Assisted pull-up',...P,...as,set:pad(over)},pull_bw:{n:'Pull-up',...P,...bw,set:bar(over)},
pull_pd:{n:'Lat pulldown',p:'Wide-Grip_Lat_Pulldown',t:pd,...cb,z:[75,70,1.4],pf:1,pts:pts([69,50],[62,58],[60,74]),set:seat(over),bad,feel:P.feel},
chin_as:{n:'Assisted chin-up',...C,...as,set:pad(under)},chin_bw:{n:'Chin-up',...C,...bw,set:bar(under)},
chin_pd:{n:'Underhand pulldown',p:'Underhand_Cable_Pulldowns',t:pd,...cb,z:[65,45,1.4],pf:1,pts:pts([66,46],[60,53],[56,67]),set:seat(under),bad,feel:C.feel}})}
/* Warm-ups and cool-downs: [move, seconds, 1 = both sides] */
const WARM={full:[['march',60],['shc',30],['arm',30],['chest',30],['cat',36],['wgs',48,1],['bws',40],['inch',40]],
upper:[['march',75],['shc',40],['arm',50],['chest',50],['cat',48],['inch',64]],
lower:[['march',75],['cat',48],['wgs',60,1],['bws',60],['inch',48]]};
const COOL={full:[['child',40],['wall',40,1],['shs',40,1],['ham',40,1],['hip',40,1]],
upper:[['child',40],['wall',50,1],['shs',40,1],['trs',40,1]],
lower:[['ham',50,1],['quad',50,1],['hip',50,1],['child',40]]};
/* Plans. g group, m muscles trained (for the rest-day check), w warm-up and cool-down set, next plan to suggest.
   s shorter, l longer: [move, sets]. A combo is [[first, second], rounds], done back to back. */
const GROUPS={full:'Full body',part:'Body part',combo:'Combo'};
const PLANS={
A:{n:'Full body A',g:'full',m:['chest','back','legs','shoulders'],w:'full',next:'B',s:[['squat',3],[['bench','bor'],4],['pull',2],['plank',2]],l:[['squat',3],[['bench','bor'],4],['pull',3],['press',2],[['curl','tri'],2],['plank',2]]},
B:{n:'Full body B',g:'full',m:['chest','back','legs','shoulders'],w:'full',next:'A',s:[['rdl',3],['chin',3],[['inc','lat'],4],['lunge',2]],l:[['rdl',4],['chin',3],[['inc','lat'],4],['lunge',2],[['bcurl','cgp'],2],['bug',2]]},
chest:{n:'Chest',g:'part',m:['chest'],w:'upper',next:'back',s:[['bench',4],['inc',4],['fly',3],['pushup',3]],l:[['bench',4],['inc',4],['fly',4],['cgp',3],['pushup',3]]},
back:{n:'Back',g:'part',m:['back'],w:'upper',next:'legs',s:[['pull',4],['bor',4],['row',3],['shrug',2]],l:[['pull',4],['bor',4],['row',3],['rfly',3],['shrug',3]]},
shoulders:{n:'Shoulders',g:'part',m:['shoulders'],w:'upper',next:'arms',s:[['press',4],['arn',3],['lat',4],['rfly',3]],l:[['press',4],['arn',4],['lat',4],['rfly',4],['shrug',3]]},
arms:{n:'Arms',g:'part',m:['arms'],w:'upper',next:'chest',s:[['bcurl',3],['tri',3],['curl',3],['cgp',3],['conc',2]],l:[['bcurl',4],['tri',4],['curl',3],['cgp',3],['conc',2],['kick',2]]},
legs:{n:'Legs',g:'part',m:['legs'],w:'lower',next:'shoulders',s:[['squat',4],['rdl',3],['lunge',3],['calf',3]],l:[['squat',4],['rdl',4],['lunge',3],['plie',3],['calf',4]]},
core:{n:'Core',g:'part',m:['core'],w:'lower',next:'A',s:[['bug',3],['crunch',3],['legr',3],['twist',3],['plank',3]],l:[['bug',3],['legr',4],['crunch',4],['twist',3],['bridge',3],['plank',4]]},
push:{n:'Push: chest, shoulders, triceps',g:'combo',m:['chest','shoulders','arms'],w:'upper',next:'pullday',s:[['bench',3],['press',3],[['fly','lat'],3],[['tri','pushup'],2]],l:[['bench',4],['press',3],[['inc','lat'],3],[['fly','tri'],3]]},
pullday:{n:'Pull: back and biceps',g:'combo',m:['back','arms'],w:'upper',next:'legcore',s:[['pull',3],[['bor','bcurl'],3],[['rfly','curl'],3]],l:[['pull',4],['row',3],[['bor','bcurl'],3],[['rfly','curl'],3]]},
chestback:{n:'Chest + back',g:'combo',m:['chest','back'],w:'upper',next:'legcore',s:[['pull',3],[['bench','bor'],3],[['inc','rfly'],3]],l:[['pull',3],[['bench','bor'],4],[['inc','rfly'],3],[['fly','shrug'],3]]},
bitri:{n:'Biceps + triceps',g:'combo',m:['arms'],w:'upper',next:'chestback',s:[[['bcurl','tri'],4],[['curl','cgp'],3],[['conc','kick'],2]],l:[[['bcurl','tri'],5],[['curl','cgp'],4],[['conc','kick'],3]]},
shoarm:{n:'Shoulders + arms',g:'combo',m:['shoulders','arms'],w:'upper',next:'legcore',s:[['press',3],[['lat','rfly'],3],[['bcurl','tri'],3]],l:[['press',4],[['lat','rfly'],4],[['bcurl','tri'],3],[['curl','cgp'],2]]},
legcore:{n:'Legs + core',g:'combo',m:['legs','core'],w:'lower',next:'push',s:[['squat',3],[['rdl','crunch'],3],[['bridge','legr'],3]],l:[['squat',3],[['rdl','crunch'],3],[['lunge','plank'],3],[['calf','legr'],3]]}};
/* Weekly programmes: plans done in turn. The third day of a week is optional. */
const PROGS={fb:['A','B'],ppl:['push','pullday','legcore'],off:null};
/* When the plans were last checked against research, and against what */
const REVIEW='December 2026, against the 2026 ACSM resistance training position stand';
/* Muscle each exercise mainly trains, for the weekly set count. TARGET is sets per muscle per week. */
const TARGET=10,MUSCLE={squat:'Legs',rdl:'Legs',lunge:'Legs',plie:'Legs',bridge:'Legs',bench:'Chest',inc:'Chest',fly:'Chest',pushup:'Chest',pull:'Back',chin:'Back',row:'Back',bor:'Back',press:'Shoulders',arn:'Shoulders',lat:'Shoulders',rfly:'Shoulders',curl:'Biceps',bcurl:'Biceps',conc:'Biceps',tri:'Triceps',cgp:'Triceps',kick:'Triceps'};
/* Training styles change the main lifts in every plan. pair: join neighbouring exercises into combos */
const MAIN=['squat','bench','rdl','press','inc','bor','row','arn','pull_as','pull_pd','chin_as','chin_pd'];
const STYLES={muscle:{n:'Build muscle'},strength:{n:'Get stronger',lo:5,hi:8,rest:120},fast:{n:'Save time',cut:.75,pair:1}};
/* Exercise mixes: a new block swaps the support exercises and keeps the main lifts, so progress stays comparable */
const BLOCK_WEEKS=6,MIXES=[{},{lat:'arn',curl:'conc',tri:'kick',bcurl:'curl',cgp:'tri',plank:'crunch',lunge:'plie',bug:'twist'},{lat:'rfly',curl:'bcurl',tri:'cgp',bcurl:'conc',cgp:'kick',plank:'legr',lunge:'bridge',bug:'crunch'}];
