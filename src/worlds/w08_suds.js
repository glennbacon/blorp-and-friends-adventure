/* ================= World 8: Soapsud Springs ================= */
/* Bath time among the hot springs: tiled pools and terraces of warm water, clawfoot tubs foaming over, towels on
   rails, rubber ducks everywhere and soap bubbles drifting up into a pastel sky. Every pit is warm water and can be
   swum out of. Its subjects are bubble lifts in chains and races, slippery soap floors, hot springs that throw the
   hero up (geysers), plugholes that pull a swimmer down, warm pools to swim, and the game's first timed buttons:
   taps that run for a few seconds, turning the red plugs and blue pipes over while they tick. Sponges are its bouncy
   blocks, steam rises in updrafts, and its sliding ledges are rubber ducks.
   Its own creatures: Squeakers (rubber ducks who cannot be squashed and squeak a hero up high), Slicks (bars of soap
   that shoot along the floor), Grumbletaps (taps in a temper, who spit hot drips), giant soap bubbles to bounce on,
   and Scrubbers (back brushes walking bristles-up, a Spikit's rules). It ends with a bubble race over the roofs of
   the bath-house at night. */

/* ---------- the tune ---------- */
/* @song */
/* "Bubble Waltz", B-flat major in three-four: a soft reedy tune over a music-box arpeggio, an oom-pah of chords and a
   tuba-ish bass, with little sine bloops for bubbles going pop on the last beat. The C7 brings in an E natural, a
   dreamy lift. Drums are a light kick, shaker and hats, and a wood block to finish each phrase. */
SONGS.suds=(()=>{
  const A=['D5 - F5 - Bb5 -','A5 - G5 - D5 -','Eb5 - G5 - Bb5 C6','A5 - - - F5 -','D5 - F5 - Bb5 -','D6 - C6 - Bb5 -','E5 - G5 - Bb5 G5','A5 - - - . .'];
  const A2=['D5 - F5 - Bb5 -','A5 - G5 - D5 -','Eb5 - G5 - Bb5 C6','A5 - - - F5 A5','G5 - Eb6 - D6 C6','C6 - A5 - F5 A5','Bb5 - - - D5 F5','Bb5 - - - . .'];
  const Bm=['G5 - - Bb5 Eb6 -','D6 - C6 - Bb5 -','F5 - - Bb5 D6 -','C6 - Bb5 - F5 -','Eb5 - - G5 C6 -','Bb5 - A5 - G5 -','A5 - C6 - F6 -','Eb6 - C6 - A5 -'];
  const lead=[...A,...A2,...Bm,...A2].join(' ');
  const ch='Bb Gm Eb F Bb Gm C7 F  Bb Gm Eb F Eb F Bb Bb  Eb Eb Bb Bb Cm Cm F F7  Bb Gm Eb F Eb F Bb Bb';
  return song({key:'Bb major',bpm:138,bpb:3,ec:0.5,fb:0.32},
    [{w:'triangle',v:0.12,h:2,lp:[6,2],s:0.55,vib:12,e:1,r:0.35,pan:-0.12},lead],
    [{w:'sine',v:0.05,h:4,g:0.35,pan:0.35,r:0.5},musArp(ch,6,'1 5 8 3^ 8 5','F3')],
    [{w:'square',v:0.02,g:0.35,lp:[4,1.5],pan:-0.3},musChord(ch,6,'. . x . x .','F3')],
    [{w:'triangle',v:0.24,g:0.75},musArp(ch,6,'1 - . . 5 .','Bb1')],
    [{w:'sine',v:0.045,g:0.18,a:0.002,pan:0.5,e:1},musArp(ch,6,'. . . 5^ . 8^','Bb4')],
    [{dr:1,v:0.75},'k . h r h r k . h r p . k . h r h r k b c b p w '.repeat(8)]);
})();
/* @endsong */

/* ---------- models: things in the bath ---------- */
const w08DuckCols=['#ffd23e','#ffd23e','#ff9cc4','#7fdcff','#b58cff'], w08TowelCols=['#ff8fb8','#7fd3d8','#ffd84a','#b58cff','#ffffff','#ff9a6a'], w08BottleCols=['#ff7aa8','#5fc8e8','#8fe08a','#c9a8ff','#ffb347'];
/* a rubber duck, facing right */
function w08dDuck(c){ c=c||'#ffd23e'; const d=shade(c,0.84), l=shade(c,1.12), o='#ff7a2a';
  return [[-3,0,-2.2,6,2.8,4.4,c],[-3.8,1,-1.8,1.4,1.8,3.6,d],[-4.2,2.2,-1,1,1.2,2,c],[0.2,2.6,-1.6,3,3,3.2,c],[0.6,5.6,-1.2,2.2,0.5,2.4,l],
    [3.2,3.4,-0.9,1.6,0.8,1.8,o],[3.2,3,-0.7,1.3,0.4,1.4,shade(o,0.8)],[1.8,4.4,1.6,0.8,0.8,0.2,INK],[1.8,4.4,-1.8,0.8,0.8,0.2,INK],[-2.2,1.2,2.2,3,1.2,0.2,d],[-2.2,1.2,-2.4,3,1.2,0.2,d]]; }
/* bars of soap in a little stack, with a bubble or two */
function w08dSoapStack(R){ const cols=['#ffb3cf','#b8f0dc','#d6c4ff','#fff1c9','#a8e0ff'], b=[]; let y=0; const n=1+((R()*3)|0);
  for(let i=0;i<n;i++){ const c=pick(R,cols), w=5+R()*1.5, dx=(R()-0.5)*1.2; b.push([dx-w/2,y,-1.8,w,1.6,3.6,c],[dx-w/2+0.6,y+1.6,-1.2,w-1.2,0.3,2.4,shade(c,1.08)]); y+=1.9; }
  b.push([-1,y,-0.6,1,1,1,WHITE],[0.3,y,0.2,0.7,0.7,0.7,'#eaf8ff']); return b; }
function w08dBottle(c){ const d=shade(c,0.8); return [[-1.3,0,-1.1,2.6,5,2.2,c],[-1,5,-0.8,2,0.8,1.6,d],[-0.5,5.8,-0.5,1,1.2,1,WHITE],[-0.5,7,-0.5,2.2,0.5,1,WHITE],[1.3,6.4,-0.3,0.4,0.6,0.6,WHITE],[-0.9,1.4,1.1,1.8,2,0.15,'#fff6e6'],[-0.5,2.2,1.25,1,0.4,0.1,d]]; }
/* a wooden bath bucket with two hoops and a handle, brim-full */
function w08dBucket(){ const w='#d9a066',d='#a8723f',h='#7a8399'; return [[-2,0,-2,4,3.4,4,w],[-2.2,0.6,-2.2,4.4,0.4,4.4,h],[-2.2,2.4,-2.2,4.4,0.4,4.4,h],[-1.6,3.4,-1.6,3.2,0.1,3.2,'#8fd8ec'],[-2,3.4,-0.4,0.6,2.4,0.8,d],[1.4,3.4,-0.4,0.6,2.4,0.8,d],[-2,5.4,-0.4,4,0.6,0.8,d]]; }
function w08dStool(){ const w='#e0b07a',d='#a8723f'; return [[-2.2,2.2,-1.6,4.4,0.8,3.2,w],[-2,0,-1.4,0.8,2.2,0.8,d],[1.2,0,-1.4,0.8,2.2,0.8,d],[-2,0,0.6,0.8,2.2,0.8,d],[1.2,0,0.6,0.8,2.2,0.8,d]]; }
/* a towel rail with a towel over it, a stripe along the hem */
function w08dTowelRail(c){ const m='#c9d2e2', d=shade(c,0.82); return [[-5,0,-0.4,0.8,11,0.8,m],[4.2,0,-0.4,0.8,11,0.8,m],[-5.4,0,-1,1.6,0.5,2,m],[3.8,0,-1,1.6,0.5,2,m],[-5,10.4,-0.5,10,0.6,1,m],
  [-3.8,4.6,0.5,7.6,6,0.5,c],[-3.8,6,-1,7.6,4.6,0.5,d],[-3.8,10.2,-1,7.6,1.2,2,c],[-3.8,5.2,1,7.6,0.6,0.1,WHITE],[-3.8,6.2,1,7.6,0.3,0.1,shade(c,1.15)]]; }
function w08dSponge(c){ const d=shade(c,0.78); return [[-2.5,0,-1.6,5,2.4,3.2,c],[-1.6,0.6,1.6,0.8,0.7,0.1,d],[0.4,1.3,1.6,0.7,0.6,0.1,d],[1.4,0.4,1.6,0.6,0.6,0.1,d],[-2,1.6,1.6,0.5,0.5,0.1,d],[-2.5,2.4,-1.6,5,0.5,3.2,'#4fbf7a']]; }
/* a loofah on a string from a hook */
function w08dLoofah(){ const c='#e8d29a',d='#c9ae6a'; return [[-0.4,0,-0.4,0.8,7,0.8,'#8a94ab'],[-1.6,0,-1.6,3.2,0.5,3.2,'#8a94ab'],[0.4,6.4,-0.2,2,0.4,0.4,'#8a94ab'],[2,4.4,-0.1,0.2,2,0.2,'#fff2c2'],[0.8,1.8,-1.2,2.6,2.8,2.4,c],[1.2,2.2,1.2,1.8,0.6,0.1,d],[1,3.4,1.2,2,0.5,0.1,d]]; }
function w08dFoam(R){ const b=[]; const n=3+((R()*3)|0); for(let i=0;i<n;i++){ const s=1.2+R()*1.6, x=(R()-0.5)*4, z=(R()-0.5)*3; b.push([x-s/2,0,z-s/2,s,s*0.8,s,i%2?WHITE:'#eef8ff']); } b.push([-0.6,1.4,-0.4,1.2,1,1,WHITE]); return b; }
/* a paper lantern on a post: the post, and the shade (lit at night) */
function w08dLanternPost(){ const k='#6b4a38'; return [[-0.4,0,-0.4,0.8,9.4,0.8,k],[-1.4,0,-1.4,2.8,0.6,2.8,k],[-0.4,9,-0.4,3.2,0.5,0.8,k],[2.2,8.4,-0.15,0.3,0.6,0.3,k]]; }
function w08dLanternShade(c){ return [[1.1,5.6,-1.2,2.4,2.8,2.4,c],[1.4,5.3,-0.9,1.8,0.3,1.8,'#c9343a'],[1.4,8.4,-0.9,1.8,0.3,1.8,'#c9343a']]; }
/* a pipe up out of the floor with an elbow, a joint and a red valve wheel, for the pipework under the bath-house */
function w08dValve(){ const c='#d08a4a', d='#9a5a2a', r='#ff5a6a'; return [[-1,0,-1,2,9,2,c],[-1.3,3,-1.3,2.6,0.8,2.6,d],[-1,9,-1,5,2,2,c],[-1.3,8.6,-1.3,2.6,2.8,2.6,d],[3.6,8.7,-1.3,0.8,2.6,2.6,d],
  [-0.3,5.6,1,0.6,0.8,1,'#8a94ab'],[-1.8,6.1,1.9,3.6,0.5,0.4,r],[-0.25,4.5,1.9,0.5,3.6,0.4,r],[-1.6,4.7,1.9,0.5,3.2,0.4,r],[1.1,4.7,1.9,0.5,3.2,0.4,r]]; }
