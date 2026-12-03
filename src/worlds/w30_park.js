/* ================= World 30: Popcorn Park ================= */
/* A funfair at night, built on a pier. Striped tents and stalls on the boards, a Ferris wheel turning across the water,
   a roller coaster against the sky, strings of coloured bulbs, fireworks, and under it all a black sea that shows every
   light twice. It is the last world of Playland, and the fair's rides are the levels: the big wheel, whose gondolas go
   round their hubs; the coconut shy, all bumpers and things thrown; the hall of mirrors, where doors lead between
   mirrored rooms and Copycats copy every jump; the roller coaster, fast cars on rails with drops, and the helter-skelter
   beside it; and the big top, where Ringmaster Razzle bounces round his ring on a great ball. A fall lands in the sea,
   which can be swum out of. Its own creatures are Tick-Tock the wind-up toy and the tin duck from the shooting gallery;
   candyfloss (Puffs), Catherine wheels (Saws) and gulls (Swoops) are its skins. */

/* ---------- the tune ---------- */
/* ---------- the tune ---------- */
/* @song */
/* C major at a gallop: a fairground organ plays the tune, a glockenspiel doubles it an octave up, the bass goes oom and
   the chords go pah, and a snare rolls into every section with a crash on the one. */
SONGS.park=(()=>{
  const h='C6 . E6 . G6 - E6 C6  E6 D6 E6 C6 G5 - . .  A5 . C6 . F6 - C6 A5  ';
  const a=h+'G5 A5 G5 E5 C5 - . G5  B5 . D6 . F6 - D6 B5  B5 A5 B5 G5 D5 - . G5  C6 E6 G6 E6 C6 E6 G6 .  D6 . B5 . G5 - . . ';
  const t='G5 A5 G5 E5 C5 - . E5  F5 . A5 . D6 - A5 F5  G5 B5 D6 G6 F6 D6 B5 G5  C6 . G5 . E5 . G5 .  ';
  const a2=h+t+'C6 - - - . . G5 G5 ', a3=h+t+'C6 - - - C5 - . . ';
  const b='A5 - - C6 F6 - - .  A6 . G6 . F6 - C6 .  G5 - - C6 E6 - - .  G6 . F6 . E6 - C6 .  F#5 - - A5 D6 - - .  F#6 . E6 . D6 - C6 .  B5 . D6 . G6 . D6 .  F6 - D6 - B5 G5 A5 B5 ';
  const lead=a+a2+b+a3, up=lead.replace(/([A-G]#?)(\d)/g,(m,n,o)=>n+(+o+1));
  const ch='C C F C G7 G7 C G7  C C F C Dm G7 C C  F F C C D7 D7 G G7  C C F C Dm G7 C C';
  const d='k h s h k k s h ';
  return song({key:'C major',bpm:160,ec:0.5,fb:0.22},
    [{w:'square',v:0.046,h:2,g:0.82,s:0.75,vib:5,e:1,r:0.25,pan:-0.12},lead],
    [{w:'sine',v:0.065,h:4,g:0.3,r:0.35,pan:0.32},up],
    [{w:'square',v:0.02,g:0.4,lp:[5,1.5],pan:0.25},musChord(ch,8,'. . x . . . x .  . . x . . x x .','C4')],
    [{w:'triangle',v:0.25,g:0.6},musArp(ch,8,'1 . . . 5_ . . .  1 . . . 5_ . 5_ .','C2')],
    [{dr:1,v:0.9},('kx h s h k k s h '+d.repeat(6)+'k h s s s s s s ').repeat(2)+'kx h sp h k k sp h '+'k h sp h k k sp h '.repeat(6)+'k k s s s s s s '+'kx h s h k k s h '+d.repeat(6)+'k . s . s s sx . ']);
})();
/* @endsong */

/* ---------- models ---------- */
const w30BulbCols=['#ff5f8f','#ffd23e','#5fe0d0','#b58cff','#ff9a3d'];
const w30Sea=(a,b)=>({kind:'water',a,b,op:0.9,mirror:0.8,glint:b,far:80});
/* a prize stall: a counter, a striped awning, a sign, three prizes */
function w30Stall(c){ const w='#fff2d6',k='#6a4630',d=shade(c,0.72), b=[[-8,0,-5,16,5,10,k],[-8.4,5,-5.2,16.8,1,10.8,'#e2b278'],[-8,6,-5,1,9,1,k],[7,6,-5,1,9,1,k],[-8,6,-4.6,16,9,0.6,d],
    [-5,6,1.6,2.2,2.2,2.2,'#ffe14d'],[-1,6,1.6,2.2,3,2.2,'#5fe0d0'],[3,6,1.6,2.2,2.2,2.2,'#ff8fc7'],[-4,16.6,-1,8,3,1,c],[-3,17.4,0,6,1.4,0.2,w]];
  for(let i=0;i<8;i++) b.push([-9+i*2.25,15,-6,2.25,1.2,12,i%2?w:c],[-9+i*2.25,13.4,5.4,2.25,1.8,0.6,i%2?c:w]);
  return b; }
/* a popcorn cart */
function w30Cart(){ const r='#e8384f',w='#fff2d6',k='#2c2447',g='#ffc928', b=[[-5,2.4,-3,10,4.6,6,r],[-5,4,3,10,1.2,0.15,w],[-5.6,0,-3.4,2.8,2.8,0.8,k],[2.8,0,-3.4,2.8,2.8,0.8,k],[-5.6,0,2.6,2.8,2.8,0.8,k],[2.8,0,2.6,2.8,2.8,0.8,k],
    [-3.6,7,-1.8,7.2,3,3.6,'#ffe9a0'],[-2.6,10,-1.2,5.2,1,2.4,'#fff6d0'],[-4.6,7,-2.8,0.6,6.4,0.6,g],[4,7,-2.8,0.6,6.4,0.6,g],[-4.6,7,2.2,0.6,6.4,0.6,g],[4,7,2.2,0.6,6.4,0.6,g],[5,5,-0.4,2.4,0.6,0.8,g]];
  for(let i=0;i<6;i++) b.push([-6+i*2,13.4,-3.6,2,1.4,7.2,i%2?w:r]);
  return b; }
function w30LampM(){ const k='#3a3360'; return [[-0.5,0,-0.5,1,13,1,k],[-1.4,0,-1.4,2.8,0.8,2.8,k],[-1.6,13,-1.6,3.2,0.6,3.2,k],[-1,16.2,-1,2,0.5,2,k]]; }
/* a bunch of balloons tied to a post */
function w30BalloonPost(R){ const b=[[-0.4,0,-0.4,0.8,5,0.8,'#6a4630'],[-1.2,0,-1.2,2.4,0.8,2.4,'#4a3f6b']], n=3+((R()*2)|0);
  for(let i=0;i<n;i++){ const c=pick(R,w30BulbCols), x=(i-(n-1)/2)*2.8+(R()-0.5), y=9+R()*5, z=(R()-0.5)*2;
    b.push([x-0.1,5,z-0.1,0.2,y-5,0.2,'#e8e0ff'],[x-1.5,y,z-1.5,3,3.6,3,c],[x-1,y+3.6,z-1,2,0.6,2,shade(c,1.2)],[x-0.4,y-0.5,z-0.4,0.8,0.5,0.8,shade(c,0.8)],[x-1,y+2,z+1.5,0.8,1,0.12,WHITE]); }
  return b; }
function w30FlagPole(c){ return [[-0.4,0,-0.4,0.8,17,0.8,'#f4ead0'],[-1,0,-1,2,0.8,2,'#6a4630'],[0.4,13.6,-0.2,5,3,0.4,c],[5.4,14.4,-0.2,2,1.4,0.4,c],[-0.7,17,-0.7,1.4,1.4,1.4,'#ffc928']]; }
function w30Bucket(){ const r='#e8384f'; return [[-1.5,0,-1.5,3,3.4,3,r],[-1.6,0.8,-1.6,3.2,0.6,3.2,WHITE],[-1.6,2.2,-1.6,3.2,0.6,3.2,WHITE],[-1.3,3.4,-1.3,2.6,1,2.6,'#fff6d0'],[-0.6,4.4,-0.6,1.4,0.7,1.4,'#ffe9a0']]; }
function w30Spill(){ return [[-1.6,0,-0.6,1,0.7,1,'#fff6d0'],[0,0,0.2,0.9,0.6,0.9,'#ffe9a0'],[1.2,0,-0.5,0.8,0.7,0.8,'#fff6d0'],[-0.4,0,-1.2,0.7,0.5,0.7,WHITE]]; }
function w30Barrel(c){ const w='#fff2d6'; return [[-2,0,-2,4,5,4,c],[-2.2,1,-2.2,4.4,0.7,4.4,w],[-2.2,3.3,-2.2,4.4,0.7,4.4,w],[-1.6,5,-1.6,3.2,0.3,3.2,shade(c,1.2)]]; }
/* a small striped tent, for the boards and for the island */
function w30TentS(c){ const w='#fff2d6', b=[[-2,0,6,4,6,0.3,'#2c2447'],[-0.4,19.4,-0.4,0.8,5,0.8,'#f4ead0'],[0.4,22,-0.2,4,2.2,0.4,'#ffe14d']];
  for(let i=0;i<6;i++) b.push([-9+i*3,0,-6,3,9,12,i%2?w:c]);
  for(let k=0;k<4;k++){ const s=10.5-k*2.6; b.push([-s,9+k*2.6,-s*0.7,2*s,2.6,s*1.4,k%2?w:c]); }
  return b; }
function w30BalloonM(c){ return [[-1.5,0,-1.5,3,3.6,3,c],[-1,3.6,-1,2,0.6,2,shade(c,1.2)],[-0.3,-0.6,-0.3,0.6,0.6,0.6,shade(c,0.8)],[-0.06,-5,-0.06,0.12,4.4,0.12,WHITE],[-1,2,1.5,0.8,1,0.12,WHITE]]; }
/* the far view's moving parts, in tiles: a gondola hung from its pivot, the coaster's train, a carousel and its bulbs */
function w30Gondola(c){ return [[-0.05,-0.6,-0.05,0.1,0.6,0.1,'#b9a8e8'],[-0.75,-0.8,-0.5,1.5,0.2,1,'#f4e9dc'],[-0.65,-1.9,-0.45,1.3,0.7,0.9,c],[-0.65,-1.2,-0.45,0.12,0.4,0.9,c],[0.53,-1.2,-0.45,0.12,0.4,0.9,c]]; }
function w30TrainM(){ return [[-2.2,0,-0.4,1.3,0.7,0.8,'#ff4f7b'],[-0.65,0,-0.4,1.3,0.7,0.8,'#ffd23e'],[0.9,0,-0.4,1.3,0.7,0.8,'#5fe0d0'],[-1.8,0.7,-0.2,0.5,0.4,0.4,'#fff2d6'],[-0.25,0.7,-0.2,0.5,0.4,0.4,'#fff2d6'],[1.3,0.7,-0.2,0.5,0.4,0.4,'#fff2d6']]; }
function w30CarouM(){ const r='#e8384f',w='#fff2d6',g='#ffc928', b=[[-0.3,0.4,-0.3,0.6,4,0.6,g],[-3.2,4.2,-3.2,6.4,0.5,6.4,r],[-2.4,4.7,-2.4,4.8,0.5,4.8,w],[-1.5,5.2,-1.5,3,0.5,3,r],[-0.5,5.7,-0.5,1,0.7,1,g]];
  [[2.2,0,'#ff8fc7'],[-2.2,0,'#5fe0d0'],[0,2.2,'#ffd23e'],[0,-2.2,'#b58cff']].forEach(q=>b.push([q[0]-0.08,0.4,q[1]-0.08,0.16,3.8,0.16,g],[q[0]-0.5,1.4,q[1]-0.25,1,0.6,0.5,w],[q[0]+0.3,1.9,q[1]-0.2,0.35,0.5,0.4,w],[q[0]-0.2,2,q[1]-0.27,0.4,0.15,0.54,q[2]]));
  return b; }
function w30CarouGlow(){ const b=[]; for(let i=0;i<4;i++) for(const s of [-1,1]){ const u=-2.8+i*1.87; b.push([u-0.15,3.85,s*3.2-0.15,0.3,0.3,0.3,w30BulbCols[i%5]],[s*3.2-0.15,3.85,u-0.15,0.3,0.3,0.3,w30BulbCols[(i+2)%5]]); } return b; }
/* a striped tent for the far pier, in tiles: striped walls, a stepped roof, a pennant, bulbs under the eaves, a lit door */
function w30BigTent(far,glow,x,y,z,w,h,c){ const cr='#f4e9dc', n=Math.max(4,Math.round(w/1.6)), sw=w/n, hh=w*0.11;
  for(let i=0;i<n;i++) far.push([x-w/2+i*sw,y,z-w*0.35,sw,h,w*0.7,i%2?cr:c]);
  for(let k=0;k<5;k++){ const s=w*0.56*(1-k/5.2); far.push([x-s,y+h+k*hh,z-s*0.7,2*s,hh,s*1.4,k%2?c:cr]); }
  const top=y+h+5*hh; far.push([x-0.12,top,z-0.12,0.24,w*0.22,0.24,cr],[x+0.12,top+w*0.12,z-0.05,w*0.16,w*0.09,0.1,'#ffe14d']);
  for(let i=0;i<=n;i++) glow.push([x-w/2+i*sw-0.16,y+h-0.45,z+w*0.35+0.05,0.32,0.32,0.12,w30BulbCols[i%5]]);
  glow.push([x-w*0.08,y,z+w*0.35+0.06,w*0.16,h*0.6,0.06,'#ffd27a']);
}
/* skins: a candyfloss for the puff, a Catherine wheel for the saw (the gull is the swoop in white) */
function w30Floss(){ const p='#ff9fd6',l='#ffc9ea',d='#e56fb4'; return [[-2.5,1,-2.5,5,5,5,p],[-1.8,0.4,-1.8,3.6,6.2,3.6,l],[-3.1,1.8,-1.8,6.2,3.4,3.6,p],[-1.8,1.8,-3.1,3.6,3.4,6.2,p],
  ...eye(-2.1,3.1,2.5,1.7,1.7,0.8,0.9,0.5,0.3),...eye(0.4,3.1,2.5,1.7,1.7,0.8,0.9,0.4,0.3),[-0.7,2.1,2.5,1.4,0.5,0.15,INK],
  [-0.5,-2.6,-0.5,1,3,1,'#fff2d6'],[-0.3,-3.4,-0.3,0.6,0.8,0.6,'#e8d9b0'],[-3.6,5,-0.5,1.1,1.1,1,l],[2.6,5.4,-0.5,1.1,1.1,1,l],[-0.6,6.6,-0.6,1.2,1,1.2,d]]; }
function w30Cath(){ const b=[[-2.6,-2.6,-0.5,5.2,5.2,1,'#ff4f7b'],[-3.9,-0.9,-0.6,7.8,1.8,1.2,'#ffe14d'],[-0.9,-3.9,-0.6,1.8,7.8,1.2,'#5fe0d0'],[-1.3,-1.3,-0.9,2.6,2.6,1.8,WHITE],[-0.9,-0.2,0.9,0.6,0.7,0.12,INK],[0.3,-0.2,0.9,0.6,0.7,0.12,INK],[-0.5,-0.9,0.9,1,0.3,0.12,INK]];
  for(const q of [[3.4,0.9],[-4.4,-1.9],[-1.9,3.4],[0.9,-4.4]]) b.push([q[0],q[1],-0.4,1,1,0.8,'#fff3a0']);
  return b; }
/* a coconut from the shy, for the hatches to roll out; and a Copycat in the hall of mirrors is a reflection gone astray */
function w30Coconut(){ const c='#8a5a34',d='#6a4024',h='#b98a5a'; return [[-3,-3.4,-3.2,6,6.8,6.4,c],[-3.5,-2.8,-2.8,7,5.6,5.6,c],[-2.6,-3.8,-2.6,5.2,7.6,5.2,d],[-3.2,2,-1,1.2,1,1,h],[1.6,-2.6,2.6,1,1,0.9,h],[-2.4,-1.2,3,0.8,0.8,0.6,h],
  [-1.4,0.6,3.15,0.9,0.9,0.15,'#2c1a10'],[0.5,0.6,3.15,0.9,0.9,0.15,'#2c1a10'],[-0.45,-1,3.15,0.9,0.9,0.15,'#2c1a10']]; }
function w30Mirror(){ return recolor(mCopycat(),{'#5fb0ff':'#c9d8f0','#2f7fe0':'#8a9ac8','#d9efff':'#ffffff'}); }
/* Tick-Tock, a wind-up tin toy: it marches while its spring lasts, then stands and whirrs while the key turns back */
function w30ToyM(){ const c='#4d96ff',d='#2b59c3',y='#ffd23e',r='#ff4f7b'; return [[-2.8,1.2,-2.4,5.6,4.2,4.8,c],[-2.2,5.4,-1.8,4.4,1,3.6,d],[-0.5,6.4,-0.5,1,0.8,1,r],
  ...eye(-2.2,2.8,2.4,1.9,1.8,0.9,1,0.8,0.35),...eye(0.3,2.8,2.4,1.9,1.8,0.9,1,0.2,0.35),[-1.2,1.6,2.4,2.4,0.7,0.2,'#fff2d6'],[-0.9,1.7,2.6,0.4,0.5,0.1,d],[0.5,1.7,2.6,0.4,0.5,0.1,d],
  [-2.6,0,-1.4,2,1.2,3.4,y],[0.6,0,-1.4,2,1.2,3.4,y],[-3.4,2.4,-0.6,0.6,1.6,1.2,d],[2.8,2.4,-0.6,0.6,1.6,1.2,d],[-2.8,4.6,2.4,5.6,0.5,0.15,y]]; }
function w30ToyKey(){ const g='#c9d2e2'; return [[-0.35,-0.35,-1.6,0.7,0.7,1.6,g],[-1.7,-0.5,-2.4,1.4,1,0.8,'#ffc928'],[0.3,-0.5,-2.4,1.4,1,0.8,'#ffc928']]; }
defEnemy('parkToy',{h:0.8,stomp:true, init(e){ e.vx=-2.8; e.wind=1.8; e.dir=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.key=vmesh('w30ToyKey',w30ToyKey); u.key.position.set(0,3.2*S8,-2.4*S8); g.add(vmesh('w30Toy',w30ToyM),u.key); return g; },
  tick(e,dt){ e.wind-=dt;
    if(e.wind<=0){ if(e.vx){ e.dir=sgn(e.vx); e.vx=0; e.wind=1; } else { e.vx=e.dir*2.8; e.wind=1.8; } }
    if(e.vx&&ledgeAhead(e)) e.vx=-e.vx;
    walk(e,dt); },
  anim(e,m,dt,time){ const dir=e.vx?sgn(e.vx):e.dir; m.rotation.y=dir*0.8; m.rotation.z=e.vx?Math.sin(time*22+e.x)*0.08:0; m.userData.key.rotation.z+=dt*(e.vx?10:-4); }});

/* ---------- the tin duck ---------- */
/* A duck from the shooting gallery, cut from tin and painted, that runs to and fro on its rail in the air. Its sides
   hurt; a stomp knocks it flat with a clang (and bounces the hero, as any stomp does), and a moment later it springs
   up again. Strings of them make a way across the water. Options: rx how far it runs (to the right of where it is
   put; 0 to stand still), sp how fast, phase. */
function w30DuckM(){ const y='#ffd23e',o='#ff9a3d',d='#d9a21a',w='#fff2d6',k='#3a3360'; return [
  [-3.4,1.2,-0.8,6.2,3.2,1.6,y],[-2.6,0.6,-0.8,4.6,0.8,1.6,d],[1.2,4.2,-0.8,2.8,2.8,1.6,y],[3.8,4.8,-0.6,1.8,0.9,1.2,o],[3.8,4.4,-0.6,1.4,0.4,1.2,'#d9601a'],
  [-3.4,4.4,-0.8,1.2,1.2,1.6,d],[-4.4,3.6,-0.8,1.2,1.2,1.6,y],[-1.8,2.6,0.85,3.2,1.2,0.15,o],[-1.4,2.2,0.9,2.4,0.4,0.12,w],
  [2.2,5.4,0.85,0.9,0.9,0.15,WHITE],[2.5,5.6,1,0.45,0.5,0.1,INK],[-0.4,-0.6,-0.3,0.8,1.4,0.6,'#8a8aa3'],[-1.6,-0.9,-0.4,3.2,0.4,0.8,k]]; }
/* the target painted on its back, as a part of its own so it can turn over when hit */
defEnemy('parkDuck',{w:1.1,h:0.9,fly:true,heavy:true,stomp:true,fireproof:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.sp=d.sp||1.2; e.t=d.phase||0; e.down=0; e.dir=1; },
  mesh:()=>G1('w30Duck',w30DuckM),
  box:e=>e.down>0?null:[e.y,e.h],
  stomped(e){ e.down=2.4; soundAt(e.x); sfx.bump(); burst(e.x,e.y+0.6,'#ffd23e',5,3,0.1,0.3); },
  tick(e,dt){ e.down=Math.max(0,e.down-dt); const u=0.5-0.5*Math.cos(e.t*e.sp*2/Math.max(1,e.rx)); if(e.rx>0){ const nx=e.ox+u*e.rx; e.dir=nx>=e.x?1:-1; e.x=nx; } e.y=e.oy; },
  anim(e,m,dt,time){ const q=m.children[0]; q.rotation.x=e.down>0?-1.45*Math.min(1,(2.4-e.down)*6,e.down*4):0; q.rotation.y=e.dir<0?Math.PI:0; m.position.y=e.y+Math.abs(Math.sin(time*5+e.ox))*0.06; }});

/* ---------- Ringmaster Razzle, the world's boss ---------- */
/* top hat, moustache, red coat; the ball he rides is a mesh of its own, so it can turn under him */
function w30bRazzle(){ const r='#e8384f',rd='#a81f38',g='#ffc928',k='#2c2447',sk='#ffd9b0'; return [
  [-3,0,-2.4,6,5.4,4.8,r],[-3.2,0,-2.6,6.4,1,5.2,rd],[-0.6,0.6,2.4,1.2,4.6,0.2,WHITE],[-0.4,3.6,2.6,0.8,0.8,0.15,g],[-0.4,2,2.6,0.8,0.8,0.15,g],[-3,4.2,2.4,1.6,1.2,0.2,g],[1.4,4.2,2.4,1.6,1.2,0.2,g],
  [-2.6,5.4,-2.2,5.2,3.8,4.4,sk],...eye(-2.1,7,2.2,1.7,1.5,0.8,0.9,0.7,0.3),...eye(0.4,7,2.2,1.7,1.5,0.8,0.9,0.2,0.3),[-2.3,8.6,2.2,2,0.5,0.4,k],[0.3,8.6,2.2,2,0.5,0.4,k],
  [-0.5,6.4,2.2,1,0.7,0.6,'#ff9a8a'],[-2.6,5.7,2.2,2.2,0.7,0.5,k],[0.4,5.7,2.2,2.2,0.7,0.5,k],[-3.2,5.9,2.2,0.7,1,0.4,k],[2.5,5.9,2.2,0.7,1,0.4,k],
  [-3.6,9.2,-3.2,7.2,0.7,6.4,k],[-2.4,9.9,-2,4.8,4,4,k],[-2.5,10.3,-2.1,5,0.9,4.2,r],[-0.5,11.6,2,1,1,0.15,g],
  [-4.4,2,-0.8,1.4,3.2,1.6,r],[3,2,-0.8,1.4,3.2,1.6,r],[-4.6,1,-0.9,1.8,1.2,1.8,WHITE],[2.8,1,-0.9,1.8,1.2,1.8,WHITE]]; }
function w30bBall(){ const a='#ffe14d',b_='#4d96ff',r='#ff4f7b'; return [[-4,-4,-4,8,8,8,a],[-4.6,-2.6,-2.6,9.2,5.2,5.2,a],[-2.6,-4.6,-2.6,5.2,9.2,5.2,a],[-2.6,-2.6,-4.6,5.2,5.2,9.2,a],
  [-4.1,-1,-4.1,8.2,2,8.2,b_],[-1,-4.1,-4.1,2,8.2,8.2,r]]; }
function w30bJuggle(){ return [[-2,-2,-2,4,4,4,'#ff4f7b'],[-1.4,-2.4,-1.4,2.8,4.8,2.8,'#ff4f7b'],[-2.1,-0.6,-2.1,4.2,1.2,4.2,WHITE],[-0.6,0.9,2,1.2,0.9,0.12,'#ffe14d']]; }
/* He bounces round the ring on his great ball, juggling as he goes, too busy with his clubs to be landed on. On every
   other bounce the balls he juggles go up (they circle over his head the bounce before, and are thrown on the next
   landing), falling in arcs round the hero. Every fifth bounce he slips off and sits on the sawdust seeing stars, for
   two seconds or so: stomp him then. For his last two stomps he adds a turn: he stops on top of the ball, wobbling
   and drumming his heels (the tell), and kicks it off along the floor at the hero, to be jumped, before he tumbles
   down. A stomp sends him bouncing back up onto the ball. */
defBoss('razzle','Ringmaster Razzle','Ringmaster Razzle takes a last bow, falls off his ball and is shot out of his own cannon, into the sea. The show is over, and every bulb on the pier lights up at once.',{
  init(e,d){ bossInit(e,d); e.w=1.9; e.h=3; e.st='ride'; e.stT=0; e.dir=-1; e.n=0; e.rot=0; e.spiky=true; e.kicked=0; },
  mesh(){ const g=new T.Group(), b=vmesh('w30RazBall',w30bBall), m=vmesh('w30Razzle',w30bRazzle); b.scale.setScalar(1.25); m.scale.setScalar(1.25); g.add(m,b);
    const j=[]; for(let i=0;i<3;i++){ const q=vmesh('w30Juggle',w30bJuggle); q.scale.setScalar(0.7); g.add(q); j.push(q); }
    Object.assign(g.userData,{ball:b,man:m,jug:j}); return g; },
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, late=e.hp<=6; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    if(e.st==='walk') e.st='ride';
    e.spiky=e.st!=='down';
    if(e.st==='ride'){ e.vx=e.dir*(3.1+rage*1.8); e.h=3;
      if(e.onGround){ e.n++; e.vy=12.5; e.onGround=false;
        if(e.n%5===0){ if(late){ e.st='wobble'; e.stT=0.8; e.vx=0; e.vy=0; e.onGround=true; soundAt(e.x); sfx.bossRoar(); }
          else { e.st='down'; e.stT=2.2-rage*0.5; e.vx=0; e.vy=6; e.h=1.7; soundAt(e.x); sfx.thud(); } }
        else if(e.n%2===0&&!p.dead){ const k=rage>0.35?[-2.5,0,2.5]:[-1.5,1.5]; for(const o of k) throwAt(e.x,e.y+3,clamp((p.x-e.x)/1.1+o,-9,9),10,w30bJuggle,'w30Jball',{r:0.36,col:'#ff4f7b'}); soundAt(e.x); sfx.spit(); } } }
    else if(e.st==='wobble'){ e.vx=0; if(Math.random()<dt*14) dust(e.x+(Math.random()-0.5)*1.6,e.y,1,0);
      if(e.stT<=0){ const d=p.x<e.x?-1:1; e.kicked=1; throwAt(e.x+d*0.6,e.y+0.72,d*6.4,0,w30bBall,'w30RollBall',{g:0,flat:true,r:0.7,scale:1.3,col:'#ffe14d',life:5}); soundAt(e.x); sfx.kick();
        e.st='down'; e.stT=2.2-rage*0.5; e.vy=5; e.vx=-d*1.5; e.h=1.7; } }
    else if(e.st==='down'){ e.h=1.7; if(e.onGround) e.vx=0; if(e.stT<=0&&e.onGround){ e.st='ride'; e.vy=12; e.onGround=false; e.kicked=0; e.dir=p.x<e.x?-1:1; } }
    bossMove(e,dt); if(e.wall&&e.st==='ride') e.dir=-e.dir; if(e.st==='ride') e.rot-=e.vx*dt/0.8; },
  hurt(e){ e.st='ride'; e.n=1; e.vy=13; e.onGround=false; e.h=3; e.kicked=0; e.dir=player.x<e.x?-1:1; },
  anim(e,m,dt,time){ const u=m.userData, riding=e.st==='ride'||e.st==='wobble', toss=riding&&e.n%2===1&&e.st==='ride';
    u.ball.visible=!e.kicked; u.ball.position.set(riding?0:1.4,0.74,riding?0:-0.4); u.ball.rotation.z=e.rot;
    u.man.position.y=riding?1.45:0; u.man.rotation.y=(player.x>e.x?1:-1)*0.6;
    u.man.rotation.z=e.st==='wobble'?Math.sin(time*30)*0.22:riding?Math.sin(time*7)*0.12:Math.sin(time*5)*0.2;
    /* the balls he juggles: a low ring while he rides, flung high over his hat the bounce before he throws them */
    u.jug.forEach((q,i)=>{ q.visible=riding&&e.st==='ride'; const a=time*(toss?9:6)+i*2.09, r=toss?1.1:0.8; q.position.set(Math.cos(a)*r,(toss?3.9:2.9)+Math.sin(a)*r*(toss?1:0.5),0.6); });
    if(!riding) bossStars(e,time); bossBlink(e,m,time); }});

