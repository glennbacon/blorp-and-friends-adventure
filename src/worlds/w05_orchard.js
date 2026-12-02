/* ================= World 5: Caramel Orchard ================= */
/* An orchard on rolling hills in autumn: apple trees heavy with fruit, maples in orange and red, hay rolls, red barns,
   windmills turning, crows, and leaves on the wind. It is the last world of the Sunny Side, a step up from the four
   before it and still friendly. Hay bales bounce, apples roll out of hatches in the hillsides and come bounding down
   the steps, hay carts trundle to and fro, red apple wagons run on rails through the treetops, the cider mill weighs
   its apples on scales, and its crates are cracked and give way to a pound. The stream at the bottom of every field can
   always be swum out of. From a bright afternoon in 5-1, through golden hour inside the cider mill and a sunset over the
   treetops, to dusk under a harvest moon at Granny Smash's cottage. Its own creatures are the hay cart and the wormy
   apple; crows (Swoops, and a flock to bounce on), toffee blobs and rolling apples are its skins. */

/* ---------- the tune ---------- */
/* @song */
/* A barn dance in D major with a shuffle: a fiddle saws out the tune over a banjo's picked roll, a guitar chops on the
   off-beats, the bass walks, and somebody claps on two and four. The middle eight lifts to G and climbs home by way of
   E minor and A. */
