/* ================= World 37: Glacier Glide ================= */
/* The far north under the northern lights: frozen lakes, ice cliffs, igloos, snowmen, pines bowed with snow, a frozen
   waterfall, and icebergs in black water. The world of ice underfoot and of the frost form: the ground slides, the
   frostberry is everywhere, and a frozen monster is a step to stand on. Also blizzards that push, bouncy snowdrifts,
   ice floes that sink when stood on, hot springs, a tide that comes in, and a yeti at the end of it.
   Its own creatures: the Belly Flopper (a penguin that belly-slides at the hero), the Snowbowler (a snowball that rolls
   and grows), the Flurry (a squall that drops hail and cannot be stomped, only frozen), the Thunk (a block of ice
   that drops on whoever walks under), and in new bodies the snowy owl, the snow puff, the snow hare and the snow
   geese. The boss is Big Brrr. */

/* ---------- the tune ---------- */
/* @song */
/* E dorian, a skater's waltz in three: a celesta tune that glides up and turns, a music box twinkling arpeggios over
   it, a soft pad of frosted strings, oom-pah-pah from the bass and the stabs, and sleigh bells for a drum kit. The
   middle section borrows C and G from the major and leans on B7 to come home. */
SONGS.glacier=(()=>{
  const h='E5 - - F#5 G5 -  B5 - - A5 G5 -  C#5 - - E5 A5 -  G5 - F#5 - E5 - ';
  const a=h+'F#5 - - A5 D6 -  C#6 - B5 - A5 -  G5 - F#5 - E5 -  F#5 - - - D#5 - ';
  const a2=h+'F#5 - - A5 D6 -  B5 - A5 - G5 -  E5 - C#5 - E5 -  E5 - - - . . ';
  const b='E6 - - D6 C6 -  B5 - - G5 D5 -  F#5 - A5 - D6 -  C#6 - - B5 A5 -  G5 - - E5 C5 -  D5 - G5 - B5 -  D#6 - - C#6 B5 -  A5 - F#5 - D#5 - ';
  const ch='Em Em A A D D Em B  Em Em A A D G A Em  C G D A C G B B7  Em Em A A D G A Em';
  const d='k r t r t r ';
  return song({key:'E dorian',bpm:152,bpb:3,ec:0.5,fb:0.36},
    [{w:'sine',v:0.15,h:4,g:0.95,e:1,r:0.45,pan:-0.1},a+a2+b+a2],
    [{w:'triangle',v:0.05,h:3,g:0.45,pan:0.4,e:1},musArp(ch,6,'1 5 8 3^ 8 5','E4')],
    [{w:'sawtooth',v:0.011,a:0.3,s:0.8,g:1,lp:[1.4,4],r:0.7,pan:-0.35},musChord(ch,6,'x - - - - -','E3')],
    [{w:'triangle',v:0.06,g:0.35,lp:[6,2],pan:0.2},musChord(ch,6,'. . x . x .','E4')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,6,'1 - - 5 - -','E2')],
    [{dr:1,v:0.75},('kx r t r t r '+d.repeat(6)+'k r t r s s ').repeat(3)+'kx r t r t r '+d.repeat(5)+'k . l . m . k l m s s s ']);
})();
/* @endsong */

/* ---------- models: the lane ---------- */
/* a pine bowed under its snow: tiers of dark needles, each with a white load on top and a drip of it at the edge */
function w37dPine(R){ const g='#2c5f55',g2='#367064',s='#ffffff',s2='#e2eefa',t='#5e4436', b=[], n=4+((R()*2)|0), lean=(R()<0.5?-1:1)*(0.3+R()*0.4);
  b.push([-0.9,0,-0.9,1.8,4,1.8,t]);
  for(let i=0;i<n;i++){ const w=12-i*2.3, y=3+i*3, x=lean*i*0.6;
    b.push([x-w/2,y,-w/2,w,2.2,w,i%2?g:g2],[x-w/2+0.3,y+2.2,-w/2+0.3,w-0.6,0.9,w-0.6,i%2?s:s2],[x-w/2-0.5,y+0.4,-w/2+1.2,1,1.6,w-2.4,s2],[x+w/2-0.5,y+0.4,-w/2+1.2,1,1.6,w-2.4,s]); }
  const top=3+n*3, x=lean*n*0.6; b.push([x-1,top,-1,2,1.6,2,g],[x-0.6+lean*1.5,top+1.4,-0.8,1.6,1.2,1.6,s],[x-0.3+lean*2.6,top+0.8,-0.6,1.2,0.9,1.2,s2]);
  return b; }
/* a snowman with a carrot, a scarf and a hat that has seen better winters */
function w37dSnowman(R){ const w='#ffffff',l='#e6f0fa',sc=pick(R,['#e8384f','#3f8fe6','#ffb020','#7c4ad8']), k='#2a2238', st='#6a4a3a';
  return [[-3.6,0,-3.2,7.2,6,6.4,w],[-3.2,0.4,-3.6,6.4,5.2,7.2,l],[-2.6,6,-2.3,5.2,4.4,4.6,w],[-1.9,10.4,-1.7,3.8,3.4,3.4,w],
    [-1.2,12,1.7,0.6,0.6,0.3,k],[0.6,12,1.7,0.6,0.6,0.3,k],[-0.3,11.2,1.7,0.6,0.6,2.4,'#ff8a2a'],[-0.9,10.9,1.7,0.4,0.4,0.2,k],[-0.2,10.7,1.7,0.4,0.4,0.2,k],[0.5,10.9,1.7,0.4,0.4,0.2,k],
    [-0.3,8.6,2.3,0.6,0.6,0.3,k],[-0.3,7,2.3,0.6,0.6,0.3,k],[-0.3,4,3.2,0.7,0.7,0.3,k],
    [-2.3,9.8,-2,4.6,1,4,sc],[0.8,7.4,1.6,1.2,2.6,0.6,sc],[-2,13.8,-1.8,4,0.6,3.6,k],[-1.4,14.4,-1.3,2.8,2.6,2.6,k],[-1.4,14.6,-1.35,2.8,0.6,2.7,sc],
    [-7,8.2,-0.3,4.4,0.6,0.6,st],[-7.6,8.8,-0.3,0.6,1.4,0.6,st],[2.6,8.4,-0.3,4.2,0.6,0.6,st],[6.2,9,-0.3,0.6,1.2,0.6,st]]; }
/* an igloo: courses of snow blocks, a tunnel for a door, and a dark doorway (lit inside at dusk) */
function w37dIgloo(){ const w='#f6faff',l='#e1ecf8',d='#b5cbe4', b=[], rows=[[24,0],[23,2.2],[21,4.4],[18,6.6],[14,8.6],[9,10.4],[4,11.8]];
  rows.forEach(([s,y],i)=>{ b.push([-s/2,y,-s/2,s,2.2,s,i%2?w:l],[-s/2,y+2.05,s/2-0.1,s,0.15,0.2,d]); for(let x=-s/2+(i%2?1.6:3.6);x<s/2-1;x+=4.4) b.push([x,y,s/2-0.05,0.25,2.2,0.15,d]); });
  b.push([-4.4,0,8,8.8,6.4,8,w],[-3.6,6.4,8.6,7.2,1,6.8,l],[-2.4,0,16,4.8,4.8,0.2,'#22304a'],[-4.4,6.2,15.9,8.8,0.3,0.2,d]);
  return b; }
/* clear ice standing up out of the snow in crystals */
function w37dIceSpire(R){ const a='#bfeaff',l='#eafaff',d='#7cc0ea', b=[]; const n=2+((R()*3)|0);
  for(let i=0;i<n;i++){ const x=(i-n/2)*2.2+R(), h=5+R()*9, w=1.4+R()*1.2, z=R()*2-1; b.push([x,0,z,w,h,w,i%2?a:l],[x+0.2,h,z+0.2,w-0.4,1.2,w-0.4,l],[x+w-0.3,0.6,z+w,0.3,h-1.2,0.1,d]); }
  return b; }
/* a drift of snow, and a stone in a snow cap */
function w37dDrift(){ return [[-4,0,-2.5,8,1.2,5,'#ffffff'],[-2.5,1.2,-1.6,5,1,3.4,'#f1f7ff'],[-1,2.2,-0.8,2.2,0.6,1.8,'#ffffff']]; }
function w37dStone(c){ return [[-2.4,0,-1.8,4.8,2.4,3.6,c],[-1.6,2.4,-1.2,3.4,1,2.6,shade(c,1.12)],[-2.6,3.1,-1.9,5,0.8,3.8,'#ffffff'],[-1.4,3.9,-1,2.8,0.5,2,'#f2f8ff']]; }
/* a sled left by the path */
function w37dSled(){ const r='#d8384a',d='#8a2030',m='#c9d3e0'; return [[-4,1.2,-2,8,0.8,4,r],[-4,2,-2,8,0.3,0.4,d],[-4,2,1.6,8,0.3,0.4,d],[-4.6,0,-2.2,9.6,0.5,0.5,m],[-4.6,0,1.7,9.6,0.5,0.5,m],[4.6,0.4,-2.2,0.5,1.4,4.4,m],[-3,0.5,-2,0.6,0.8,0.5,m],[2.4,0.5,-2,0.6,0.8,0.5,m],[-3,0.5,1.5,0.6,0.8,0.5,m],[2.4,0.5,1.5,0.6,0.8,0.5,m]]; }
/* an ice-fishing hut: a box on runners with a stovepipe and a little window */
function w37dFishHut(){ const r='#3b6fb0',d='#24497a',w='#f4f9ff',k='#4a3a30'; return [[-6,0,-5,12,0.8,10,'#9aa8b8'],[-5.5,0.8,-4.5,11,8,9,r],[-6,8.8,-5.2,12,1,10.4,w],[-5,9.8,-4.4,10,0.8,8.8,'#ffffff'],
  [-1.6,0.8,4.6,3.2,5.6,0.2,d],[2.2,4,4.6,2.6,2.4,0.2,k],[3.4,10,-1,1.2,5,1.2,'#5a5a66'],[3.2,15,-1.2,1.6,0.6,1.6,'#3a3a44']]; }