THEMES.park={ music:'park', air:'crowd',
  /* dusk: the sun going down behind the coaster, and the lights just on */
  sky:['#27267a','#a2508f','#ffa46a'], skyMid:0.52, glowCol:0xffb060, sunGlow:0.9, stars:0.25, cloud:0.35, cloudCol:'#ffb0a0', cloudShade:'#7a4a8a', cloudY:0.58,
  fog:0x6a4484, fogNear:22, fogFar:170,
  hemiSky:0xd9c4ff, hemiGround:0x7a5670, hemiI:0.66, sunI:0.6, sunCol:0xffc08a, sunDir:[-0.62,0.42,0.5],
  top:'#c98f5c', topS:['#d39a66','#b98050','#c58a58','#dba672'], dirt:'#8a5c3c', dirtS:['#7a5033','#9a6a46','#6f472c'], cap:'#d9a66e', capL:'#f2c690', capD:'#6a442a', stone:true,
  brick:['#e8504a','#8a2630','#ffb0a0'], hard:['#f4ead0','#fffaf0','#b9a888'], pipe:['#ff5fa2','#ffc2dc','#b02a6a','#3a0f2a'],
  semi:'plank', plat:['#ffc928','#c98a00'], dust:'#fff3d6', back:-7,
  liquid:w30Sea('#2a2a6a','#ffcf9a'),
  bounce:{kind:'tramp',cols:['#ff4f7b','#ffd0dc','#b02a4d']}, bounceCol:'#ffffff',
  stackCols:['#ff4f7b','#ffe14d','#4d96ff'],
  /* ropes are trapeze ropes with a gilt bar; bumpers are the coconut shy's striped drums; carts are coaster cars on a
     lilac track; cracked blocks are stacks of prize crates; doors are mirror frames */
  rope:['#f4e9dc','#c9b8a0','#ffc928'], bumper:['#3a7ad8','#fff2d6','#ffe14d'], door:['#ffc928','#c9d8f0','#e8384f'],
  cart:['#e8384f','#ffe14d','#2c2447'], rail:['#b9a8e8','#5a4a8a'], crack:['#e8b878','#fff0c9','#a8784a'], scale:['#ffc928','#c98a00'],
  kiteCols:['#ff5f8f','#ffd23e','#5fe0d0','#b58cff','#ff9a3d'], geyser:['#fff6d0','#ffe9a0'], rollerCol:'#ffe14d',
  skins:{roller:w30Coconut,copycat:w30Mirror,puff:w30Floss,saw:w30Cath,swoop:()=>mSwoop('#fdfdff','#aeb7c9','#ffb02e'),swoopWL:()=>mSwoopWing(-1,'#aeb7c9','#ffffff'),swoopWR:()=>mSwoopWing(1,'#aeb7c9','#ffffff')},
  disc:['#ff9a3d',null,'#b3520f'], discY:6.5, discX:0.6, rays:0.45,
  bloom:1.2, hi:0.26, sat:1.1, vig:0.48, grade:{shadow:[0.92,0.9,1.12],high:[1.1,1.0,0.9]},
  fw:0.1, cloudTint:'#c9809a',
  looks:[null,
    /* 2: twilight, the moon up */
    {sky:['#141452','#4b318a','#c9608c'],fog:0x40306e,stars:0.6,hemiSky:0xb4a8ff,hemiGround:0x5a4470,hemiI:0.63,sunCol:0xffc49a,sunI:0.52,sunDir:[-0.45,0.6,0.55],disc:['#fff6e0',null,'#c9b8e0'],discY:15,discX:1,
      glowCol:0xd9c8ff,sunGlow:0.5,cloud:0.3,cloudCol:'#8a6ab0',cloudShade:'#3a2a66',rays:0.2,liquid:w30Sea('#1a1c54','#ffd9a0'),fw:0.14,cloudTint:'#5a4688'},
    /* 3: full night */
    {sky:['#05061e','#11123f','#33245f'],fog:0x1c1a48,stars:1,shoot:1,neb:['#33308a','#7a2a6a'],nebI:0.3,hemiSky:0x9aa0ff,hemiGround:0x4a3a66,hemiI:0.62,sunCol:0xffcf9a,sunI:0.52,sunDir:[-0.4,0.68,0.55],
      disc:['#fff6e0',null,'#c9b8e0'],discY:15.5,discX:-0.8,glowCol:0xc9d0ff,sunGlow:0.45,cloud:0.2,cloudCol:'#3a3a78',cloudShade:'#1a1a44',rays:0.15,liquid:w30Sea('#0c1034','#ffd9a0'),fw:0.16,cloudTint:'#2e2a60',
      grade:{shadow:[0.88,0.9,1.16],high:[1.1,1.02,0.9]}},
    /* 4: fireworks night */
    {sky:['#0a0530','#2a1160','#70307a'],fog:0x2a1c58,stars:0.8,neb:['#5a2ab0','#c03a7a'],nebI:0.5,hemiSky:0xb09aff,hemiGround:0x5a3a70,hemiI:0.63,sunCol:0xffc0a0,sunI:0.5,sunDir:[-0.4,0.68,0.55],
      disc:['#fff6e0',null,'#c9b8e0'],discY:16,discX:1.2,glowCol:0xe0b0ff,sunGlow:0.45,cloud:0.15,cloudCol:'#4a2a78',cloudShade:'#1a1040',rays:0.15,liquid:w30Sea('#100a38','#ffb0d0'),fw:0.75,cloudTint:'#3a2a6a'},
    /* 5: the big top, from the inside */
    {sky:['#07051c','#190f3a','#3a183a'],fog:0x2a1228,fogNear:26,stars:0.9,hemiSky:0xffe2c4,hemiGround:0x7a4a50,hemiI:0.68,sunCol:0xfff0cc,sunI:0.6,sunDir:[-0.25,0.85,0.45],
      disc:['#fff6e0',null,'#c9b8e0'],discY:15.5,discX:-0.9,glowCol:0xc9d0ff,sunGlow:0.4,cloud:0.1,cloudCol:'#3a2a58',cloudShade:'#1a1030',rays:0.1,liquid:w30Sea('#0c0a2c','#ffd9a0'),fw:0.14,tent:1,cloudTint:'#2a2050',
      bloom:1.1,grade:{shadow:[1.0,0.9,0.98],high:[1.1,1.02,0.92]}}],
  /* the far view: a town across the bay, a roller coaster with its train, a Ferris wheel that turns, a second pier of
     tents and stalls and a carousel, searchlights, loose balloons, fireworks, and bulbs strung along the back of the boards */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, sea=S.L.liquidY, tx=TH.tent&&S.L.tentX?S.L.tentX:1e9, out=Math.min(W+70,tx+30);
    skyDisc(TH.disc,null,TH.discY||15);
    /* the level's own wheels: behind each ring of cars a rim of beads and bulbs turning with them, an arm from the hub
       out to every car, and legs down to the sea */
    { const seen={}, cars=(S.L.plats||[]).filter(d=>d.axis==='c');
      for(const d of cars){ const cx=d.x+d.w/2, cy=d.y-0.2, r=d.range, k=cx+','+cy+','+r; if(seen[k]) continue; seen[k]=1;
        const z=-1.7, nb=Math.round(r*14), rim=[], bl=[[-0.45,-0.45,0.1,0.9,0.9,0.4,'#ffe9a0']];
        for(let i=0;i<nb;i++){ const a=i/nb*6.2832, x=Math.cos(a)*r, y=Math.sin(a)*r; if(i%7===0) bl.push([x-0.22,y-0.22,0.1,0.44,0.44,0.3,w30BulbCols[(i/7|0)%5]]); else rim.push([x-0.16,y-0.16,-0.15,0.32,0.32,0.3,'#b9a8e8']); }
        for(let i=0;i<6;i++){ const a=i/6*3.1416; for(let s=-r;s<=r;s+=0.5) rim.push([Math.cos(a)*s-0.08,Math.sin(a)*s-0.08,-0.25,0.16,0.16,0.16,'#8a7ab8']); }
        const g=new T.Group(); g.position.set(cx,cy,z); g.add(new T.Mesh(tmpGeo(voxGeo(rim,1)),MAT.vox),new T.Mesh(tmpGeo(voxGeo(bl,1)),MAT.glow)); world.add(g);
        const sp=d.speed; critters.push({tick(dt,time){ g.rotation.z=time*sp*0.5; }});
        for(let i=0;i<8;i++){ const u=i/8, hh=(cy-sea+1)/8; for(const s of [-1,1]) far.push([cx+s*(1-u)*r*0.6-0.2,sea-1+i*hh,z-0.6,0.4,hh+0.05,0.4,'#5a4a8a']); }
        lamps.push({x:cx,y:cy,z:-1,col:0xffd9a0,power:0.9,reach:6}); }
      /* an arm from the hub to each car */
      for(const d of cars){ const cx=d.x+d.w/2, cy=d.y-0.2, m=new T.Mesh(geo('w30Arm',()=>[[0,-0.07,-0.07,1,0.14,0.14,'#c9b8f0']],1),MAT.vox); m.position.set(cx,cy,-1.3); world.add(m);
        critters.push({tick(){ if(typeof plats==='undefined') return; for(const pl of plats) if(pl.ax==='c'&&pl.ox===d.x&&pl.oy===d.y&&pl.ph===d.phase){ const dx=pl.x+d.w/2-cx, dy=pl.y-0.2-cy; m.scale.x=Math.hypot(dx,dy); m.rotation.z=Math.atan2(dy,dx); return; } }}); } }
    /* the town across the bay */
    for(let x=-70;x<out;x+=4+R()*5){ const w=3.5+R()*4, h=3+R()*9; far.push([x,sea-1,-88,w,h+1,4,pick(R,['#2a2258','#322a66','#261e50'])]);
      for(let k=0;k<3;k++) if(R()<0.7) gf.push([x+0.5+R()*(w-1.2),sea+0.6+R()*(h-1.2),-85.9,0.5,0.6,0.1,pick(R,['#ffd27a','#ffe9a0','#ff9a6a'])]); }
    /* the roller coaster, and the train that runs along it */
    for(let i=0;i<Math.max(1,Math.round(W/170));i++){ const x0=W*(0.1+0.52*i)+R()*24, len=80+R()*30, z=-52-R()*6;
      const hgt=x=>sea+3.5+Math.sin(x/len*Math.PI)*(8.5+5.5*Math.sin(x*0.17+x0)+2*Math.sin(x*0.43)); let py=hgt(0);
      for(let x=0;x<=len;x+=2.5){ const y=hgt(x); far.push([x0+x-0.2,sea-1,z-0.2,0.45,y-sea+1,0.45,'#3d2f6e'],[x0+x-2.5,Math.min(y,py)-0.15,z-0.7,2.7,Math.abs(y-py)+0.55,1.4,'#6f52b0']);
        if((x/2.5)%2===0) far.push([x0+x-2.5,sea+1.2+((x/5)%2)*2.2,z-0.1,5,0.3,0.3,'#3d2f6e']);
        gf.push([x0+x-0.25,y+0.45,z+0.5,0.5,0.5,0.3,w30BulbCols[(x/2.5|0)%5]]); py=y; }
      const m=new T.Mesh(geo('w30Train',w30TrainM,1),MAT.vox); world.add(m);
      critters.push({tick(dt,time){ const s=(time*7+x0)%len; m.position.set(x0+s,hgt(s)+0.5,z+0.2); }}); }
    /* the Ferris wheel: a rim and spokes that turn as one, bulbs on the rim, and gondolas that stay upright */
    for(let i=0;i<Math.max(1,Math.round(W/190));i++){ const x=W*(0.3+0.45*i)+R()*16, r=9, y=sea+r+3.5, z=-36, n=16, g=new T.Group(); if(x>tx) continue;
      g.position.set(x,y,z);
      for(let k=0;k<4;k++){ const m=new T.Mesh(geo('w30Spoke',()=>[[-r,-0.12,-0.12,2*r,0.24,0.24,'#8a7ab8']],1),MAT.vox); m.rotation.z=k*Math.PI/4; g.add(m); }
      const seg=2*r*Math.sin(Math.PI/n)+0.1, ri=r*Math.cos(Math.PI/n), bl=[[-0.9,-0.9,0.1,1.8,1.8,0.5,'#ffe9a0']];
      for(let k=0;k<n;k++){ const a=(k+0.5)/n*6.2832, m=new T.Mesh(geo('w30Rim',()=>[[-seg/2,-0.18,-0.25,seg,0.36,0.5,'#b9a8e8']],1),MAT.vox); m.position.set(Math.cos(a)*ri,Math.sin(a)*ri,0); m.rotation.z=a+Math.PI/2; g.add(m);
        const b=k/n*6.2832; bl.push([Math.cos(b)*r-0.3,Math.sin(b)*r-0.3,0.2,0.6,0.6,0.3,w30BulbCols[k%5]],[Math.cos(b)*r*0.5-0.2,Math.sin(b)*r*0.5-0.2,0.2,0.4,0.4,0.3,w30BulbCols[(k+2)%5]]); }
      g.add(new T.Mesh(tmpGeo(voxGeo(bl,1)),MAT.glow)); world.add(g);
      const gs=[]; for(let k=0;k<8;k++){ const c=w30BulbCols[k%5], m=new T.Mesh(geo('w30Gond'+c,()=>w30Gondola(c),1),MAT.vox); world.add(m); gs.push(m); }
      critters.push({tick(dt,time){ const a0=time*0.22; g.rotation.z=a0; for(let k=0;k<8;k++){ const a=a0+k*0.7854; gs[k].position.set(x+Math.cos(a)*r,y+Math.sin(a)*r,z+0.3); } }});
      for(let k=0;k<8;k++){ const u=k/8, hh=(y-sea)/8; for(const s of [-1,1]) far.push([x+s*(1-u)*r*0.55-0.3,sea+k*hh,z-0.9,0.6,hh+0.05,0.5,'#5a4a8a']); }
      far.push([x-r*0.7,sea-1,z-2.5,r*1.4,1.6,4,'#5a4032']); }
    /* the other pier: boards on the water, a rail of bulbs, tents, stalls with their lamps lit, now and then a carousel */
    let seg=0;
    for(let x=-30;x<out;){ const len=24+R()*20;
      far.push([x,sea-1.4,-28,len,2,15,'#5a4032'],[x,sea+0.6,-13.3,len,0.4,0.25,'#f4e9dc']);
      for(let px=x+1;px<x+len;px+=6){ far.push([px-0.12,sea+0.6,-13.4,0.24,4.6,0.24,'#f4e9dc']); if(px+6<x+len) for(let k=1;k<6;k++){ const u=k/6; gf.push([px+u*6-0.14,sea+5-Math.sin(u*Math.PI)*1.1,-13.4,0.28,0.28,0.2,w30BulbCols[(k+seg)%5]]); } }
      w30BigTent(far,gf,x+len*0.28,sea+0.6,-21,8+R()*3,4.5,pick(R,['#d83a4a','#3a7ad8','#e8a020','#c83a9a']));
      if(len>30) w30BigTent(far,gf,x+len*0.74,sea+0.6,-18.5,5.5+R()*2,3.4,pick(R,['#d83a4a','#2fb0a0','#e8a020']));
      for(let k=0;k<3;k++){ const sx=x+3+R()*(len-6); far.push([sx-1,sea+0.6,-15.5,2,1.6,1.6,pick(R,['#7a3a5a','#3a5a8a','#8a6a2a'])],[sx-1.2,sea+2.2,-15.7,2.4,0.4,2,pick(R,['#e8504a','#f4e9dc'])]); gf.push([sx-0.8,sea+1.1,-13.85,1.6,0.9,0.06,'#ffd27a']); }
      if(seg%2===1&&x+len<tx){ const cx=x+len*0.5, cy=sea+0.6, cz=-16.5, g=new T.Group(); far.push([cx-3,cy,cz-3,6,0.4,6,'#c9a0e8']);
        g.position.set(cx,cy,cz); g.add(new T.Mesh(geo('w30Carou',w30CarouM,1),MAT.vox),new T.Mesh(geo('w30CarouG',w30CarouGlow,1),MAT.glow)); world.add(g);
        critters.push({tick(dt,time){ g.rotation.y=time*0.6; }}); }
      x+=len+6+R()*8; seg++; }
    /* searchlights that sweep the sky */
    for(let i=0;i<Math.ceil(W/130);i++){ const bx=W*(0.15+0.7*R()), by=sea+2, bz=-25, h=30, ph=R()*6, m=S.addShaft(bx,by,bz,3,h,pick(R,['#fff1c8','#c8e0ff','#ffd0e8']),0);
      critters.push({tick(dt,time){ const a=Math.sin(time*0.35+ph)*0.6; m.rotation.z=-a; m.position.set(bx+Math.sin(a)*h/2,by+Math.cos(a)*h/2,bz); }}); }
    /* balloons that got away */
    for(let i=0;i<Math.ceil(W/36);i++){ const c=w30BulbCols[i%5], m=new T.Mesh(geo('w30Loose'+c,()=>w30BalloonM(c),0.4),MAT.vox), x0=R()*W, z=-9-R()*14, ph=R()*22, sp=0.5+R()*0.5; world.add(m);
      critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.4+ph)*1.5,sea+1.5+((time*sp+ph)%24),z); }}); }
    /* bulbs strung from pole to pole along the back of the boards, and the light they give */
    for(let x=-8;x<W+8;x+=9){ S.near.push([x*8-2,(sea-1)*8,-62,4,(9-sea)*8,4,'#f4ead0'],[x*8-3,64,-63,6,3,6,'#ffc928']);
      for(let k=1;k<12;k++){ const u=k/12; S.glow.push([(x+u*9)*8-1.2,(7.7-Math.sin(u*Math.PI)*1.5)*8-1.2,-61.2,2.4,2.4,2.4,w30BulbCols[((k+x)%5+5)%5]]); }
      if((x+8)%18===0) lamps.push({x:x+4.5,y:6.3,z:-6.4,col:0xffc890,power:1.2,reach:10}); }
    for(let x=-50;x<out;x+=30+R()*30) S.addCloud(x,13+R()*7,-50-R()*30,R,TH.cloudTint);
    S.addWeather('firefly',{n:34,cols:w30BulbCols,size:[0.09,0.09],box:[46,16,8],z:-3});
    if(TH.fw>0.4||TH.tent) S.addWeather('confetti',{n:70});
    /* fireworks: a streak up, then a ring of sparks high in the far sky; heard now and then, never often */
    if(TH.fw){ let wait=1.5+R()*2, quiet=3; const pend=[], cols=['#ff5f8f','#ffd23e','#5fe0d0','#b58cff','#ff9a3d','#ffffff','#7dffb0'];
      critters.push({tick(dt,time){ if(!(dt>0)) return; quiet-=dt; wait-=dt;
        if(wait<=0){ wait=(0.5+Math.random())/TH.fw; const x=camX+(Math.random()-0.5)*46, y=15+Math.random()*9, z=-42-Math.random()*26; if(x>tx-6) return;
          pend.push({t:0.42,x,y,z,c:pick(Math.random,cols)}); spawnPart(x,y-9,z,'#fff3c0',0,21,0,0.42,0.5,0,true,{spin:0});
          if(G.state==='play'&&quiet<=0&&Math.random()<0.5){ quiet=4; sfx.firework(); } }
        for(let i=pend.length-1;i>=0;i--){ const p=pend[i]; p.t-=dt; if(p.t>0) continue; pend.splice(i,1);
          for(let k=0;k<22;k++){ const a=k/22*6.2832, v=5+Math.random()*2; spawnPart(p.x,p.y,p.z,k%5?p.c:'#ffffff',Math.cos(a)*v,Math.sin(a)*v,(Math.random()-0.5)*2,1.1+Math.random()*0.5,0.75,2.5,true,{drag:1.3,spin:0}); } } }}); }
    /* inside the hall of mirrors: a wall of tall mirrors in gilt frames close behind the lane, each pane showing a
       little of the light, with bulbs along the frames' tops and a lamp here and there */
    if(S.L.hall){ const h0=S.L.hall[0], h1=S.L.hall[1]+1, z=-3.2;
      far.push([h0,sea-1,z-0.6,h1-h0,19,0.6,'#3a2350'],[h0,14.6,z,h1-h0,1.4,0.8,'#c98a00'],[h0,sea-1,z,h1-h0,2.2,0.8,'#5a3a6a']);
      for(let x=h0+0.6;x<h1-2.4;x+=3.2){ far.push([x,3.2,z,2.6,0.3,0.5,'#ffc928'],[x,12,z,2.6,0.35,0.5,'#ffc928'],[x,3.2,z,0.3,9.1,0.5,'#ffc928'],[x+2.3,3.2,z,0.3,9.1,0.5,'#ffc928'],[x+1,12.3,z,0.6,0.7,0.5,'#ffe14d']);
        const t=pick(R,['#b8c8f0','#c9b8f0','#a8d8e8','#d8c0e0']); gf.push([x+0.3,3.5,z+0.1,2,8.5,0.1,mixc(t,'#2a2050',0.55)],[x+0.5+R()*0.6,5+R()*4,z+0.22,0.35,2.2,0.05,mixc(t,'#ffffff',0.5)]);
        gf.push([x+1.15,13.2,z+0.4,0.3,0.3,0.2,w30BulbCols[((x|0))%5]]); }
      for(let x=h0+6;x<h1;x+=12) lamps.push({x,y:9,z:-1.6,col:0xd9c8ff,power:1.1,reach:9}); }
    /* inside the big top: a striped wall close behind the ring, king poles, benches full of people, spotlights */
    if(tx<1e8){
      for(let x=tx;x<W+16;x+=2) far.push([x,sea-1,-8.4,2,27,0.6,((x-tx)/2)%2?'#f4e9dc':'#c93d3d']);
      for(let x=tx;x<W+16;x+=2) far.push([x,12.2+(((x-tx)/2)%2)*0.5,-7.9,2,1.3,0.3,((x-tx)/2)%2?'#ffc928':'#e8a020']);
      far.push([tx-0.7,sea,-8,1.4,27,1.4,'#ffc928'],[tx-1.4,sea,-8.7,2.8,1.2,2.8,'#c98a00']);
      const b0=S.L.boss?S.L.boss.x0-1:tx+12, b1=S.L.boss?S.L.boss.x1+1:W, skin=['#ffd9b0','#e8b088','#c98a5a','#8a5a3c'];
      for(let k=0;k<3;k++){ const z=-4.3-k*1, y=2+0.6*(k+1); far.push([b0,2,z-1,b1-b0,0.6*(k+1),1,k%2?'#5a3a6a':'#6f4a80']);
        for(let x=b0+0.3+R()*0.3;x<b1-0.6;x+=0.8+R()*0.25){ const c=pick(R,w30BulbCols); far.push([x,y,z-0.6,0.56,0.5,0.4,c],[x+0.06,y+0.5,z-0.55,0.44,0.42,0.36,pick(R,skin)]); if(R()<0.12) far.push([x+0.5,y+0.7+R()*0.5,z-0.5,0.4,0.48,0.4,pick(R,w30BulbCols)]); } }
      for(const x of [b0-1,(b0+b1)/2,b1+1]) far.push([x-0.3,2,-7.6,0.6,24,0.6,'#ffc928']);
      for(let x=tx+3;x<W;x+=4.5+R()*3) S.addShaft(x,2,-2.2-R()*2.4,2.4+R()*1.6,13,pick(R,['#fff1c8','#ffd0e0','#c8e0ff','#fff1c8']),(R()-0.5)*0.8);
      for(let x=b0+3;x<b1;x+=8) lamps.push({x,y:7.5,z:-1.5,col:0xffe6c0,power:1.3,reach:11});
    }
  },
  /* on the boards: stalls, lamp posts, popcorn carts, balloons on posts, flags, small tents, barrels, buckets and spilt popcorn */
  decor(S,D,R){
    const r=R(), y=D.ty*8;
    if(D.wet) return;
    if(S.L.hall&&D.x>=S.L.hall[0]&&D.x<=S.L.hall[1]){ if(r<0.08) put(S.near,w30Bucket(),D.jx(),y,D.zb(1.3,2.6)); if(R()<0.15) put(S.near,w30Spill(),D.jx(),y,D.zf()); return; }
    if(TH.tent&&S.L.tentX&&D.x>=S.L.tentX-1){
      if(r<0.12) put(S.near,w30Bucket(),D.jx(),y,D.zb(1.3,2.6)); else if(r<0.2) put(S.near,w30Barrel(pick(R,['#e8384f','#3a7ad8','#ffc928'])),D.jx(),y,D.zb(1.4,2.6));
      if(R()<0.3) put(S.near,w30Spill(),D.jx(),y,D.zf());
      return; }
    if(r<0.045&&D.free(6)&&D.open){ const x=D.jx(), z=D.zb(3.4,5.2); put(S.near,w30Stall(pick(R,['#e8384f','#3a7ad8','#2fb0a0','#c83a9a'])),x,y,z); S.glow.push([x-7,y+12.4,z+5.2,14,0.7,0.3,'#ffd27a']); lamps.push({x:x/8,y:D.ty+1.4,z:z/8+0.9,col:0xffc060,power:1.2,reach:7}); }
    else if(r<0.09&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(1.6,4.6); put(S.near,w30LampM(),x,y,z); S.glow.push([x-1.3,y+13.6,z-1.3,2.6,2.6,2.6,'#ffe9a0']); lamps.push({x:x/8,y:D.ty+1.8,z:z/8+0.3,col:0xffd27a,power:1.3,reach:8}); }
    else if(r<0.12&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2,4.6); put(S.near,w30Cart(),x,y,z); S.glow.push([x-0.6,y+11,z-0.6,1.2,1.4,1.2,'#ffe9a0']); }
    else if(r<0.165&&D.free(5)&&D.open) put(S.flora,w30BalloonPost(R),D.jx(),y,D.zb(1.8,5.4),0.5);
    else if(r<0.2&&D.free(5)&&D.open) put(S.near,w30FlagPole(pick(R,w30BulbCols)),D.jx(),y,D.zb(1.8,6));
    else if(r<0.215&&D.free(7)&&D.open) put(S.near,w30TentS(pick(R,['#e8384f','#3a7ad8','#e8a020'])),D.jx(),y,D.zb(4.6,5.4));
    else if(r<0.29) put(S.near,w30Barrel(pick(R,['#e8384f','#3a7ad8','#ffc928','#2fb0a0'])),D.jx(),y,D.zb(1.4,6));
    else if(r<0.37) put(S.near,w30Bucket(),D.jx(),y,D.zb(1.3,6));
    else if(r<0.43) put(S.near,dCrate(pick(R,['#c98f5c','#b97a4a','#ffb347'])),D.jx(),y,D.zb(1.5,6));
    else if(r<0.52) put(S.near,w30Spill(),D.jx(),y,D.zb(1.2,6));
    const f=R();
    if(f<0.16) put(S.near,w30Spill(),D.jx(),y,D.zf());
  }
};
/* where a cannon at tile (x,y), aimed ang degrees at power P, has thrown Blorp after t seconds if he does not steer */
function w30Arc(x,y,ang,P,t){ const a=ang*Math.PI/180, vx=Math.sin(a)*P; let vy=Math.cos(a)*P, py=y+0.5; for(let s=0;s<t;s+=1/120){ vy=Math.max(-15,vy-(vy>0?28.125:98.4)/120); py+=vy/120; } return [x+0.5+vx*t,py]; }
/* a chain of cannons, each firing into the next, with coins along every flight. A shot is [angle, power, seconds until
   the next cannon catches him]; the last one has no third number. */