SONGS.orchard=(()=>{
  const h='D5 F#5 A5 F#5 D6 - A5 F#5  B5 A5 F#5 A5 D5 - . A4  B4 D5 G5 D5 B5 - A5 G5  F#5 A5 F#5 D5 A5 - - . ';
  const a=h+'D5 F#5 A5 F#5 D6 - C#6 B5  B5 - F#5 B5 D6 - B5 F#5  E5 A5 C#6 A5 E6 - C#6 A5  G5 - E5 C#5 A4 C#5 E5 A5 ';
  const a2=h+'G5 B5 D6 B5 G5 B5 D6 E6  C#6 E6 C#6 A5 E5 A5 C#6 E6  D6 - A5 F#5 D5 F#5 A5 D6  D6 - - - . . A4 . ';
  const b='G5 - B5 - D6 - - B5  D6 E6 D6 B5 G5 - B5 .  F#5 - A5 - D6 - - A5  F#6 E6 D6 A5 F#5 - A5 .  E5 - G5 - B5 - - G5  E6 D6 B5 G5 E5 G5 B5 .  C#6 . E6 . A5 . C#6 .  E6 G6 E6 C#6 A5 B5 C#6 E6 ';
  const ch='D D G D D Bm A A7  D D G D G A D D  G G D D Em Em A A7  D D G D G A D D';
  const d='k r sp r k k sp r ';
  return song({key:'D major',bpm:132,sw:0.2,ec:0.5,fb:0.2},
    [{w:'sawtooth',v:0.05,lp:[2.2,4.6],q:1.2,vib:14,vr:6,s:0.75,a:0.02,g:0.92,det:5,e:1,r:0.3,pan:-0.1},a+a2+b+a2],
    [{w:'triangle',v:0.075,h:3,g:0.32,lp:[9,2.5],pan:0.35},musArp(ch,8,'1 5 8 3^ 5 8 3^ 5','A3')],
    [{w:'sawtooth',v:0.014,g:0.3,lp:[6,1.5],pan:-0.35,r:0.3},musChord(ch,8,'. . x . . . x .','A3')],
    [{w:'triangle',v:0.24,g:0.75},musArp(ch,8,'1 . 5 . 1 . 3 5  1 . 3 . 5 . 3 1','D2')],
    [{dr:1,v:0.85},(d.repeat(3)+'k r sp r k sp sp w ').repeat(2)+('k t sp r k k sp t '.repeat(3)+'k r sp r l m sp sp ').repeat(2)+(d.repeat(3)+'k r sp r k sp sp w ').repeat(2)+(d.repeat(3)+'k r sp r k sp sp w '+d.repeat(3)+'k r sp sp l l m x ')]);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
const w05MapleCols=['#f08a2a','#e2542a','#ffc23a','#d9432e'];
function w05AppleTree(R){ const t='#7a4a2c',t2='#5f3820',g=['#86b33c','#9ac64a','#6f9f32','#b3d158'], b=[], h=6+((R()*3)|0), top=h+1;
  b.push([-1.4,0,-1.4,2.8,h,2.8,t],[-1,h,-1,2,2,2,t2],[0.6,h-2.2,-0.7,3.6,1.2,1.4,t2],[-4.2,h-1.4,-0.7,3.4,1.2,1.4,t2],
    [-7,top,-5.5,14,5.2,11,g[0]],[-8.6,top+1.2,-4.5,17.2,3,9,g[2]],[-5.5,top+5.2,-4.5,11,3,9,g[1]],[-3.5,top+8.2,-3,7,1.8,6,g[3]],
    [-8.9,top+2,-1,0.4,1.3,1.3,'#e8384f'],[8.5,top+1.6,1,0.4,1.3,1.3,'#e8384f']);
  for(let i=0;i<7;i++){ const y=top+0.4+R()*6.2, hi=y>top+5; b.push([(hi?-5:-6.6)+R()*(hi?9:12),y,hi?4.5:5.5,1.3,1.3,0.5,R()<0.8?'#e8384f':'#ffc928']); }
  return b; }
function w05Maple(R,c){ const t='#6a4028', l=shade(c,1.14), d=shade(c,0.84), h=8+((R()*4)|0);
  return [[-1.2,0,-1.2,2.4,h,2.4,t],[-0.9,h,-0.9,1.8,3,1.8,'#573220'],[-6,h+1,-5,12,3.4,10,d],[-7.6,h+4,-6,15.2,5,12,c],[-6,h+9,-5,12,4,10,c],[-4,h+13,-3.5,8,3,7,l],[-2,h+16,-2,4,2,4,l],
    [-6.5,h+5,6,3,2,0.4,l],[2.5,h+10,5,3,2,0.4,l],[-1.5,h+7,6,2.2,1.6,0.4,d]]; }
/* a round bale, end on: these stand about behind the lane (the square ones in it are the ones that bounce) */
function w05Roll(){ const c='#e2bc4e',l='#f6dc82',d='#b98f30'; return [[-4,0.8,-3,8,6.4,6,c],[-3.2,0,-3,6.4,8,6,c],[-3.4,7.6,-2.6,6.8,0.5,5.2,l],[-2.6,1.4,3,5.2,5.2,0.2,d],[-1.5,2.5,3.2,3,3,0.15,l],[-0.5,3.5,3.35,1,1,0.1,d],[-4.1,3,-0.4,8.2,0.5,0.8,'#8a5a2b']]; }
function w05Fence(){ const p='#c9a06a',r='#e6c890',d='#9a7444'; return [[-0.6,0,-0.5,1.2,5.4,1,p],[-0.8,5.4,-0.7,1.6,0.5,1.4,d],[-4,3.6,-0.25,8,0.9,0.5,r],[-4,1.5,-0.25,8,0.9,0.5,r]]; }
function w05Pumpkin(){ const o='#f08a2a',d='#d96a1c',l='#ffab4a'; return [[-2.6,0,-2,5.2,3.2,4,o],[-3.2,0.5,-1.5,6.4,2.2,3,d],[-1.8,3.2,-1.4,3.6,0.5,2.8,l],[-0.4,3.6,-0.4,0.8,1.3,0.8,'#5f8a2a'],[-0.9,0.3,2,0.5,2.6,0.12,d],[0.6,0.3,2,0.5,2.6,0.12,d]]; }
function w05Scarecrow(){ const p='#8a5a2b',s='#c93d3d',y='#e8c04a',f='#f0d9a0',ht='#b98a2a';
  return [[-0.5,0,-0.5,1,12,1,p],[-5.6,8.2,-0.4,11.2,0.9,0.8,p],[-2.2,5,-1,4.4,5,2,s],[-5.2,7.6,-0.8,3,2.2,1.6,s],[2.2,7.6,-0.8,3,2.2,1.6,s],[-6.4,7.8,-0.6,1.2,1.6,1.2,y],[5.2,7.8,-0.6,1.2,1.6,1.2,y],
    [-2.5,4.2,-1.1,5,0.9,2.2,y],[-1.8,10,-1.6,3.6,3.4,3.2,f],[-3.3,13.2,-3,6.6,0.6,6,ht],[-1.8,13.8,-1.6,3.6,1.8,3.2,ht],[-1.8,13.8,1.5,3.6,0.6,0.2,s],
    [-1.2,11.6,1.6,0.8,0.9,0.15,INK],[0.4,11.6,1.6,0.8,0.9,0.15,INK],[-0.9,10.6,1.6,1.8,0.3,0.15,INK],[-1.6,6.2,1,1.4,1.4,0.15,'#ffc928']]; }
function w05Wheat(){ const s='#d9b84a',h='#f0d470'; return [[-1.6,0,0,0.5,4.6,0.5,s],[-1.9,4.6,-0.2,1.1,2.2,0.9,h],[0,0,0.4,0.5,5.2,0.5,s],[-0.3,5.2,0.2,1.1,2.2,0.9,h],[1.5,0,-0.3,0.5,4,0.5,s],[1.2,4,-0.5,1.1,2,0.9,h]]; }
function w05LeafPile(R){ const c=['#f08a2a','#e2542a','#ffc23a','#c93d3d']; return [[-2.4,0,-1.6,4.8,0.6,3.2,pick(R,c)],[-1.4,0.6,-1,2.8,0.5,2,pick(R,c)],[0.8,0,1,1.4,0.3,1,pick(R,c)]]; }
function w05Crate(){ const w='#c99a5a',d='#8f6a36'; return [[-2.6,0,-2,5.2,2.8,4,w],[-2.6,0.9,2,5.2,0.5,0.15,d],[-2.6,2,2,5.2,0.5,0.15,d],[-2.2,2.8,-1.6,1.6,1,1.6,'#e8384f'],[-0.4,2.8,-0.4,1.6,1.2,1.6,'#e8384f'],[0.8,2.8,-1.6,1.4,0.9,1.4,'#ffc928'],[-1.8,2.8,0.2,1.3,0.9,1.3,'#9ac64a']]; }
/* a cider barrel on its side, and a sack of flour: the mill's own clutter */
function w05Barrel(){ const w='#a8683a',d='#7d4f24',m='#8a8aa3'; return [[-3,0.4,-2.8,6,5.2,5.6,w],[-2.4,0,-2.8,4.8,6,5.6,w],[-3.05,1.2,-2.85,6.1,0.5,5.7,m],[-3.05,4.2,-2.85,6.1,0.5,5.7,m],[-1.6,0.8,2.85,3.2,4.4,0.15,d],[-0.5,2.4,3,1,1,0.3,'#5a3220']]; }
function w05Sack(){ const s='#e6d6b0',d='#c2ad86'; return [[-2.2,0,-1.8,4.4,3.6,3.6,s],[-1.8,3.6,-1.4,3.6,0.8,2.8,d],[-0.6,4.4,-0.6,1.2,0.9,1.2,s],[-1.2,1.2,1.85,2.4,1.2,0.1,'#c8402f']]; }
/* a red barn with a gambrel roof; its windows are a model of their own, lit at dusk */
function w05Barn(){ const r='#c8402f',d='#8f2a22',w='#fbeed8',k='#3a2418',rf='#5a4a5e',rl='#7a6a80';
  return [[-11,0,-6,22,10.4,12,r],[-9.4,10.4,-6,18.8,3.4,12,r],[-6,13.8,-6,12,2.6,12,r],
    [-12.4,9.6,-7,3.4,1.6,14,rf],[9,9.6,-7,3.4,1.6,14,rf],[-10.6,11.2,-7,3.4,2.8,14,rl],[7.2,11.2,-7,3.4,2.8,14,rl],[-8,14,-7,4.6,2.6,14,rf],[3.4,14,-7,4.6,2.6,14,rf],[-4.4,16.4,-7,8.8,1.5,14,rl],
    [-3.6,0,6,7.2,7.6,0.3,d],[-3.6,0,6.3,0.6,7.6,0.15,w],[3,0,6.3,0.6,7.6,0.15,w],[-3.6,7,6.3,7.2,0.6,0.15,w],[-0.3,0,6.3,0.6,7,0.15,w],
    [-1.6,10.6,6,3.2,3,0.3,k],[-2,10.2,6.1,4,0.4,0.25,w],[-2,13.6,6.1,4,0.4,0.25,w],[-9,3.6,6,2.4,2.8,0.2,k],[6.6,3.6,6,2.4,2.8,0.2,k],[-11,0,6,22,0.7,0.2,d]]; }
function w05BarnGlow(){ return [[-1.3,10.9,6.32,2.6,2.5,0.1,'#ffd27a'],[-8.7,3.9,6.22,1.8,2.2,0.1,'#ffc45a'],[6.9,3.9,6.22,1.8,2.2,0.1,'#ffc45a']]; }
function w05Silo(){ const s='#e6dcc8',d='#c2b6a0',rf='#5a4a5e'; return [[-3,0,-3,6,16,6,s],[-3.1,5,-3.1,6.2,0.6,6.2,d],[-3.1,10.6,-3.1,6.2,0.6,6.2,d],[-3.4,16,-3.4,6.8,1.2,6.8,rf],[-2.2,17.2,-2.2,4.4,1.2,4.4,rf],[-1,18.4,-1,2,0.8,2,'#7a6a80']]; }
/* a windmill, and its sails drawn round their hub so they can turn */
function w05Mill(){ const s='#f3e8d2',w='#fffaf0',c='#c8402f'; return [[-4.4,0,-4.4,8.8,7,8.8,s],[-3.8,7,-3.8,7.6,8,7.6,w],[-3.2,15,-3.2,6.4,6,6.4,w],[-4,21,-4,8,1.6,8,c],[-3,22.6,-3,6,1.6,6,c],[-1.6,24.2,-1.6,3.2,1.2,3.2,'#e2604a'],[-1.2,0,4.4,2.4,4,0.25,'#6a4028'],[-1,10,3.8,2,2.4,0.2,'#5a4a5e']]; }
function w05Sails(){ const k='#6a4028',w='#fbeed8'; return [[-1,-1,-0.5,2,2,1.2,k],[-0.4,1,0,0.8,13,0.5,k],[0.4,3,0.1,3.4,10,0.25,w],[-0.4,-14,0,0.8,13,0.5,k],[-3.8,-13,0.1,3.4,10,0.25,w],[1,-0.4,0,13,0.8,0.5,k],[3,-3.8,0.1,10,3.4,0.25,w],[-14,-0.4,0,13,0.8,0.5,k],[-13,0.4,0.1,10,3.4,0.25,w]]; }
/* the cider press: a screw on a frame over a tub, a crate of apples beside it */
function w05Press(){ const w='#b5793f',d='#7d4f24',m='#8a8aa3'; return [[-3,0,-2.4,6,1,4.8,d],[-2.6,1,-2,5.2,3.4,4,w],[-2.7,1.8,-2.1,5.4,0.5,4.2,m],[-2.7,3.4,-2.1,5.4,0.5,4.2,m],[-3.4,0,-0.5,0.8,8,1,d],[2.6,0,-0.5,0.8,8,1,d],[-3.4,8,-0.5,6.8,0.9,1,d],
  [-0.4,4.4,-0.4,0.8,5.6,0.8,m],[-2,9.6,-0.3,4,0.5,0.6,m],[2.6,1.2,2,1.6,0.6,0.6,m],[3.2,0,1.6,2,1.6,2,'#c99a5a']]; }
/* the skins: a crow on a Swoop's rules, a toffee blob on a Gloop's, and an apple with a temper for the hatches */
function w05Crow(){ return mSwoop('#34304a','#211d33','#ffb02e').concat([[-1.3,1.4,-6.6,2.6,0.9,2.4,'#211d33'],[-1.2,5.2,2.6,2.4,0.7,2,'#48446a']]); }
function w05CrowWing(sx){ return mSwoopWing(sx,'#211d33','#48446a'); }
function w05Toffee(){ return mGloop('#c1701f','#8a4a14','#f2b866').concat([[-0.35,6.2,-0.35,0.7,3.2,0.7,'#f3e2bd'],[-1.6,3,3,0.9,0.5,0.3,'#f2b866']]); }
function w05Apple(){ const r='#e8384f',d='#b8203c',l='#ff7d8c'; return [[-3,-3.6,-3.3,6,7.2,6.6,r],[-3.7,-2.8,-3,7.4,5.6,6,r],[-2.6,-3.9,-2.6,5.2,0.4,5.2,d],[-2.4,3.5,-2.4,4.8,0.3,4.8,d],
  [-0.4,3.5,-0.4,0.8,1.5,0.8,'#7a4a2c'],[0.4,4.2,-0.5,2,0.7,1.2,'#7fae3a'],
  [-1.8,-0.4,3.3,1.1,1.5,0.2,INK],[0.7,-0.4,3.3,1.1,1.5,0.2,INK],[-2.2,1.3,3.3,1.8,0.45,0.2,INK],[0.4,1.3,3.3,1.8,0.45,0.2,INK],[-1,-2.2,3.3,2,0.45,0.2,INK],[-2.9,1.8,3.3,0.9,1.1,0.12,l]]; }
/* a crow for a flock: wings up, beak to the left, the way the flock flies, in a ribbon of the kite's colour; it is
   good for one bounce, like any kite */
function w05CrowKite(c){ const k='#34304a',d='#211d33',l='#48446a';
  return [[-2.6,-1.2,-1.6,5.4,2.6,3.2,k],[-4.6,-0.4,-1.3,2.4,2.4,2.6,k],[-6.2,0.2,-0.5,1.8,0.7,1,'#ffb02e'],[-6,-0.3,-0.4,1.2,0.5,0.8,'#d98a12'],
    [-4.4,0.8,1.3,1,1,0.2,WHITE],[-4.3,1,1.45,0.5,0.6,0.15,INK],[2.6,-0.8,-0.9,2.6,1.2,1.8,d],[4.6,-0.4,-0.6,1.4,0.6,1.2,d],
    [-1.6,1.2,-0.5,3,1,1,d],[-0.8,2.2,-0.5,2.4,1.2,1,l],[0,3.4,-0.5,2.2,1,1,l],[0.6,4.4,-0.4,1.6,0.8,0.8,l],
    [-3,-1.4,-1.7,0.9,2.9,3.4,c],[2.4,-2.8,-0.3,0.6,1.8,0.6,c],[2.1,-3.6,-0.4,1.2,0.8,0.8,c],[-1.4,-2.4,-0.3,0.5,1.2,0.5,'#ffb02e'],[1,-2.4,-0.3,0.5,1.2,0.5,'#ffb02e']]; }
/* crows a long way off, for the scenery to flap */
function w05Bird(){ return [[-0.8,-0.5,-0.6,1.6,1,2.4,'#2a2638'],[-0.3,-0.2,1.8,0.6,0.5,0.9,'#ffb02e']]; }
function w05BirdWing(sx){ return sx>0?[[0,-0.2,-0.8,3.6,0.4,1.8,'#2a2638']]:[[-3.6,-0.2,-0.8,3.6,0.4,1.8,'#2a2638']]; }
/* a heap of apples for a wagon to carry and a basket for the scales, drawn behind the lane so they hide nobody */
function w05WagonLoad(w8){ const b=[], c=['#e8384f','#ffc928','#e8384f','#9ac64a','#d9432e'];
  for(let x=0.8,i=0;x<w8-2;x+=2.1,i++){ b.push([x,0,-7,2,1.8,2,c[i%5]],[x+0.4,1.6,-6.6,1.2,0.5,1.2,'#7a4a2c']); if(i%2===0&&x+3.2<w8) b.push([x+1,1.6,-6.2,2,1.6,1.8,c[(i+2)%5]]); }
  return b; }
function w05Basket(w8){ const b=[[1,0,-7,w8-2,2.4,3,'#c99a5a'],[1,0.8,-4.05,w8-2,0.5,0.1,'#8f6a36']];
  for(let x=1.6,i=0;x<w8-2.4;x+=1.9,i++) b.push([x,2.2,-6.4,1.7,1.5,1.8,i%3?'#e8384f':'#ffc928']); return b; }

/* ---------- the hay cart ---------- */
/* A creature of this world's own, and no monster at all: a cart that trundles to and fro with a bale of hay on it. It
   hurts nobody. Its bale bounces whoever lands on it exactly as a bale in the ground does: about 4 tiles, or 9 with
   jump held. Options: rx how far it rolls (to the right of where it is put), sp how fast, phase, and rail:1 to lay
   rails under it on trestles `drop` tiles tall, for a cart that crosses a stream or a gully. */
function w05CartBody(){ const r='#d8483a',rd='#a8342a',d='#7d4f24',hy='#e8c04a',hl='#fbe28a',hd='#b98a2a',tw='#8a5a2b';
  return [[-7,2.2,-3.4,14,2.6,6.8,r],[-7.3,4.6,-3.6,14.6,0.5,7.2,rd],[-9.4,3,-0.5,2.4,0.7,1,d],
    [-6,5.1,-3,12,6.8,6,hy],[-6,11.4,-3,12,0.6,6,hl],[-6,5.1,3,12,0.5,0.15,hd],[-2.8,5.1,3,0.6,6.9,0.2,tw],[2.2,5.1,3,0.6,6.9,0.2,tw],
    [-2,8.2,3,1,1.3,0.25,INK],[1,8.2,3,1,1.3,0.25,INK],[-0.9,6.9,3,1.8,0.4,0.25,INK]]; }
function w05CartWheel(){ const k='#5a3220',l='#c9a06a'; return [[-2,-2,-0.5,4,4,1,k],[-2.6,-1.2,-0.5,5.2,2.4,1,k],[-1.2,-2.6,-0.5,2.4,5.2,1,k],[-0.6,-0.6,-0.7,1.2,1.2,1.4,l],[-0.3,-2.2,0.5,0.6,4.4,0.15,l],[-2.2,-0.3,0.5,4.4,0.6,0.15,l]]; }
function w05HayRail(len,drop){ const m='#8a8aa3',w='#7d4f24',b=[[0,-0.14,-0.5,len,0.14,0.12,m],[0,-0.14,0.3,len,0.14,0.12,m]];
  for(let x=0.3;x<len;x+=1) b.push([x,-0.26,-0.65,0.3,0.12,1.2,w]);
  for(let x=0.4;x<len;x+=3.6){ b.push([x,-drop,-0.55,0.3,drop-0.26,0.3,w],[x,-drop,0.2,0.3,drop-0.26,0.3,w]); if(drop>3) b.push([x-0.05,-drop*0.5,-0.6,0.4,0.2,1.2,w]); }
  return b; }
defEnemy('orchardCart',{w:1.6,h:1.5,fly:true,heavy:true,fireproof:true,bouncy:true,harmless:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx||5; e.sp=d.sp||0.8; e.t=d.phase||0; e.rail=d.rail?1:0; e.drop=d.drop||Math.max(0.6,d.y-1.2); e.sq=0; },
  mesh(e){ const g=G1('w05Cart',w05CartBody), u=g.userData; u.wheels=[];
    for(const x of [-4.4,4.4]){ const m=vmesh('w05Wheel',w05CartWheel); m.position.set(x*S8,2.5*S8,3.7*S8); g.add(m); u.wheels.push(m); }
    if(e.rail){ const m=new T.Mesh(tmpGeo(voxGeo(w05HayRail(e.rx+2.4,e.drop),1)),MAT.vox); m.position.set(e.ox-1.2,e.oy,0); m.castShadow=true; world.add(m); }
    return g; },
  tick(e,dt){ const u=0.5-0.5*Math.cos(e.t*e.sp); e.x=e.ox+u*e.rx; e.y=e.oy; e.sq=Math.max(0,e.sq-dt); },
  bounced(e){ const p=player, hold=input.jump||input.jumpBuf>0; p.vy=hold?22.5:15.5; p.springHold=true; p.jumping=true; p.gHold=28.125; p.gFall=98.4; input.jumpBuf=0; e.sq=0.25;
    soundAt(e.x); sfx.boing(hold?1:0,Math.floor(e.x),'hay'); dust(p.x-0.3,p.y,2,-1,TH.bounceCol); dust(p.x+0.3,p.y,2,1,TH.bounceCol); },
  anim(e,m){ const u=m.userData, k=e.sq>0?1-Math.sin(e.sq/0.25*Math.PI)*0.16:1; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.position.z=-0.3;
    if(u.wheels) for(const w of u.wheels) w.rotation.z=-e.x*3; }});

/* ---------- the wormy apple ---------- */
/* A windfall with a worm living in it. It shuffles along on its own, turns round at walls and before the edge of
   anything, and its worm looks about. It is slow and means little harm: stomp it. */
function w05mWorm(){ const r='#e8384f',d='#b8203c',l='#ff7d8c',g='#9ad45a',gd='#6fae3a';
  return [[-3,0.2,-2.8,6,5.4,5.6,r],[-3.5,0.8,-2.4,7,4.2,4.8,r],[-2.4,0,-2.2,4.8,0.4,4.4,d],[-2.2,5.6,-2.2,4.4,0.3,4.4,d],[-0.3,5.6,-0.3,0.6,1.4,0.6,'#7a4a2c'],[0.3,6.4,-0.4,1.8,0.6,1.1,'#7fae3a'],
    [-2.6,3.6,2.85,1,1.1,0.1,l],[-0.6,1.8,2.85,1.8,1.6,0.12,'#5a0f2a'],
    [-0.4,2.2,2.9,1.4,1.8,1.4,g],[-0.6,3.6,3.4,1.8,1.8,1.8,g],[-0.6,5.2,3.6,1.8,0.4,1.4,gd],
    [-0.5,4.4,5.2,0.6,0.7,0.15,WHITE],[0.5,4.4,5.2,0.6,0.7,0.15,WHITE],[-0.4,4.5,5.3,0.35,0.45,0.1,INK],[0.6,4.5,5.3,0.35,0.45,0.1,INK],[-0.2,3.9,5.25,1,0.25,0.1,INK]]; }
defEnemy('orchardWorm',{w:0.8,h:0.8,stomp:true,
  init(e){ e.vx=-1.1; },
  mesh:()=>G1('w05Worm',w05mWorm),
  tick(e,dt){ if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ m.rotation.y=(e.vx<0?-1:1)*0.45; m.rotation.z=Math.sin(time*7+e.x)*0.07; m.position.y=e.y+Math.abs(Math.sin(time*7+e.x))*0.05; }});

/* ---------- Granny Smash, the world's boss ---------- */
/* Granny Smash, a toffee apple gone bad, in her reading glasses: drawn round her own middle, because she rolls */
function w05bGranny(){ const r='#e8384f',rd='#b8203c',c='#d98a2b',cl='#f5bd62',gl='#ffd75a'; return [
  [-4,-3.4,-3.6,8,6.8,7.2,r],[-3.4,-4,-3.2,6.8,8,6.4,r],[-4.5,-2.4,-2.8,9,4.8,5.6,r],[-2.8,-4.4,-2.4,5.6,0.6,4.8,rd],
  [-4.1,1,-3.7,8.2,2.5,7.4,c],[-3.5,3.4,-3.3,7,0.8,6.6,c],[-4.6,1.4,-2.9,9.2,1.4,5.8,c],[-3,0.2,3.7,1.2,0.8,0.2,c],[1.6,-0.4,3.7,1,1.4,0.2,c],[-0.4,0.4,3.7,0.9,0.6,0.2,c],[-2.4,2.6,3.4,2,0.5,0.5,cl],
  [-0.5,4,-0.5,1,3.6,1,'#f0dcb0'],[-0.5,7.2,-0.5,1,0.5,1,'#d9b98a'],
  ...eye(-3,-1.6,3.6,2.4,2.2,1.1,1.2,1.0,0.3),...eye(0.6,-1.6,3.6,2.4,2.2,1.1,1.2,0.3,0.3),[-3.3,0.5,3.6,2.7,0.7,0.6,rd],[0.6,0.5,3.6,2.7,0.7,0.6,rd],[-1.4,0.1,3.6,1,0.6,0.6,rd],[0.4,0.1,3.6,1,0.6,0.6,rd],
  [-3.3,-1.9,4.2,3,0.3,0.2,gl],[-3.3,-1.9,4.2,0.3,2.6,0.2,gl],[-0.6,-1.9,4.2,0.3,2.6,0.2,gl],[0.3,-1.9,4.2,3,0.3,0.2,gl],[0.3,-1.9,4.2,0.3,2.6,0.2,gl],[3,-1.9,4.2,0.3,2.6,0.2,gl],[-0.6,-0.6,4.2,1.2,0.25,0.2,gl],
  [-2.2,-3.6,3.3,4.4,1.2,0.4,'#5a0f2a'],[-1.8,-3,3.6,0.9,0.7,0.2,WHITE],[-0.4,-3,3.6,0.9,0.7,0.2,WHITE],[1,-3,3.6,0.9,0.7,0.2,WHITE],
  [4.5,-1,-1,0.2,1.4,1.4,rd],[-4.7,0,0.2,0.2,1.2,1.2,rd]]; }
/* the apples she shakes out of the trees */
function w05AppleBomb(){ return [[-2,-2,-2,4,4,4,'#e8384f'],[-1.4,-2.4,-1.4,2.8,4.8,2.8,'#e8384f'],[-0.3,2.2,-0.3,0.6,1.2,0.6,'#8a5a2b'],[0.3,2.8,-0.3,1.4,0.6,0.8,'#3fae49'],[-1.2,0,2,0.8,0.9,0.15,INK],[0.4,0,2,0.8,0.9,0.15,INK]]; }
/* She sits and glares, then rocks back on her stick with a roar (the tell) and rolls the length of the yard. Rolling,
   she cannot be stomped and has to be jumped. Every wall she hits shakes apples out of the trees: leaves burst at the
   top of the yard where each one will fall, and one always comes down near the hero. After two walls (three once she
   is cross) she sits there seeing stars, for a good two seconds: stomp her then. A stomp makes her huff and puff a
   moment before she starts again. */
defBoss('grannySmash','Granny Smash','Granny Smash rolls off down the hill in a huff. From her cellar comes a knocking, and a splash: somebody has been shut in the cider barrel!',{
  init(e,d){ bossInit(e,d); e.w=2.1; e.h=2.1; e.st='idle'; e.stT=1.4; e.rot=0; e.spiky=true; },
  mesh:bossMesh('w05Granny',w05bGranny,2.2),
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, sp=6.2+rage*2.4; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='idle';
    e.spiky=e.st!=='dizzy';
    if(e.st==='idle'){ e.vx=0; e.dir=p.x<e.x?-1:1; if(e.stT<=0&&e.onGround){ e.st='wind'; e.stT=0.8; soundAt(e.x); sfx.bossRoar(); } }
    else if(e.st==='wind'){ e.vx=0; if(Math.random()<dt*12) dust(e.x-e.dir*0.9,e.y,1,-e.dir); if(e.stT<=0){ e.st='roll'; e.n=2+(rage>0.5?1:0); e.vx=e.dir*sp; } }
    else if(e.st==='dizzy'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=0.6; } }
    else if(e.st==='huff'){ e.vx=0; if(Math.random()<dt*10) spawnPart(e.x+(Math.random()-0.5),e.y+e.h+0.2,0,'#ffffff',0,1.5,0,0.4,0.18,-0.5); if(e.stT<=0){ e.st='idle'; e.stT=0.5; } }
    bossMove(e,dt);
    if(e.st==='roll'){ e.rot-=e.vx*dt/1.05; if(Math.random()<dt*20) dust(e.x-sgn(e.vx)*0.8,e.y,1,-sgn(e.vx));
      if(e.wall){ shake(0.35); soundAt(e.x); sfx.thud(); ripple(e.x,e.y+1,0.02,0.5,0.5); e.n--;
        const k=1+Math.round(rage*2);
        for(let i=0;i<=k;i++){ const ax=clamp(i?e.x0+1+Math.random()*(e.x1-e.x0-2):p.x+(Math.random()-0.5)*2,e.x0+1,e.x1-1), ay=12.5+i*1.4;
          burst(ax,13.4,'#86b33c',6,3,0.14,0.5); throwAt(ax,ay,0,-1,w05AppleBomb,'w05Abomb',{g:15,r:0.36,col:'#e8384f'}); }
        if(e.n<=0){ e.st='dizzy'; e.stT=2.6-rage*0.5; e.vx=0; } else { e.dir=-e.dir; e.vx=e.dir*sp; } } } },
  hurt(e){ e.st='huff'; e.stT=1; e.vx=0; e.dir=player.x<e.x?-1:1; },
  anim(e,m,dt,time){ const q=m.children[0]; q.position.y=1.1;
    q.rotation.z=e.st==='roll'?e.rot:e.st==='wind'?Math.sin(time*40)*0.06+e.dir*0.3:e.st==='dizzy'?Math.sin(time*5)*0.2:e.st==='huff'?Math.sin(time*22)*0.05:0;
    q.rotation.y=e.st==='roll'?0:(e.dir||-1)*0.5; if(e.st==='dizzy') bossStars(e,time);
    const k=e.st==='idle'?1+Math.sin(time*6)*0.03:e.st==='huff'?1.06:1; q.scale.set(2.2/k,2.2*k,2.2/k); bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.orchard={ music:'orchard', air:'birds',
  sky:['#4f9be0','#bfdcec','#ffe2a2'], skyMid:0.5, glowCol:0xffd98a, sunGlow:1.0, cloud:0.45, cloudCol:'#fff6e0', cloudShade:'#f2cf9c', cloudY:0.66, spokes:0.4,
  fog:0xf6dcae, fogNear:18, fogFar:150,
  hemiSky:0xfff6e6, hemiGround:0xd9b98a, hemiI:0.6, sunI:0.74, sunCol:0xffe6b8, sunDir:[-0.55,0.62,0.5],
  top:'#b7c652', topS:['#c9d466','#a3b444','#dcc85a','#cf9e44'], dirt:'#9a6238', dirtS:['#8a5530','#b0764a','#7a4a28'], cap:'#b7c652', capL:'#e0e68c', capD:'#7f8f30',
  brick:['#c8503c','#8a2f26','#f08a6a'], hard:['#e2c48e','#f6e2b4','#a8824a'], pipe:['#7fa8c9','#d6ecfa','#4a6f92','#22364a'],
  semi:'plank', plat:['#d8483a','#8a2a24'], dust:'#f6e2b4', back:-6, fringe:['#cdd668','#a8b848','#e6b84a','#d9843a'],
  liquid:{kind:'water',a:'#4f97ad',b:'#fff0c4',op:0.8,far:70,mirror:0.7,glint:'#ffe6a8'}, pool:{kind:'water',a:'#5fa8ba',b:'#fff0c4',op:0.6},
  bounce:{kind:'hay',cols:['#e8c04a','#fbe28a','#b98a2a']}, bounceCol:'#fbe28a',
  sticky:['#c9782a','#f2b866','#8a4a14'], stickyCol:'#d98a3a',
  stackCols:['#e8702a','#f08f2e','#ffab3d'], rollerCol:'#e8384f',
  /* cracked blocks are apple crates; carts are red apple wagons; the scales are the mill's weighing pans */
  crack:['#c99a5a','#e6c890','#8f6a36'], cart:['#c8402f','#ffd98a','#5a3220'], rail:['#8a8aa3','#7d4f24'], scale:['#b5793f','#7d4f24'],
  rope:['#c9a06a','#9a7444','#ffc928'], bumper:['#e8384f','#f5bd62','#fff4dc'], kiteCols:['#e8384f','#ffc928','#f08a2a','#86b33c','#c93d3d'], heapCol:'#9a6238',
  skins:{swoop:w05Crow,swoopWL:()=>w05CrowWing(-1),swoopWR:()=>w05CrowWing(1),gloop:w05Toffee,roller:w05Apple,kite:w05CrowKite},
  disc:['#ffd75a','#ffeea0','#d98a12'], sunY:12.5, bloom:0.95, hi:0.16, rays:0.5, grade:{shadow:[0.98,0.94,1.05],high:[1.07,1.02,0.92]},
  looks:[null,
    /* 5-2: later in the afternoon */
    {sky:['#5a93d6','#d6dcc8','#ffd98a'],fog:0xf6d49a,sunCol:0xffdca0,sunDir:[-0.6,0.54,0.5],cloud:0.55,cloudShade:'#f0c080',sunY:11},
    /* 5-3: golden hour, seen from inside the cider mill */
    {sky:['#6f8fcf','#f0c88a','#ffd070'],skyMid:0.55,fog:0xd9a066,fogNear:10,fogFar:90,sunCol:0xffd08a,hemiSky:0xfff0d6,hemiGround:0xb98a5a,hemiI:0.62,sunI:0.6,glowCol:0xffc060,sunDir:[-0.66,0.46,0.5],
      disc:['#ffc23a','#ffe08a','#c9720f'],cloudCol:'#ffe9c0',cloudShade:'#f0a868',rays:0.6,spokes:0,sunY:9.5,air:'hum',shaft:'#ffcf7a',
      /* inside, the floor is boards on a stone footing, swept of grass */
      top:'#c4955c', topS:['#b98a52','#cfa068','#b07f4a','#c99a60'], cap:'#c4955c', capL:'#e0b47c', capD:'#8a5f34', dirt:'#9a8a74', dirtS:['#8a7a66','#a8987f','#7f705e'], stone:true, fringe:null,
      liquid:{kind:'water',a:'#c9822a',b:'#ffe2a0',op:0.85,far:70,mirror:0.6,glint:'#ffe6a8'},pool:{kind:'water',a:'#d99a3a',b:'#ffe2a0',op:0.7},grade:{shadow:[1.0,0.93,1.0],high:[1.08,1.01,0.9]}},
    /* 5-4: sunset over the treetops */
    {sky:['#7a3f6a','#e8703a','#ffc04a'],skyMid:0.5,fog:0xf09a5a,sunCol:0xffa864,hemiSky:0xffd6b0,hemiGround:0xc98a6a,hemiI:0.56,sunI:0.7,glowCol:0xff8a3a,sunGlow:1.1,sunDir:[-0.72,0.36,0.5],disc:['#ff8a2a','#ffc46a','#b3480f'],
      cloud:0.5,cloudCol:'#ffc890',cloudShade:'#c9604a',rays:0.65,sunY:8.5,shaft:'#ffb060',air:'wind',
      liquid:{kind:'water',a:'#a8683a',b:'#ffd08a',op:0.82,far:70,mirror:0.75,glint:'#ffc070'},grade:{shadow:[1.02,0.9,1.02],high:[1.1,0.98,0.86]}},
    /* 5-5: dusk, under a harvest moon, with the lamps lit */
    {sky:['#1c2050','#4a3a7a','#d9744a'],skyMid:0.42,fog:0x8a6a8a,sunCol:0xc9c0f0,hemiSky:0xb8b0e0,hemiGround:0x7a6480,hemiI:0.5,sunI:0.46,glowCol:0xffb060,sunGlow:0.6,sunDir:[-0.5,0.6,0.5],stars:0.75,shoot:1,disc:['#ffc86a',null,'#c98a3a'],
      cloud:0.3,cloudCol:'#8a78b0',cloudShade:'#4a3f78',rays:0.25,spokes:0,sunY:12,shaft:'#c9b8ff',lit:true,air:'crickets',
      liquid:{kind:'water',a:'#3a4a8a',b:'#ffc88a',op:0.84,far:70,mirror:0.75,glint:'#ffd9a0'},grade:{shadow:[0.9,0.92,1.14],high:[1.08,1.0,0.96]}}],
  /* The far view: hazy ridges, rolling hills with rows of little trees, barns and windmills on their rises, and across
     the stream a long meadow of big apple trees and maples behind a fence; crows, clouds, and leaves on the wind.
     Inside the cider mill (a level that says `mill`) it is the mill's back wall instead: boards, beams, tall windows
     full of golden light, barrels and the great press. Every wagon on the rails carries a heap of apples, and every
     pair of scales a basket of them. */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, by=L.liquidY+0.35, Lv=S.L;
    /* the loads on the wagons and the scales ride along with them */
    for(const d of (Lv.plats||[])){ if(d.axis!=='r'&&d.axis!=='k') continue;
      const m=new T.Mesh(geo('w05Load'+d.axis+d.w,()=>d.axis==='r'?w05WagonLoad(d.w*8):w05Basket(d.w*8)),MAT.vox); m.castShadow=true; world.add(m); m.visible=false;
      critters.push({tick(){ if(typeof plats==='undefined') return; for(const pl of plats) if(pl.ax===d.axis&&pl.ox===d.x&&pl.oy===d.y&&pl.mesh){ m.visible=true; m.position.copy(pl.mesh.position); m.rotation.z=pl.mesh.rotation.z; return; } }}); }
    if(Lv.mill){
      /* the back wall of the mill, in boards, with posts, beams and windows */
      const z=-7.5;
      for(let x=-40;x<W+40;x+=1) far.push([x,-2,z,1.02,40,0.6,((x*7)%5+5)%5<2?'#8a5a34':((x*3)%4+4)%4===0?'#7a4e2c':'#946238']);
      for(let x=-36;x<W+40;x+=12){ far.push([x,-2,z+0.6,1.2,40,1,'#5a3820']);
        if(((x/12)|0)%2===0){ S.glowFar.push([x+4,7,z+0.62,4,6,0.1,'#ffd98a'],[x+4.3,7.3,z+0.66,1.6,5.4,0.08,'#fff0c0'],[x+6.1,7.3,z+0.66,1.6,5.4,0.08,'#ffe6a8']);
          far.push([x+3.8,6.8,z+0.6,4.4,0.3,0.4,'#5a3820'],[x+3.8,13,z+0.6,4.4,0.3,0.4,'#5a3820'],[x+5.85,6.8,z+0.6,0.3,6.4,0.4,'#5a3820'],[x+3.8,6.8,z+0.6,0.3,6.4,0.4,'#5a3820'],[x+7.9,6.8,z+0.6,0.3,6.4,0.4,'#5a3820']);
          S.addShaft(x+6,4,-3-R()*2,3.2,9,TH.shaft||'#ffcf7a',-0.7); } }
      far.push([-40,15.2,z+0.6,W+80,1.2,1.6,'#5a3820'],[-40,4.6,z+0.6,W+80,0.5,0.8,'#6a4428'],[-40,-2,z+0.4,W+80,2.6,0.8,'#6a4428']);
      /* rafters overhead, and lanterns hung from them */
      for(let x=-30;x<W+30;x+=9){ far.push([x,16.4,-7,0.8,0.8,7.6,'#5a3820']); S.near.push([x*8+3,104,-24,1,24,1,'#3a2418']); S.glow.push([x*8+1.6,98,-25.4,3.8,5,3.8,'#ffcf6a']); lamps.push({x:x+0.5,y:12.8,z:-3.1,col:0xffc060,power:1.1,reach:7}); }
      /* the great press, barrels and sacks along the wall */
      for(let x=10+R()*10;x<W;x+=34+R()*20) put(far,scaled(w05Press(),0.5),x,by-0.3,-6.4);
      for(let x=-10;x<W+10;x+=4+R()*5){ const r=R(), z2=-5.4-R()*1.4; if(r<0.4) put(far,scaled(w05Barrel(),0.17),x,by-0.3,z2); else if(r<0.7) put(far,scaled(w05Sack(),0.16),x,by-0.3,z2); else put(far,scaled(w05Crate(),0.18),x,by-0.3,z2); }
      S.addMotes('#ffe6a8',60,0.07,0.15,1);
      return; }
    for(let x=-90;x<W+90;x+=46+R()*30) hill(far,x,15+R()*7,-96-R()*8,70+R()*30,pick(R,['#c7a878','#b89a86','#d2b070']),R,false);
    for(let x=-60;x<W+60;x+=19+R()*20){ const z=-44-R()*34, w=22+R()*20, top=5+R()*8;
      hill(far,x,top,z,w,pick(R,['#d6b24a','#c98a3a','#a8ad48','#dcc060','#b97a3a']),R,false);
      for(let k=0;k<5;k++){ const px=x+(k-2)*w*0.065+(R()-0.5)*0.6, s=2.2+R()*1.4; far.push([px-0.25,top-0.6,z,0.5,1.8,0.5,'#6a4028'],[px-s/2,top+0.9,z-s/2,s,s*0.75,s,pick(R,['#f08a2a','#e2542a','#ffc23a','#86b33c','#d9432e'])]); } }
    /* the far bank: one long meadow, patched with stubble, and a fence along it */
    far.push([-90,by-2.2,-66,W+180,2.2,55.5,'#c2b84e']);
    for(let x=-80;x<W+80;x+=9+R()*10) far.push([x,by,-14-R()*30,6+R()*9,0.05,3+R()*7,pick(R,['#dcc060','#c98a3a','#a8ad48','#e0b04a'])]);
    far.push([-60,by+0.55,-10.9,W+120,0.12,0.1,'#e6c890'],[-60,by+0.28,-10.9,W+120,0.1,0.1,'#e6c890']);
    for(let x=-60;x<W+60;x+=2.5) far.push([x,by,-10.95,0.16,0.8,0.16,'#c9a06a']);
    /* barns with their silos */
    { const n=Math.max(1,Math.round(W/120)), k=0.34;
      for(let i=0;i<n;i++){ const x=W*(0.1+0.8*(i+R()*0.7)/n), z=-28-R()*8, y=by+2+R()*2;
        hill(far,x+1,y,z-1,30,'#b9b24a',R,false); put(far,scaled(w05Barn(),k),x,y,z); put(far,scaled(w05Silo(),k),x+5.2,y,z-0.6);
        if(lit) put(S.glowFar,scaled(w05BarnGlow(),k),x,y,z); } }
    /* windmills, turning */
    for(let x=30+R()*50;x<W;x+=110+R()*60){ const z=-19-R()*5, y=by+1.5+R()*1.5, k=0.36, ph=R()*6;
      hill(far,x,y,z-1,13,'#c9b450',R,false); put(far,scaled(w05Mill(),k),x,y,z);
      const m=new T.Mesh(geo('w05SailsFar',w05Sails,k),MAT.vox); m.position.set(x,y+19*k,z+4.9*k); world.add(m);
      critters.push({tick(dt,time){ m.rotation.z=-(time*0.45+ph); }}); }
    /* big trees along the bank, where the stream can show them twice; taller and closer in the treetop level */
    const tall=Lv.treetops?1.35:1;
    for(let x=-24;x<W+24;x+=6+R()*8){ const z=-12.5-R()*9, r=R();
      if(r<0.5){ put(S.flora,scaled(w05AppleTree(R),1.7*tall),x*8,by*8,z*8,0.22); if(lit) S.glowFar.push([x-0.9,by+1.5,z+0.8,0.4,0.5,0.4,'#ffcf6a']); }
      else if(r<0.85) put(S.flora,scaled(w05Maple(R,pick(R,w05MapleCols)),1.6*tall),x*8,by*8,z*8,0.22);
      else put(S.near,scaled(w05Roll(),1.5),x*8,by*8,z*8); }
    for(let x=-50;x<W+50;x+=13+R()*13) S.addCloud(x,10+R()*7,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4));
    skyDisc(TH.disc,null,TH.sunY||12.5,lit?1.5:1.15);
    S.addWeather('leaf'); S.addWeather('leaf',{n:14,z:6,size:[0.3,0.2],box:[46,18,4]}); if(lit) S.addWeather('firefly',{n:46});
    for(let x=6;x<W;x+=10+R()*12) S.addShaft(x,4+R()*3,-3.5-R()*2.5,2.4+R()*2.6,10,TH.shaft||'#ffe6a8',-0.6);
    /* crows crossing the sky in threes */
    for(let i=0;i<Math.ceil(W/70);i++){ const g=new T.Group(), parts=[], x0=R()*W, y0=9.5+R()*4, z=-14-R()*10, sp=1.4+R(), ph=R()*9, span=W+60;
      for(let k=0;k<3;k++){ const q=new T.Group(), wl=new T.Mesh(geo('w05BirdL',()=>w05BirdWing(-1)),MAT.vox), wr=new T.Mesh(geo('w05BirdR',()=>w05BirdWing(1)),MAT.vox);
        q.add(new T.Mesh(geo('w05Bird',w05Bird),MAT.vox),wl,wr); q.position.set(-k*1.5,(k%2)*0.7,-k*0.9); g.add(q); parts.push([wl,wr,k]); }
      g.position.set(x0,y0,z); g.rotation.y=0.9; world.add(g);
      critters.push({tick(dt,time){ g.position.x=((x0+time*sp)%span+span)%span-30; g.position.y=y0+Math.sin(time*0.6+ph)*0.8; for(const p of parts){ const f=Math.sin(time*9+ph+p[2])*0.8; p[0].rotation.z=f; p[1].rotation.z=-f; } }}); }
  },
  /* On the grass: apple trees and maples, hay rolls, scarecrows, a barn now and then, runs of fence, pumpkins, wheat,
     crates of apples and drifts of leaves; at dusk a lantern hangs in every apple tree. In the mill: barrels, sacks and
     crates. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(S.L.mill){
      if(r<0.12&&D.free(2)) put(S.near,w05Barrel(),D.jx(),y,D.zb(1.6,4.6));
      else if(r<0.24&&D.free(2)) put(S.near,w05Sack(),D.jx(),y,D.zb(1.4,4.6));
      else if(r<0.36&&D.free(2)) put(S.near,w05Crate(),D.jx(),y,D.zb(1.4,4.6));
      else if(r<0.5) put(S.near,scaled(w05Wheat(),0.6),D.jx(),y,D.zb(1.2,4),1);
      if(R()<0.1) put(S.near,scaled(w05Sack(),0.6),D.jx(),y,D.zf());
      return; }
    const flat=n=>{ for(let k=-n;k<=n;k++){ if(tileAt(D.x+k,D.ty-1)!==GROUND) return false; const up=tileAt(D.x+k,D.ty); if(up!==AIR&&up!==COIN) return false; } return true; };
    if(((D.x>>3)%3)===1) put(S.near,w05Fence(),D.x*8+4,y,-15.2);
    if(r<0.075&&D.free(8)&&D.open&&flat(1)){ const x=D.jx(), z=D.zb(2.8,5); put(S.flora,w05AppleTree(R),x,y,z,0.25);
      if(lit){ S.near.push([x-3.7,y+5.6,z+3.6,0.3,2.6,0.3,'#3a2418']); S.glow.push([x-4.5,y+3.6,z+2.8,1.9,2.2,1.9,'#ffcf6a']); lamps.push({x:x/8-0.45,y:D.ty+0.6,z:z/8+0.5,col:0xffc060,power:1.2,reach:6}); } }
    else if(r<0.125&&D.free(9)&&D.open&&flat(1)) put(S.flora,w05Maple(R,pick(R,w05MapleCols)),D.jx(),y,D.zb(2.6,5.2),0.25);
    else if(r<0.155&&D.free(3)&&D.open) put(S.near,w05Roll(),D.jx(),y,D.zb(2.2,4.6));
    else if(r<0.17&&D.free(5)&&D.open) put(S.near,w05Scarecrow(),D.jx(),y,D.zb(2.2,4.4));
    else if(r<0.185&&D.free(7)&&D.open&&flat(2)){ const x=D.x*8+4, z=D.zb(4.2,4.6); put(S.near,w05Barn(),x,y,z);
      if(lit){ put(S.glow,w05BarnGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+1,z:z/8+1.2,col:0xffc060,power:1.5,reach:8}); } }
    else if(r<0.27) put(S.near,scaled(w05Pumpkin(),0.7+R()*0.6),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.4) put(S.flora,w05Wheat(),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.47) put(S.near,w05LeafPile(R),D.jx(),y,D.zb(1.2,5.4));
    else if(r<0.51) put(S.near,w05Crate(),D.jx(),y,D.zb(1.4,5));
    else if(r<0.6) put(S.flora,dFlower(pick(R,['#ffc928','#ff8f3c','#ffffff','#e8384f'])),D.jx(),y,D.zb(1.2,5.4),1.2);
    const f=R();
    if(f<0.12) put(S.near,w05LeafPile(R),D.jx(),y,D.zf());
    else if(f<0.19) put(S.near,scaled(w05Pumpkin(),0.5),D.jx(),y,D.zf());
    else if(f<0.28) put(S.flora,scaled(w05Wheat(),0.6),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* 5-1: Windfall Walk. A bright afternoon, and a stroll through the apple trees to meet the orchard: hay bales (a hop,
   then a held bounce to a loft of planks), the first hatch in a bank that lets apples roll out, a hay cart, a crate
   with a cracked lid to pound into, wormy windfalls, the stream with a bale in the middle of it, and a pipe down to the
   cider cellar. */
function w05l1(){
  const B=LevelBuilder(236,'orchard');
  B.room(0,205).room(210,235,0,15,true);
  B.ground(0,63).ground(68,95).ground(100,149).ground(158,205);
  B.coins(7,3,3).row(11,5,'?M?').enemy('orchardWorm',17);
  /* the first bales: a hop gets nowhere, a held bounce gets the loft and its drop */
  B.sign(21,'A hay bale! Land on it to bounce. Hold {jump} as you land to bounce high.');
  B.row(25,2,'JJ').coinCol(25,5,3).coinCol(26,5,3).row(28,9,'=====').coins(28,10,3).drop(32,10);
  B.enemy('gloop',37);
  /* the first hatch: apples roll out of the bank and break on the stump */
  B.sign(40,'Apples roll out of that hatch. Jump them, or bounce on their tops!');
  B.row(43,2,'H').ground(50,63,4).chute(50,2,3.6,-1).coins(45,5,3);
  B.row(53,7,'B?B').drop(57,6);
  /* for Pogo: a plank high over the bank */
  B.row(60,11,'==').coins(60,12,2);
  B.arc(63,5,6);
  B.row(72,5,'B?B').enemy('orchardWorm',77);
  /* the first hay cart, and the loft its bale reaches */
  B.sign(80,'A hay cart! Its bale bounces you too. Hold {jump} to go high.');
  B.enemy('orchardCart',83,2,{rx:6}).row(86,10,'====').coins(86,11,4).row(88,14,'L');
  B.enemy('puff',97,7,{rx:2});
  /* a crate with a cracked lid: pound in for the coins */
  B.sign(101,'Cracked crates give way to a ground pound: press {down} in the air.');
  B.fill(104,2,108,4,HARD).clear(105,2,107,3).cracked(105,4,107,4).coinBox(105,2,107,3);
  B.checkpoint(113);
  B.row(117,5,'?M?').enemy('orchardWorm',121);
  /* for Blorp: a lone post on a stump */
  B.row(125,5,'?H?').fill(126,6,126,13,HARD).coinCol(126,14,2);
  /* a second hatch, in a terrace with a step to it */
  B.row(130,2,'H').ground(136,149,3).ground(142,149,5).chute(142,3,3.8,-1).enemy('gloop',145,5);
  /* the stream, with a bale on a post in the middle; for Pip, coins far out over it */
  B.fill(153,0,154,2,HARD).row(153,3,'JJ').coins(148,10,11);
  B.row(162,5,'B?B').enemy('orchardWorm',166);
  B.warp(170,2,'in').enemy('gloop',174).warp(178,3,'out',true);
  B.stairs(182,4).fill(186,2,186,5,HARD);
  B.goal(190);
  /* the cider cellar: coins by the barrel, and a bale up to the third drop */
  B.fill(206,2,209,15,GROUND).ground(210,235).fill(210,2,210,15,HARD).fill(235,2,235,15,HARD);
  B.warp(212,2,'in',true).coinBox(216,3,219,5).row(223,2,'J').coinCol(223,5,4).row(225,9,'====').coins(225,10,2).drop(228,10).row(226,13,'?L?').warp(231,2,'out');
  return B.L;
}
/* 5-2: Tumbledown Hill. Later in the afternoon, up and over two hills while apples come bounding down their steps at
   you. The first key of the journey waits on the first hilltop, and the barn built into the hill below has a locked
   door. On the second hill a drop hangs higher than a jump: bounce off an apple's back to reach it. Bales step down
   over the stream on the far side, a mole minds the field, and crows watch from above. */
function w05l2(){
  const B=LevelBuilder(250,'orchard');
  B.ground(0,99).ground(104,160).ground(178,249);
  B.coins(6,3,3).row(10,5,'?M?').enemy('orchardWorm',16);
  /* the first hill: steps three wide, a hatch at the top */
  B.sign(19,'Apples come bounding down the hill. Watch them, and time your jumps.');
  B.row(23,2,'H');
  B.ground(28,30,3).ground(31,33,4).ground(34,36,5).ground(37,39,6).ground(40,45,7).ground(46,58,9).chute(46,7,3.4,-1);
  B.drop(35,8).coins(41,8,3);
  /* the key, and the barn it opens */
  B.sign(49,'A key! Carry it down to the barn, and its lock will open.',9);
  B.key(53,10).row(56,12,'I');
  B.ground(59,72,6).clear(60,2,71,4).locks(72,2,72,4).coinBox(61,2,66,3).drop(69,2);
  B.sign(76,'The barn is locked. Did you bring the key from the hilltop?');
  B.row(80,5,'B?B').enemy('gloop',84).enemy('swoop',90,7,{span:9}).enemy('dugg',96);
  B.coins(100,5,4);
  B.checkpoint(110);
  B.row(114,5,'?M?').enemy('orchardWorm',117);
  /* the second hill: steps two wide, apples quicker; a drop over the top that only an apple's back reaches */
  B.row(120,2,'H');
  B.ground(126,127,3).ground(128,129,4).ground(130,131,5).ground(132,133,6).ground(134,135,7).ground(136,143,8).ground(144,160,10).chute(144,8,3,-1);
  B.coinCol(139,11,2).drop(139,14);
  B.row(148,13,'?B?').enemy('swoop',156,14,{span:8}).enemy('stack',152,10);
  /* bales stepping down over the stream; for Pip, coins far out over it */
  B.fill(164,0,165,6,HARD).row(164,7,'JJ').fill(169,0,170,4,HARD).row(169,5,'JJ').fill(174,0,175,2,HARD).row(174,3,'JJ');
  B.coins(162,13,14).coins(166,10,2).coins(171,8,2);
  B.row(182,5,'?B?').enemy('stack',188).enemy('swoop',196,7,{span:8});
  /* for Tumble: a shed with a cracked door */
  B.fill(202,2,206,4,HARD).clear(203,2,205,3).cracked(202,2,202,3).coinBox(203,2,205,3);
  /* for Blorp: a lone post */
  B.row(210,5,'?H?').fill(211,6,211,13,HARD).coinCol(211,14,2);
  B.stairs(216,4).fill(220,2,220,5,HARD);
  B.goal(224);
  return B.L;
}
/* 5-3: The Cider Mill. Golden hour through the mill's tall windows. Inside: a belt that hurries you along, the
   weighing scales over a vat of cider (stand on one pan and the other rises: jump across to climb), a floor of apple
   crates to pound through, the sunbloom with a storeroom of crates only a dash can open, the press's great plate to
   ride up to the loft, a belt that runs the wrong way with apples rolling down it, and a second pair of scales over the
   last vat. */
function w05l3(){
  const B=LevelBuilder(230,'orchard');
  B.set('mill',1);
  B.ground(0,54).ground(67,165).ground(182,229);
  B.coins(6,3,3).row(10,5,'?M?').enemy('gloop',17);
  /* a belt that hurries you along */
  B.sign(19,'A belt! It carries whatever stands on it.');
  B.conveyor(22,44,1,1).row(30,5,'B?B').row(36,5,'BLB').enemy('gloop',33).enemy('gloop',41).coins(26,4,3);
  /* for Pogo: a shelf high on the wall */
  B.row(47,9,'==').coins(47,10,2);
  /* the scales over the vat: the risen pan reaches the loft */
  B.sign(50,'Scales! Stand on one pan and the other rises. Jump across to climb.');
  B.scales(56,5,61,5,3,2).drop(62,11).coins(57,9,2);
  B.ground(67,84,10).row(72,13,'?B?').enemy('orchardWorm',78,10);
  /* a floor of crates, and a wall to the roof: the only way on is down */
  B.sign(82,'A floor of crates. Pound your way through!',10);
  B.cracked(85,9,90,9).coinBox(86,3,89,5).fill(91,5,94,15,HARD);
  B.checkpoint(99);
  /* the sunbloom, and the storeroom whose crate door only a dash will open */
  B.row(103,5,'?O?');
  B.sign(106,'A sunbloom! Press {run} to dash. A dash breaks cracked crates side-on.');
  B.row(109,2,'H').fill(112,2,118,5,HARD).clear(113,2,117,4).cracked(112,2,112,4).coins(113,2,2).drop(116,2,'sun');
  /* the press: its plate is a lift to the loft */
  B.sign(121,'Ride the press plate up to the loft.');
  B.plat(124,3,3,'y',5,1.1);
  B.ground(127,146,8).row(129,8,'H');
  /* a belt the wrong way, with apples rolling down it from the hatch */
  B.conveyor(130,146,7,-1).chute(147,8,3.4,-1).ground(147,160,11).drop(138,10).enemy('stack',156,11);
  B.coinCol(163,5,4);
  /* the last vat, and a second pair of scales to cross it on; for Pip, coins far out over it */
  B.scales(168,4,175,4,3,2).coins(166,10,15);
  B.row(186,5,'?B?').enemy('gloop',190).enemy('orchardWorm',195);
  B.stairs(198,3).fill(201,2,201,4,HARD);
  B.goal(205);
  return B.L;
}
/* 5-4: The Wagon Way. Sunset, and the orchard's red apple wagons run on rails through the treetops. Step aboard and
   ride: up and over the stream, down through a dip and up again, with a flock of crows flying the other way (each is
   good for one bounce, and there are coins and a drop up where they fly). Plank perches in the trees between rides, a
   hill to rest on, a rope to swing from it, and a pipe in the last field down to the apple store. A fall lands in the
   stream, and every bank has a step to climb out by. */
function w05l4(){
  const B=LevelBuilder(272,'orchard');
  B.set('treetops',1);
  B.room(0,241).room(246,271,0,15,true);
  B.ground(0,29).ground(103,104,4).ground(105,130,6).ground(131,132,4).ground(190,191,4).ground(192,201,6).ground(202,241);
  B.coins(6,3,3).row(10,5,'?M?').enemy('orchardWorm',17);
  /* the first wagon: up from the bank to the first perch */
  B.sign(22,'An apple wagon! Step aboard and it runs along its rails.');
  B.cart(30,2,3,[[4,0],[7,5],[8,0],[4,3],[6,0]]).coins(36,7,3);
  B.sign(26,'Crows! Bounce on one as it flies by.').flock(30,62,10,2.4,-1,0.5).coins(44,13,3).drop(52,13);
  B.row(62,9,'==========').coins(64,10,3).enemy('orchardWorm',69,10);
  /* the second wagon: down through a dip and up again, the crows coming the other way */
  B.cart(72,10,3,[[5,0],[6,-4],[8,0],[6,4],[5,0]]).flock(72,104,9,2,-1,0.6,1).coins(84,10,4).coins(80,13,10);
  /* the hill between: a rest, and the checkpoint */
  B.checkpoint(110,6);
  B.row(115,9,'?M?').enemy('gloop',120,6).enemy('swoop',126,11,{span:8});
  /* for Pogo: a perch too high to jump to */
  B.row(127,13,'==').coins(127,14,2);
  /* a rope from the end of the hill to the next perch */
  B.sign(124,'Jump to the rope and swing! Press {jump} to let go.',6);
  B.vine(136,14,6).row(142,7,'===========').coins(143,8,2).drop(148,9);
  /* the third wagon: high over the stream, and down to the last field; for Pip, coins far out */
  B.cart(153,8,3,[[5,0],[6,4],[9,0],[6,-6],[6,0]]).flock(153,192,14,2.2,-1,0.5).coins(160,15,12);
  B.row(195,9,'B?B').enemy('stack',198,6).ground(202,203,4);
  B.warp(206,2,'store').enemy('orchardWorm',209).warp(213,3,'back',true);
  B.stairs(216,3).fill(219,2,219,4,HARD);
  B.goal(223);
  /* the apple store: a hay cart and a loft, the third drop on top */
  B.fill(242,2,245,15,GROUND).ground(246,271).fill(246,2,246,15,HARD).fill(271,2,271,15,HARD);
  B.warp(248,2,'store',true).coinBox(252,3,255,4).enemy('orchardCart',256,2,{rx:4}).row(258,10,'=====').coins(258,11,3).drop(262,11).row(259,14,'L').warp(266,2,'back');
  return B.L;
}
/* 5-5: Granny's Lane. Dusk under a harvest moon, the lanterns lit in the apple trees: the road to Granny Smash's
   cottage. A last hill of rolling apples, a bale in the road to pound for a drop, a hay cart on rails to ride over the
   stream, her garden with a hatch in the cottage step, her woodshed with a cracked lid, and then her yard, walled to
   the sky, with a gate at floor level. She rolls from wall to wall, and every wall she hits shakes apples out of the
   trees. */
function w05l5(){
  const B=LevelBuilder(184,'orchard');
  B.ground(0,79).ground(97,183);
  B.coins(6,3,3).row(10,5,'?M?').enemy('orchardWorm',16);
  /* the last hill of apples */
  B.row(24,2,'H');
  B.ground(30,32,3).ground(33,35,4).ground(36,38,5).ground(39,45,6).ground(46,56,8).chute(46,6,3.4,-1).drop(37,8);
  B.enemy('swoop',50,12,{span:8}).row(51,11,'?B?');
  /* a bale in the road: pound it for the drop at the top of the sky */
  B.row(64,2,'J').coinCol(64,6,5).drop(64,13).enemy('gloop',70);
  /* a hay cart on rails over the stream: bounce along with it */
  B.sign(74,'This hay cart runs on rails. Bounce along with it, all the way over!');
  B.enemy('orchardCart',80,2,{rx:14,rail:1,sp:0.5}).coins(84,8,3).coins(91,8,3);
  B.checkpoint(102);
  B.row(106,5,'?M?').enemy('orchardWorm',111);
  /* her garden: a hatch in the cottage step */
  B.row(114,2,'H').ground(120,130,4).chute(120,2,3.2,-1).enemy('stack',126,4).row(124,8,'?B?');
  /* her woodshed: pound through the cracked lid */
  B.fill(135,2,139,4,HARD).clear(136,2,138,3).cracked(136,4,138,4).coins(136,2,2).drop(138,2);
  B.row(142,5,'?I?');
  B.sign(145,'Granny Smash! Jump her while she rolls. When she sees stars, stomp her!');
  /* the yard: a gate in the wall at floor level, the far wall up to the sky */
  B.fill(150,5,150,15,HARD).fill(179,2,183,15,HARD);
  B.boss(170,152,177,9,'grannySmash');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* Granny's tree: an apple tree as big as a barn, hung with lanterns, with her cider press and a hay cart at its foot */
const w05GrannyLamps=[[-9,9.4,6],[-4.6,8.6,9.6],[2.4,9.2,9.6],[7.6,9.8,6],[-11.6,10.4,1],[10.4,10.2,2]];
function w05GrannyTree(){ const t='#7a4a2c',t2='#5f3820',g=['#86b33c','#9ac64a','#6f9f32','#b3d158'], b=[
    [-3,0,-3,6,12,6,t],[-4.4,0,-4,8.8,2,8,t2],[-2.2,12,-2.2,4.4,4,4.4,t2],[2,8,-1,6,2,2,t2],[-8,9,-1,6,2,2,t2],
    [-11,13,-9,22,7,18,g[2]],[-13,15,-8,26,5,16,g[0]],[-10,20,-8,20,5,16,g[1]],[-7,25,-6,14,3.6,12,g[0]],[-4,28.6,-4,8,2.4,8,g[3]]];
  for(const q of [[-10,14.5],[-6,17],[-1,14.2],[4,16.5],[8.4,14.6],[-8,21.5],[-2,22],[5,21.5],[-4,26],[3,25.6],[11,17.5],[-12.6,17]])
    b.push([q[0],q[1],q[1]>=25?6:q[1]>=20?8:Math.abs(q[0]+0.9)>10?8:9,1.8,1.8,0.6,'#e8384f']);
  for(const q of w05GrannyLamps) b.push([q[0]+0.7,q[1]+2,q[2]+0.7,0.2,13-q[1]-2,0.2,'#3a2418']);
  return b; }
function w05GrannyGlow(){ const b=[]; for(const q of w05GrannyLamps) b.push([q[0],q[1],q[2],1.6,2,1.6,'#ffcf6a'],[q[0]+0.3,q[1]+0.3,q[2]+1.6,1,1.4,0.1,'#fff3c2']); return b; }
defWorld({n:5,name:'Caramel Orchard',theme:'orchard',levels:[w05l1,w05l2,w05l3,w05l4,w05l5],
  map:{
    /* gold stubble, russet leaf-fall and late grass, in patches */
    ground:(h,p)=>[p<0.3?['#e2b84a','#d8ad42']:p<0.52?['#c98a3a','#bf8034']:['#b7c652','#adbc4a'],['#9a6238','#8a5530']],
    pond:['#6fb8c9','#3f8fb0','#2a6a94'],
    scatter(M,c){ const r=c.r, cx=c.cx+0.5, cz=c.cz+0.5;
      /* a barn on the east hill, and a windmill on the west one */
      if(c.cx===25&&c.cz===9){ M.put(M.land,w05Barn(),cx,c.y,cz,0.42); M.put(M.glow,w05BarnGlow(),cx,c.y,cz,0.42); M.put(M.land,w05Silo(),cx+0.75,c.y,cz-0.1,0.42); return; }
      if(c.cx===17&&c.cz===8){ M.put(M.land,w05Mill(),cx,c.y,cz,0.62); M.spin(M.part(w05Sails(),cx,c.y+19*0.62*S8,cz+4.9*0.62*S8,0.62),'z',0.8); return; }
      /* rows of little apple trees */
      if(c.cx%2===0&&c.cz%2===1&&r<0.85&&c.clear(1.6)) M.put(M.flora,w05AppleTree(c.R),cx,c.y,cz,0.5,0.2);
      else if(r<0.1) M.put(M.land,w05Roll(),c.x,c.y,c.z,0.55);
      else if(r<0.2) M.put(M.land,w05Pumpkin(),c.x,c.y,c.z,0.55+c.r2*0.3);
      else if(r<0.26&&c.clear(2.2)) M.put(M.flora,w05Maple(c.R,pick(c.R,w05MapleCols)),c.x,c.y,c.z,0.5,0.2);
      else if(r<0.36) M.put(M.flora,w05Wheat(),c.x,c.y,c.z,0.8,1);
      else if(r<0.42) M.put(M.land,w05Fence(),cx,c.y,c.z,0.9);
      else if(r<0.48) M.put(M.land,w05LeafPile(c.R),c.x,c.y,c.z,0.9);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#ff9a3d','#ffc928','#e2542a']),size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    landmark(M,x,y,z){ M.put(M.flora,w05GrannyTree(),x,y,z-0.2,1,0.08); M.put(M.glow,w05GrannyGlow(),x,y,z-0.2,1);
      M.put(M.land,w05Press(),x+0.95,y,z+1.05,0.6); M.put(M.land,w05CartBody(),x-0.95,y,z+1.1,0.55); M.put(M.land,w05Pumpkin(),x-0.1,y,z+1.25,0.6);
      M.lamp(x,y+1.3,z+1.2,0xffc060,1.5,7); M.lamp(x-1,y+1.4,z+0.4,0xffc060,1,5); }
  }});