/* a potted palm, as bath-houses have */
function w08dPalm(R){ const p='#f4fbff', pd='#9fd8e0', t='#a8794f', g=['#4fbf7a','#3fae6a','#6fd08a'], b=[[-2.4,0,-2.4,4.8,3.4,4.8,p],[-2.8,3.4,-2.8,5.6,0.8,5.6,pd]]; const h=7+R()*4; let x=0;
  for(let y=4;y<h+4;y+=1.6){ b.push([x-0.6,y,-0.6,1.2,1.6,1.2,((y*0.625)|0)%2?t:shade(t,0.85)]); x+=0.25; }
  const top=h+4; for(let i=0;i<6;i++){ const a=i/6*6.283+R()*0.5, Lf=3.5+R()*2; for(let k=0;k<3;k++){ const r=(k+0.5)*Lf/3; b.push([x+Math.cos(a)*r-0.9,top-k*0.9+0.4,Math.sin(a)*r*0.8-0.6,1.8,0.5,1.2,g[(i+k)%3]]); } }
  return b; }
/* a shower on a pole, its head leaning out over the lane, and the taps on the pole */
function w08dShower(){ const m='#c9d2e2', d='#8a94ab'; return [[-0.5,0,-0.5,1,20,1,m],[-1.4,0,-1.4,2.8,0.6,2.8,d],[-0.5,19.4,-0.5,5,0.8,1,m],[3.6,17.4,-1.6,3.4,2,3.2,d],[3.8,17,-1.4,3,0.4,2.8,'#e6f6ff'],[-1,9,0.5,2,1.4,0.6,'#ff6b6b'],[-1,7.4,0.5,2,1.4,0.6,'#5aa8e8']]; }
function w08dShowerRain(){ const b=[]; for(let i=0;i<9;i++) b.push([4+(i%3)*1.1,4+((i*7)%9),-1.2+((i*5)%3)*1.1,0.25,1.6,0.25,'#d9f2ff']); return b; }
/* a clawfoot tub, foaming over, with its taps */
function w08dTub(c){ c=c||WHITE; const d=shade(c,0.86), g='#ffc928', b=[[-11,2,-5,22,7,10,c],[-12,8,-5.5,24,1.2,11,d],[-10.4,9.2,-4.4,20.8,0.2,8.8,'#8fd8ec']];
  for(const x of [-10,8]) for(const z of [-4.6,3.2]) b.push([x,0,z,1.8,2.4,1.4,g]);
  b.push([-11.6,9.2,-0.6,1.2,4,1.2,'#c9d2e2'],[-11.6,12.6,-0.6,3,1,1.2,'#c9d2e2'],[-9,11.4,-0.4,0.8,1.4,0.8,'#c9d2e2']);
  for(const q of [[-8,9.4,-3,4,2.6,4],[-4,9.4,-2,5,3.6,4],[1,9.4,-3.5,4.4,2.8,5],[5,9.4,-2,3.6,2,3.6],[-2,12.6,-1.2,3,1.6,2.6]]) b.push([q[0],q[1],q[2],q[3],q[4],q[5],WHITE]);
  return b; }
/* a puff of steam, a bubble for the sky, and a bather's duck for the duck ledges */
function w08mSteamPuff(){ return [[-2,-2,-2,4,4,4,WHITE],[-2.8,-1.2,-1.2,5.6,2.4,2.4,'#f4f8ff'],[-1.2,-2.8,-1.2,2.4,5.6,2.4,'#f4f8ff']]; }
function w08mSkyBubble(){ const a='#cfefff',p='#ffd6f0'; return [[-4,-4,-4,8,8,8,a],[-3,-5,-3,6,10,6,a],[-5,-3,-3,10,6,6,p],[-3,-3,-5,6,6,10,a],[-2.6,1.6,4.2,2,1.6,0.6,WHITE],[-1.2,2.8,4,0.8,0.6,0.6,WHITE]]; }
function w08mDuckPlat(w8){ const c='#ffd23e', d='#e8a41a', l='#fff0a0', o='#ff7a2a';
  return [[0,-5,-7,w8,5,14,c],[0.6,-0.3,-6.4,w8-1.2,0.3,12.8,l],[-1.6,-4.4,-5,2,3.6,10,c],[-3,-2.2,-3,2,2.6,6,d],[2,-3.8,7,w8-5,2.4,0.4,d],[2,-3.8,-7.4,w8-5,2.4,0.4,d],
    [w8-0.5,-1,-4.2,5.5,6,8.4,c],[w8,5,-3.4,4.5,0.6,6.8,l],[w8+4.6,1.2,-2.4,3,1.4,4.8,o],[w8+4.6,0.4,-2,2.6,0.8,4,shade(o,0.8)],
    [w8+2.4,2.8,4.2,1.4,1.6,0.2,WHITE],[w8+3,3.2,4.35,0.8,1,0.15,INK],[w8+2.4,2.8,-4.4,1.4,1.6,0.2,WHITE],[w8+3,3.2,-4.5,0.8,1,0.15,INK]]; }

/* ---------- the springs' own creatures ---------- */
/* Squeaker: a rubber duck on the march. He turns back at ledges, and he cannot be squashed: land on him and he
   squeaks flat and throws the hero about seven tiles up. His sides are as cross as anybody's; fire, a shell, a roll or
   a pound's shock still see him off. */
function w08mSqueaker(){ const c='#ffd23e', d='#e8a41a', l='#fff0a0', o='#ff7a2a'; return [
  [-3.4,0,-2.6,6.4,3.6,5.2,c],[-3.8,1.2,-2.2,1.2,2.6,4.4,c],[-4.6,2.6,-1.2,1.2,1.6,2.4,d],[-2.6,3.6,-2.2,4,0.5,4.4,l],
  [-2.2,1.6,2.6,3.6,1.6,0.3,d],[-2.2,1.6,-2.9,3.6,1.6,0.3,d],
  [0,3.4,-1.9,3.4,3.2,3.8,c],[0.4,6.6,-1.4,2.4,0.4,2.8,l],[3.4,4.2,-1.2,1.8,0.7,2.4,o],[3.4,3.6,-1,1.5,0.5,2,shade(o,0.8)],
  [1.8,5.1,1.9,1,1.1,0.2,WHITE],[2.3,5.3,2.05,0.5,0.6,0.15,INK],[1.8,5.1,-2.1,1,1.1,0.2,WHITE],[2.3,5.3,-2.2,0.5,0.6,0.15,INK],[1.6,6.2,1.9,1.4,0.35,0.2,d],[1.6,6.2,-2.1,1.4,0.35,0.2,d],
  [-3.4,0,-2.6,6.4,0.5,5.2,d]]; }
defEnemy('sudsSqueaker',{w:0.9,h:0.85,bouncy:true,flip:true, init(e){ e.vx=-1.4; e.sq=0; }, mesh:()=>G1('sudsSqueaker',w08mSqueaker),
  box:e=>[e.y,e.sq>0?0.5:e.h],
  bounced(e){ const p=player; p.vy=20; p.springHold=true; e.sq=0.45; soundAt(e.x); sfx.spring(); ring(e.x,e.y+0.6,WHITE,1.6,0.25); },
  tick(e,dt){ e.sq=Math.max(0,e.sq-dt); if(e.sq>0){ const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; return; } if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const k=e.sq>0?1-Math.sin(e.sq/0.45*Math.PI)*0.5:1, q=1/Math.sqrt(k); m.scale.set(q,k,q);
    m.rotation.y=e.vx>0?-0.45:Math.PI+0.45; m.rotation.z=e.sq>0?0:Math.sin(time*9+e.x)*0.12; }});
/* Slick: a bar of pink soap with a cheeky face. He lies still until a hero comes near on his level, shivers a froth of
   bubbles, then shoots along the floor at him and slithers to a stop (never off a ledge). Then he gets his breath back.
   A stomp does for him. */
function w08mSlick(){ const c='#ff9cc4', l='#ffd0e4', d='#d0628f'; return [
  [-3.6,0,-2.6,7.2,3,5.2,c],[-3.1,3,-2.1,6.2,0.6,4.2,l],[-3.9,0.4,-2.2,0.3,2.2,4.4,c],[3.6,0.4,-2.2,0.3,2.2,4.4,c],
  [-2.2,1.5,2.6,1.3,1.1,0.2,WHITE],[-1.8,1.6,2.75,0.6,0.7,0.15,INK],[1,1.5,2.6,1.3,1.1,0.2,WHITE],[1.4,1.6,2.75,0.6,0.7,0.15,INK],
  [-2.4,2.75,2.6,1.6,0.3,0.15,d],[0.9,2.6,2.6,1.6,0.3,0.15,d],[-0.9,0.6,2.6,1.8,0.35,0.15,d],[0.8,0.6,2.6,0.4,0.6,0.15,d],
  [-2.4,3.6,-1,1.4,0.2,2,d],[-0.5,3.6,-1,0.5,0.2,2,d],[0.6,3.6,-1,1.6,0.2,2,d],
  [-1,3.6,-0.4,1.4,1.4,1.4,WHITE],[0.9,3.6,0.6,0.9,0.9,0.9,'#eaf8ff']]; }