function w30Cannons(B,x,y,shots){
  for(const s of shots){ B.pod(x,y,s[0],s[1]); const end=s[2]||0.8;
    for(let t=0.24;t<end-0.14;t+=0.13){ const q=w30Arc(x,y,s[0],s[1],t); B.coins(Math.floor(q[0]),Math.floor(q[1]),1); }
    if(s[2]){ const q=w30Arc(x,y,s[0],s[1],s[2]); x=q[0]-0.5; y=q[1]-0.5; } }
  return B; }

/* ---------- the levels ---------- */
/* A wheel of `n` cars `w` wide going round a hub at (cx,cy), `r` tiles out, `sp` radians a second (positive: up the
   right-hand side), starting `ph` round. The scenery draws its rim and spokes behind the lane. */
function w30Wheel(B,cx,cy,r,n,sp,w,ph){ w=w||3; for(let k=0;k<n;k++) B.plat(cx-w/2,cy,w,'c',r,sp,(ph||0)+k*6.2832/n); return B; }

/* 30-1: The Big Wheel. Dusk on the pier, the bulbs just lit. The fair's wheels are the way on: each car comes round
   low enough to hop into from the boards, and rides up to piers too high to climb from the sea. The first wheel alone;
   a toy, a mimic and a trampoline on the boards; then two wheels side by side, to change cars between them in the
   air; then balloons up to the gulls' roost, and a last great wheel up to the gate. */