function w37dFishHutGlow(){ return [[2.4,4.2,4.75,2.2,2,0.1,'#ffd27a']]; }
/* small things on the lip: snow tufts and ice shards */
function w37dTuft(){ return [[-1.5,0,-1,3,0.7,2,'#ffffff'],[-0.6,0.7,-0.6,1.4,0.4,1.2,'#f4f9ff']]; }
function w37dShard(){ return [[-0.5,0,-0.5,1,2.2,1,'#bfeaff'],[0.5,0,-0.3,0.8,1.3,0.8,'#eafaff']]; }

/* ---------- models: the far view ---------- */
function w37fGoose(){ const w='#ffffff',g='#b9c6d6',k='#2a2238',o='#ff9a2a'; return [[-3,0,-1,6,2,2,w],[3,1,-0.6,2.4,1,1.2,w],[5,1.2,-0.4,1.2,0.6,0.8,o],[-4.4,0.6,-0.6,1.6,1,1.2,g],[-2,1.6,-4.6,3.2,0.4,3.8,g],[-2,1.6,0.8,3.2,0.4,3.8,g],[3.6,1.7,-0.7,0.4,0.4,0.2,k]]; }
function w37fFloe(R){ const w='#f4f9ff',a='#bfe0f6', s=6+R()*10; return [[-s/2,0,-s*0.35,s,1.2,s*0.7,w],[-s/2+1,1.2,-s*0.3+0.6,s-2,0.6,s*0.6-1.2,'#ffffff'],[-s/2,-0.6,-s*0.35,s,0.6,s*0.7,a]]; }

/* ---------- models: the creatures ---------- */
/* the Belly Flopper: a penguin with somewhere to be */
function w37mPenguin(){ const k='#232a44',w='#ffffff',o='#ff9a2a'; return [[-3,0.8,-2.8,6,6,5.6,k],[-2.4,6.8,-2.2,4.8,1.2,4.4,k],[-2.2,1,2.5,4.4,4.8,0.6,w],[-1.6,5.2,2.6,3.2,1.2,0.5,w],
  ...eye(-2.1,5,2.9,1.7,1.7,0.8,0.9,0.7,0.3),...eye(0.4,5,2.9,1.7,1.7,0.8,0.9,0.2,0.3),[-0.8,4.1,3,1.6,0.9,1.8,o],[-2.6,0,-0.4,2,0.8,2.8,o],[0.6,0,-0.4,2,0.8,2.8,o],
  [-3.8,2.4,-1.4,0.9,3.4,2.4,k],[2.9,2.4,-1.4,0.9,3.4,2.4,k],[-2.4,7.6,2.2,1.4,0.5,0.4,'#ffc928'],[1,7.6,2.2,1.4,0.5,0.4,'#ffc928']]; }
/* the Snowbowler: a snowball with a face, drawn round its middle so that it can roll */
function w37mSnowbowler(){ const w='#ffffff',l='#e8f3ff',d='#cfe2f6'; return [[-3,-3,-3,6,6,6,w],[-2.2,-3.6,-2.2,4.4,7.2,4.4,l],[-3.6,-2.2,-2.2,7.2,4.4,4.4,l],[-2.2,-2.2,-3.6,4.4,4.4,7.2,d],
  ...eye(-2.2,0,3.4,1.8,1.8,0.9,1,0.7,0.3),...eye(0.4,0,3.4,1.8,1.8,0.9,1,0.2,0.3),[-1.4,-1.8,3.5,2.8,0.6,0.3,'#2a2238'],[-0.4,-1.2,3.6,0.8,0.8,1.2,'#ff8a2a'],[-3,1.9,3.3,2,0.5,0.4,'#7a8aa8'],[1,1.9,3.3,2,0.5,0.4,'#7a8aa8']]; }
/* the Thunk: a block of ice with a frown, the size of a wardrobe */
function w37mThunk(){ const c='#bfe4f8',l='#eef9ff',d='#86bde0'; const b=[[-8,0,-5,16,16,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,5,16,1,0.2,d],[-8,0,5,1,16,0.2,l],[7,0,5,1,16,0.2,d],
  [-5,4,5,1,8,0.15,l],[3.5,2,5,0.8,6,0.15,l],[-5.5,8.5,5,3.6,3,0.3,WHITE],[1.9,8.5,5,3.6,3,0.3,WHITE],[-4.4,9,5.3,1.6,1.6,0.15,INK],[2.8,9,5.3,1.6,1.6,0.15,INK],[-6,11.8,5,4.4,1,0.5,d],[1.6,11.8,5,4.4,1,0.5,d],
  [-3.6,4.2,5,7.2,1.2,0.3,'#2a3550'],[-4.2,5.4,5,1,0.8,0.3,'#2a3550'],[3.2,5.4,5,1,0.8,0.3,'#2a3550']];
  for(let x=-7;x<7;x+=3.6) b.push([x,-1.6,-3,2.2,1.6,6,'#ffffff']); for(let x=-6;x<7;x+=4) b.push([x,16,-3,1.6,1,4,'#ffffff']); return b; }
/* the Flurry: a squall with a scowl, bristling with icicles so that nobody stands on it until it is frozen */
function w37mFlurry(){ const c='#9fb0cc',l='#c4d0e2',d='#6f7f9e',i='#bfeaff'; return [[-4,1,-2.5,8,3.4,5,c],[-2.8,4.4,-2,5.6,1.6,4,l],[-1.4,6,-1.4,3,1,2.8,l],[-5,1.6,-1.6,1.2,2,3.2,c],[3.8,1.6,-1.6,1.2,2,3.2,c],[-3.4,0.4,-2,6.8,0.7,4,d],
  ...eye(-2.6,2.2,2.5,2,1.8,1,1,0.8,0.2),...eye(0.6,2.2,2.5,2,1.8,1,1,0.2,0.2),[-2.9,4,2.5,2.4,0.6,0.5,'#5a6a88'],[0.5,4,2.5,2.4,0.6,0.5,'#5a6a88'],[-0.9,1.4,2.5,1.8,0.5,0.2,INK],
  [-2.2,6.4,-0.4,0.8,1.6,0.8,i],[-0.3,7,-0.4,0.8,2,0.8,i],[1.6,6.4,-0.4,0.8,1.6,0.8,i],[-3,-0.8,-0.4,0.8,1.2,0.8,i],[0,-1.2,-0.4,0.8,1.6,0.8,i],[2.4,-0.8,-0.4,0.8,1.2,0.8,i]]; }
function w37mHail(){ return [[-1,-1,-1,2,2,2,'#f2fbff'],[-0.6,-1.3,-0.6,1.2,2.6,1.2,'#cfeaff']]; }
/* the snow puff: a puff of a cloud with frost on its cheeks */
function w37mSnowPuff(){ const w=WHITE,l='#e4f2ff'; return [[-2.5,1,-2.5,5,5,5,w],[-1.8,0.4,-1.8,3.6,6.2,3.6,w],[-3.1,1.8,-1.8,6.2,3.4,3.6,l],[-1.8,1.8,-3.1,3.6,3.4,6.2,w],
  ...eye(-1.9,3,2.5,1.5,1.6,0.8,0.9,0.5,0.3),...eye(0.4,3,2.5,1.5,1.6,0.8,0.9,0.2,0.3),[-2.6,2.4,2.5,1,0.6,0.3,'#9fd8ff'],[1.6,2.4,2.5,1,0.6,0.3,'#9fd8ff'],[-0.5,1.9,2.6,1,0.4,0.2,INK]]; }
/* the snowy owl, for the swooper, and its wings */
function w37mOwl(){ const w='#ffffff',f='#2a2238',y='#ffd23e',g='#dfe6ee'; return [[-2.4,0.6,-2.6,4.8,4.4,5.2,w],[-2.2,5,-2.2,4.4,1,4.4,w],[-2.6,1.6,2.4,5.2,3.2,0.4,g],
  [-1.9,3,2.7,1.6,1.6,0.3,y],[0.3,3,2.7,1.6,1.6,0.3,y],[-1.5,3.4,2.95,0.8,0.8,0.2,f],[0.7,3.4,2.95,0.8,0.8,0.2,f],[-0.4,2.2,2.8,0.8,0.9,0.8,'#5a4a3a'],
  [-1.6,1.2,2.6,0.6,0.4,0.2,f],[0.8,1.6,2.6,0.6,0.4,0.2,f],[-0.4,0.9,2.6,0.6,0.4,0.2,f],[-1.6,0,-0.6,1.2,0.8,1.6,'#5a4a3a'],[0.4,0,-0.6,1.2,0.8,1.6,'#5a4a3a']]; }
