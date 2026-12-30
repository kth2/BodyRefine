/* Exercise data. Edit here to change moves, posture notes, tempo or the plans.
   n name, p photo, f photo frames, k load type (db dumbbell, as assisted, bw bodyweight, cable, hold)
   lo-hi rep range, rest seconds, wu light warm-up set, side one side then the other, alt alternate sides
   t tempo: a lowering word, b lifting word, h hold, z pause between reps, end photo frame at the end of the first move, up 1 if the lift comes first
   z zoom [x%, y%, scale], pf photo frame for posture points, pts [x%, y%, cue], set how to set up, bad mistakes, feel muscles */
const T=(a,b,end,up=0,h=1,z=0)=>({a,b,end,up,h,z});
const X={
march:{n:'High-knee march',p:'Standing_Hip_Circles',pc:1,pace:'One knee every second',c:['Stand tall, do not lean back','Knee to hip height, foot flexed','Swing the opposite arm']},
shc:{n:'Shoulder circles',p:'Shoulder_Circles',pc:1.5,pace:'3 seconds per circle',c:['Lift up, roll back, press down','Keep your chin level','Change direction halfway']},
arm:{n:'Arm circles',p:'Arm_Circles',pc:1,pace:'2 seconds per circle',c:['Arms straight out, shoulders low','Ribs down, do not arch your back','Small circles first, then bigger']},
chest:{n:'Chest openers',p:'Dynamic_Chest_Stretch',pc:1,pace:'1 second open, 1 second crossed',c:['Arms at chest height','Move from the shoulder blades','Smooth swing, no jerking']},
cat:{n:'Cat stretch',p:'Cat_Stretch',pc:3,pace:'3 seconds up, 3 seconds down',c:['Hands under shoulders, knees under hips','Breathe out and round your back','Breathe in and relax it flat']},
wgs:{n:'Lunge and reach',p:'Worlds_Greatest_Stretch',pc:3,pace:'3 seconds down, 3 seconds up',c:['Long step, front foot flat','Back leg strong and straight','Lower your elbow inside the front foot']},
bws:{n:'Bodyweight squat',p:'Bodyweight_Squat',pc:2,pace:'2 seconds down, 2 seconds up',c:['Feet shoulder-width, toes slightly out','Sit down and back, chest up','Knees follow your toes']},
inch:{n:'Inchworm',p:'Inchworm',pc:4,pace:'4 seconds out, 4 seconds back',c:['Bend from the hips, legs nearly straight','Walk your hands to a push-up position','Do not let your hips sag at the bottom']},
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
/* [move, seconds, 1 = both sides] and [move, sets] */
const WARM=[['march',60],['shc',30],['arm',30],['chest',30],['cat',36],['wgs',48,1],['bws',40],['inch',40]];
const COOL=[['child',40],['wall',40,1],['shs',40,1],['ham',40,1],['hip',40,1]];
const PLAN={A:{45:[['squat',3],['bench',3],['pull',3],['lat',2],['plank',2]],60:[['squat',3],['bench',3],['pull',3],['row',3],['lat',2],['curl',2],['plank',2]]},
B:{45:[['rdl',3],['press',3],['chin',3],['lunge',2],['bug',1]],60:[['rdl',3],['press',3],['chin',3],['lunge',2],['inc',2],['tri',2],['bug',2]]}};