function w30l1(){
  const B=LevelBuilder(232,'park');
  B.ground(0,34);
  B.coins(6,3,3).row(10,5,'?M?').enemy('parkToy',20);
  B.sign(25,'The big wheel goes round. Hop into a car at the bottom and ride it up!');
  /* the first wheel, to a pier too high to climb out of the sea onto; its hub holds a drop for a jump from a car */
  w30Wheel(B,40.5,7,4,4,0.6).drop(40,7);
  B.ground(48,60,9).row(51,13,'?B?').enemy('parkToy',57,9);
  B.ground(61,63,7).ground(64,66,5).ground(67,69,3).ground(70,96);
  /* prize blocks, and one that is not */
  B.row(74,5,'B?B').enemy('mimic',79);
  /* a trampoline, and a high shelf back over the prize blocks: hold jump and steer back onto it */
  B.sign(84,'A trampoline! Hold {jump} as you land on it to go high.');
  B.row(87,2,'JJ').coinCol(87,5,3).coinCol(88,5,3).row(81,10,'====').coins(81,11,4).row(80,14,'I');
  /* for Blorp: a lone pole with a lamp of coins on top */
  B.fill(94,2,94,9,HARD).coinCol(94,10,3);
  /* two wheels side by side: ride the first, change cars in the air, and the second carries on up */
  w30Wheel(B,102.5,7.5,4.5,5,0.5).drop(102,14);
  w30Wheel(B,116.5,7.5,4.5,5,0.5,1.2);
  /* for Pip: coins strung out over the water beyond the wheels */
  B.coins(126,13,5);
  B.ground(125,130,10).ground(131,132,8).ground(133,134,6).ground(135,136,4).ground(137,170);
  B.checkpoint(141);
  B.row(145,5,'?M?').enemy('swoop',155,9,{span:9}).enemy('parkToy',160);
  /* for Tumble: a crate stack with coins behind its cracked face */
  B.fill(164,2,168,5,HARD).clear(165,2,167,3).cracked(164,2,164,3).coinBox(165,2,167,3);
  /* balloons up over the sea to the gulls' roost, high and to one side: the third drop */
  B.enemy('balloon',172,3.5).enemy('balloon',175,6).enemy('balloon',178,8.5).row(180,11,'===').drop(181,12).coins(180,12,1).coins(182,12,1);
  /* the last wheel, up to the gate */
  w30Wheel(B,176.5,7,4,4,0.65,0.8);
  B.ground(184,231,8).enemy('swoop',192,13,{span:8,dir:1}).row(196,12,'?L?');
  B.goal(206,8);
  return B.L;
}
/* 30-2: The Coconut Shy. Twilight, the moon up. All the fun of the shy, from the wrong side of the counter: coconuts
   roll out of the stall's hatch, the drums of the shy are bumpers to bounce up and to keep clear of, the gallery's tin
   ducks run on their rails over the water as stepping stones, and the man who runs it throws his boomerangs back.
   Down a pipe in the last pier is the prize tent. */