defEnemy('sudsSlick',{w:0.9,h:0.55,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.5+Math.random()*0.5; e.dir=-1; e.vx=0; },
  mesh:()=>G1('sudsSlick',w08mSlick), onKill(e){ burst(e.x,e.y+0.3,WHITE,8,4,0.12,0.4); burst(e.x,e.y+0.3,'#ffd0e4',5,3,0.1,0.4); },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=0; walk(e,dt); e.dir=p.x<e.x?-1:1;
      if(e.stT<=0&&e.onGround&&!p.dead&&Math.abs(p.x-e.x)<6.5&&Math.abs(p.y-e.y)<1.3){ e.st=1; e.stT=0.55; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.vx=e.dir*8; if(onScreen(e)){ soundAt(e.x); sfx.slide(); } } }
    else { e.vx-=sgn(e.vx)*3.4*dt; if(ledgeAhead(e)||Math.abs(e.vx)<0.7){ e.st=0; e.vx=0; e.stT=1.4; return; }
      if(walk(e,dt)){ e.st=0; e.vx=0; e.stT=1.4; if(onScreen(e)){ soundAt(e.x); sfx.bump(); } }
      else if(Math.random()<dt*16) spawnPart(e.x-e.dir*0.4,e.y+0.15+Math.random()*0.3,0.3,Math.random()<0.5?WHITE:'#ffd0e4',-e.dir*0.6,0.6,0,0.5,0.09,-0.4); } },
  anim(e,m,dt,time){ m.rotation.y=e.dir*0.35; m.rotation.z=e.st===1?Math.sin(time*60)*0.08:e.st===2?-e.dir*0.1:0;
    if(e.st===1&&Math.random()<dt*20) spawnPart(e.x+(Math.random()-0.5)*0.7,e.y+0.55,0.3,WHITE,0,1.2,0,0.5,0.1,-0.8); }});
/* Grumbletap: a chrome tap in a temper, fixed to the floor. When a hero is near, his handle spins, he grumbles, and
   out comes a hot drip, lobbed at where the hero stands. A stomp on his head unscrews him for good. */
function w08mTap(){ const c='#d9dfe8', l='#f6f9ff', d='#8a94ab'; return [
  [-3,0,-3,6,1,6,d],[-2,1,-2,4,4.6,4,c],[-2.4,5.6,-2.4,4.8,1.6,4.8,c],[-1.6,7.2,-1.6,3.2,0.6,3.2,l],
  [2,3.6,-1,3.4,1.6,2,c],[4.2,2.2,-1,1.2,1.8,2,c],[4.3,2,-0.8,1,0.3,1.6,d],
  [-1.6,4,2,1.2,0.9,0.2,WHITE],[-1.2,4.1,2.15,0.6,0.6,0.15,INK],[0.4,4,2,1.2,0.9,0.2,WHITE],[0.6,4.1,2.15,0.6,0.6,0.15,INK],
  [-1.9,5.1,2,1.6,0.4,0.2,INK],[0.3,5.1,2,1.6,0.4,0.2,INK],[-0.8,2.2,2,1.6,0.4,0.2,INK],[-1,2.6,2,0.4,0.4,0.2,INK],[0.4,2.6,2,0.4,0.4,0.2,INK],
  [-1.6,4,-2.2,1.2,0.9,0.2,WHITE],[0.4,4,-2.2,1.2,0.9,0.2,WHITE],[-1.2,4.1,-2.3,0.6,0.6,0.15,INK],[0.6,4.1,-2.3,0.6,0.6,0.15,INK]]; }
function w08mTapHandle(){ const r='#ff5a6a'; return [[-0.4,0,-0.4,0.8,1.4,0.8,'#8a94ab'],[-3,1.2,-0.6,6,0.8,1.2,r],[-0.6,1.2,-3,1.2,0.8,6,r],[-0.8,2,-0.8,1.6,0.6,1.6,WHITE]]; }
function w08mDrip(){ return [[-1.2,-1.2,-1.2,2.4,2.4,2.4,'#8fdcff'],[-0.8,1.2,-0.8,1.6,1,1.6,'#8fdcff'],[-0.4,2.2,-0.4,0.8,0.8,0.8,'#bfeeff'],[-0.6,0.2,1.2,0.8,0.8,0.2,WHITE]]; }
defEnemy('sudsTap',{w:0.9,h:1.05,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.8+Math.random(); e.dir=-1; e.spin=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.handle=vmesh('sudsTapHandle',w08mTapHandle); u.handle.position.set(0,7.8*S8,0); g.add(vmesh('sudsTap',w08mTap),u.handle); return g; },
  onKill(e){ spray(e.x,e.y+0.8,'#bfeeff',10,5); },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt); e.stT-=dt; if(e.st===0) e.dir=p.x<e.x?-1:1;
    if(e.st===0){ if(e.stT<=0){ if(!p.dead&&!p.goal&&Math.abs(p.x-e.x)<9&&Math.abs(p.y-e.y)<5){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } else e.stT=0.4; } }
    else if(e.stT<=0){ const sx=e.x+e.dir*0.55, sy=e.y+0.45, vy=9, T_=2*vy/26, vx=clamp((p.x-sx)/T_,-8,8);
      throwAt(sx,sy,vx,vy,w08mDrip,'sudsDrip',{r:0.3,col:'#bfeeff'}); if(onScreen(e)){ soundAt(e.x); sfx.spit(); } e.st=0; e.stT=2.6; } },
  anim(e,m,dt,time){ const u=m.userData; e.spin=(e.spin||0)+dt*(e.st===1?18:0.4); u.handle.rotation.y=e.spin;
    m.rotation.y=e.dir>0?-0.25:Math.PI+0.25; const k=e.st===1?1+Math.sin(time*40)*0.05:1; m.scale.set(1,k,1);
    if(Math.random()<dt*(e.st===1?14:1.5)) spawnPart(e.x+e.dir*0.55,e.y+0.25,0.1,'#bfeeff',0,-1,0,0.5,0.07,6); }});
/* a giant soap bubble: a balloon's rules (one bounce, pop, back three seconds later) in a bubble's skin */
function w08mSoapBubble(){ const a='#9fdcff', p='#ffc2ea'; return [[-3.4,0.6,-3.4,6.8,6.8,6.8,a],[-2.4,-0.2,-2.4,4.8,8.6,4.8,a],[-4.2,1.6,-2.4,8.4,4.8,4.8,p],[-2.4,1.6,-4.2,4.8,4.8,8.4,a],[-2.6,5.2,3.4,1.6,1.4,0.8,WHITE],[-1,6.4,3,0.8,0.6,0.8,WHITE],[1.8,1.6,3.6,1.2,0.8,0.6,'#fff2fb']]; }
defEnemy('sudsBubble',Object.assign({},ETYPES.balloon,{mesh:()=>G1('sudsBubble',w08mSoapBubble),
  bounced(e){ e.pop=3; soundAt(e.x); sfx.pop(); burst(e.x,e.y+0.5,'#e6fbff',10,5,0.12,0.4); burst(e.x,e.y+0.5,'#ffd6f0',5,3,0.1,0.4); }}));

/* other bodies for shared monsters: a cloud of foam with a face for Petalpuff's rules, bubbles for kites, a twist of
   steam for Whirl */
function w08mFoamPuff(){ const w=WHITE,l='#eef8ff',p='#ffd6ea'; return [[-2.6,0.6,-2.4,5.2,4.6,4.8,w],[-3.4,1.4,-1.6,6.8,3,3.2,l],[-1.8,0,-1.6,3.6,6,3.2,w],[-1.6,4.6,-1.2,1.6,1.6,1.6,l],[0.4,4.8,-1,1.8,1.6,1.6,w],
  [-1.6,3,2.4,1,1.2,0.15,INK],[0.6,3,2.4,1,1.2,0.15,INK],[-0.6,2,2.4,1.2,0.4,0.15,INK],[-2.6,2.2,2.4,0.9,0.6,0.1,p],[1.7,2.2,2.4,0.9,0.6,0.1,p],[2.8,5.4,-0.4,1,1,1,l],[-3.8,4.6,0.2,0.8,0.8,0.8,l]]; }
function w08mKiteBubble(c){ const a=mixc(c,'#ffffff',0.35), b=mixc(c,'#ffffff',0.6); return [[-3.4,-3,-3.4,6.8,6.8,6.8,a],[-2.4,-3.8,-2.4,4.8,8.6,4.8,b],[-4.2,-2,-2.4,8.4,4.8,4.8,a],[-2.4,-2,-4.2,4.8,4.8,8.4,b],[-2.6,1.6,3.4,1.6,1.4,0.8,WHITE],[-1,2.8,3,0.8,0.6,0.8,WHITE],
  [-1.6,-0.6,3.5,0.8,1,0.15,INK],[0.8,-0.6,3.5,0.8,1,0.15,INK],[-0.6,-1.6,3.5,1.2,0.35,0.15,INK]]; }
function w08mSteamWhirl(){ const b=[]; [[1.2,0],[1.9,1.5],[2.6,3],[3.3,4.5],[4,6]].forEach((q,i)=>{ const r=q[0], y=q[1]; b.push([-r,y,-r*0.8,r*2,1.3,r*1.6,i%2?'#ffe6f0':WHITE],[-r*0.6,y+0.3,-r,r*1.2,0.9,r*2,i%2?WHITE:'#eef8ff']); });
  b.push([-1.9,4.9,3.2,1.2,1.4,0.2,INK],[0.7,4.9,3.2,1.2,1.4,0.2,INK],[-0.8,3.9,2.7,1.6,0.4,0.2,INK]); return b; }

/* Scrubber: a back brush walking about bristles-up, with Spikit's rules (no stomping it; a pound's shock, fire, an
   acorn or a shell bowl it over). A varnished wooden back, stiff white bristles, a soap-pink nose and two little feet. */