function w37mOwlWing(sx){ const w='#ffffff',f='#2a2238'; const b=[[0,-0.5,-2,4.2,1,4,w],[4.2,-0.3,-1.4,2.4,0.7,3,w],[1.4,0.5,-1,0.6,0.12,0.6,f],[3.4,0.4,0,0.6,0.12,0.6,f],[5.4,0.4,-0.6,0.6,0.12,0.6,f]]; return sx>0?b:mirrored(b); }
/* the snow hare, for the copycat: it jumps when you do */
function w37mHare(){ const w='#ffffff',l='#e6eef8',p='#ffb3c7'; return [[-3,0.6,-2.8,6,4.6,5.6,w],[-2.4,5.2,-2,4.8,2.6,4,w],[-2,7.8,-0.6,1.4,3.6,1,l],[0.6,7.8,-0.6,1.4,3.6,1,l],[-1.7,8.4,0.42,0.8,2.6,0.1,p],[0.9,8.4,0.42,0.8,2.6,0.1,p],
  ...eye(-1.9,5.8,2,1.4,1.4,0.7,0.9,0.5,0.2),...eye(0.5,5.8,2,1.4,1.4,0.7,0.9,0.2,0.2),[-0.4,5.4,2.1,0.8,0.5,0.3,p],[-2.6,0,1.2,1.8,0.8,1.8,l],[0.8,0,1.2,1.8,0.8,1.8,l],[-1,1.4,-3.6,2,2,1,w]]; }
/* the snow goose, for a flock: the colour is the band round its neck */
function w37mGoose(c){ const w='#ffffff',g='#d7e0ea',o='#ff9a2a',k=INK; return [[-3.6,1,-2,6.4,2.6,4,w],[2.4,2.4,-1,1.6,3.4,2,w],[3.2,5.4,-1,2.6,1.6,2,w],[5.6,5.6,-0.6,1.6,0.8,1.2,o],[4.4,6.2,1,0.6,0.6,0.2,k],
  [2.4,3.6,-1.1,1.7,0.8,2.2,c],[-4.6,1.8,-1.4,1.4,1.4,2.8,g],[-2.6,3.2,-4.6,4.4,0.6,2.8,g],[-2.6,3.2,1.8,4.4,0.6,2.8,g],[-0.6,0,-0.6,0.6,1,0.6,o],[0.6,0,-0.6,0.6,1,0.6,o]]; }
/* Big Brrr: shaggy, horned, blue in the face; his arms are separate so that he can beat the ground with them */
function w37mBrrr(){ const f='#f4f8ff',s='#d4e2f2',d='#a6bcd8',k='#6f9ad0',m='#2a1f45',t='#ffffff',h='#e8d8b0'; return [
  [-5,1.4,-4,10,8.4,8,f],[-4.4,9.6,-3.4,8.8,3.2,6.8,f],[-3.4,12.6,-2.6,6.8,0.8,5.2,s],[-5.6,2.6,-3,1,5.6,6,s],[4.6,2.6,-3,1,5.6,6,s],
  [-3.4,5.2,3.95,6.8,5,0.4,k],...eye(-2.9,8,4.35,2.1,2,1.1,1.1,0.6,0.4),...eye(0.8,8,4.35,2.1,2,1.1,1.1,0.4,0.4),[-3.3,10.1,4.35,2.7,0.7,0.5,d],[0.6,10.1,4.35,2.7,0.7,0.5,d],
  [-2.2,5.7,4.35,4.4,1.7,0.3,m],[-1.8,6.8,4.6,0.9,0.6,0.2,t],[0.9,6.8,4.6,0.9,0.6,0.2,t],[-1.9,5.7,4.6,0.8,0.7,0.2,t],[1.1,5.7,4.6,0.8,0.7,0.2,t],[-0.6,7.6,4.4,1.2,0.6,0.5,'#4a6ea8'],
  [-4.6,12.4,-0.8,1.6,1.4,1.6,h],[-5.4,13.6,-0.6,1.2,1.6,1.2,h],[-5.8,15,-0.4,0.8,1,0.8,h],[3,12.4,-0.8,1.6,1.4,1.6,h],[4.2,13.6,-0.6,1.2,1.6,1.2,h],[5,15,-0.4,0.8,1,0.8,h],
  [-3.4,1.8,4,6.8,3.2,0.3,s],[-4.8,0,-2.2,3.8,1.6,6.4,s],[1,0,-2.2,3.8,1.6,6.4,s],[-4.6,0.2,4.2,0.8,0.8,0.3,d],[-3.4,0.2,4.2,0.8,0.8,0.3,d],[1.2,0.2,4.2,0.8,0.8,0.3,d],[2.4,0.2,4.2,0.8,0.8,0.3,d],
  [-5,1,3.6,1.6,1.2,0.6,f],[-2,1,3.8,1.6,1,0.5,f],[1.2,1,3.8,1.6,1,0.5,f],[3.6,1,3.6,1.4,1.2,0.6,f]]; }
function w37mBrrrArm(sx){ const f='#f4f8ff',s='#d4e2f2',k='#6f9ad0'; const b=[[0,-6,-1.6,2.8,6.8,3.2,f],[-0.3,-4,-1.8,3.4,2,3.6,s],[-0.2,-8,-1.8,3.2,2.2,3.6,k],[0,-8.6,-1.4,0.8,0.8,0.8,'#ffffff'],[1.6,-8.6,-1.4,0.8,0.8,0.8,'#ffffff']]; return sx>0?b:mirrored(b); }
function w37mBigSnow(){ return scaled(mSnowball(),2.1); }
function w37mRollSnow(){ return scaled(mSnowball(),1.6); }
function w37mBigIcicle(){ const c='#bfeaff',d='#7cc4ee',l='#f2fbff'; return [[-2,0,-2,4,3,4,c],[-1.5,-2.4,-1.5,3,2.4,3,c],[-1,-4.4,-1,2,2,2,d],[-0.5,-5.8,-0.5,1,1.4,1,d],[-1.6,1.2,1.9,0.8,1.6,0.2,l]]; }

/* ---------- bouncy snowdrifts and ice shelves ---------- */
BOUNCE_LOOKS.glacierDrift=function(g,part,c){
  PX(g,c[0],0,0,16,16); for(const q of [[2,3,4],[9,6,3],[5,11,5],[12,1,3]]) PX(g,c[1],q[0],q[1],q[2],1);
  if(part===1){ PX(g,c[2],0,10,16,6); for(let x=0;x<16;x++){ const d=(Math.sin(x*1.7)+1)*1.5|0; PX(g,c[0],x,10,1,d); } PX(g,'#ffffff',0,0,16,2); PX(g,'#ffffff',0,2,3,1); PX(g,'#ffffff',8,2,4,1); }
  else { PX(g,'#ffffff',0,0,16,1); PX(g,c[2],7,7,2,2); } };
SEMI_LOOKS.glacierShelf=function(g,part,R){
  PX(g,'#a8e0ff',0,0,16,16); PX(g,'#ffffff',0,0,16,2); PX(g,'#e4f6ff',0,2,16,1);
  if(part===0){ for(let i=0;i<6;i++) PX(g,'#dff4ff',(R()*14)|0,3+((R()*12)|0),3,1); return; }
  PX(g,'#6fb4e2',0,7,16,1); for(const x of [2,6,11,14]) PX(g,'#d6f0ff',x,3,1,3);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.glacierShelf='#6fb4e2';

/* ---------- the creatures' rules ---------- */
/* The Belly Flopper waddles about its patch, turning at ledges. When it sees the hero ahead on its own level it drops
   to its tummy (a short tell) and toboggans at him until it meets a wall or runs out of slide, then gets up and shakes
   itself off. It can be stomped either way up. */
defEnemy('glacierFlopper',{h:0.95,stomp:true, init(e){ e.vx=-1.2; e.st=0; e.stT=0; e.dir=-1; },
  mesh:()=>G1('w37penguin',w37mPenguin),
  box:e=>[e.y,e.st===2?0.6:0.95],
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; e.dir=e.vx<0?-1:1; walk(e,dt);
      if(e.onGround&&e.stT<=0&&!p.dead&&(p.x-e.x)*e.dir>0.4&&Math.abs(p.x-e.x)<7&&Math.abs(p.y-e.y)<1.2){ e.st=1; e.stT=0.4; } }
    else if(e.st===1){ const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; if(e.stT<=0){ e.st=2; e.stT=2.2; e.vx=e.dir*7.2; if(onScreen(e)){ soundAt(e.x); sfx.glide(); } } }
    else if(e.st===2){ const hit=walk(e,dt); e.vx=sgn(e.vx||e.dir)*Math.max(0,Math.abs(e.vx)-2.2*dt); if(Math.random()<dt*12) dust(e.x-sgn(e.vx)*0.4,e.y,1,-sgn(e.vx),'#ffffff');
      if(hit||e.stT<=0||Math.abs(e.vx)<0.6){ e.st=3; e.stT=0.7; e.vx=0; } }
    else { const v=e.vx; e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=1.2; e.vx=e.dir*1.2; } else e.vx=v; } },
  anim(e,m,dt,time){ const q=m.children[0]; q.rotation.order='ZYX';
    if(e.st===2){ q.rotation.set(0,e.dir*Math.PI/2,-e.dir*Math.PI/2); q.position.set(-e.dir*0.35,0.34,0); }
    else { q.position.set(0,e.st===1?-0.05:0,0); q.rotation.set(0,e.dir*0.6,e.st===1?-e.dir*0.5:Math.sin(time*9+e.x)*0.12); } }});