function w30l2(){
  const B=LevelBuilder(256,'park');
  B.room(0,226).room(229,255,0,15,true);
  B.ground(0,47).ground(36,47,4);
  B.coins(5,3,3).row(9,5,'?M?').enemy('parkToy',17);
  /* the stall: a hatch in its step lets coconuts out, and they break on the stump */
  B.sign(20,'Coconuts roll out of the stall. Jump them, or hop on their tops!');
  B.row(24,2,'H').chute(36,2,3.2,-1).row(40,8,'?B?').coins(41,5,3);
  /* bumpers up over the water to the high pier; the first drop hangs over them */
  B.bumper(51,4).bumper(55,6).bumper(59,8).drop(57,12).coins(53,9,1).coins(57,11,1);
  B.ground(63,80,9).row(67,13,'?B?').enemy('flinger',76,9);
  /* for Pogo: a shelf high over the pier */
  B.row(71,14,'==').coins(71,15,2);
  B.ground(81,82,7).ground(83,84,5).ground(85,86,3).ground(87,98);
  /* the gallery: tin ducks on their rails, and a drop above the middle one */
  B.sign(88,'Tin ducks! Stomp one to bounce off it to the next.');
  B.stairs(92,4).fill(96,2,98,5,HARD);
  B.enemy('parkDuck',101,7,{rx:1.5,sp:0.8}).enemy('parkDuck',105,8,{rx:1.5,sp:0.8,phase:1.5}).enemy('parkDuck',109,8,{rx:1.5,sp:0.8,phase:3}).enemy('parkDuck',113,8,{rx:1.5,sp:0.8,phase:4.5}).drop(107,12);
  /* for Pip: coins far out under the ducks' line */
  B.coins(100,4,14);
  B.ground(117,129,9).row(121,13,'?B?');
  B.ground(130,131,7).ground(132,133,6).ground(134,135,4).ground(136,166);
  B.checkpoint(140);
  B.row(144,5,'?M?').enemy('parkToy',150);
  /* the shy's own cannon lobs coconuts; for Rocko, coins on a bed of spikes beside it */
  B.cannon(158,3,3.4).fill(158,2,158,2,HARD).spikes(161,164).coins(161,3,4).enemy('flinger',166);
  /* narrow posts over the water, with drums between them: bounce on a drum's top, keep off its sides */
  B.ground(169,170,5).bumper(173,6).ground(176,177,7).bumper(180,8).ground(183,184,8).bumper(187,9);
  /* for Nutmeg: a Spikit pacing a shelf of coins above the posts */
  B.row(176,12,'=====').coins(177,13,3).enemy('spikit',179,13);
  B.ground(191,226,9).warp(193,2,'tent',false,9).warp(199,2,'out',true,9).row(203,13,'?L?');
  B.goal(208,9);
  /* the prize tent: drums up the wall to the shelf with the third drop */
  B.fill(227,2,228,15,GROUND).ground(229,255).fill(229,2,229,15,HARD).fill(255,2,255,15,HARD);
  B.warp(231,2,'tent',true).coinBox(234,3,237,4).bumper(240,3).bumper(244,6).bumper(248,9).row(250,12,'====').drop(252,13).row(237,12,'====').coins(237,13,4).warp(251,2,'out');
  return B.L;
}
/* 30-3: The Hall of Mirrors. Full night, and inside the hall a row of mirrored rooms joined by doors in their
   frames. Every room is a reflection of itself, and the Copycats in it are reflections that got loose: they jump when
   you jump. A mirror on the first room's high shelf leads to a dressing room; in the second a switch swaps the red
   mirrors for the blue; the third is a low corridor over holes in the floor; and in the last three doors stand one
   above the other, and only the one the coins point to leads out. */