function w08mScrubber(){ const w='#d9a066', l='#f0c890', d='#a8723f', s='#fff6e6', t='#ffd0e4', b=[
  [-3.8,0.9,-2.8,7.6,2.6,5.6,w],[-3.6,3.5,-2.6,7.2,0.5,5.2,l],[-4.6,1.4,-0.6,1.2,1.2,1.2,d],[-6.4,1.6,-0.4,2,0.8,0.8,d],
  [-2.6,0,-1.6,1.4,0.9,3.2,d],[1.2,0,-1.6,1.4,0.9,3.2,d],
  ...eye(-2.2,1.6,2.8,1.7,1.5,0.8,0.8,0.9,0.2),...eye(0.6,1.6,2.8,1.7,1.5,0.8,0.8,0.1,0.2),[2.9,1.3,2.8,1,0.7,0.2,t],[-1.2,1.1,2.8,1.8,0.3,0.15,d]];
  for(let x=-3.2;x<3.4;x+=1.3) for(const z of [-2,-0.2,1.6]) b.push([x,4,z,0.7,1.6+((x*7+z*3)&1)*0.5,0.7,((x+z)*3&1)?s:WHITE]);
  b.push([-0.8,6,-0.6,1.2,1.2,1.2,'#eaf8ff']); return b; }

/* ---------- tiled ledges, and sponges for bouncy blocks ---------- */
SEMI_LOOKS.sudsShelf=function(g,part){
  if(part===0){ PX(g,'#f4fbff',0,0,16,16); PX(g,'#a8dce4',7,0,1,16); PX(g,'#a8dce4',15,0,1,16); PX(g,'#a8dce4',0,7,16,1); PX(g,'#a8dce4',0,15,16,1); PX(g,WHITE,1,1,3,1); PX(g,WHITE,9,9,3,1); return; }
  PX(g,'#7fd3d8',0,0,16,8); PX(g,'#d9dfe8',0,0,16,2); PX(g,WHITE,0,0,16,1); PX(g,'#4f9fae',0,7,16,1); PX(g,'#4f9fae',7,2,1,5); PX(g,'#4f9fae',15,2,1,5); PX(g,'#a8ecee',1,3,2,1); PX(g,'#a8ecee',9,3,2,1);
  if(part===2){ PX(g,INK,5,3,1,2); PX(g,INK,10,3,1,2); PX(g,INK,6,5,4,1); PX(g,'#ff9cc4',3,4,2,1); PX(g,'#ff9cc4',11,4,2,1); } };
SEMI_UNDER.sudsShelf='#5fb0bc';
BOUNCE_LOOKS.sudsSponge=function(g,part,c){ PX(g,c[0],0,0,16,16);
  for(const q of [[2,3],[7,2],[12,5],[4,8],[10,10],[2,13],[13,13],[7,6]]){ PX(g,c[2],q[0],q[1],2,2); PX(g,c[1],q[0],q[1]-1,2,1); }
  if(part===1){ PX(g,'#4fbf7a',0,0,16,4); PX(g,'#8fe8a8',0,0,16,1); PX(g,'#2f8a58',0,4,16,1); PX(g,INK,5,8,1,2); PX(g,INK,10,8,1,2); PX(g,INK,6,11,4,1); } };

/* ---------- the far view's big pieces (tiles) ---------- */
/* a hot-spring terrace: tiers of cream stone, each holding a pool, dripping over its lip */
function w08Terrace(far,soft,x,y,z,R,water,w0){ const n=3+((R()*2)|0); let w=w0, yy=y;
  for(let i=0;i<n;i++){ const d=w*0.55; far.push([x-w/2,yy,z-d/2,w,1.6,d,i%2?'#fff4e6':'#f6e8d6'],[x-w/2+0.5,yy+1.6,z-d/2+0.5,w-1,0.2,d-1,water]);
    for(let k=0;k<3;k++) far.push([x-w/2+1+R()*(w-3),yy-0.9,z+d/2-0.05,0.7,1+R()*0.8,0.2,'#e6d4be']);
    yy+=1.6; w*=0.72; }
  for(let k=0;k<3;k++) soft.push([x-2+R()*3,yy+0.6+k*1.6,z-1,3+R()*2,1.2,2,k%2?'#ffffff':'#f6faff']); }
/* a bath-house: tiled walls, a turquoise dome, round windows and a steaming chimney */
function w08House(S,x,y,z,R,lit,k){ const far=[], gl=[], sf=[], wall='#fff4e6', band='#7fd3d8', dome=['#3fc2c8','#5fd6da','#7fe0e0','#a8ecee'];
  far.push([-9,0,-5,18,9,10,wall],[-9.2,0,-5.2,18.4,1.6,10.4,band],[-9.2,8.6,-5.2,18.4,0.8,10.4,'#ff9cc4'],[-3,0,5,6,5.5,0.3,'#6b4a38']);
  for(let i=0;i<4;i++){ const s=13-i*3.2; far.push([-s/2,9.4+i*1.6,-s/2,s,1.6,s,dome[i]]); }
  far.push([-0.3,15.8,-0.3,0.6,2,0.6,'#ffc928'],[-0.8,17.4,-0.8,1.6,0.8,1.6,'#ffc928'],[5,8,-3,2,6,2,'#ff9cc4'],[4.8,13.8,-3.2,2.4,0.6,2.4,'#d0628f']);
  for(const wx of [-6.5,4]) (lit?gl:far).push([wx,3,5.05,2.5,2.5,0.1,lit?'#ffd27a':'#9fe4ff']);
  for(let i=0;i<4;i++) sf.push([4.4+i*0.6,15+i*1.7,-3.4,2.6+i*0.6,1.4,2.6,'#ffffff']);
  const at=(from,to)=>{ for(const b of from) to.push([x+b[0]*k,y+b[1]*k,z+b[2]*k,b[3]*k,b[4]*k,b[5]*k,b[6]]); };
  at(far,S.far); at(gl,S.glowFar); at(sf,S.soft); }