/* The Snowbowler sits until the hero is on its level and near, then rolls at him, picking up snow as it goes until
   it is half as big again. A wall bursts it. Stomped, it is a puff of powder. */
defEnemy('glacierBowler',{w:0.75,h:0.75,stomp:true, init(e){ e.st=0; e.sz=0.75; e.rot=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), m=vmesh('w37bowler',w37mSnowbowler); m.position.y=3*S8; g.add(m); return g; },
  onKill(e){ puff(e.x,e.y+e.sz*0.5,'#ffffff',8,0.2,0.7); },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.vx=0; walk(e,dt); e.dir=p.x<e.x?-1:1; if(!p.dead&&e.onGround&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-e.y)<1.5&&onScreen(e)){ e.st=1; e.vx=e.dir*1.5; } }
    else { const want=e.dir*4.4; e.vx+=(want-e.vx)*Math.min(1,dt*1.6); const hit=walk(e,dt); e.rot-=e.vx*dt/(e.sz*0.5);
      if(e.onGround&&e.sz<1.15){ e.sz=Math.min(1.15,e.sz+dt*0.16); e.w=e.sz; e.h=e.sz; }
      if(hit){ e.gone=true; burst(e.x,e.y+e.sz*0.5,'#ffffff',12,5,0.16,0.5); if(onScreen(e)){ soundAt(e.x); sfx.shatter(); } } } },
  anim(e,m,dt,time){ const q=m.children[0], k=e.sz/0.75; q.scale.setScalar(k); q.position.y=3*S8*k; q.rotation.z=e.rot; q.rotation.y=e.st===0?e.dir*0.5:0; }});
/* the Thunk: a Clonk in ice. It drops on whoever walks under it and climbs back; its top is safe */
defEnemy('glacierThunk',Object.assign({},ETYPES.clonk,{mesh:()=>G1('w37thunk',w37mThunk)}));
/* the Flurry: hangs over the hero like a Zappy and drops hail; it bristles with icicles, so it cannot be stomped, but
   frozen it is a cloud to stand on */
defEnemy('glacierFlurry',{h:0.75,fly:true, init(e,d){ e.oy=d.y; e.ox=d.x; e.rx=d.rx===undefined?5:d.rx; e.zap=1.5+Math.random(); },
  mesh:()=>G1('w37flurry',w37mFlurry),
  tick(e,dt){ const p=player, tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.x+=clamp(tx-e.x,-1,1)*1.6*dt; e.y=e.oy+Math.sin(e.t*2)*0.15;
    e.zap-=dt; if(e.zap<=0){ e.zap=3; if(onScreen(e)&&!p.dead){ throwAt(e.x,e.y-0.2,0,-3,w37mHail,'w37hail',{g:22,r:0.3,col:'#e6f6ff'}); soundAt(e.x); sfx.snow(); } } },
  anim(e,m,dt,time){ const k=e.zap<0.5?1+Math.sin(time*50)*0.07:1; m.scale.set(k,k,k); m.rotation.y=Math.sin(time*1.5+e.ox)*0.3; if(Math.random()<dt*5) spawnPart(e.x+(Math.random()-0.5)*0.8,e.y,0.2,'#ffffff',0,-1.2,0,0.6,0.06,-1); }});

/* ---------- Big Brrr ---------- */
/* he crouches to belly-slide, away from the near wall if the hero is right under his nose */
function w37BrrrCrouch(e,p,rage){ e.st='crouch'; e.stT=0.75-rage*0.15; e.dir=p.x<e.x?-1:1; if(Math.abs(p.x-e.x)<1.5) e.dir=e.x-e.x0>e.x1-e.x?-1:1; }
/* A yeti the size of a shed. He lobs huge snowballs in high arcs (watch where they come down); crouches, and belly-slides
   the length of his den to the far wall (jump him); then beats the ice with both fists, and icicles fall from the roof
   where the sparkles rise. That leaves him out of breath, and he sits down hard: that is when to stomp him. He cannot
   be stomped at any other time, but snowballs sting him at any time. Once he has been sat on twice he grows cross, and
   after the lobbing he bowls snowballs along the floor as well (two at a time at the last), to be hopped. */