function w30l3(){
  const B=LevelBuilder(252,'park');
  B.set('hall',[40,192]);
  B.room(0,226).room(227,251,0,15,true);
  B.ground(0,251);
  /* outside on the boards */
  B.coins(5,3,3).row(9,5,'?M?').enemy('parkToy',17).enemy('swoop',27,9,{span:8});
  /* for Blorp: a tall board hung from the gantry over the boards, coins on its top */
  B.fill(31,6,31,11,HARD).coinCol(31,12,3);
  B.sign(34,'The hall of mirrors! Press {down} at a mirror to step through it.');
  B.fill(40,2,41,15,HARD).door(38,2,'a');
  /* room 1: shelves either side of a stack of prize blocks, two Copycats, and a drop on top of the stack */
  B.fill(42,2,42,15,HARD).fill(78,2,78,15,HARD).door(44,2,'a');
  B.row(49,6,'===').row(69,6,'===').row(57,9,'B?B?B').drop(59,11).coins(57,10,1).coins(61,10,1);
  B.enemy('copycat',53).enemy('copycat',66);
  /* for Pogo: a shelf high over the stack */
  B.row(58,14,'===').coins(58,15,3);
  /* the high mirror on the right-hand shelf, to the dressing room */
  B.row(72,10,'====').door(74,11,'x');
  B.door(76,2,'b');
  /* room 2: a switch swaps the red mirrors for the blue; a red one stands in the way to the floor's far end */
  B.fill(79,2,79,15,HARD).fill(114,2,114,15,HARD).door(81,2,'b');
  B.sign(84,'Bump the switch from below to swap the red mirrors for the blue.');
  B.row(87,5,'===').row(88,9,'X').fill(103,2,104,15,RED);
  B.row(93,6,'UU').row(97,9,'UU').row(100,12,'UUU').drop(101,13).enemy('copycat',96);
  B.row(108,5,'?B?').door(111,2,'c');
  /* room 3: a low corridor over holes in the floor, a Copycat on every island */
  B.fill(115,2,115,15,HARD).fill(151,2,151,15,HARD).door(117,2,'c');
  B.checkpoint(120).row(124,5,'?M?');
  B.fill(127,8,150,15,HARD).clear(127,0,129,1).clear(133,0,135,1).clear(139,0,141,1);
  B.enemy('copycat',131).enemy('copycat',137).door(143,2,'d');
  /* for Tumble: a tunnel one tile high at the corridor's end, full of coins */
  B.fill(145,3,150,7,HARD).coins(145,2,6);
  /* room 4: three mirrors one above the other; only the middle one leads out, and the coins point to it */
  B.fill(152,2,152,15,HARD).fill(191,2,191,15,HARD).door(154,2,'d');
  B.sign(157,'Only one of these mirrors is a way out. Follow the coins!');
  B.enemy('copycat',163).enemy('saw',170,5.5,{ry:3,sp:1.2}).enemy('copycat',176);
  B.row(180,5,'===').row(184,5,'HHHHHH').row(184,9,'HHHHHH');
  B.door(188,2,'w1').door(188,6,'e').door(188,10,'w2');
  B.coins(181,7,3).coins(184,7,2).door(155,2,'w1',true).door(156,2,'w2',true);
  /* back out on the boards, and the flag */
  B.fill(192,2,192,15,HARD).door(195,2,'e');
  B.enemy('parkToy',199).goal(206);
  B.fill(223,2,226,15,HARD);
  /* the dressing room: a trampoline to the top shelf, a life, and the third drop */
  B.fill(227,2,227,15,HARD).fill(251,2,251,15,HARD).door(229,2,'x');
  B.coinBox(232,3,235,4).row(240,2,'J').row(241,10,'====').drop(243,11).row(235,12,'?L?').coins(246,3,3);
  return B.L;
}
/* 30-4: The Roller Coaster. Fireworks over the bay, and the fair's two great rides. The coaster: a car from the
   station over the water, up a hill and down a dip, gulls swooping and a cannon on the far deck lobbing rockets at
   whoever rides. The helter-skelter: up its steps, down its slide on boost pads, and a leap off the bottom across the
   water. Then the coaster's long second track, faster, with two hills. */