THEMES.suds={ music:'suds', air:'bubbles',
  sky:['#6cc6f0','#c4ecff','#ffe6f0'], skyMid:0.5, glowCol:0xfff6e0, sunGlow:0.6, cloud:0.45, cloudCol:'#ffffff', cloudShade:'#ffd0e4', cloudY:0.66, spokes:0.35,
  fog:0xd6eef6, fogNear:18, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xd6eef0, hemiI:0.66, sunI:0.68, sunCol:0xfff4e6, sunDir:[-0.45,0.76,0.5],
  stone:true, top:'#f4fbff', topS:['#e6f4fa','#ffffff','#dff0f6','#eaf6fb'], dirt:'#86d6da', dirtS:['#94dee0','#a8e8e8','#78c8ce'], cap:'#f4fbff', capL:'#ffffff', capD:'#5fb0bc',
  brick:['#ff9cc4','#c9578a','#ffd0e4'], hard:['#e8eef4','#ffffff','#a8b8c8'], pipe:['#c9d2e2','#f6f9ff','#8a94ab','#2c3550'],
  semi:'sudsShelf', plat:['#ffd23e','#e8a41a'], dust:'#ffffff', back:-5.5, fringe:['#ffffff','#eef8ff','#dff4ff','#ffe6f0'],
  liquid:{kind:'water',a:'#2bb8c8',b:'#e0fbff',op:0.8,far:70,mirror:0.45,glint:'#ffffff',flow:0.35}, pool:{kind:'water',a:'#5fd8dc',b:'#f0ffff',op:0.6,mirror:0.25,flow:0.4},
  bounce:{kind:'sudsSponge',cols:['#ffd84a','#fff2a0','#c99a1a']}, bounceCol:'#fff6c0', geyser:['#e6f8ff','#ffffff'],
  crack:['#f0e0d0','#fff8ee','#c0a890'], cart:['#ff9cc4','#ffd0e4','#5a6a96'], rail:['#c9d2e2','#a8794f'], scale:['#ffd23e','#e8a41a'],
  kiteCols:['#7fdcff','#ff9cc4','#b58cff','#8fe8a8','#ffd84a'], wispCol:0xbff6ff,
  disc:['#ffe68a','#fff6c8','#e0a030'], bloom:0.75, hi:0.1, rays:0.3, sat:1.12, grade:{shadow:[0.96,0.98,1.05],high:[1.04,1.01,0.98]},
  skins:{puff:w08mFoamPuff,kite:w08mKiteBubble,whirl:w08mSteamWhirl,spikit:w08mScrubber},
  w08:{hill:['#9fd8c0','#8fd0b8','#b0e0c8'],mount:['#c8b8f0','#b8a8e6'],water:'#5fd8dc',bank:'#f6e8d6'},
  looks:[null,
    /* 2: a clear bright noon */
    {sky:['#4fb0f0','#a8e4ff','#e6fff8'],fog:0xdcf4f4,cloud:0.55,sunDir:[-0.3,0.85,0.45],grade:{shadow:[0.96,0.99,1.04],high:[1.03,1.02,0.98]}},
    /* 3: the steam terraces, all pink haze */
    {sky:['#e08ab8','#ffc8dc','#ffeee8'],skyMid:0.45,fog:0xf4d2e2,sunGlow:0.45,rays:0.18,fogNear:10,fogFar:100,hemiSky:0xfff0f6,hemiGround:0xf0d0dc,sunCol:0xffece6,cloud:0.7,cloudShade:'#f4c0d4',haze:0.0007,
      disc:['#fff0d6','#fffaf0','#e8a0a0'],w08:{hill:['#f0c8d8','#e8b8cc','#f8d8e4'],mount:['#e8c0e0','#dcb0d6'],water:'#7fe0e0',bank:'#fff0e6'},grade:{shadow:[1.0,0.96,1.03],high:[1.05,1.0,0.98]}},
    /* 4: under the bath-house, among the pipes: lamplight on tile and copper (the far view is a wall: see scenery) */
    {sky:['#183840','#2a5058','#3a6068'],fog:0x24464e,fogNear:8,fogFar:60,hemiSky:0xffe8c8,hemiGround:0x406870,hemiI:0.62,sunI:0.5,sunCol:0xffd8a8,sunDir:[-0.3,0.8,0.55],
      cloud:0,rays:0,spokes:0,pipes:true,lit:true,
      liquid:{kind:'water',a:'#2a8a96',b:'#bff0f0',op:0.85,far:40,mirror:0.4,glint:'#ffe0b0',flow:0.6},pool:{kind:'water',a:'#3aa0a8',b:'#dffcff',op:0.65,mirror:0.25,flow:0.6},grade:{shadow:[0.94,1.0,1.04],high:[1.08,1.0,0.92]}},
    /* 5: the bath-house at night, lanterns lit */
    {sky:['#141848','#33388a','#8a6aa8'],skyMid:0.5,fog:0x3a3c78,fogNear:14,fogFar:120,hemiSky:0xd8d8ff,hemiGround:0x6a6aa8,hemiI:0.55,sunI:0.42,sunCol:0xc8d0ff,glowCol:0xc0d0ff,sunGlow:0.4,stars:0.8,shoot:1,
      cloud:0.3,cloudCol:'#a8a8e0',cloudShade:'#5a5a9a',disc:['#fff6e0','#fffdf2','#c9b8e0'],rays:0.15,lit:true,
      liquid:{kind:'water',a:'#2a6aa8',b:'#c8e8ff',op:0.82,far:70,mirror:0.6,glint:'#ffe9b0',flow:0.3},w08:{hill:['#3a4a8a','#33407a','#44549a'],mount:['#2a2a6a','#24245a'],water:'#3a7ab8',bank:'#5a5a8a'},grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,0.98]}}],
  /* the far view: lilac mountains, hot-spring terraces steaming on green hills, bath-houses with domes, a lake with
     giant rubber ducks bobbing on it, tubs and showers on the near bank, and soap bubbles the size of houses drifting
     up into the sky. Under the bath-house (8-4) it is a wall of tile and copper pipework instead. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, lit=!!TH.lit, P=TH.w08||THEMES.suds.w08, LQ=L.liquidY;
    /* soap on the floor: a film of foam over every slippery tile */
    for(let y=0;y<H-1;y++) for(let x=0;x<W;x++) if(L.tiles[y*W+x]===ICE&&L.tiles[(y+1)*W+x]!==ICE){
      const b=[]; for(let k=0;k<4;k++){ const s=0.8+R()*1.4; b.push([R()*(8-s),0,-11+R()*22,s,0.35+R()*0.5,s,k%2?WHITE:'#ffe6f0']); }
      if(R()<0.4) b.push([2+R()*3,0,-3+R()*6,1.2,1.2,1.2,'#eaf8ff']);
      put(S.near,b,x*8,(y+1)*8,0); }
    /* the moving ledges that slide are rubber ducks */
    critters.push({done:false,tick(){ if(this.done) return; this.done=true; for(const pl of plats) if(pl.ax==='x'&&pl.mesh){ pl.mesh.geometry=tmpGeo(voxGeo(w08mDuckPlat(pl.w*8),S8)); } }});
    /* steam off every geyser and up every updraft */
    const steam=(x,y0,y1,n)=>{ for(let i=0;i<n;i++){ const m=new T.Mesh(geo('w08steam',w08mSteamPuff),MAT.soft), ph=i/n, sp=0.18+R()*0.1, jx=(R()-0.5)*0.8; world.add(m);
      critters.push({tick(dt,time){ const u=(time*sp+ph)%1; m.position.set(x+jx+Math.sin(time*1.3+ph*9)*0.3,y0+u*(y1-y0),-0.6-ph*0.8); m.scale.setScalar((0.5+u*1.4)*Math.min(1,(1-u)*4)); }}); } };
    for(const g of L.geysers) steam(g.x,g.y+g.h*0.6,g.y+g.h+3,4);
    for(const w of L.winds) if(w.ay>0) steam((w.x0+w.x1)/2,w.y0,w.y1+2,7);
    /* a plughole: a chrome drain on the floor under every downward pull, and flecks of foam spiralling down into it */
    for(const w of L.winds) if(w.ay<0){ const cx=(w.x0+w.x1)/2, hw=(w.x1-w.x0)/2, top=w.y1+1, bot=w.y0;
      S.near.push([(cx-1.4)*8,bot*8,-10,22.4,0.6,20,'#c9d2e2'],[(cx-1)*8,bot*8+0.6,-7,16,0.1,14,'#3a4a5a'],[(cx-0.15)*8,bot*8+0.6,-7,2.4,0.15,14,'#c9d2e2'],[(cx-1)*8,bot*8+0.6,-1.2,16,0.15,2.4,'#c9d2e2']);
      for(let i=0;i<14;i++){ const m=new T.Mesh(geo('w08fleck',()=>[[-1,-0.5,-1,2,1,2,WHITE],[-0.6,0.5,-0.6,1.2,0.6,1.2,'#eaf8ff']]),MAT.vox), ph=i/14, sp=0.32+R()*0.12; world.add(m);
        critters.push({tick(dt,time){ const u=(time*sp+ph)%1, r=hw*(1-u*0.85), a=time*3.2+ph*40; m.position.set(cx+Math.cos(a)*r,top-u*(top-bot-0.3),Math.sin(a)*r*0.6); m.scale.setScalar(1-u*0.5); }}); } }
    /* soap bubbles the size of houses, drifting up */
    for(let i=0;i<Math.ceil(W/26);i++){ const m=new T.Mesh(geo('w08skyBub',w08mSkyBubble),MAT.soft), x0=R()*W, z=-30-R()*45, s=1+R()*1.4, sp=0.5+R()*0.6, ph=R()*40, top=H+14;
      m.renderOrder=4; m.scale.setScalar(s); world.add(m);
      critters.push({tick(dt,time){ const y=((time*sp+ph)%(top+6))-6; m.position.set(x0+Math.sin(time*0.4+ph)*2,y,z); m.rotation.y=time*0.2+ph; }}); }
    S.addWeather('bubble'); S.addWeather('bubble',{n:14,z:6,size:[0.22,0.22],box:[46,18,4],op:0.45});
    if(S.L.indoor){
      /* the drying-room: courses of aqua tile, a pink skirting and a chrome rail at every floor, towels hung along the
         rails, and tall windows full of the noon sky */
      const z=-7.4, x0=-14, x1=W+14;
      for(let y=-2;y<H+6;y+=2) far.push([x0,y,z,x1-x0,2,1,((y/2)|0)%2?'#a8e4e8':'#b8ecee'],[x0,y,z+1,x1-x0,0.12,0.06,'#6cbcc4']);
      for(let x=x0;x<x1;x+=2) far.push([x,-2,z+1,0.12,H+8,0.06,'#6cbcc4']);
      const floors=[2]; for(let y=3;y<H;y++) if(L.tiles[y*W+30]!==GROUND&&L.tiles[(y-1)*W+30]===GROUND) floors.push(y);
      for(const f of floors){ far.push([x0,f,z+0.9,x1-x0,1.3,0.5,'#ff9cc4'],[x0,f+1.3,z+0.9,x1-x0,0.25,0.6,'#ffd0e4'],[x0,f+5.6,z+1.1,x1-x0,0.45,0.45,'#c9d2e2']);
        for(let x=x0+R()*4;x<x1;x+=5+R()*5) if(R()<0.6){ const c=pick(R,w08TowelCols), w=2+R()*1.5; far.push([x,f+3.4,z+1.6,w,2.4,0.3,c],[x,f+3.8,z+1.92,w,0.3,0.05,WHITE]); }
        for(let x=6+R()*6;x<W-4;x+=14+R()*6){ const wy=f+6.6;
          far.push([x-2.2,wy,z+1,4.4,0.4,0.4,WHITE],[x-2.2,wy,z+1,0.4,4.2,0.4,WHITE],[x+1.8,wy,z+1,0.4,4.2,0.4,WHITE],[x-1.8,wy+4.2,z+1,3.6,0.4,0.4,WHITE],[x-0.2,wy,z+1.05,0.4,4.2,0.3,WHITE]);
          S.glowFar.push([x-1.8,wy+0.4,z+0.95,3.6,3.8,0.1,'#bfeaff']); } }
      for(let x=10;x<W;x+=12+R()*8) S.addShaft(x,H-2,-3-R()*2,1.6,H-3,'#fff6e0',-0.3);
      return; }
    if(TH.pipes){
      /* under the bath-house: a wall of dark teal tile, copper mains along it at three heights with joints and red
         valve wheels, chrome downpipes, pressure gauges that glow, and caged lamps that light the way */
      const z=-7.4, x0=-14, x1=W+14, cu='#d08a4a', cuD='#9a5a2a', cuL='#f0b070';
      for(let y=-2;y<H+6;y+=2) far.push([x0,y,z,x1-x0,2,1,((y/2)|0)%2?'#2f6a72':'#357880'],[x0,y,z+1,x1-x0,0.12,0.06,'#1f4a52']);
      for(let x=x0;x<x1;x+=2) far.push([x,-2,z+1,0.12,H+8,0.06,'#1f4a52']);
      for(const py of [3.4,8.6,H-2.4]){ far.push([x0,py,z+1.2,x1-x0,1.1,1.1,cu],[x0,py+0.95,z+2.2,x1-x0,0.15,0.15,cuL]);
        for(let x=x0+R()*6;x<x1;x+=7+R()*5) far.push([x,py-0.2,z+1.1,0.6,1.5,1.4,cuD]);
        for(let x=x0+4+R()*20;x<x1;x+=22+R()*16){ far.push([x-0.1,py+1.1,z+2,0.2,0.8,0.2,'#8a94ab'],[x-1,py+1.8,z+2.1,2,0.3,0.3,'#ff5a6a'],[x-0.15,py+1.15,z+2.1,0.3,1.6,0.3,'#ff5a6a']); } }
      for(let x=x0+R()*8;x<x1;x+=9+R()*9){ const c=R()<0.5?'#c9d2e2':cu; far.push([x,-2,z+1.6,0.9,H+8,0.9,c],[x-0.2,4+R()*6,z+1.5,1.3,0.6,1.1,shade(c,0.75)]); }
      for(let x=x0+6+R()*10;x<x1;x+=18+R()*12){ const gy=5.2+R()*1.4; far.push([x-0.8,gy-0.8,z+1.2,1.6,1.6,0.6,'#8a94ab']); S.glowFar.push([x-0.6,gy-0.6,z+1.85,1.2,1.2,0.05,'#fff2c0'],[x-0.05,gy-0.1,z+1.92,0.1,0.6,0.04,'#c9343a']); }
      for(let x=x0+8+R()*8;x<x1;x+=16+R()*8){ const ly=H-4.2; far.push([x-0.5,ly+1,z+1.6,1,0.3,1,'#3a3f4a'],[x-0.05,ly+1.3,z+2,0.1,1.4,0.1,'#3a3f4a']);
        S.glowFar.push([x-0.4,ly,z+1.7,0.8,1,0.8,'#ffd890']); far.push([x-0.5,ly-0.1,z+1.6,1,0.15,1,'#3a3f4a']); lamps.push({x,y:ly,z:z+3,col:0xffc070,power:1.3,reach:9}); }
      for(let x=12;x<W;x+=14+R()*10) S.addShaft(x,H-2,-3-R()*2,1.2,H-3,'#ffe6b0',-0.1);
      return; }
    /* mountains a long way back */
    for(let x=-80;x<W+80;x+=40+R()*30) hill(far,x,13+R()*8,-100-R()*20,50+R()*30,P.mount[0],R,false,P.mount[1]);
    /* green hills with terraces of hot springs steaming on them */
    for(let x=-60;x<W+60;x+=26+R()*22){ const zz=-48-R()*26, w=24+R()*16, top=4+R()*6;
      hill(far,x,top,zz,w,pick(R,P.hill),R,false);
      if(R()<0.55) w08Terrace(far,S.soft,x+(R()-0.5)*2,top-0.3,zz,R,P.water,w*0.36); }
    for(let i=0;i<Math.max(1,Math.round(W/140));i++){ const x=W*(0.15+0.7*R()), zz=-88-R()*8, y=6+R()*2; hill(far,x,y,zz,30,P.hill[0],R,false); w08House(S,x,y,zz,R,lit,0.6); }
    /* the near bank across the water: a tiled rim, and tubs, showers and palms on it */
    far.push([-40,LQ-1.6,-17,W+80,1.9,8,P.bank],[-40,LQ+0.3,-9.05,W+80,0.25,0.1,'#7fd3d8'],[-40,LQ-1.2,-9.02,W+80,0.3,0.06,'#ffb3cf']);
    for(let x=-20;x<W+20;x+=8+R()*12){ const zz=-11-R()*4, r=R();
      if(r<0.35) put(S.near,scaled(w08dTub(pick(R,[WHITE,'#ffd0e4','#bff0ea'])),1.3),x*8,(LQ+0.3)*8,zz*8);
      else if(r<0.55){ put(S.near,scaled(w08dShower(),1.3),x*8,(LQ+0.3)*8,zz*8); S.glow.push(...scaled(w08dShowerRain(),1.3).map(b=>[b[0]+x*8,b[1]+(LQ+0.3)*8,b[2]+zz*8,b[3],b[4],b[5],b[6]])); }
      else if(r<0.8) put(S.flora,scaled(w08dPalm(R),1.4),x*8,(LQ+0.3)*8,zz*8,0.25);
      else put(S.near,scaled(w08dTowelRail(pick(R,w08TowelCols)),1.3),x*8,(LQ+0.3)*8,zz*8); }
    /* giant rubber ducks afloat on the lake */
    for(let i=0;i<Math.ceil(W/60);i++){ const c=pick(R,w08DuckCols), m=new T.Mesh(geo('w08duck'+c,()=>w08dDuck(c)),MAT.vox), x0=R()*W, z=-26-R()*20, s=4+R()*3, ph=R()*9, sp=0.25+R()*0.3, dir=R()<0.5?-1:1;
      m.scale.setScalar(s); m.rotation.y=dir>0?0.4:Math.PI-0.4; world.add(m);
      critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.05*sp+ph)*8,LQ-0.25+Math.sin(time*1.3+ph)*0.08,z); m.rotation.z=Math.sin(time*1.1+ph)*0.05; }}); }
    for(let x=-50;x<W+50;x+=13+R()*13) S.addCloud(x,10+R()*8,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4));
    skyDisc(TH.disc,null,14);
    for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-3.5-R()*2,2+R()*2,9,lit?'#c8d0ff':'#fff6e0',-0.38);
  },
  /* on the tiles: tubs and towel rails at the back, showers, palms in pots, lanterns that light at night, and ducks,
     soap, bottles, buckets, sponges and foam along the lane */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(TH.pipes){
      if(r<0.08&&D.free(2)&&D.open) put(S.near,w08dValve(),D.jx(),y,D.zb(1.8,4.4));
      else if(r<0.16) put(S.near,w08dBucket(),D.jx(),y,D.zb(1.3,4.8));
      else if(r<0.22) put(S.near,w08dDuck(pick(R,w08DuckCols)),D.jx(),y,D.zb(1.3,4.8));
      else if(r<0.3) put(S.near,w08dSoapStack(R),D.jx(),y,D.zb(1.3,4.8));
      else if(r<0.42) put(S.near,w08dFoam(R),D.jx(),y,D.zb(1.2,5));
      if(R()<0.1) put(S.near,w08dFoam(R),D.jx(),y,D.zf());
      return; }
    if(r<0.04&&D.free(4)&&D.open) put(S.near,w08dTub(pick(R,[WHITE,'#ffd0e4','#bff0ea','#fff1c9'])),D.jx(),y,D.zb(2.4,4.2));
    else if(r<0.08&&D.free(3)&&D.open) put(S.near,w08dTowelRail(pick(R,w08TowelCols)),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.105&&D.free(4)&&D.open){ const x=D.jx(), z=D.zb(2.2,4.6); put(S.near,w08dShower(),x,y,z); S.glow.push(...w08dShowerRain().map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]])); }
    else if(r<0.15&&D.free(4)&&D.open) put(S.flora,w08dPalm(R),D.jx(),y,D.zb(2.2,4.8),0.4);
    else if(r<0.18&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4.4), c=pick(R,['#ff8fb8','#ffd27a','#fff6e6']); put(S.near,w08dLanternPost(),x,y,z);
      if(lit){ S.glow.push(...w08dLanternShade(c).map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]])); lamps.push({x:(x+2.3)/8,y:D.ty+0.9,z:z/8,col:0xffc080,power:1.2,reach:6}); }
      else put(S.near,w08dLanternShade(c),x,y,z); }
    else if(r<0.2&&D.free(2)) put(S.near,w08dLoofah(),D.jx(),y,D.zb(1.4,4.6));
    else if(r<0.28) put(S.near,w08dDuck(pick(R,w08DuckCols)),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.34) put(S.near,w08dSoapStack(R),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.39) put(S.near,w08dBottle(pick(R,w08BottleCols)),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.43) put(S.near,w08dBucket(),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.46) put(S.near,w08dStool(),D.jx(),y,D.zb(1.4,4.8));
    else if(r<0.5) put(S.near,w08dSponge(pick(R,['#ffd84a','#ff9cc4','#7fdcff'])),D.jx(),y,D.zb(1.3,4.8));
    else if(r<0.62) put(S.near,w08dFoam(R),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.12) put(S.near,w08dFoam(R),D.jx(),y,D.zf());
    else if(f<0.17) put(S.near,scaled(w08dDuck(pick(R,w08DuckCols)),0.55),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a walled room beyond the end of a level, for a secret reached by a drain: a solid block before it and tiled walls
   that reach the top */
function w08Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 8-1: Morning Dip. The springs say hello: Squeakers to bounce on, two bubble lifts one after the other up to a shelf
   (the first drop rides on top), a soap floor with a gap, a deep warm pool on a terrace, and then the game's first
   timed button, a tap that fills the blue pipes in for eight seconds: a stair of them up and over a tall wall, with a
   detour up the same stair to the second drop. A lone shelf over the pool for Splosh (or Pogo), a Scrubber on a tiled
   island of coins for Nutmeg, a cracked cupboard for Tumble, and a drain down to a bubble room with the third drop. */
function w08l1(){
  const B=LevelBuilder(252,'suds');
  B.room(0,223).room(228,251,0,15,true);
  B.ground(0,67).ground(72,223);
  B.coins(7,3,3).row(11,5,'?M?');
  B.sign(16,'A rubber duck cannot be squashed. Jump on him and he squeaks you up high!').enemy('sudsSqueaker',22);
  B.row(26,5,'B?B').coins(26,9,3);
  /* two bubble lifts in a row: the first up onto a tiled block, the second from its top to a shelf */
  B.bubbles(33,2,6).coinCol(33,4,3).ground(35,41,7).enemy('sudsSlick',37,7).bubbles(40,7,6).row(42,12,'=====').drop(45,14).coins(42,13,2);
  B.enemy('sudsSlick',52);
  /* soap */
  B.sign(56,'Soapy tiles are slippery. Start early, and stop early!');
  B.ice(59,67).ice(72,84).arc(66,4,7).row(77,5,'?B?').enemy('sudsSqueaker',81);
  /* a warm pool up on a terrace, with jellies in it; the shelf over it is for a strong leap from the water */
  B.stairs(86,3).ground(89,112,6).clear(91,2,110,5).water(91,2,110,5).stairs(113,3,-1);
  B.enemy('jelly',96,3,{ry:0.8}).enemy('jelly',104,4,{ry:0.8}).coins(93,2,3).coins(100,2,4).coins(107,2,3).row(99,9,'?B?');
  B.row(100,12,'==').coins(100,13,2);
  B.enemy('spikit',119).row(123,5,'B?B');
  B.checkpoint(129);
  B.row(133,5,'?M?');
  /* the first tap button: blue pipes fill in, a stair over the wall, and further up the stair, a shelf with a drop */
  B.sign(138,'A tap button! Step on it and the blue pipes fill in for a while. Hurry!');
  B.button(141,2,8).row(144,4,'UU').row(147,7,'UU').row(144,10,'UU').fill(150,2,151,9,HARD).fill(138,13,140,13,HARD).drop(139,14).coins(144,12,2);
  B.enemy('sudsSqueaker',158);
  /* Nutmeg's island: a Scrubber walking a tiled ledge of coins */
  B.fill(163,4,172,4,HARD).fill(163,5,163,5,HARD).fill(172,5,172,5,HARD).enemy('spikit',168,5).coins(164,6,8);
  B.enemy('sudsSlick',177);
  /* Tumble's cupboard */
  B.fill(181,2,186,4,HARD).clear(182,2,185,3).cracked(181,2,181,3).coinBox(182,2,185,3);
  B.warp(190,2,'in').enemy('sudsSqueaker',194).warp(198,3,'out',true);
  B.goal(205);
  /* the bubble room under the drain: a lift to a shelf of coins, and another from there to the drop */
  w08Hut(B,228,251,16);
  B.warp(230,2,'in',true).coinBox(234,3,236,5).bubbles(238,2,5).row(240,6,'===').coins(240,7,3).bubbles(243,6,5).row(245,10,'===').drop(246,11).row(234,9,'?L?').warp(247,2,'out');
  return B.L;
}

/* 8-2: Towel Rail Climb. Up the inside of the drying-room, a bright noon in the high windows: five floors walked right,
   left, right, left and right, with a different way up at the end of each (a bubble lift, a hot spring, a column of
   steam, a bubble lift again). Towel rails to hop along, a tub to cross on the way, a sponge that springs a held jump
   up to the second drop, and on the fourth floor a red plug that a tap button pulls for six seconds. A rail out of
   reach for Pogo, deep coins in the tub for Splosh, a cracked cupboard for Tumble, and a door into the linen cupboard
   where the third drop is kept. */
function w08l2(){
  const B=LevelBuilder(100,'suds',60);
  B.set('indoor',1);
  B.room(0,71,0,59).room(76,99,0,15,true);
  B.ground(0,99).fill(0,2,1,59,GROUND).fill(70,2,75,59,GROUND).fill(76,16,99,59,GROUND).fill(76,2,76,15,HARD).fill(99,2,99,15,HARD);
  /* the floors: 2, 14, 26, 38 and 50 */
  B.fill(2,12,62,13,GROUND).fill(7,24,69,25,GROUND).fill(2,36,62,37,GROUND).fill(6,48,69,49,GROUND);
  /* ground floor, rightward: a duck, soap, towel rails to the first drop, a Scrubber, and a bubble lift up */
  B.coins(4,3,3).row(8,5,'?M?').enemy('sudsSqueaker',15);
  B.ice(19,32).enemy('sudsSlick',29).row(25,8,'===').coins(25,9,3);
  B.row(36,5,'===').row(40,8,'===').drop(41,10).coins(36,6,3);
  B.enemy('spikit',49).row(54,5,'B?B');
  B.bubbles(64,2,13).coinCol(66,4,6);
  /* first floor, leftward: a Grumbletap, a tub to cross, a life, and a hot spring up */
  B.enemy('sudsTap',54,14).row(56,17,'?B?');
  B.fill(36,14,36,17,HARD).fill(47,14,47,17,HARD).water(37,14,46,17).enemy('puffer',41,15.2,{rx:3}).coins(38,14,8).coins(39,19,6);
  B.enemy('sudsSqueaker',28,14).row(20,17,'?L?').enemy('sudsSlick',15,14);
  B.door(10,14,'linen');
  B.geyser(4,14,13,5).coinCol(4,17,3);
  /* second floor, rightward: the checkpoint, soap, a sponge up to the second drop, and a column of steam up */
  B.checkpoint(12,26).row(16,29,'?M?');
  B.ice(20,31,25).enemy('sudsSlick',28,26).enemy('spikit',35,26);
  B.sign(38,'Hold {jump} as you land on a sponge to spring up high.',26);
  B.bounce(41,42,25).row(44,31,'===').drop(45,33).coins(44,32,1).coins(46,32,1);
  B.enemy('sudsSqueaker',52,26).row(56,29,'B?B');
  B.wind(64,26,65,39,0,110).coinCol(64,29,6);
  /* third floor, leftward: a tap button pulls the red plug for six seconds; Tumble's cupboard; a bubble lift up */
  B.enemy('sudsSlick',52,38);
  B.button(48,38,6).fill(36,38,36,47,RED).row(46,41,'?B?');
  B.fill(24,38,29,40,HARD).clear(25,38,28,39).cracked(29,38,29,39).coinBox(25,38,28,39);
  B.enemy('sudsSqueaker',18,38).enemy('sudsTap',12,38);
  B.bubbles(3,38,13).coinCol(4,41,4);
  /* the top floor, rightward, to the flag */
  B.coins(9,51,3).row(14,53,'?B?').enemy('sudsSlick',22,50).enemy('sudsSqueaker',32,50);
  B.goal(46,50);
  /* the linen cupboard: a bubble lift up to the shelf with the drop */
  B.door(79,2,'linen').coinBox(82,3,84,4).bubbles(86,2,7).row(89,8,'====').drop(91,10).coins(89,9,1).coins(92,9,1).row(93,5,'?L?');
  return B.L;
}

/* 8-3: Plughole Springs. The steam terraces in a pink haze. Three hot springs on posts in a pool, in turn, carry
   the hero up to a soap terrace (the first drop hangs over the last spring). Then the plughole: a deep warm pool with
   a drain in the middle that pulls swimmers down among the jellies, crossed near the top and left by a bubble lift up
   the far bank. After the checkpoint a tap button pulls a red plug in a wall for seven seconds, with blue pipes to
   cross the pool beyond it; then a Squeaker in a pen whose squeak is the only way up to the second drop, and a raised
   tub whose cracked lid is the way into a cellar with the third drop. Deep coins by the drain for Splosh, a Scrubber
   on a shelf of coins for Nutmeg. */
function w08l3(){
  const B=LevelBuilder(262,'suds');
  B.ground(0,29).ground(51,262);
  B.coins(6,3,3).row(10,5,'?M?');
  B.sign(15,'Grumbletaps spit hot drips at you. Stomp them on the head!').enemy('sudsTap',21).row(25,5,'B?B');
  /* three springs on posts, in turn, up to a soap terrace */
  B.fill(34,0,34,2,HARD).fill(40,0,40,2,HARD).fill(46,0,46,2,HARD);
  B.geyser(34,3,5,4.2,0).geyser(40,3,7,4.2,1.4).geyser(46,3,8,4.2,2.8).drop(46,13).coins(36,13,3).coins(42,14,3);
  B.ground(51,84,10).ice(56,72,9).enemy('sudsSlick',68,10).row(61,13,'?B?').enemy('sudsSqueaker',78,10);
  /* the plughole pool: its drain pulls a swimmer down; a bubble lift climbs the far bank */
  B.ground(85,116,8).clear(88,2,113,7).water(88,2,113,7).ground(114,121,13);
  B.sign(86,'A plughole! It pulls swimmers down. Keep near the top.',8);
  B.wind(98,2,103,6,0,-34).enemy('jelly',96,3,{ry:0.6}).enemy('jelly',105,3,{ry:0.6}).coins(99,2,4).coins(91,7,5).coins(106,7,4);
  B.bubbles(111,2,12).coinCol(112,9,3);
  B.ground(122,262);
  B.checkpoint(127);
  B.row(131,5,'?M?').enemy('sudsTap',137);
  /* a tap button pulls the red plug in the wall; blue pipes cross the pool behind it */
  B.button(141,2,7).fill(150,2,150,15,RED).row(152,4,'UUUUUUUUU').clear(152,0,160,1).coins(152,6,9);
  /* a duck in a tiled pen: his squeak is the only way up to the shelf with the second drop */
  B.fill(163,2,163,2,HARD).fill(171,2,171,2,HARD).enemy('sudsSqueaker',167).row(165,7,'=====').drop(167,9).coins(165,8,2).coins(168,8,2);
  /* Nutmeg's ledge over the way: a Scrubber walking a shelf of coins */
  B.fill(177,6,184,6,HARD).fill(177,7,177,7,HARD).fill(184,7,184,7,HARD).enemy('spikit',180,7).coins(178,8,6);
  B.row(187,5,'?I?').enemy('sudsTap',191);
  /* a raised tub with a cracked lid: pound through into the cellar, and out by the drain */
  B.ground(196,209,7).clear(198,2,207,4).cracked(202,5,203,6).coinBox(198,2,200,3).drop(205,3).warp(206,1,'cel');
  B.enemy('sudsSlick',214).warp(218,2,'cel',true).row(222,5,'B?B').enemy('sudsSqueaker',228);
  B.goal(236);
  return B.L;
}

/* 8-4: Down the Drain. Under the bath-house, in the pipework: a string of tiled chambers walled off from each other
   and joined by doors, drain pipes and red plugs. A bubble lift up to a gallery where a tap button pulls the plug in
   the next wall (the first drop rides the gallery); a drain pipe on; after the checkpoint a five-second tap that
   wants a run, blue pipes across a channel and a plug at the far end, with a detour up more blue pipes to the second
   drop; then two doors, one on the floor that leads on and one on a shelf up a bubble lift, into the cupboard where
   the third drop is. Coins under the gallery, a cracked cupboard for Tumble, a high ledge for Pogo. */
function w08l4(){
  const B=LevelBuilder(252,'suds');
  B.room(0,223).room(228,251,0,15,true);
  B.ground(0,223);
  /* the walls between chambers, each to the top */
  B.fill(30,2,30,15,HARD).fill(70,2,70,9,HARD).fill(70,10,70,12,RED).fill(70,13,70,15,HARD).fill(120,2,120,15,HARD)
   .fill(156,2,156,4,RED).fill(156,5,156,15,HARD).fill(180,2,180,15,HARD);
  /* the first chamber */
  B.coins(6,3,3).row(10,5,'?M?').enemy('sudsSlick',18).enemy('sudsTap',23).door(27,2,'a');
  /* the second: a bubble lift to the gallery, and a tap that pulls the plug in the wall at its end */
  B.door(33,2,'a').enemy('sudsSqueaker',39).bubbles(45,2,9).coinCol(45,4,3);
  B.fill(48,8,69,9,GROUND).drop(52,11).coins(55,11,2);
  B.sign(56,'This tap pulls the red plug for five seconds.',10).button(59,10,5);
  B.coinBox(50,2,56,3).row(62,5,'?L?');
  /* the third: down off the walkway, a Scrubber, Tumble's cupboard, Pogo's ledge, and a drain pipe on */
  B.fill(71,8,79,9,GROUND).enemy('spikit',85).row(89,5,'B?B').pipe(93,3,true);
  B.fill(98,2,103,4,HARD).clear(99,2,102,3).cracked(98,2,98,3).coinBox(99,2,102,3).row(100,11,'==').coins(100,12,2);
  B.enemy('sudsSlick',108).warp(114,3,'c');
  /* the fourth: the checkpoint, then a five-second run over blue pipes to a plug; more pipes up to a nook */
  B.warp(122,2,'c',true).checkpoint(128).row(131,5,'?M?');
  B.sign(133,'Five seconds! Run!').button(136,2,5);
  B.clear(140,0,149,1).row(140,4,'UUUUUUUUUU').row(144,7,'UU').row(147,10,'UU').fill(150,13,152,13,HARD).drop(151,14).coins(140,6,3);
  /* the fifth: two doors; the one up the bubble lift goes to the cupboard */
  B.enemy('sudsSqueaker',162).door(166,2,'f').bubbles(171,2,8).row(173,9,'====').door(175,10,'g').coins(173,10,1);
  /* the last: out to the flag */
  B.door(183,2,'f').enemy('sudsSlick',190).row(193,5,'?B?').enemy('sudsTap',197);
  B.goal(203);
  /* the cupboard: a hot spring up to the drop */
  w08Hut(B,228,251,16);
  B.door(231,2,'g').coinBox(234,3,236,4).geyser(239,2,8,4).coinCol(239,5,3).row(241,9,'===').drop(242,11).coins(241,10,1).coins(243,10,1).row(246,5,'?L?');
  return B.L;
}

/* 8-5: The Lantern Race. Night over the bath-house roofs, lanterns lit, warm pools below. Roof hops to a soap roof
   with the first drop over it; a tap whose blue pipes bridge a pool high up, raced to by a quick bubble lift; then,
   after the checkpoint, six bubble lifts side by side across a long pool, hopped from bubble to bubble (the second
   drop waits over the middle lift, for those who ride it to the top), to a soap roof with a Scrubber. A duck in a pen
   squeaks the hero up to a chimney that goes down into a bubble room with the third drop. Coins along the tops of the
   lifts for Pip. */
function w08l5(){
  const B=LevelBuilder(272,'suds');
  B.room(0,243).room(248,271,0,15,true);
  B.ground(0,24).ground(29,38,4).ground(43,60,6).fill(61,0,61,3,HARD).ground(75,84,12).ground(85,88,9).ground(89,92,6).ground(93,111)
   .ground(148,172,10).ground(173,176,7).ground(177,180,4).ground(181,243);
  B.coins(6,3,3).row(10,5,'?M?').enemy('sudsSlick',19);
  /* roof hops, and a soap roof */
  B.arc(24,5,6).enemy('sudsTap',34,4).ice(44,52,5).drop(48,9).enemy('sudsSqueaker',50,6);
  /* tap, then up the quick bubbles and over the blue pipes before they drain */
  B.sign(55,'Tap, then ride the bubbles up. Be quick!',6).button(56,6,8).bubbles(59,6,8,3).row(61,11,'UUUUUUUUUUUUUU').coins(63,13,10);
  B.enemy('spikit',80,12).row(97,5,'B?B');
  B.checkpoint(101).row(105,5,'?M?');
  /* six bubble lifts in a row across the pool, in step with one another */
  B.sign(109,'The bubbles rise together. Hop from one to the next!');
  for(const x of [115,121,127,133,139,145]) B.bubbles(x,2,10);
  B.row(126,14,'====').drop(128,15).coins(116,14,8).coins(134,14,10);
  /* a soap roof with a Scrubber */
  B.ice(150,165,9).enemy('spikit',158,10).row(161,13,'?B?').enemy('sudsSlick',168,10);
  /* a duck in a pen, a ledge beside it, and a chimney down */
  B.fill(182,2,182,2,HARD).fill(188,2,188,2,HARD).enemy('sudsSqueaker',185).fill(189,7,195,7,HARD).warp(192,2,'ch',false,8).coins(189,8,2);
  B.enemy('sudsTap',203).warp(208,3,'out',true).row(212,5,'?L?');
  B.goal(220);
  /* the bubble room under the chimney */
  w08Hut(B,248,271,16);
  B.warp(250,2,'ch',true).coinBox(254,3,256,5).bubbles(258,2,7).row(261,9,'===').drop(262,11).coins(261,10,1).coins(263,10,1).row(254,9,'?L?').warp(265,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the landmark: a clawfoot tub as big as a house on a tiled plinth, foaming over, a shower arching above it with the
   water running, a duck afloat in it, and bubbles going up */
function w08mpTub(){ const w=WHITE, d='#d9e6ee', g='#ffc928', m='#c9d2e2', b=[[-12,0,-10,24,1.2,20,'#f4fbff'],[-11,1.2,-9,22,0.6,18,'#7fd3d8'],
  [-10,3.6,-5,20,7,10,w],[-11,10,-5.6,22,1.4,11.2,d],[-9.4,11.2,-4.4,18.8,0.2,8.8,'#8fd8ec']];
  for(const x of [-9,7.2]) for(const z of [-4.6,3.2]) b.push([x,1.8,z,1.8,2.4,1.4,g]);
  b.push([10.6,1.8,-0.8,1.6,30,1.6,m],[-4.2,31,-0.8,16.4,1.6,1.6,m],[-6.2,27.8,-2.6,4.4,3.2,5.2,'#8a94ab'],[-6,27.4,-2.4,4,0.4,4.8,'#e6f6ff'],[9.8,14,0.8,1.6,1.2,1.2,'#ff6b6b'],[9.8,12,0.8,1.6,1.2,1.2,'#5aa8e8']);
  for(const q of [[-8,11.4,-3,4,2.6,4],[-4,11.4,-2,5,3.6,4],[1,11.4,-3.5,4.4,2.8,5],[5,11.4,-2,3.6,2,3.6],[-2,14.6,-1.2,3,1.6,2.6],[-10.6,8,4,3,2.4,2],[6,7.4,4.2,2.6,3,1.6]]) b.push([q[0],q[1],q[2],q[3],q[4],q[5],w]);
  return b; }
function w08mpShowerRain(){ const b=[]; for(let i=0;i<14;i++) b.push([-5.6+(i%4)*1.1,13+((i*5)%13),-2+((i*3)%4)*1.1,0.3,2,0.3,'#d9f2ff']); return b; }
defWorld({n:8,name:'Soapsud Springs',theme:'suds',levels:[w08l1,w08l2,w08l3,w08l4,w08l5],
  map:{
    /* white tiles, aqua tiles in the dips, a pink tile here and there */
    ground:(h,p)=>[p<0.22?['#ffc2da','#ffb3d0']:h<=2?['#9fe2e4','#8fd8dc']:p<0.6?['#e2f4f2','#cfeceb']:['#bfeae8','#b0e2e2'],['#5fbcc6','#4fb0bc']],
    pond:['#bff6f2','#5fd6dc','#2fa8c0'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(2)) M.put(M.flora,w08dPalm(c.R),c.x,c.y,c.z,0.55,0.3);
      else if(r<0.13&&c.clear(1.5)) M.put(M.land,w08dTowelRail(pick(c.R,w08TowelCols)),c.x,c.y,c.z,0.6);
      else if(r<0.17){ M.put(M.land,w08dLanternPost(),c.x,c.y,c.z,0.6); M.put(M.glow,w08dLanternShade('#ffd27a'),c.x,c.y,c.z,0.6); if(c.r2<0.5) M.lamp(c.x+0.15,c.y+0.5,c.z+0.2,0xffc080,1,4); }
      else if(r<0.27) M.put(M.land,w08dDuck(pick(c.R,w08DuckCols)),c.x,c.y,c.z,0.8);
      else if(r<0.33) M.put(M.land,w08dBucket(),c.x,c.y,c.z,0.8);
      else if(r<0.39) M.put(M.land,w08dSoapStack(c.R),c.x,c.y,c.z,0.8);
      else if(r<0.46) M.put(M.land,w08dFoam(c.R),c.x,c.y,c.z,0.9);
      if(r>0.86) M.mote({kind:0,x:c.x,y:c.y+0.2,z:c.z,col:'#e6fdff',size:0.06,span:1.4,rate:0.22+c.r2*0.2}); },
    /* the pools: ducks afloat, steam, and bubbles rising */
    pondScatter(M,c){ const r=c.r;
      if(r<0.14){ const m=M.part(w08dDuck(pick(c.R,w08DuckCols)),c.x,c.y-0.1,c.z,0.9); m.rotation.y=c.r2*6; M.bob(m,0.04,1.2+c.r2,0.06); }
      else if(r<0.4) M.smoke({x:c.x,y:c.y,z:c.z,col:'#ffffff',rise:1.1,drift:0.25,size:0.24,rate:0.16+c.r2*0.1});
      else if(r<0.55) M.mote({kind:0,x:c.x,y:c.y,z:c.z,col:'#e6fdff',size:0.05,span:1,rate:0.3+c.r2*0.2}); },
    landmark(M,x,y,z){ M.put(M.land,w08mpTub(),x,y,z,1.2); M.put(M.soft,w08mpShowerRain(),x,y,z,1.2);
      const d=M.part(w08dDuck('#ffd23e'),x+0.4,y+1.72,z,1.3); d.rotation.y=-0.5; M.bob(d,0.04,1.4,0.08);
      for(let i=0;i<16;i++) M.mote({kind:0,x:x-1.2+(i%8)*0.32,y:y+1.6,z:z-0.4+((i*3)%5)*0.2,col:i%3?'#e6fdff':'#ffd6f0',size:0.09+(i%3)*0.03,span:2.4+(i%4)*0.4,rate:0.12+(i%5)*0.03});
      M.smoke({x:x,y:y+1.5,z:z,col:'#ffffff',rise:2,drift:0.4,size:0.4,rate:0.14});
      M.lamp(x,y+2.2,z+1.2,0xbff6ff,1.2,6); }
  }});