defBoss('brrr','Big Brrr','Big Brrr has had a lovely sit down. The stars he hoarded fall like snow.',{
  init(e,d){ bossInit(e,d); e.w=2.4; e.h=2.9; e.st='stand'; e.stT=1.6; e.spiky=true; e.n=0; e.arm=0; e.beat=0; e.ic0=0; e.icS=3; e.icN=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), b=vmesh('w37brrr',w37mBrrr), al=vmesh('w37brrrArmL',()=>w37mBrrrArm(-1)), ar=vmesh('w37brrrArmR',()=>w37mBrrrArm(1)), k=1.9;
    b.scale.setScalar(k); al.scale.setScalar(k); ar.scale.setScalar(k); const body=new T.Group(); body.add(b,al,ar); al.position.set(-5.2*S8*k,9*S8*k,0); ar.position.set(5.2*S8*k,9*S8*k,0);
    g.add(body); Object.assign(g.userData,{body,al,ar}); return g; },
  box:e=>[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='stand';
    e.spiky=e.st!=='sit'; e.h=e.st==='slide'?1.3:e.st==='sit'?1.9:2.9;
    if(e.st==='stand'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0&&e.onGround){ e.st='lob'; e.stT=1.5+(rage>0.5?0.45:0); e.n=0; sfx.bossRoar(); } }
    else if(e.st==='lob'){ e.vx=0; const want=2+(rage>0.5?1:0), due=Math.floor((1.5+(rage>0.5?0.45:0)-e.stT-0.35)/0.45)+1;
      if(due>e.n&&e.n<want&&!p.dead){ e.n++; e.dir=p.x<e.x?-1:1; const x0=e.x+e.dir*0.6, y0=e.y+3.4, aim=p.x+(e.n-1.5)*1.4, t=1.45;
        throwAt(x0,y0,clamp((aim-x0)/t,-9,9),15,w37mBigSnow,'w37bigsnow',{g:24,r:0.6,col:'#ffffff'}); soundAt(e.x); sfx.snow(); }
      if(e.stT<=0){ if(e.hp<=9){ e.st='bowl'; e.stT=1.35; e.n=0; } else w37BrrrCrouch(e,p,rage); } }
    else if(e.st==='bowl'){ e.vx=0; const want=e.hp<=3?2:1, due=Math.floor((1.35-e.stT)/0.6);
      if(due>e.n&&e.n<want&&!p.dead){ e.n++; e.dir=p.x<e.x?-1:1; throwAt(e.x+e.dir*1.5,e.y+0.55,e.dir*7.5,0,w37mRollSnow,'w37rollsnow',{g:0,r:0.5,flat:true,life:5,col:'#ffffff'}); soundAt(e.x); sfx.glide(); }
      if(e.stT<=0) w37BrrrCrouch(e,p,rage); }
    else if(e.st==='crouch'){ e.vx=0; if(e.stT<=0){ e.st='slide'; e.vx=e.dir*(9.5+rage*2); soundAt(e.x); sfx.glide(); } }
    else if(e.st==='slide'){ e.vx=e.dir*(9.5+rage*2); if(Math.random()<dt*30) dust(e.x-e.dir*1,e.y,1,-e.dir,'#ffffff'); }
    else if(e.st==='pound'){ e.vx=0; const due=Math.floor((1.3-e.stT)/0.32);
      if(due>e.beat&&e.beat<4){ e.beat++; shake(0.25); sfx.thud(); dust(e.x-1.2,e.y,2,-1,'#ffffff'); dust(e.x+1.2,e.y,2,1,'#ffffff'); }
      for(let i=0;i<e.icN;i++){ const c=e.ic0+i*e.icS; if(Math.random()<dt*14) spawnPart(c+(Math.random()-0.5)*0.9,2.1,0.2,'#bfeaff',0,1.5+Math.random()*2.5,0,0.4,0.1,0,true); }
      if(e.stT<=0){ for(let i=0;i<e.icN;i++) throwAt(e.ic0+i*e.icS,13.6+(i%2)*0.8,0,-3,w37mBigIcicle,'w37bigice',{g:30,r:0.45,col:'#dcf6ff'}); sfx.shatter(); e.st='wait'; e.stT=1.1; } }
    else if(e.st==='wait'){ e.vx=0; if(e.stT<=0){ e.st='sit'; e.stT=2.9-rage*0.8; e.vy=4; e.onGround=false; } }
    else if(e.st==='sit'){ e.vx=0; if(e.stT<=0){ e.st='stand'; e.stT=0.9-rage*0.3; } }
    else if(e.st==='rise'){ e.vx=0; if(e.stT<=0){ const mid=(e.x0+e.x1)/2; e.st='leap'; e.vy=13; e.vx=clamp((mid-e.x)/1.3,-8,8); e.onGround=false; sfx.bossRoar(); } }
    const thud=bossMove(e,dt);
    if(e.st==='slide'&&e.wall){ e.vx=0; shake(0.35); sfx.thud(); e.st='pound'; e.stT=1.3; e.beat=0;
      /* the icicles: one over the hero, the rest spread over the den three tiles apart */
      const span=e.x1-e.x0+2, n=Math.max(4,Math.floor(span/3.4)), off=((p.x-(e.x0-1))%3.4+3.4)%3.4; e.icS=3.4; e.icN=n; e.ic0=e.x0-1+off; if(e.ic0<e.x0-0.8) e.ic0+=3.4; if(e.ic0+(n-1)*3.4>e.x1+0.8) e.icN=n-1; }
    if(e.st==='leap'&&e.onGround&&e.vy<=0&&!thud&&e.stT<-0.2){ e.st='stand'; e.stT=0.8; }
    if(e.st==='leap'&&thud){ e.st='stand'; e.stT=0.8-rage*0.2; } },
  hurt(e){ if(e.st==='sit'&&e.inv>1){ e.st='rise'; e.stT=0.45; } },
  anim(e,m,dt,time){ const u=m.userData, b=u.body, sq=e.st==='slide'?0.46:e.st==='sit'?0.66:e.st==='crouch'?0.84:1;
    b.scale.set(1/Math.sqrt(sq),sq,1); b.rotation.y=e.dir*0.45;
    let la=0, ra=0;
    if(e.st==='lob'){ const k=Math.sin(time*9); la=-2.4+k*0.4; ra=-2.4-k*0.4; }
    else if(e.st==='bowl'){ const k=Math.sin(time*Math.PI/0.6); la=-1.4*k; ra=la; b.rotation.z=-e.dir*0.12*Math.abs(k); }
    else if(e.st==='pound'){ const k=Math.abs(Math.sin(time*Math.PI/0.32)); la=-2.6*k; ra=-2.6*k; }
    else if(e.st==='slide'){ la=e.dir>0?-1.6:1.6; ra=la; b.rotation.z=-e.dir*0.25; }
    else if(e.st==='sit'){ la=0.5+Math.sin(time*5)*0.15; ra=-la; bossStars(e,time); if(Math.random()<dt*4) puff(e.x+e.dir*0.8,e.y+1.6,'#ffffff',1,0.2,1.4); }
    else if(e.st==='crouch'){ la=-0.9; ra=0.9; b.rotation.z=Math.sin(time*40)*0.03; }
    else { la=Math.sin(time*3)*0.15; ra=-la; }
    if(e.st!=='slide'&&e.st!=='crouch'&&e.st!=='bowl') b.rotation.z=0;
    u.al.rotation.z=-la; u.ar.rotation.z=ra; bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.glacier={ music:'glacier', air:'wind',
  sky:['#3a8ae4','#a6d6ff','#eef9ff'], skyMid:0.52, glowCol:0xfff6dc, sunGlow:0.8, cloud:0.32, cloudCol:'#ffffff', cloudShade:'#c9def4', cloudY:0.7,
  fog:0xe4f0fc, fogNear:20, fogFar:160,
  hemiSky:0xeef6ff, hemiGround:0xa9c2e0, hemiI:0.6, sunI:0.66, sunCol:0xfff6e6, sunDir:[-0.4,0.74,0.52],
  top:'#f6faff', topS:['#e8f1fb','#ffffff','#dde9f6','#eef5fd'], dirt:'#7fa3c6', dirtS:['#6d92b8','#8fb2d4','#5f84ab'], cap:'#ffffff', capL:'#ffffff', capD:'#b7cfe8',
  brick:['#86b8e4','#4f7fb4','#c4e2fb'], hard:['#c4d9ee','#f2f8ff','#8aa5c4'], pipe:['#d8434e','#ffb3ae','#9a2a36','#4a1420'],
  semi:'glacierShelf', plat:['#e4f5ff','#a8d4f0'], dust:'#ffffff', back:-6, fringe:['#ffffff','#eef6ff','#e2eefa','#ffffff'],
  liquid:{kind:'water',a:'#18324f',b:'#cdeeff',op:0.88,far:70,mirror:0.55,glint:'#e8f8ff',flow:0.4}, pool:{kind:'water',a:'#2a5a86',b:'#dff6ff',op:0.7},
  bounce:{kind:'glacierDrift',cols:['#f4f9ff','#ffffff','#b8d2ec']}, bounceCol:'#ffffff', geyser:['#bfe8ff','#ffffff'], crack:['#a9c6e0','#d8eaf8','#6f8fb0'],
  cart:['#d8384a','#ffd23e','#3a3a44'], rail:['#8a96a8','#5e4436'], heapCol:'#f4f9ff', kiteCols:['#e8384f','#3f8fe6','#ffb020','#2fc28a','#9b5de5'],
  disc:['#fff3b0','#ffffff','#e0a830'], bloom:0.6, hi:0.05, rays:0.28, sat:1.08, con:1.06, grade:{shadow:[0.94,0.98,1.1],high:[1.03,1.01,0.98]},
  skins:{puff:w37mSnowPuff, swoop:w37mOwl, swoopWL:()=>w37mOwlWing(-1), swoopWR:()=>w37mOwlWing(1), copycat:w37mHare, kite:w37mGoose},
  looks:[null,
    /* 2: snowing hard under a white sky */
    {sky:['#8a9fbe','#c6d3e4','#eef2f7'],fog:0xdde5ee,fogNear:12,fogFar:110,cloud:0.9,cloudCol:'#eef2f8',cloudShade:'#a9b7ca',cloudY:0.6,sunI:0.42,hemiI:0.86,sunGlow:0.25,rays:0.1,disc:null,grade:{shadow:[0.96,0.98,1.06],high:[1.02,1.02,1.0]}},
    /* 3: a low gold sun on the falls */
    {sky:['#4a7fd0','#f4c79e','#ffe6b8'],skyMid:0.46,fog:0xf2dcc8,sunCol:0xffd8a8,sunDir:[-0.72,0.36,0.5],glowCol:0xffb070,sunGlow:1,hemiSky:0xfff0e0,hemiGround:0xd8c2c8,disc:['#ffb84d','#ffe08a','#c0601a'],cloud:0.4,cloudCol:'#fff0dc',cloudShade:'#e8a88a',rays:0.55,
      liquid:{kind:'water',a:'#24406a',b:'#ffe0c0',op:0.86,far:70,mirror:0.6,glint:'#fff0d8',flow:0.4},grade:{shadow:[0.96,0.95,1.08],high:[1.08,1.01,0.92]}},
    /* 4: blue dusk; the lamps come on */
    {sky:['#1b2a66','#4a68ae','#b4a2d6'],fog:0x6a78ac,fogNear:16,fogFar:130,hemiSky:0xbcd0ff,hemiGround:0x55649a,hemiI:0.56,sunI:0.36,sunCol:0xb4c6ff,sunDir:[-0.5,0.55,0.5],glowCol:0xc8b0ff,sunGlow:0.5,
      disc:['#f4f6ff','#ffffff','#b8bfe0'],cloud:0.3,cloudCol:'#a99ad0',cloudShade:'#5a5a98',rays:0.15,lit:true,
      liquid:{kind:'water',a:'#121f45',b:'#c8c8ff',op:0.9,far:70,mirror:0.6,glint:'#e0e0ff',flow:0.4},grade:{shadow:[0.9,0.94,1.14],high:[1.02,1.0,1.04]}},
    /* 5: night, and the aurora over the yeti's den */
    {sky:['#050d26','#0f2a50','#235068'],skyMid:0.5,band:'#5affb8',stars:0,fog:0x16294a,fogNear:16,fogFar:120,hemiSky:0x9cb8ff,hemiGround:0x2a3a66,hemiI:0.55,sunI:0.32,sunCol:0xa8e0ff,sunDir:[-0.4,0.6,0.5],
      glowCol:0x7affc8,sunGlow:0.4,disc:['#eef8ff','#ffffff','#a8c0d8'],cloud:0,rays:0.1,lit:true,night:true,bloom:1,
      liquid:{kind:'water',a:'#0a1630',b:'#8affd0',op:0.9,far:70,mirror:0.65,glint:'#aaffe0',flow:0.4},grade:{shadow:[0.88,0.98,1.14],high:[1.0,1.04,1.04]}}],
  /* the far view: a range of white mountains, cliffs of blue glacier with frozen falls down them, icebergs and floes in
     the black water, pines on the far shore, geese going over, and snow in the air (a blizzard where a level says so) */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, night=!!TH.night, ly=L.liquidY;
    /* the mountains, a long way back */
    for(let x=-90;x<W+90;x+=36+R()*34){ const z=-100-R()*30, w=44+R()*40, h=24+R()*18, n=10;
      for(let k=0;k<n;k++){ const ww=w*Math.pow(1-k/n,1.15), y=k*h/n-4, snow=k>=n-5;
        far.push([x-ww/2,y,z-3,ww,h/n,6,snow?(k%2?'#ffffff':'#eef5ff'):(k%2?'#8ea8cc':'#819dc4')],[x,y,z+3,ww/2,h/n,0.3,snow?'#d4e2f4':'#6f8ab2']); } }
    /* glacier cliffs in the middle distance, some with a frozen fall down the face */
    for(let x=-50;x<W+50;x+=26+R()*30){ const z=-46-R()*16, w=12+R()*16, h=10+R()*12;
      far.push([x-w/2,-4,z-4,w,h+4,8,'#a9cbe8'],[x-w/2-1,h-1,z-4.6,w+2,1.6,9.2,'#ffffff'],[x-w/2+w*0.6,-4,z+4,w*0.4,h+4,0.3,'#8bb3d8']);
      for(let k=0;k<3;k++) far.push([x-w/2+R()*w,0,z+4.05,0.5+R()*0.8,h*(0.4+R()*0.5),0.2,'#d4ecff']);
      if(R()<0.45){ const fx=x-w/4+R()*w*0.3; far.push([fx-1.6,-2,z+4.2,3.2,h+1,0.8,'#dff6ff'],[fx-1,-2,z+5,2,h+0.4,0.4,'#ffffff'],[fx-2.6,-2,z+4.6,5.2,1.6,2,'#eaf8ff']);
        if(lit) S.glowFar.push([fx-0.6,0,z+5.5,1.2,h,0.1,night?'#7affd0':'#c8d8ff']); } }
    /* icebergs on the black water */
    for(let x=-30;x<W+30;x+=22+R()*30){ const z=-30-R()*18, w=3+R()*5, h=2+R()*4;
      pyramid(far,x,ly-1,z,w,3,'#cfe6f8'); far.push([x-w*0.35,ly-1,z-w*0.25,w*0.7,h,w*0.5,'#e2f0fb'],[x-w*0.2,ly-1+h,z-w*0.15,w*0.4,h*0.4,w*0.3,'#f4f9ff'],[x-w*0.36,ly-1.2,z+w*0.25,w*0.72,h*0.8,0.2,'#8fc0e6']); }
    /* the near far shore: snow banks and bowed pines, where the water can show them twice */
    for(let x=-20;x<W+20;x+=10+R()*12){ const z=-9-R()*7;
      if(R()<0.75) put(S.flora,scaled(w37dPine(R),1.5),x*8,(ly+0.2)*8,z*8,0.2);
      else if(lit&&R()<0.6){ put(S.near,scaled(w37dFishHut(),1.2),x*8,(ly+0.2)*8,z*8); put(S.glow,scaled(w37dFishHutGlow(),1.2),x*8,(ly+0.2)*8,z*8); lamps.push({x,y:ly+0.9,z:z+0.8,col:0xffc070,power:1.2,reach:6}); }
      else put(S.near,scaled(w37dIceSpire(R),1.4),x*8,(ly+0.2)*8,z*8);
      far.push([x-5,ly-1.5,z-3,10,1.8,6,'#f4f9ff'],[x-4,ly+0.3,z-2,8,0.5,4,'#ffffff']); }
    if(TH.cloud) for(let x=-50;x<W+50;x+=14+R()*14) S.addCloud(x,10+R()*8,-38-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    if(TH.disc) skyDisc(TH.disc,null,night?15:14.5);
    /* floes drifting past, out on the water */
    for(let i=0;i<Math.ceil(W/40);i++){ const m=new T.Mesh(geo('w37floe'+i%4,()=>w37fFloe(rng(70+i%4))),MAT.vox), x0=R()*W, z=-5.5-R()*4, sp=(R()<0.5?-1:1)*(0.15+R()*0.25);
      m.scale.setScalar(S8); m.position.set(x0,ly+0.05,z); world.add(m);
      critters.push({tick(dt,time){ let x=x0+time*sp; x=((x+30)%(W+60)+(W+60))%(W+60)-30; m.position.x=x; m.position.y=ly+0.05+Math.sin(time*1.3+x0)*0.05; m.rotation.y=Math.sin(time*0.2+x0)*0.2; }}); }
    /* snow geese in a V, going over now and then */
    if(!night) for(let f=0;f<Math.max(1,Math.round(W/120));f++){ const g=new T.Group(), y0=9+R()*4, z=-20-R()*14, sp=2.4+R()*1.2, ph=R()*60, wings=[];
      for(let i=0;i<5;i++){ const m=new T.Mesh(geo('w37goose',w37fGoose),MAT.vox); m.scale.setScalar(S8*1.2); const k=i===0?0:Math.ceil(i/2); m.position.set(-k*1.2,(i%2?-1:1)*0*0+k*0.15,(i%2?-1:1)*k*0.9); g.add(m); wings.push(m); }
      g.position.set(0,y0,z); world.add(g);
      critters.push({tick(dt,time){ const span=W+80; g.position.x=((time*sp+ph*sp)%span)-40; g.position.y=y0+Math.sin(time*0.8+ph)*0.6; for(let i=0;i<wings.length;i++) wings[i].position.y=Math.ceil(i/2)*0.15+Math.sin(time*7+i)*0.08; }}); }
    /* the air: snow, falling slowly or driven by a blizzard; diamond dust that glints */
    if(L.blizzard){ S.addWeather('snow',{n:420,vel:[-7,-2.2,0],sway:[0.4,0.2,1.4],size:[0.12,0.1]}); S.addWeather('snow',{n:40,z:6,vel:[-9,-2,0],size:[0.3,0.22],box:[46,18,4]}); }
    else { S.addWeather('snow',{n:night?160:200}); S.addWeather('snow',{n:14,z:6,size:[0.26,0.22],box:[46,18,4]}); }
    S.addMotes(night?'#aaffe0':'#ffffff',night?50:30,0.07,0.15,true);
    if(!night&&!L.blizzard) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,lit?'#c8d0ff':'#fff6dc',-0.38);
  },
  /* on the snow: bowed pines, snowmen, ice spires, igloos and fishing huts at a distance, drifts and stones; tufts and
     shards along the lip */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(r<0.11&&D.free(7)&&D.open) put(S.flora,w37dPine(R),D.jx(),y,D.zb(2.8,5.2),0.2);
    else if(r<0.13&&D.free(4)&&D.open) put(S.near,w37dSnowman(R),D.jx(),y,D.zb(1.6,4));
    else if(r<0.19&&D.free(3)&&D.open) put(S.near,w37dIceSpire(R),D.jx(),y,D.zb(1.5,4.6));
    else if(r<0.205&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(4.2,5); put(S.near,w37dIgloo(),x,y,z); if(lit){ S.glow.push([x-2.2,y+0.2,z+16.1,4.4,4.4,0.12,'#ffc870']); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+2.2,col:0xffb060,power:1.4,reach:6}); } }
    else if(r<0.215&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(3.6,4.8); put(S.near,w37dFishHut(),x,y,z); if(lit){ put(S.glow,w37dFishHutGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.8,col:0xffc070,power:1.2,reach:6}); } }
    else if(r<0.23&&D.free(2)) put(S.near,w37dSled(),D.jx(),y,D.zb(1.4,3.4));
    else if(r<0.36) put(S.near,w37dDrift(),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.44) put(S.near,w37dStone(pick(R,['#8a9ab0','#a4b2c6','#76869e'])),D.jx(),y,D.zb(1.3,5));
    const f=R();
    if(f<0.16) put(S.near,w37dTuft(),D.jx(),y,D.zf());
    else if(f<0.22) put(S.near,w37dShard(),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 37-1: Skate Lake. Clear morning on the frozen lake. The ice runs right to the edge of every hole, so each slide ends
   in a jump: a first hole with a drop over it, a chain of floes that sink under you, a Flurry hanging over the snow
   (frozen, it is a step up to the second drop), a long rink with Belly Floppers coming the other way, and a pipe down
   through a fishing hole to an ice cellar, where a climb between two walls of ice leads to the third. */
function w37l1(){
  const B=LevelBuilder(250,'glacier');
  B.room(0,221).room(226,249,0,15,true);
  B.ground(0,30).ground(35,58).ground(64,80).ground(97,152).ground(158,178).ground(187,221);
  B.coins(5,3,3).row(9,5,'?M?');
  B.sign(14,'Glacier ice! You slide a long way. Jump from the very end.');
  B.ice(16,30).coins(18,3,4).enemy('glacierFlopper',27);
  /* the first hole, and the drop over it */
  B.ice(35,58).arc(30,4,6).row(40,5,'B?B?B').enemy('glacierFlopper',47).enemy('glacierFlopper',54).arc(58,5,7).drop(61,7);
  /* for Blorp: a lone pillar of ice */
  B.row(67,5,'?H?').fill(68,6,68,13,HARD).coinCol(68,14,2).enemy('glacierBowler',76);
  /* floes over the open water: each sinks when stood on */
  B.sign(79,'Floes sink when you land on them. Keep moving!');
  B.fall(84,3,2).fall(88,4,2).fall(92,3,2).coins(84,6,2).coins(88,7,2).coins(92,6,2);
  /* for Pip: coins far out over the water, below the floes */
  B.coins(83,10,12);
  /* the frostberry, and a Flurry to try it on */
  B.row(100,5,'?N?');
  B.sign(105,'A Flurry cannot be stomped. Freeze it, and it is a step!');
  B.enemy('glacierFlurry',112,5,{rx:0}).drop(112,11,'frost');
  /* for Pogo: a shelf seven up */
  B.row(119,8,'HH').coins(119,9,2);
  B.enemy('glacierFlopper',124);
  B.checkpoint(128);
  B.row(131,5,'?M?');
  /* the long rink: Floppers coming at you, a snowdrift to clear them, and a hole at the end */
  B.ice(135,152).enemy('glacierFlopper',143).enemy('glacierFlopper',150).row(139,2,'J').coinCol(139,6,4);
  B.ice(158,178).arc(152,5,7).enemy('glacierBowler',170);
  /* for Tumble: a hut of ice too low to walk into */
  B.fill(164,3,168,4,HARD).coins(164,2,5);
  /* for Zig: an island nine tiles out, with a life */
  B.ground(181,182).row(181,5,'I').coins(181,3,2);
  B.ice(187,194).enemy('glacierFlopper',192).enemy('swoop',190,9,{span:8});
  B.warp(195,2,'in').warp(199,3,'out',true);
  B.goal(203);
  /* the ice cellar: two walls of ice to kick between, and the third drop at the top */
  B.fill(222,2,225,15,GROUND).ground(226,249).fill(226,2,226,15,HARD).fill(249,2,249,15,HARD);
  B.warp(228,2,'in',true).coinBox(232,3,235,4);
  B.sign(237,'Kick off one wall to the other to climb!');
  B.fill(239,5,239,11,ICE).fill(243,2,243,13,ICE).row(240,12,'===').drop(240,13).coins(244,3,3).row(245,5,'?L?').warp(246,2,'out');
  return B.L;
}
/* 37-2: Whiteout Ridge. A blizzard along the ridge, under a white sky. Into the teeth of the gale first, where every
   jump falls short and a Flurry rides the wind after you; then under a glacier's overhang where Thunks wait to drop;
   then the gale swings round to your back over a long run of sinking floes, too fast to stop on. A snowdrift throws
   you to a shelf for the second drop, and the third is in a hollow under the snow crust of the last ridge. */
function w37l2(){
  const B=LevelBuilder(240,'glacier');
  B.set('blizzard',1);
  B.ground(0,32).ground(37,60).ground(65,72,4).ground(77,112).ground(140,154).ground(155,170,4).ground(171,175).ground(176,194,7).ground(195,239);
  B.coins(5,3,3).row(9,5,'?N?');
  B.sign(13,'A blizzard! The wind pushes you, and hardest in the air.');
  B.wind(16,2,72,15,-9,0);
  B.row(20,5,'B?B').enemy('glacierFlopper',26).arc(31,4,7);
  /* into the wind: a Flurry riding after you, and the first drop on a block of ice */
  B.row(43,5,'?B?').enemy('glacierFlurry',50,8,{rx:5}).row(53,5,'HHH').drop(54,6).enemy('glacierBowler',58);
  B.ice(65,72,3).coins(66,5,6);
  /* the overhang, and the Thunks under it */
  B.sign(78,'A Thunk drops when you pass under. Its top is safe.');
  B.fill(83,9,101,15,ICE).enemy('glacierThunk',86,6).enemy('glacierThunk',93,6).enemy('glacierThunk',99.5,6).enemy('icicle',89,8).enemy('icicle',96,8).coins(85,2,15);
  /* for Pogo: a shelf seven up, past the overhang */
  B.row(105,8,'HH').coins(105,9,2);
  B.checkpoint(104);
  B.row(108,5,'?M?');
  /* the gale at your back, and floes that sink */
  B.sign(111,'Now the wind is behind you. Floes sink, so do not stop!');
  B.wind(113,2,139,15,10,0);
  B.fall(116,3,2).fall(122,4,2).fall(128,3,2).fall(134,4,2).coins(117,6,2).coins(123,7,2).coins(129,6,2).coins(135,7,2);
  /* a snowdrift throws you up to a shelf: the second drop */
  B.sign(142,'Land on the snowdrift holding {jump} for a big bounce.');
  B.bounce(146,147,1).row(149,10,'====').drop(150,11).coins(151,11,2).enemy('glacierFlopper',152);
  /* for Rocko: coins in a trench of icicles */
  B.clear(160,2,163,3).spikes(160,163,2).coins(160,3,4).enemy('glacierFlopper',167,4);
  B.enemy('swoop',178,11,{span:8});
  /* the last ridge: pound through the crack in its crust into a hollow, and out up a shelf */
  B.clear(179,2,190,5).cracked(184,6,185,6).row(184,3,'==').drop(188,2).coins(180,2,4).row(181,5,'I');
  B.enemy('glacierBowler',190,7);
  /* for Tumble: a tunnel too low to walk through */
  B.fill(200,3,205,4,HARD).coins(200,2,6);
  B.row(208,5,'?B?').enemy('glacierFlopper',212);
  B.goal(218);
  return B.L;
}
/* 37-3: The Crevasse. A low gold sun slanting down a split in the glacier, and the only way is up: five shelves, there
   and back, joined by chimneys of clear ice to kick up between. Thunks and icicles hang under every shelf, Floppers
   slide along them, a Flurry over the second shelf is a step to the second drop once frozen, a cracked floor drops
   into a pocket in the ice with the third, and the flag waits on the rim. */
function w37l3(){
  const B=LevelBuilder(64,'glacier',62);
  B.fill(0,0,1,61,HARD).fill(62,0,63,61,HARD);
  B.ground(2,61);
  /* the shelves and the chimneys between them */
  B.fill(59,2,61,13,ICE).fill(55,6,55,13,ICE).fill(2,13,55,13,GROUND);
  B.fill(6,18,6,25,ICE).fill(6,25,61,25,GROUND);
  B.fill(57,30,57,37,ICE).fill(2,37,57,37,GROUND);
  B.fill(6,42,6,49,ICE).fill(6,49,61,49,GROUND);
  /* the floor of the crevasse, heading right */
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',18).ice(20,40).enemy('glacierFlopper',34).row(26,6,'B?B').enemy('glacierBowler',46);
  B.enemy('icicle',30,12).enemy('icicle',38,12);
  B.sign(50,'A chimney! Jump from wall to wall to climb it.');
  B.coinCol(57,5,8);
  /* the first shelf, heading left: Thunks under the shelf above, and the Flurry */
  B.enemy('glacierThunk',48,19).enemy('glacierFlopper',36,14).enemy('glacierThunk',22,19).enemy('icicle',30,24).enemy('icicle',15,24);
  B.enemy('glacierFlurry',30,17,{rx:0}).drop(30,22,'frost');
  /* a pocket in the ice under the second shelf: pound in from above */
  B.fill(40,22,48,25,ICE).clear(41,23,47,24).cracked(43,25,44,25).drop(46,23).coins(41,23,2);
  B.checkpoint(12,14).row(15,17,'?M?');
  B.sign(9,'Another chimney. Up you go!',14);
  /* the second shelf, heading right: a hole in the floor, a gap to leap, the plain drop */
  B.row(14,29,'?B?').enemy('glacierBowler',22,26).enemy('glacierFlopper',34,26).ice(26,40,25).arc(46,27,5).drop(52,29);
  B.enemy('glacierThunk',27,31).enemy('icicle',44,36);
  /* for Pogo: a shelf seven up */
  B.row(38,32,'HH').coins(38,33,2);
  /* the third shelf, heading left: ice, owls and a Flurry */
  B.ice(10,52,37).enemy('glacierFlopper',48,38).enemy('glacierFlopper',30,38).enemy('swoop',22,45,{span:8});
  B.row(40,41,'B?B').enemy('glacierFlurry',16,42,{rx:4});
  /* for Tumble: a tunnel too low to walk through */
  B.fill(24,39,28,40,HARD).coins(24,38,5);
  /* the rim; for Blorp, a column of ice hung from nothing */
  B.enemy('glacierBowler',22,50).coins(9,51,4).fill(14,53,14,59,ICE).coins(14,60,1);
  B.goal(30,50);
  return B.L;
}
/* 37-4: Floe Channel. Blue dusk over the open channels, and the lamps of the fishing huts coming on. Most of the way is
   floes on water too cold to swim: big ones that drift to and fro, small ones that sink under you, a goose flock to
   bounce across the widest channel, a hole in the ice to swim through, and a hot spring on a rock that throws you up
   to the high berg (the second drop rides at its crest). A pipe on the far shore leads under the berg, where another
   spring lifts you to the third. */
function w37l4(){
  const B=LevelBuilder(258,'glacier');
  B.room(0,225).room(230,257,0,15,true);
  B.ground(0,24).ground(45,62).ground(79,100,4).ground(125,160,5).ground(166,167).ground(172,190,6).ground(191,225);
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',18);
  B.sign(21,'Big floes drift. Little ones sink. Neither will wait for you!');
  /* the first channel: drifting floes and a sinking one between */
  B.plat(26,2,3,'x',3,1.3).fall(34,3,2).plat(38,2,3,'x',3,1.3,1.6).coins(35,6,2);
  B.ice(45,62).row(50,5,'?B?').enemy('glacierBowler',58);
  /* the second channel: three small floes, the first drop over the middle one */
  B.fall(66,3,2).fall(70,4,2).fall(74,3,2).drop(70,8).enemy('snapper',68,2,{rise:3});
  /* the first berg */
  B.ice(79,100,3).enemy('glacierFlopper',86,4).enemy('glacierFlopper',95,4).row(89,7,'B?B');
  /* for Pogo: a shelf seven up */
  B.row(97,10,'HH').coins(97,11,2);
  /* the widest channel: geese fly over it, and one floe drifts in the middle */
  B.sign(99,'Snow geese! Bounce from goose to goose.',4);
  B.flock(101,124,6,1.5,-1,0.5).plat(110,2,3,'x',2,1).coins(104,9,3).coins(116,9,3);
  /* for Pip: coins far out over the channel */
  B.coins(105,12,14);
  B.checkpoint(128,5);
  B.row(131,8,'?M?');
  /* the hole in the ice: swim under; for Splosh, coins at the bottom */
  B.sign(137,'A hole in the ice. Swim through, and jump out!',5);
  B.clear(140,1,151,4).water(140,1,151,4).coins(142,1,8).enemy('puffer',146,3,{rx:3}).row(154,8,'B?B').enemy('glacierFlopper',157,5);
  /* the hot spring on a rock, up to the high berg; the second drop rides at its crest */
  B.sign(163,'A hot spring! Ride it up, then jump off.',5);
  B.geyser(166,2,8,4.2).drop(166,12).coinCol(167,6,4);
  B.ice(172,190,5).enemy('glacierFlopper',180,6).enemy('glacierFlurry',184,10,{rx:4});
  /* the far shore */
  B.enemy('swoop',192,10,{span:8}).row(193,5,'?B?');
  B.warp(196,2,'deep').warp(200,3,'up',true);
  B.goal(205);
  /* under the berg: a hot spring up to the third drop */
  B.fill(226,2,229,15,GROUND).ground(230,257).fill(230,2,230,15,HARD).fill(257,2,257,15,HARD);
  B.warp(232,2,'deep',true).coinBox(236,3,239,4).geyser(242,2,8,3.6).row(244,10,'====').drop(246,11).coins(244,11,2).row(250,5,'?L?').warp(254,2,'up');
  return B.L;
}
/* 37-5: Brrr's Den, under the aurora. The last crossing at night: a rink that ends at the water, a Flurry over a gap
   that is a step to the second drop once frozen, floes and drifting ice, the Thunks' hall under the glacier, and a
   snow cave whose door is locked: its key hangs over a snowdrift, and the third drop is inside. Then a pipe down into
   the yeti's den, with a floor of ice. */
function w37l5(){
  const B=LevelBuilder(187,'glacier');
  B.room(0,148).room(153,186);
  B.ground(0,32).ground(37,60).ground(66,80).ground(96,148);
  B.coins(5,3,3).row(9,5,'?N?').enemy('glacierFlopper',17).row(21,7,'HHH').enemy('icicle',22,6);
  /* the rink, and the first drop over the hole at its end */
  B.ice(24,32).enemy('glacierFlopper',30).arc(32,4,6).ice(37,60).row(42,5,'B?B?B').enemy('glacierFlopper',50).enemy('glacierBowler',57).arc(59,5,8).drop(63,8);
  /* a Flurry over the drifting floe: frozen, it is a step up to the second drop */
  B.enemy('glacierFlurry',73,5,{rx:3}).row(68,5,'?N?');
  B.plat(82,2,3,'x',4,1.3).fall(90,3,2).enemy('glacierFlurry',86,5,{rx:0}).drop(86,11,'frost');
  /* for Pip: coins far out over the water */
  B.coins(81,10,12);
  B.checkpoint(99);
  B.row(102,5,'?M?');
  /* the Thunks' hall */
  B.fill(108,9,124,15,ICE).enemy('glacierThunk',111,6).enemy('glacierThunk',117,6).enemy('glacierThunk',122.5,6).enemy('icicle',114,8).enemy('icicle',120,8).coins(110,2,14);
  /* the snow cave, locked; the key hangs over a snowdrift */
  B.fill(127,2,133,6,GROUND).clear(128,2,132,4).locks(127,2,127,4).drop(131,2).coins(129,2,2).row(130,4,'I');
  B.bounce(136,137,1).key(136,11).coins(136,8,2);
  /* for Blorp: a lone column of ice */
  B.fill(141,6,141,13,ICE).coins(141,14,1);
  B.sign(138,'Big Brrr! Jump him when he slides. When he sits down puffed, stomp him!');
  B.row(143,5,'?N?');
  B.warp(146,2,'w37den');
  /* the den */
  B.fill(149,2,152,15,GROUND).ground(153,186).fill(153,2,154,15,HARD).fill(185,2,186,15,HARD).ice(155,184);
  B.warp(155,2,'w37den',true);
  B.boss(178,158.3,183.7,15,'brrr');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the ice palace: towers of clear ice round a great hall, each topped with a crystal in one of the aurora's colours */
function w37mpPalace(){ const a='#d8f0ff',l='#f4fbff',d='#9ccbec',s='#ffffff', b=[[-12,0,-12,24,1.6,24,s],[-10,1.6,-10,20,1,20,d]];
  b.push([-7,2.6,-6,14,10,12,a],[-7.6,12.6,-6.6,15.2,1,13.2,l],[-5,13.6,-4,10,6,8,a],[-5.4,19.6,-4.4,10.8,0.8,8.8,l],[-2,20.4,-1.6,4,6,3.2,a],[-1.4,26.4,-1,2.8,3,2,l],[-0.6,29.4,-0.4,1.2,3,0.8,d]);
  b.push([-2,2.6,6,4,6,0.4,'#6aa8d8'],[-1.2,8.6,6,2.4,1.4,0.4,'#6aa8d8']);
  for(const [x,z,h] of [[-10,-9,17],[7,-9,17],[-10,6,13],[7,6,13]]){ b.push([x,2.6,z,3,h,3,l],[x-0.4,2.6+h,z-0.4,3.8,1,3.8,a],[x+0.4,3.6+h,z+0.4,2.2,3,2.2,l],[x+0.9,6.6+h,z+0.9,1.2,2,1.2,d]); }
  return b; }
function w37mpPalaceGlow(){ const b=[], cols=['#5affb8','#ff7ad8','#8a7aff','#5affb8']; [[-10,-9,17],[7,-9,17],[-10,6,13],[7,6,13]].forEach(([x,z,h],i)=>b.push([x+0.7,8.6+h,z+0.7,1.6,1.6,1.6,cols[i]]));
  b.push([-0.8,32.4,-0.6,1.6,2,1.2,'#5affb8'],[-1.6,4,6.05,3.2,3.6,0.2,'#bff0ff'],[-6,6,6.05,2,2.4,0.2,'#c8b0ff'],[4,6,6.05,2,2.4,0.2,'#c8b0ff']); return b; }
defWorld({n:37,name:'Glacier Glide',theme:'glacier',levels:[w37l1,w37l2,w37l3,w37l4,w37l5],
  map:{
    /* snowfields, bluer lower down, with ice showing through in patches */
    ground:(h,p)=>[h>=4?(p<0.3?['#ffffff','#f2f7fd']:['#f7fbff','#eaf2fb']):p<0.22?['#bfe2f8','#b0d8f2']:['#eef5fc','#e2ecf8'],['#7fa3c6','#6d92b8']],
    pond:['#9fdcff','#3f8fc8','#18406e'],
    under:['#a9c6e0','#7fa3c6','#4f6f94'],
    scatter(M,c){ const r=c.r;
      if(r<0.16&&c.clear(2.2)) M.put(M.flora,w37dPine(c.R),c.x,c.y,c.z,0.55+c.r2*0.2,0.15);
      else if(r<0.21) M.put(M.land,w37dSnowman(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.26) M.put(M.land,w37dIceSpire(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.29&&c.clear(1.4)){ M.put(M.land,w37dIgloo(),c.x,c.y,c.z,0.45); if(c.r2<0.5) M.lamp(c.x,c.y+0.3,c.z+0.6,0xffb060,0.9,4); }
      else if(r<0.4) M.put(M.land,w37dDrift(),c.x,c.y,c.z,0.9);
      else if(r<0.46) M.put(M.land,w37dStone('#8a9ab0'),c.x,c.y,c.z,0.7);
      if(r>0.88) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffffff',size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    landmark(M,x,y,z){ M.put(M.land,w37mpPalace(),x,y,z,1); M.put(M.glow,w37mpPalaceGlow(),x,y,z,1); M.lamp(x,y+2.4,z+1.6,0x7affc8,1.6,8); M.lamp(x,y+1,z+1.2,0xc8a0ff,1,5); }
  }});