function w30l4(){
  const B=LevelBuilder(236,'park');
  B.ground(0,29);
  B.coins(5,3,3).row(9,5,'?M?').enemy('parkToy',16);
  /* for Rocko: coins over a bed of spikes beside the station steps */
  B.spikes(17,20).coins(17,3,4);
  /* the station, and the first car */
  B.stairs(22,4).fill(26,2,29,5,HARD);
  B.sign(27,'All aboard the coaster! Hop over anything in its way.',6);
  B.cart(30,6,3,[[8,0],[5,5],[6,0],[5,-5],[4,-2],[6,0],[4,4]],5.5).drop(46,13);
  B.enemy('swoop',58,13,{span:10});
  B.ground(72,84,8).row(76,12,'?B?').cannon(84,8,3.6);
  /* the helter-skelter: up its steps, and down the slide */
  B.ground(85,86,10).ground(87,88,12).ground(89,91,13);
  B.sign(88,'Down the helter-skelter, and jump at the bottom!',12);
  for(let i=0;i<7;i++) B.ground(92+i*2,93+i*2,12-i).boost(92+i*2,93+i*2,1,11-i);
  /* the leap: a drop high in it, coins far out for Pip, and a ladder out of the water back to the last pad */
  B.drop(111,10).coins(117,9,6).row(106,4,'=');
  B.ground(116,123,6).ground(124,125,4).ground(126,160);
  B.checkpoint(130).row(135,5,'?M?').enemy('parkToy',141);
  /* for Blorp: a lone signal post with coins on top */
  B.fill(144,2,144,9,HARD).coinCol(144,10,3);
  /* the second track: longer, quicker, two hills */
  B.stairs(146,4).fill(150,2,152,5,HARD);
  B.cart(153,6,3,[[6,0],[5,5],[3,0],[5,-5],[3,-2],[6,0],[6,6],[4,0],[6,-4]],6.5);
  B.enemy('swoop',170,14,{span:9}).enemy('swoop',190,15,{span:9});
  /* high over the second hill, a shelf with the third drop; for Pogo, coins higher still */
  B.row(186,13,'===').drop(187,14).coins(181,15,3);
  B.ground(201,235,6).cannon(209,6,3.4).row(212,10,'?L?');
  B.goal(216,6);
  return B.L;
}
/* 30-5: The Big Top. The last night of the fair: a walk through the sideshows to the big top, one act after another.
   The trapeze, two bars swinging over the water; the human cannonball, fired from one cannon into the next and onto
   the high pier; the clowns' alley of Totters, Mimics and a Catherine wheel, with a pipe down to the clowns' dressing
   room; then the tent, and Ringmaster Razzle in his ring, which has a gate at floor level and walls to the sky. */
function w30l5(){
  const B=LevelBuilder(210,'park');
  B.set('tentX',140);
  B.room(0,184).room(185,209,0,15,true);
  B.ground(0,30);
  B.coins(5,3,3).row(9,5,'?M?').enemy('parkToy',16).enemy('balloon',21,2.6);
  /* the trapeze: two bars over the water, from a stand to the high pier; the first drop hangs between them */
  B.stairs(24,3).fill(27,2,30,4,HARD);
  B.vine(35,13,6).vine(45,13,6).drop(40,10).coins(35,6,1).coins(45,6,1);
  B.ground(52,68,7).row(56,11,'?B?').enemy('stack',62,7);
  /* the human cannonball: into the first cannon, and it fires you into the second */
  B.sign(64,'Into the cannon! It fires you across to the next.',7);
  w30Cannons(B,68,7,[[40,20,0.95],[25,22]]);
  B.drop(86,14);
  /* posts out of the sea for a shot that falls short; the second shot comes down on the pier's near end */
  B.ground(84,85,4).ground(87,88,6);
  B.ground(89,128,8).enemy('mimic',100,8).row(97,12,'?B?');
  B.ground(129,130,6).ground(131,132,4).ground(133,184);
  /* the clowns' alley */
  B.checkpoint(108,8).row(112,12,'?M?').enemy('stack',118,8).enemy('saw',123,11,{ry:-2.5,sp:1.3});
  B.warp(126,2,'clown',false,8);
  B.enemy('parkToy',137).warp(142,2,'back',true).enemy('fizzle',146);
  /* the ring: a gate at floor level, walls to the sky */
  B.sign(147,'Ringmaster Razzle! Jump what he throws. When he falls off his ball, stomp him!');
  B.fill(151,5,151,15,HARD).fill(181,2,184,15,HARD);
  B.boss(172,152,180,15,'razzle');
  /* the clowns' dressing room: a trampoline, a life, and the third drop on the top shelf */
  B.fill(185,2,185,15,HARD).ground(185,209).fill(209,2,209,15,HARD);
  B.warp(187,2,'clown',true).coinBox(191,3,194,4).row(197,2,'JJ').row(199,10,'====').drop(201,11).row(193,12,'?L?').warp(205,2,'back');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w30MapTop(){ const r='#d83a4a',w='#f4e9dc', b=[[-9.6,0,-7.6,19.2,0.6,15.2,'#c9a0e8'],[-1.6,0.6,7,3.2,5,0.3,'#2c2447'],[-0.3,19.6,-0.3,0.6,6,0.6,w],[0.3,23,-0.15,4.4,2.4,0.3,'#ffe14d'],[4.7,23.6,-0.15,1.6,1.2,0.3,'#ffe14d']];
  for(let i=0;i<8;i++) b.push([-9+i*2.25,0.6,-7,2.25,7,14,i%2?w:r]);
  for(let k=0;k<5;k++){ const s=10.4-k*2; b.push([-s,7.6+k*2.4,-s*0.76,2*s,2.4,s*1.52,k%2?w:r]); }
  return b; }
function w30MapTopGlow(){ const b=[[-1.2,0.8,7.3,2.4,4.2,0.1,'#ffd27a']]; for(let i=0;i<9;i++) b.push([-9.3+i*2.25,6.6,7.05,0.6,0.6,0.3,w30BulbCols[i%5]]); for(let i=0;i<6;i++) for(const s of [-1,1]) b.push([s*9.2-0.3,6.6,-6.6+i*2.6,0.6,0.6,0.6,w30BulbCols[(i+1)%5]]); return b; }
function w30MapWheel(){ const c='#b9a8e8', b=[[-5,-0.3,-0.3,10,0.6,0.6,c],[-0.3,-5,-0.3,0.6,10,0.6,c],[-0.8,-0.8,-0.5,1.6,1.6,1,'#ffc928']];
  for(let i=0;i<8;i++){ const a=i/8*6.2832; b.push([Math.cos(a)*5-0.9,Math.sin(a)*5-0.9,-0.45,1.8,1.8,0.9,w30BulbCols[i%5]]); }
  return b; }
defWorld({n:30,name:'Popcorn Park',theme:'park',levels:[w30l1,w30l2,w30l3,w30l4,w30l5],
  map:{
    /* a chequer of candy colours: pink and cream, with mint here and there and lemon on the high ground */
    ground:(h,p)=>[h>=4&&p<0.5?['#ffe08a','#fff0c9']:p<0.28?['#7fe0d0','#fff0c9']:['#ff9fc6','#fff0c9'],['#b97a4a','#a86a3c']],
    pond:['#58c4ea','#2f95d6','#1f66b0'],
    scatter(M,c){ const r=c.r, col=pick(c.R,w30BulbCols);
      if(r<0.07&&c.clear(2.2)) M.put(M.land,w30TentS(pick(c.R,['#e8384f','#3a7ad8','#e8a020'])),c.x,c.y,c.z,0.36);
      else if(r<0.14){ M.put(M.land,w30LampM(),c.x,c.y,c.z,0.5); M.glow.push([c.x-0.09,c.y+0.84,c.z-0.09,0.18,0.18,0.18,'#ffe9a0']); if(c.r2<0.5) M.lamp(c.x,c.y+0.9,c.z+0.2,0xffd27a,1.1,5); }
      else if(r<0.19&&c.clear(1.8)) M.bob(M.part(w30BalloonM(col),c.x,c.y+0.75+c.r2*0.3,c.z,1.1),0.07,1.1+c.r2,0.07);
      else if(r<0.26) M.put(M.land,w30Bucket(),c.x,c.y,c.z,0.75);
      else if(r<0.31&&c.clear(1.4)) M.put(M.land,w30FlagPole(col),c.x,c.y,c.z,0.5);
      else if(r<0.36&&c.clear(1.6)) M.put(M.land,w30Stall(pick(c.R,['#e8384f','#3a7ad8','#2fb0a0'])),c.x,c.y,c.z,0.38);
      else if(r<0.42) M.put(M.land,w30Barrel(col),c.x,c.y,c.z,0.6);
      if(r>0.88) M.mote({kind:2,x:c.x,y:c.y+0.35+c.r2*0.5,z:c.z,col,size:0.08,rate:0.6+c.r2}); },
    /* the big top, striped, flagged and floodlit, and beside it a little Ferris wheel that turns */
    landmark(M,x,y,z){ M.put(M.land,w30MapTop(),x-0.3,y,z,0.82); M.put(M.glow,w30MapTopGlow(),x-0.3,y,z,0.82);
      M.lamp(x-1,y+1.2,z+1.3,0xffe6b0,1.6,7); M.lamp(x+0.6,y+1.2,z+1.3,0xffe6b0,1.4,7);
      const wx=x+1.12, wy=y+1.05, wz=z+0.9; M.land.push([wx-0.05,y,wz-0.2,0.1,1.05,0.1,'#f4e9dc'],[wx-0.3,y,wz-0.3,0.6,0.1,0.3,'#6a4630']);
      M.spin(M.part(w30MapWheel(),wx,wy,wz,0.9),'z',0.8); }
  }});
