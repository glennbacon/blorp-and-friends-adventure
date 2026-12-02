/* ================= World 13: Dino Dell ================= */
/* A lost valley where the dinosaurs never left: giant ferns and cycads, horsetails by the swamp, a volcano smoking
   far off, tar pits, steaming vents, nests of spotted eggs and old bones half-buried, and big friendly dinosaurs who
   are part of the scenery and of the way: brontosaurs grazing in the distance, and one so big that a whole level
   climbs it from tail to head. Its subjects are tar (sticky floors over pools that are the end at a touch), steam
   geysers, bone ledges that fall away, flocks of pterosaurs to bounce across, eggs to bounce on and eggs that roll
   out of nests, a stampede on boost pads, a raft ride down a river, and creeper vines. The light goes from a misty
   dawn, through a hot noon and a thunderstorm, to ash-fall under a red sky as the volcano grumbles, and a starry
   night with a comet. Its own creatures are the Trike, a baby triceratops that paws and charges, and the Hatchling,
   which pops out of its egg when the hero comes close; raptors that copy every jump, swooping pterosaurs and baby
   stegosaurs walk the shared monsters' beats. */

/* ---------- the tune ---------- */
/* @song */
/* D dorian, a jungle trek: a wooden flute carries the tune over a marimba, a breathy pad and a round, stomping bass,
   with congas, a shaker and a big kick like a footstep that shakes the ferns. The second half climbs to F and G, the
   valley opening out, and walks home to D. */
SONGS.dino=(()=>{
  const a1='D5 . F5 A5 - G5 F5 E5  D5 - - A4 C5 - D5 .  F5 . G5 A5 - C6 B5 A5  G5 - - E5 F5 - G5 .  ';
  const a2='D5 . F5 A5 - G5 F5 E5  D5 - - A4 C5 - D5 .  F5 . E5 D5 - C5 A4 C5  D5 - - - . . . .  ';
  const b1='C6 - A5 F5 - A5 C6 .  B5 - G5 D5 - G5 B5 .  A5 - F5 C5 - F5 A5 C6  G5 - - - E5 - . .  ';
  const b2='C6 - A5 F5 - A5 C6 D6  B5 - G5 E5 - G5 B5 .  A5 . G5 F5 . E5 D5 C5  D5 - - - - - . .  ';
  const lead=a1+a2+b1+b2;
  const ch='Dm Dm7 F C Dm Dm7 Am Dm F G F C F Em Am Dm';
  const d1='kr . cr b kr c br c ', d2='kr . cr b kr p cr b ', fill='k b k b c c pk pk ';
  const four=d1+d2+d1+d2, drums=four+four+four+d1+d2+d1+fill;
  return song({key:'D dorian',bpm:116,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.22,h:2,vib:14,a:0.02,s:0.6,g:0.9,e:1,r:0.3,pan:-0.12},lead],
    [{w:'sine',v:0.15,h:4,g:0.3,r:0.2,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','D4')],
    [{w:'sawtooth',v:0.03,det:8,a:0.25,s:0.8,g:1,lp:[1.6,2.4],r:0.4,pan:0.15},musChord(ch,8,'x - - - - - - -','D3')],
    [{w:'triangle',v:0.26,g:0.7},musArp(ch,8,'1 . 1 5 . 1 8 5','D2')],
    [{dr:1,v:0.85},drums]);
})();
/* @endsong */

/* ---------- colours and small helpers ---------- */
const w13Greens=['#4f9a2e','#5aa836','#46902a','#62b03c'];
const w13EggCols=[['#f4ecd8','#8aa84a'],['#e8f0f4','#5a8ac8'],['#fbe6d0','#c86a3a'],['#eef0d4','#9a6ab0']];
/* a model moved by (x,y,z) */
const w13At=(model,x,y,z)=>model.map(b=>[b[0]+x,b[1]+y,b[2]+z,b[3],b[4],b[5],b[6]]);

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a spotted egg standing on end */
function w13mEgg(c,s){ c=c||'#f4ecd8'; s=s||'#8aa84a'; const b=[[-2,0,-2,4,6.2,4,c],[-2.5,0.9,-2.5,5,4.2,5,c],[-1.4,6.2,-1.4,2.8,1.1,2.8,c],[-2.55,1.5,-2.55,5.1,0.4,5.1,shade(c,0.93)]];
  for(const q of [[-1.4,4.4],[0.7,2.6],[-0.6,1.2],[1,5.2],[-1.9,2.4]]) b.push([q[0],q[1],2.5,1,1,0.15,s]);
  for(const q of [[3.2,-1],[1.6,1],[4.6,0.4]]) b.push([2.5,q[0],q[1],0.15,1,1,s],[-2.65,q[0]+0.6,-q[1],0.15,1,1,s]);
  return b; }
/* the egg a roller is: rounder, lying down, spotted all over */
function w13mRollEgg(){ const c='#f4ecd8',s='#c86a3a', b=[[-3,-3.8,-3,6,7.6,6,c],[-3.8,-3,-3,7.6,6,6,c],[-3.4,-3.4,-3.4,6.8,6.8,6.8,c]];
  for(const q of [[-2,1],[0.6,-1.8],[1.2,1.4],[-1.4,-2.2]]) b.push([q[0],q[1],3.35,1.4,1.4,0.2,s],[q[1],q[0],-3.55,1.4,1.4,0.2,s]);
  for(const q of [[-1,0.4],[1.4,-1.6]]) b.push([3.75,q[0],q[1],0.2,1.4,1.4,s],[-3.95,q[1],q[0],0.2,1.4,1.4,s]);
  return b; }
/* a giant fern: a crown of fronds that arch up and droop */
function w13dFern(R,c){ c=c||pick(R,w13Greens); const b=[[-0.9,0,-0.9,1.8,1.2,1.8,'#5a3a1e']], n=7, L=1.9+R()*0.5, tall=5.5+R()*2;
  for(let k=0;k<n;k++){ const a=k/n*6.283+R()*0.5, ca=Math.cos(a), sa=Math.sin(a)*0.7;
    for(let i=1;i<=7;i++){ const u=i/7, r=i*L, y=0.8+Math.sin(u*2.5)*tall-u*u*1.5, w=1.9*(1-u*0.55);
      b.push([ca*r-w/2,y,sa*r-w/2,w,0.6,w,i%2?c:shade(c,1.15)]); } }
  return b; }
/* a cycad: a scaly trunk, a cone, and a crown of stiff fronds */
function w13dCycad(R){ const t='#8a6a3a', t2='#6a4e28', h=8+((R()*8)|0), c=pick(R,['#3f8a3a','#4a9a3a','#5aa040']), b=[];
  for(let y=0,i=0;y<h;y+=1.2,i++) b.push([-1.3,y,-1.3,2.6,1.2,2.6,i%2?t:t2],[-1.5,y+0.35,-1.5,3,0.5,3,t2]);
  for(let k=0;k<8;k++){ const a=k/8*6.283+0.2, ca=Math.cos(a), sa=Math.sin(a)*0.7;
    for(let i=1;i<=5;i++){ const r=i*1.5, y=h+Math.min(i,3)*1.1-Math.max(0,i-3)*0.9; b.push([ca*r-0.8,y,sa*r-0.8,1.6,0.5,1.6,i%2?c:shade(c,1.12)]); } }
  b.push([-1,h,-1,2,2.2,2,'#c89a3a'],[-0.6,h+2.2,-0.6,1.2,0.8,1.2,'#e0b44a']);
  return b; }
/* a nest of twigs with three eggs in it */
function w13dNest(R){ const tw='#8a6a3a', t2='#6a4a22', b=[[-4.4,0,-3,8.8,1.2,6,tw],[-5,0.6,-3.4,10,1,6.8,t2],[-3.6,1.5,-2.6,7.2,0.5,5.2,tw]];
  [[-2.2,1,0.4],[0.4,1.2,-0.8],[2.4,1,0.6]].forEach((q,i)=>{ const e=w13EggCols[((R?R():0.3)*4+i)%4|0]; b.push(...w13At(scaled(w13mEgg(e[0],e[1]),0.55),q[0],q[1],q[2])); });
  for(const q of [[-4.8,1.4],[3.8,1.6],[-1,1.7]]) b.push([q[0],q[1],2.6,1.6,0.3,0.3,t2]);
  return b; }
/* an old ribcage half sunk in the ground */
function w13dRibs(){ const w='#efe6cc', d='#cfc2a0', b=[[-9,0,-0.6,18,1.4,1.2,d]];
  for(let i=0;i<5;i++){ const x=-7+i*3.4, h=6-Math.abs(i-2)*0.9; b.push([x,0,-3.4,1,h,1,w],[x,0,2.4,1,h,1,w],[x,h,-2.8,1,1,5.6,w],[x,h-0.6,-3.2,1,0.8,0.8,d],[x,h-0.6,2.4,1,0.8,0.8,d]); }
  return b; }
/* a big thigh bone, lying in the grass */
function w13dBone(){ const w='#efe6cc', d='#cfc2a0'; return [[-4,0.4,-0.8,8,1.4,1.6,w],[-6,0,-1.4,2.4,2.2,1.4,w],[-6,0,0.1,2.4,2.2,1.4,d],[3.6,0,-1.4,2.4,2.2,1.4,w],[3.6,0,0.1,2.4,2.2,1.4,d],[-3,1.8,-0.7,6,0.2,1.4,'#fff8e6']]; }
/* horsetails: jointed green stalks with dark rings and whorls */
function w13dHorsetail(R){ const g='#6aa83a', k='#2e4a1e', b=[];
  for(let i=0;i<3;i++){ const x=-1.6+i*1.5+R()*0.4, z=-0.8+R()*1.6, h=5+R()*4;
    for(let y=0;y<h;y+=1.4) b.push([x-0.3,y,z-0.3,0.6,1.4,0.6,g],[x-0.32,y+1.2,z-0.32,0.64,0.2,0.64,k],[x-1,y+1.2,z-0.15,2,0.15,0.3,shade(g,1.15)]);
    b.push([x-0.4,h,z-0.4,0.8,1,0.8,'#a8784a']); }
  return b; }
/* a lump of black volcanic rock */
function w13dRock(c){ c=c||'#5e5452'; return [[-2.6,0,-2,5.2,2.2,4,c],[-1.6,2.2,-1.4,3.4,1.2,2.8,shade(c,1.15)],[-3,0,-1.4,0.8,1.2,2.6,shade(c,0.85)],[1.2,0.4,1.9,1,0.6,0.2,'#8a7e7a']]; }
/* a steam vent: a ring of rock round a hole that glows a little */
function w13dVent(){ const r='#6a5e58', d='#4a403c'; return [[-3,0,-2.4,1.4,1.4,4.8,r],[1.6,0,-2.4,1.4,1.4,4.8,r],[-1.6,0,-2.4,3.2,1.2,1.2,d],[-1.6,0,1.2,3.2,1.2,1.2,d],[-1.6,0,-1.2,3.2,0.3,2.4,'#2a2224']]; }
/* a cluster of glowing toadstools for the night: the stalks lit, the caps a light of their own */
function w13dShroomStalks(){ return [[-1.6,0,-0.3,0.6,2.4,0.6,'#e8e0d0'],[0.4,0,0.2,0.6,3.4,0.6,'#e8e0d0'],[1.6,0,-0.6,0.5,1.6,0.5,'#e8e0d0']]; }
function w13dShroomCaps(c){ return [[-2.4,2.4,-1.1,2.2,0.9,2.2,c],[-0.6,3.4,-0.6,2.4,1,2.4,c],[1,1.6,-1.2,1.6,0.7,1.6,c]]; }

/* far away, in whole tiles */
/* a tree fern: a tall, thin, shaggy trunk and an umbrella of fronds */
function w13fTreeFern(R){ const c=pick(R,['#4f9a2e','#5aa836','#3f8a2a']), h=2.6+R()*2.4, b=[[-0.2,0,-0.2,0.4,h,0.4,'#6a4a2a'],[-0.28,h*0.4,-0.28,0.56,h*0.15,0.56,'#5a3a1e']];
  for(let k=0;k<6;k++){ const a=k/6*6.283, ca=Math.cos(a), sa=Math.sin(a)*0.6; for(let i=1;i<=4;i++){ const r=i*0.55; b.push([ca*r-0.3,h+Math.min(i,2)*0.25-Math.max(0,i-2)*0.35,sa*r-0.3,0.6,0.2,0.6,i%2?c:shade(c,1.12)]); } }
  return b; }
/* a far cycad, chunky */
function w13fCycad(R){ return scaled(w13dCycad(R),0.18); }
/* a brontosaurus, side on, facing +x: body, legs, a long tail on the ground and a long neck up to a small head */
function w13Bronto(c){ c=c||'#7a9a84'; const d=shade(c,0.8), l=shade(c,1.18), b=[];
  b.push([-11,9,-3.6,22,7,7.2,c],[-9,16,-3.2,18,2.4,6.4,c],[-6,18.4,-2.6,12,1.4,5.2,c],[-10,7.6,-3.2,20,1.4,6.4,l]);
  b.push([-9.4,0,0.8,3.6,9,3,c],[-9.4,0,-3.8,3.6,9,3,d],[5.8,0,0.8,3.6,9,3,c],[5.8,0,-3.8,3.6,9,3,d]);
  for(const x of [-9.4,5.8]) b.push([x-0.3,0,3.6,4.2,1,0.4,'#e8dcc0']);
  for(let i=0;i<11;i++){ const s=1-i*0.06; b.push([9+i*1.35,13+i*2.25,-1.8*s,3.4*s,3.4,3.6*s,c]); }
  b.push([22,35,-1.9,5.2,3.2,3.8,c],[26.6,35,-1.5,2.4,2.2,3,l],[22.6,34.4,-1.6,5,0.6,3.2,d],[23.4,36.6,1.95,1,1,0.1,WHITE],[23.8,36.8,2.05,0.5,0.6,0.1,INK],[27.8,36.4,1.55,0.4,0.4,0.1,INK]);
  for(let i=0;i<12;i++){ const s=1-i*0.07; b.push([-13-i*2,Math.max(0.2,12-i*1.05),-1.8*s,2.4,3.4*s,3.6*s,c]); }
  for(const q of [[-5,19.6],[1,19.4],[-8,17.6],[5,17.4]]) b.push([q[0],q[1],-2.2,1.6,0.3,4.4,d]);
  return b; }
/* a small far dinosaur running, for the stampede: two legs, a long tail, and a crest */
function w13fRunner(c){ const d=shade(c,0.75); return [[-0.5,0.6,-0.3,1.1,0.6,0.6,c],[0.5,1,-0.25,0.5,0.4,0.5,c],[0.8,1.2,-0.2,0.5,0.3,0.4,shade(c,1.2)],[-1.2,0.8,-0.15,0.8,0.25,0.3,c],
  [-0.3,0,-0.25,0.2,0.65,0.15,d],[0.1,0,0.1,0.2,0.65,0.15,d],[0.6,1.4,-0.1,0.3,0.2,0.2,'#e8603a']]; }
/* the volcano: a stepped cone of black rock, green at its foot, with a glowing crater and streams down its side */
function w13fVolcano(){ const b=[], n=13;
  for(let k=0;k<n;k++){ const w=72*(1-k/(n+1.6)), y=k*2.3, c=k<2?(k%2?'#4a6a3a':'#557a42'):(k%2?'#5a4a4e':'#665458'); b.push([-w/2,y,-w*0.25,w,2.3,w*0.5,c]); }
  const tw=72*(1-n/(n+1.6)); b.push([-tw/2,n*2.3,-tw*0.25,tw*0.25,1.4,tw*0.5,'#4a3c40'],[tw/4,n*2.3,-tw*0.25,tw*0.25,1.4,tw*0.5,'#4a3c40']);
  return b; }
function w13fVolcanoGlow(){ const n=13, tw=72*(1-n/(n+1.6)), y=n*2.3, b=[[-tw/4,y,-tw*0.2,tw/2,0.6,tw*0.4,'#ff7a2a']];
  for(const q of [[-3,5],[2.5,8],[-0.5,3]]) for(let k=0;k<q[1];k++) b.push([q[0]+k*(q[0]<0?-0.55:0.6),y-1-k*2.1,tw*0.25+k*1.3,1,2.2,0.6,k%2?'#ff5a1a':'#ffa040']);
  return b; }

/* ---------- the world's own creatures and its looks for shared ones ---------- */
/* Trike: a baby triceratops, orange with a red frill. It plods its beat and minds its step; when it sees the hero
   ahead on its level it lowers its head and paws the ground, then charges until it meets a wall or the edge of
   something, where it skids to a stop and shakes its head. A stomp sends it home. Head toward +z. */
function w13mTrike(){ const c='#e8944a',d='#b8642a',l='#ffd29a',f='#d85a3a',h='#fff4dc'; return [
  [-3.2,1.4,-4.2,6.4,4.2,7.4,c],[-2.6,5.6,-3.6,5.2,0.7,6,c],[-2.4,1,-3.8,4.8,0.5,6.6,l],[-1.2,2.2,-5.6,2.4,2,1.6,d],[-0.6,2.6,-6.6,1.2,1.2,1.2,d],
  [-3,0,-3.4,1.8,1.5,1.8,d],[1.2,0,-3.4,1.8,1.5,1.8,d],[-3,0,1.2,1.8,1.5,1.8,d],[1.2,0,1.2,1.8,1.5,1.8,d],
  [-2.4,2,3.2,4.8,3.2,3,c],[-1.6,1.5,5.8,3.2,2,1.4,l],[-0.6,1.3,7,1.2,1.3,0.9,'#5a3a22'],
  [-4,3,2.4,8,4,0.8,f],[-3.4,7,2.4,6.8,0.6,0.8,f],[-4.4,3.6,2.3,0.6,3,0.7,h],[3.8,3.6,2.3,0.6,3,0.7,h],[-2.6,3.4,2.2,5.2,0.4,0.2,shade(f,0.8)],
  [-2.2,5.2,4.4,0.8,0.8,2.8,h],[1.4,5.2,4.4,0.8,0.8,2.8,h],[-2.1,5.5,7.1,0.6,0.6,0.7,h],[1.5,5.5,7.1,0.6,0.6,0.7,h],[-0.4,3.4,6.6,0.8,1.1,0.8,h],
  ...eye(-2.3,3.6,6.2,1.4,1.3,0.7,0.8,0.6,0.2),...eye(0.9,3.6,6.2,1.4,1.3,0.7,0.8,0.1,0.2),
  [-1.8,6.3,-2,1.2,0.2,1.2,d],[0.8,6.3,0.4,1.2,0.2,1.2,d],[-0.6,6.3,-3.2,1,0.2,1,d]]; }
defEnemy('dinoTrike',{w:0.95,h:0.85,stomp:true,
  init(e){ e.vx=-1.1; e.st=0; e.stT=0; e.dir=-1; },
  mesh:()=>G1('w13Trike',w13mTrike),
  tick(e,dt){ const p=player;
    if(e.st===0){ if(ledgeAhead(e)) e.vx=-e.vx; e.dir=e.vx<0?-1:1; walk(e,dt);
      if(e.onGround&&!p.dead&&(p.x-e.x)*e.dir>0.5&&Math.abs(p.x-e.x)<7&&Math.abs(p.y-e.y)<1.2){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.thud(); } } }
    else if(e.st===1){ e.stT-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v; if(Math.random()<dt*12) dust(e.x-e.dir*0.4,e.y,1,-e.dir); if(e.stT<=0){ e.st=2; e.vx=e.dir*6.8; } }
    else if(e.st===2){ if(ledgeAhead(e)){ e.vx=0; e.st=3; e.stT=1; }
      else if(walk(e,dt)){ e.vx=0; e.st=3; e.stT=1.3; if(onScreen(e,1)){ soundAt(e.x); sfx.thud(); shake(0.1); } }
      else if(Math.random()<dt*20) dust(e.x-e.dir*0.4,e.y,1,-e.dir); }
    else { e.stT-=dt; e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.vx=-e.dir*1.1; e.dir=-e.dir; } } },
  anim(e,m,dt,time){ m.rotation.y=e.dir*1.2; m.rotation.x=e.st===1?0.22+Math.sin(time*30)*0.05:e.st===2?0.12:0; m.rotation.z=e.st===3?Math.sin(time*10)*0.18:0;
    m.position.y+=e.st===0?Math.abs(Math.sin(time*6+e.x))*0.04:e.st===2?Math.abs(Math.sin(time*16))*0.06:0; }});

/* Hatchling: a spotted egg in the grass. When the hero comes within a few tiles it rocks, cracks, and out pops a
   little green dinosaur in half its shell, who toddles after the hero with a hop now and then. Stomp the egg or the
   hatchling. Head toward +z. */
function w13mHatch(){ const g='#7cc84a', d=shade(g,0.75), l=shade(g,1.2), sh='#f4ecd8'; return [
  [-2.2,1.6,-2.2,4.4,2.6,4.4,g],[-2.6,0,-2.6,5.2,2,5.2,sh],[-2.6,2,-2.6,1.2,0.7,5.2,sh],[1.4,2,-2.6,1.2,0.7,5.2,sh],[-0.6,2,1.9,1.2,0.6,0.7,sh],[-0.8,2,-2.6,1.4,0.5,0.7,sh],
  [-2.4,3.8,-1.6,4.8,3,4.2,g],[-1.6,4,2.6,3.2,1.6,1.2,l],[-1,4.5,3.75,0.3,0.3,0.15,INK],[0.7,4.5,3.75,0.3,0.3,0.15,INK],
  ...eye(-2.2,5.2,2.6,1.6,1.5,0.8,0.9,0.6,0.3),...eye(0.6,5.2,2.6,1.6,1.5,0.8,0.9,0.2,0.3),
  [-2.3,6.8,-1.8,4.6,1,4.2,sh],[-1.5,7.8,-1.2,3,0.6,3,sh],[-2.35,6.6,-1.85,0.8,0.4,4.3,sh],[1.6,6.6,-1.85,0.8,0.4,4.3,sh],
  [-2.8,2.8,0.4,0.7,0.7,1.2,l],[2.1,2.8,0.4,0.7,0.7,1.2,l],[-0.5,2,-3.4,1,0.9,1,d]]; }
defEnemy('dinoHatch',{w:0.7,h:0.8,stomp:true,solo:true,
  init(e,d){ e.st=0; e.stT=0; e.dir=-1; e.ci=Math.floor(d.x*3)%w13EggCols.length; },
  mesh(e){ const c=w13EggCols[e.ci], g=new T.Group(), u=g.userData; u.egg=vmesh('w13Egg'+c[0],()=>w13mEgg(c[0],c[1])); u.kid=vmesh('w13Hatch',w13mHatch); u.kid.visible=false; g.add(u.egg,u.kid); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.vx=0; walk(e,dt); if(!p.dead&&Math.abs(p.x-e.x)<4.2&&Math.abs(p.y-e.y)<2.5){ e.st=1; e.stT=0.7; } return; }
    if(e.st===1){ e.stT-=dt; e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=2; e.vy=8; e.onGround=false; e.stT=0.5; if(onScreen(e)){ soundAt(e.x); sfx.pop(); burst(e.x,e.y+0.5,'#f4ecd8',8,4,0.12,0.4); } } return; }
    e.stT-=dt;
    if(e.onGround){ e.dir=p.x<e.x?-1:1; e.vx=e.dir*1.9; if(e.stT<=0){ e.vy=7; e.onGround=false; e.stT=1+Math.random()*0.8; } if(ledgeAhead(e)) e.vx=0; }
    walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; u.egg.visible=e.st<2; u.kid.visible=e.st===2;
    if(e.st<2){ m.rotation.y=0; m.rotation.z=e.st===1?Math.sin(time*34)*0.22:Math.sin(time*1.3+e.x)*0.03; return; }
    m.rotation.z=0; m.rotation.y=e.dir*0.7; const k=e.onGround?1+Math.sin(time*14+e.x)*0.05:1.08; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); }});

/* Raptors, for the Copycats: a teal little hunter with a red crest who jumps when the hero jumps. Head toward +z. */
function w13mRaptor(){ const c='#4aa8a0',d='#2a7a72',l='#bfe8d8',s='#e8604a'; return [
  [-2.2,2.4,-2.8,4.4,3.4,5.2,c],[-1.8,1.8,-2.4,3.6,0.6,4.4,l],[-1.6,3.4,2.2,3.2,2.2,1.8,c],[-2,5,2.6,4,2.4,3.2,c],[-1.4,4.9,5.6,2.8,1.4,1.8,l],[-1.2,4.6,5.6,2.4,0.4,1.6,'#fff8e6'],
  ...eye(-2.1,6,4.6,1.4,1.3,0.7,0.8,0.5,0.2),...eye(0.7,6,4.6,1.4,1.3,0.7,0.8,0.2,0.2),[-0.4,7.4,1.8,0.8,0.8,3.4,s],[-0.4,7,1,0.8,0.6,1,s],
  [-0.8,3.2,-5.4,1.6,1.4,2.8,d],[-0.5,3.6,-7.2,1,1,1.8,d],[-0.5,4.4,-7.2,1,0.4,1,s],
  [-2,0,-0.8,1.2,2.6,1.4,d],[0.8,0,-0.8,1.2,2.6,1.4,d],[-2.2,0,0.4,1.6,0.5,1.4,d],[0.6,0,0.4,1.6,0.5,1.4,d],
  [-2.6,3.4,1.4,0.6,1.4,0.8,d],[2,3.4,1.4,0.6,1.4,0.8,d],[-2.25,4.2,-2,0.1,1.2,0.8,d],[2.15,4.2,-2,0.1,1.2,0.8,d],[-2.25,4.4,-0.4,0.1,1,0.8,d],[2.15,4.4,-0.4,0.1,1,0.8,d]]; }
/* pterosaurs, for the Swoops: a russet body with a long beak and a crest; the wings are leathery and bony-edged */
function w13mPtero(){ const c='#c8703a',d='#8a4422',l='#f0c08a',k='#e8d0a0'; return [
  [-1.6,1.2,-2.6,3.2,2.8,5,c],[-1.2,1,-2,2.4,0.4,3.6,l],[-1.4,2.4,2.2,2.8,2.4,2.6,c],[-0.6,2.6,4.6,1.2,0.9,4,k],[-0.4,2.3,4.6,0.8,0.4,3,shade(k,0.8)],
  [-0.4,4.4,-0.4,0.8,2.4,0.8,d],[-0.4,4.8,-2.2,0.8,1,2,d],[1.4,3.6,3.2,0.15,1,1,WHITE],[1.5,3.8,3.6,0.12,0.5,0.5,INK],[-1.55,3.6,3.2,0.15,1,1,WHITE],[-1.62,3.8,3.6,0.12,0.5,0.5,INK],
  [-0.4,1.4,-4.2,0.8,0.8,1.8,d],[-1,0.2,-0.4,0.6,1,0.8,d],[0.4,0.2,-0.4,0.6,1,0.8,d]]; }
function w13mPteroWing(sx){ const m='#e09a5a', bone='#7a3a1a', r=[[0,-0.4,-1.8,4.4,0.5,3.6,m],[4.4,-0.3,-1.2,3.2,0.4,2.8,m],[7.6,-0.2,-0.5,1.4,0.3,1.4,m],[0,0,1.4,8.8,0.5,0.5,bone],[1.6,0.1,-1.4,0.3,0.2,2.8,shade(m,0.85)],[4.8,0.1,-1,0.3,0.2,2.2,shade(m,0.85)]];
  return sx>0?r:mirrored(r); }
/* pterosaurs for the flocks: seen from the front, wings spread, gliding at the camera */
function w13mKitePtero(c){ const l=shade(c,1.25), d=shade(c,0.7), k='#f4e2b8', b=[];
  [[1.2,0,c],[2.4,-0.2,c],[3.6,-0.5,l],[4.6,-0.9,d]].forEach((q,i)=>b.push([q[0]-1.2,q[1],-1.1+i*0.15,1.2,0.6,2.2-i*0.3,q[2]],[-q[0],q[1],-1.1+i*0.15,1.2,0.6,2.2-i*0.3,q[2]]));
  b.push([-4.8,-0.5,0.9,9.6,0.4,0.4,d],[-1,-1.6,-1.2,2,2.6,2.4,c],[-0.8,-1.8,-0.6,1.6,0.4,1.8,l],[-0.9,0.8,0.2,1.8,1.5,1.8,c],[-0.35,1,2,0.7,0.6,2.6,k],
    [-0.3,2.2,-1.4,0.6,1.6,1.8,d],[-0.75,1.6,2,0.5,0.5,0.1,WHITE],[0.25,1.6,2,0.5,0.5,0.1,WHITE],[-0.65,1.7,2.1,0.25,0.3,0.1,INK],[0.35,1.7,2.1,0.25,0.3,0.1,INK],
    [-0.6,-2.6,-0.2,0.4,1,0.4,d],[0.2,-2.6,-0.2,0.4,1,0.4,d],[-0.3,-1.4,-2.2,0.6,0.6,1.2,d]);
  return b; }
/* baby stegosaurs, for the Spikits: plates down the back, too sharp to stomp. Head toward +z. */
function w13mStego(){ const c='#8aa04a',d='#5e7430',l='#d0dc8a',p='#e8603a',pl='#ffb05a', b=[
  [-3,0.8,-3.6,6,3.2,6.8,c],[-2.4,0.6,-3,4.8,0.4,5.6,l],[-1.4,0.8,3.2,2.8,2,2,c],...eye(-1.4,1.8,5.2,1.1,1,0.5,0.6,0.4,0.2),...eye(0.3,1.8,5.2,1.1,1,0.5,0.6,0.2,0.2),
  [-2.8,0,-3,1.4,1,1.4,d],[1.4,0,-3,1.4,1,1.4,d],[-2.8,0,1.4,1.4,1,1.4,d],[1.4,0,1.4,1.4,1,1.4,d],[-0.4,1.6,-5.2,0.8,0.8,1.6,d],[-1.6,2,-5,1.2,0.3,0.3,pl],[0.4,2,-5,1.2,0.3,0.3,pl]];
  [[-2.8,1.4],[-1,2.1],[0.8,2.1],[2.4,1.3]].forEach(q=>b.push([-0.4,4,q[0],0.8,q[1],1.4,p],[-0.3,4+q[1],q[0]+0.3,0.6,0.5,0.8,pl]));
  return b; }

/* ---------- blocks ---------- */
/* one-way ledges are slabs of stone the colour of a stegosaur's plates */
SEMI_LOOKS.dinoPlate=function(g,part){
  PX(g,'#d8703a',0,0,16,16); PX(g,'#f0a060',0,0,16,1);
  if(part===0){ for(const q of [[2,3],[9,6],[5,11],[12,13]]) PX(g,'#b8582a',q[0],q[1],3,1); return; }
  PX(g,'#b8582a',0,7,16,1); for(let x=1;x<16;x+=5){ PX(g,'#f0a060',x,2,1,4); PX(g,'#b8582a',x+1,2,1,4); }
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.dinoPlate='#8a4422';
/* bouncy blocks are giant eggs: cream, with brown spots */
BOUNCE_LOOKS.dinoEgg=function(g,part,c){ PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[1],0,0,2,16); PX(g,c[2],0,14,16,2); PX(g,c[2],14,0,2,16);
  const s='#a8683a'; for(const q of part===0?[[4,4,3],[10,8,2],[5,11,2]]:[[3,3,3],[10,5,2],[6,10,3],[12,12,1]]) PX(g,s,q[0],q[1],q[2],q[2]);
  if(part===1){ PX(g,'#ffffff',3,2,2,1); } };

/* ---------- the theme ---------- */
const w13Tar={kind:'tar',a:'#2a1e2c',b:'#5e4a64',op:0.97,glint:'#9a8aa8',flow:0.15};
THEMES.dino={ music:'dino', air:'birds',
  sky:['#7a8ec0','#f0c4b4','#ffe6c4'], skyMid:0.5, glowCol:0xffd8b0, sunGlow:0.9, cloud:0.35, cloudCol:'#ffe0d0', cloudShade:'#c8a0b0', cloudY:0.66,
  fog:0xf0d8cc, fogNear:12, fogFar:120,
  hemiSky:0xfff0e0, hemiGround:0xb8c890, hemiI:0.6, sunI:0.62, sunCol:0xffe0c0, sunDir:[-0.7,0.45,0.5],
  top:'#7cc04a', topS:['#8ccc56','#6eb43e','#94d460','#5ea836'], dirt:'#9a5e36', dirtS:['#8a5230','#aa6c40','#7c4a2a'], cap:'#7cc04a', capL:'#a8e070', capD:'#4e8a2e',
  brick:['#c8763a','#8a4a22','#f0a868'], hard:['#8a7e74','#b0a498','#5e544c'], pipe:['#5aa04a','#a8e08a','#3a7a32','#1e4a1a'],
  semi:'dinoPlate', plat:['#f2e8cc','#b8a47a'], dust:'#f0e0c0', back:-6, fringe:['#8ccc56','#5ea836','#a8e070','#e8c848','#6eb43e','#8ccc56'],
  liquid:w13Tar, pool:{kind:'water',a:'#3a9a86',b:'#c8f0dc',op:0.66},
  bounce:{kind:'dinoEgg',cols:['#f4ecd8','#fffaf0','#c8b89a']}, bounceCol:'#fff4dc', sticky:['#2e2434','#5a4a64','#161018'], stickyCol:'#3a2e40',
  crack:['#a89880','#cfc0a8','#76685a'], geyser:['#e4ecee','#ffffff'], rope:['#4f8a2a','#2f6418','#a8d84a'],
  cart:['#8a5a2e','#c8945a','#5a3a1e'], rail:['#6a4a2a','#3f7a2a'], kiteCols:['#e0783a','#d8a838','#6a9ad8','#b070c0','#58b070'],
  bumper:['#e8603a','#fff4dc','#ffd23e'], heapCol:'#8a5a30', door:['#6a4a2a','#a87a4a','#ffd23e'], rollerCol:'#f4ecd8',
  disc:['#ffd27a','#ffe8b0','#e8904a'], discX:-1, bloom:0.95, hi:0.15, rays:0.45, sat:1.06, grade:{shadow:[0.98,0.95,1.04],high:[1.06,1.0,0.94]},
  skins:{snapper:()=>mSnapper('#7a9a6a','#d8703a'), copycat:w13mRaptor, swoop:w13mPtero, swoopWL:()=>w13mPteroWing(-1), swoopWR:()=>w13mPteroWing(1), kite:w13mKitePtero, roller:w13mRollEgg, spikit:w13mStego},
  looks:[null,
    /* 13-2: hot noon, the sky white-blue and the air shimmering */
    {sky:['#3a96e4','#9cd6f6','#fff2c8'],fog:0xe8ecd8,fogNear:20,fogFar:160,sunDir:[-0.25,0.9,0.4],sunI:0.82,sunCol:0xfff6e4,hemiSky:0xffffff,hemiGround:0xd0d8a0,hemiI:0.64,
      disc:['#fff2a0','#fff8d0','#f0b040'],discX:0.6,glowCol:0xfff4c8,cloud:0.5,cloudCol:null,cloudShade:'#d8e4f0',cloudY:0.72,rays:0.3,haze:0.0012,air:'birds',grade:{shadow:[0.97,0.97,1.03],high:[1.06,1.02,0.94]}},
    /* 13-3: a thunderstorm, rain sheeting down, lightning over the swamp */
    {sky:['#232a3c','#4a5266','#7a7e88'],fog:0x5e6672,fogNear:12,fogFar:110,storm:1,sunI:0.4,sunCol:0xc8d4e8,hemiSky:0xb8c4d8,hemiGround:0x5a6a5a,hemiI:0.55,sunDir:[-0.4,0.8,0.5],
      cloud:0.95,cloudCol:'#5a6274',cloudShade:'#2e3444',cloudY:0.6,rays:0,sunGlow:0,glowCol:0x8090a8,air:'rain',top:'#8aa070',topS:['#94a878','#7e9468','#9cb080','#768c62'],
      dirt:'#5f8f7a',dirtS:['#568470','#6a9a84','#4e7a66'],cap:'#8aa070',capL:'#aac090',capD:'#5a7050',fringe:['#94a878','#6a8a5a','#aac090'],
      grade:{shadow:[0.94,0.97,1.08],high:[1.0,1.02,1.04]},sat:0.96},
    /* 13-4: ash falling from a red sky, the volcano awake; the river runs grey */
    {sky:['#2e141c','#a03a26','#ff9a58'],fog:0x9a5a48,fogNear:12,fogFar:120,ash:1,sunI:0.55,sunCol:0xffa070,hemiSky:0xffb090,hemiGround:0x7a5a48,hemiI:0.55,sunDir:[-0.6,0.5,0.5],
      disc:['#ff6a3a','#ffa060','#a02a1a'],discX:0.8,glowCol:0xff6030,sunGlow:1,cloud:0.6,cloudCol:'#7a3a34',cloudShade:'#3a1a20',cloudY:0.7,rays:0.5,air:'embers',
      liquid:{kind:'water',a:'#5e5058',b:'#ffb488',op:0.86,glint:'#ffc090'},grade:{shadow:[1.02,0.92,0.96],high:[1.08,0.98,0.88]}},
    /* 13-5: a starry night, a comet across the sky, toadstools glowing in the ferns */
    {sky:['#070b26','#1c2458','#3c3a70'],fog:0x26284e,fogNear:14,fogFar:120,night:1,lit:true,stars:1,shoot:1,sunI:0.38,sunCol:0xb8c4ff,hemiSky:0x9aa8e8,hemiGround:0x3a4a5a,hemiI:0.5,sunDir:[-0.5,0.7,0.5],
      disc:['#f4f0dc','#fffdf2','#b8b0d8'],discX:0.7,glowCol:0x9aa8ff,sunGlow:0.5,cloud:0.2,cloudCol:'#3a3c70',cloudShade:'#1c1c40',rays:0.15,air:'crickets',band:'#5affc8',
      grade:{shadow:[0.9,0.94,1.14],high:[1.02,1.0,1.06]}}],

  /* The far view: the jungle floor running back to a dark swamp with horsetails along its edge, then the far bank
     of ferns, cycads and tree ferns, brontosaurs grazing among green hills, and the volcano smoking at the back of
     everything. At noon the air shimmers; in the storm the rain sheets and lightning flashes;
     in the ash-fall the volcano glows and ash and embers drift down; at night a comet hangs over the valley. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, Lv=S.L, night=!!TH.night, storm=!!TH.storm, ash=!!TH.ash;
    for(let x=-80;x<W+80;x+=16){ far.push([x,-8,-12.2,16.05,9.75,6.4,x%32?'#6eb43e':'#68ac3a'],[x,-8,-13.6,16.05,9.6,1.4,'#567a36'],[x,-8,-20,16.05,9.25,6.4,ash?'#4a3c40':'#2e4a3a'],[x,-8,-64,16.05,9.8,44,x%32?'#5ea836':'#58a032']);
      for(let k=0;k<3;k++) soft.push([x+R()*14,1.26,-19.6+R()*5.4,1+R()*2,0.02,0.12,night?'#6a7ab8':'#a8c8b0']); }
    /* reeds and horsetails along the swamp's near edge */
    for(let x=-60;x<W+60;x+=0.8+R()*1.6){ const h=0.6+R()*1.2; far.push([x,1.6,-13.2-R()*0.5,0.12,h,0.12,R()<0.5?'#6aa83a':'#4e8a2e']); }
    /* the far bank: ferns, cycads, tree ferns, now and then a nest or a ribcage */
    for(let x=-70;x<W+70;x+=1.6+R()*3){ const z=-22-R()*16, k=R();
      if(k<0.35) put(far,w13fTreeFern(R),x,1.8,z);
      else if(k<0.55) put(far,w13fCycad(R),x,1.8,z);
      else if(k<0.85) put(far,scaled(w13dFern(R),0.2),x,1.8,z);
      else if(k<0.92) put(far,scaled(w13dRibs(),0.16),x,1.8,z);
      else put(far,scaled(w13dRock(),0.25),x,1.8,z); }
    /* jungle hills, with tree ferns along their brows */
    for(let x=-70;x<W+70;x+=18+R()*16){ const z=-46-R()*16, w=20+R()*16, top=4+R()*6; hill(far,x,top,z,w,pick(R,['#4e9a3a','#589e3e','#468e34']),R,false);
      for(let k=0;k<3;k++) if(R()<0.7) put(far,w13fTreeFern(R),x+(R()-0.5)*w*0.4,top-0.4,z-R()); }
    for(let x=-90;x<W+90;x+=26+R()*22) hill(far,x,9+R()*8,-84-R()*24,30+R()*26,pick(R,['#7aa888','#84b090','#709e80']),R,false);
    /* brontosaurs grazing between the hills */
    for(let x=10+R()*30;x<W+40;x+=55+R()*45){ const k=0.3+R()*0.12, z=-34-R()*14, br=new T.Mesh(geo('w13BrontoFar',()=>scaled(w13Bronto(),1/8),1),MAT.vox);
      br.scale.setScalar(k*8); br.position.set(x,1.7,z); if(R()<0.5) br.rotation.y=Math.PI; world.add(br);
      const ph=R()*6; critters.push({tick(dt,time){ br.rotation.z=Math.sin(time*0.25+ph)*0.015; }}); }
    /* the volcano, so far off that it barely moves as the hero goes by, smoking */
    { const vz=-150, x0=W*0.15+R()*20, sm=[];
      const v=new T.Group(); v.add(new T.Mesh(geo('w13Volc',w13fVolcano,1),MAT.vox)); const vg=new T.Mesh(geo('w13VolcGlow',w13fVolcanoGlow,1),MAT.glow); vg.visible=ash||night; v.add(vg);
      v.position.set(x0,-2,vz); world.add(v);
      for(let i=0;i<9;i++){ const m=new T.Mesh(geo('w13Smoke'+(ash?1:0),()=>[[-2,-2,-2,4,4,4,ash?'#4a3a3c':storm?'#5a5e6a':'#c8c0c0'],[-1.4,1.8,-1.4,2.8,1,2.8,ash?'#5a4648':'#dcd4d4']],1),MAT.soft); v.add(m); sm.push(m); }
      critters.push({tick(dt,time){ v.position.x=x0+camX*0.85; for(let i=0;i<sm.length;i++){ const u=((time*(ash?0.09:0.05)+i/sm.length)%1), m=sm[i];
        m.position.set(Math.sin(i*2.1)*1.5+u*(ash?6:14),30+u*(ash?34:22),0); m.scale.setScalar(1+u*(ash?4:3)); } }}); }
    /* the stampede: herds of little dinosaurs running across the far bank */
    if(Lv.stampede) for(let i=0;i<18;i++){ const c=pick(R,['#4aa8a0','#c8a040','#7cc84a','#d8703a']), m=new T.Mesh(geo('w13Run'+c,()=>w13fRunner(c),1),MAT.vox), x0=R()*W, z=-22-R()*8, sp=7+R()*3, ph=R()*6;
      world.add(m); critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%(W+60)+W+60)%(W+60)-30,1.8+Math.abs(Math.sin(time*12+ph))*0.3,z); }}); }
    for(let x=-50;x<W+50;x+=12+R()*14) S.addCloud(x,11+R()*7,-36-R()*44,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',storm||ash?0.1:0.5),(storm?0.9:0.3)+R()*0.4);
    if(!storm) skyDisc(TH.disc,null,storm?12:14.5);
    /* the comet, which stays in the sky as the hero goes */
    if(night){ const cm=new T.Mesh(geo('w13Comet',()=>{ const b=[[-0.9,-0.9,-0.9,1.8,1.8,1.8,'#ffffff'],[-1.3,-0.6,-0.6,2.6,1.2,1.2,'#e8f8ff']];
        for(let i=1;i<14;i++){ const w=2.2, h=1.4-i*0.08; b.push([i*w-0.4,i*0.75-h/2,-0.4,w,h,0.6,i<5?'#c8f0ff':i<9?'#8ac8ff':'#6a8ae8']); } return b; },1),MAT.glow);
      world.add(cm); critters.push({tick(){ cm.position.set(camX*0.96-14,24,-170); }}); }
    /* lightning: now and then the sky flashes and the thunder follows */
    if(storm){ let next=4; critters.push({tick(dt,time){ if(time>next){ next=time+7+Math.random()*9; flash(0.22); sfx.thunder(); } }}); }
    /* weather */
    if(storm){ S.addWeather('rain',{n:260,op:0.5,vel:[-4,-20,0],cols:['#c8d4e8','#a8b8d0']}); S.addWeather('rain',{n:30,z:6,op:0.35,size:[0.05,1.1],vel:[-4,-22,0],box:[46,18,4]}); }
    else if(ash){ S.addWeather('ember',{n:60}); S.addWeather('dust',{n:90,size:[0.12,0.12],vel:[-0.6,-0.9,0],sway:[0.6,0.4,0.8],cols:['#8a7a7a','#6a5e5e','#a8989a'],op:0.9}); }
    else if(night) S.addWeather('firefly',{n:70});
    else S.addWeather('dust',{n:60,size:[0.09,0.09],vel:[-0.4,0.25,0],sway:[0.6,0.4,0.7],cols:['#fff8d8','#e8f0b0','#ffffff'],op:0.85});
    if(!storm&&!night) for(let x=12;x<W;x+=18+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,ash?'#ffa070':'#fff0d0',-0.5);
    /* The big brontosaurus of the climb. Every column of its hide gets a rounded flank behind it, spots and a pale
       belly on its front, toenails on its feet; its eye, nostril and mouth go on the front of its head, and a frond
       of cycad hangs out of its mouth. */
    if(Lv.bronto){ const hx=Lv.bronto[0], hy=Lv.bronto[1], hide='#5f8f7a', dk='#4a7464', pale='#a8c8a8', nr=S.near;
      for(let x=0;x<Lv.bronto[2];x++){ let top=-1; for(let y=S.H-1;y>=0;y--) if(tileAt(x,y)===GROUND){ top=y; break; } if(top<2) continue;
        let bot=top; while(bot>0&&tileAt(x,bot-1)===GROUND) bot--;
        const h=(top+1-bot)*8;
        nr.push([x*8,bot*8,-30,8.02,h-3,22,hide],[x*8,bot*8+4,-42,8.02,h-10,12,dk]);
        if(bot>2) nr.push([x*8,bot*8,8,8,3,0.4,pale]);
        if(bot===0&&x>47&&tileAt(x-1,2)!==GROUND) for(let k=0;k<2;k++) nr.push([x*8+1+k*3.4,11,8,2.4,2.2,0.5,'#e8dcc0']);
        if(R()<0.35&&h>16) nr.push([x*8+R()*4,bot*8+4+R()*(h-12),8,2+R()*2,1.6+R()*1.4,0.3,dk]); }
      put(nr,[[-6,-11,8,5,5,0.4,WHITE],[-4.4,-10.4,8.4,2.4,3.2,0.3,INK],[-3.6,-8.6,8.7,1,1,0.2,WHITE],[-8,-6,8,8,1.2,0.4,dk],
        [10,-14,8,1.6,1.2,0.4,'#3a4a40'],[-14,-35,8,26,1.2,0.4,'#3a4a40'],[10,-35,8,4,3,0.4,'#c86a6a']],hx*8,hy*8,0);
      put(nr,[[-12,0,-44,24,6,32,hide],[-10,6,-41,20,4,28,hide],[-7,10,-37,14,3,22,dk],[-6.5,1.5,-12.3,13,9,0.5,WHITE],[-2.5,2.5,-11.8,6,7,0.5,INK],[-1.5,6.8,-11.3,2,1.6,0.3,WHITE],[-8,10,-13,16,2,2,dk],
        [14,0,-20,3,2,3,dk],[14,0,-34,3,2,3,dk]],(hx-3)*8,hy*8,0);
      for(let i=0;i<6;i++) put(S.flora,[[0,0,-1,7-i*0.5,0.6,2,i%2?'#4a9a3a':'#5aa040']],(hx+1.6)*8+i*1.2,hy*8-34-i*1.6,-6+i*2,0.6); }
    /* the sleeping stegosaur: moss on its back, its flank behind, its head asleep at one end and its spiked tail at
       the other, and a row of plates along its spine behind the ledges */
    if(Lv.stego){ const x0=Lv.stego[0], x1=Lv.stego[1], c='#8aa04a', d='#5e7430', p='#e8603a', nr=S.near;
      for(let x=x0;x<=x1;x++){ let top=0; for(let y=S.H-1;y>=2;y--) if(tileAt(x,y)===GROUND){ top=y+1; break; } if(top<3) continue;
        nr.push([x*8,8,-34,8.02,top*8-12,24,c]); if(x%3===0) nr.push([x*8+1,top*8-4,-26,6,10+Math.sin(x)*3,3,p]); }
      put(nr,[[-14,0,-26,14,12,14,c],[-18,0,-24,6,9,10,c],[-16,7,-12.4,3,0.6,0.4,INK],[-9,7,-12.4,3,0.6,0.4,INK],[-19,3,-14.4,4,1,0.4,d],[-8,0,-26,8,6,14,d]],x0*8,16,0);
      put(nr,[[0,0,-24,26,7,10,c],[24,2,-22,10,4,6,c],[26,6,-19,1.2,6,1.2,'#fff4dc'],[30,6,-19,1.2,6,1.2,'#fff4dc'],[26,6,-23,1.2,6,1.2,'#fff4dc'],[30,6,-23,1.2,6,1.2,'#fff4dc']],(x1+1)*8,16,0);
      for(let i=0;i<3;i++) put(S.glow,[[0,0,0,2.4,0.6,0.3,'#ffffff'],[1.8,0.6,0,0.6,1.2,0.3,'#ffffff'],[0,1.8,0,2.4,0.6,0.3,'#ffffff']],x0*8-20+i*4,16+14+i*5,-12); }
  },
  /* On the jungle floor: giant ferns and cycads, horsetails, nests of eggs, ribcages and bones, black rocks and
     steam vents; glowing toadstools at night. On the front lip, small ferns and the odd pebble. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    /* on the big brontosaurus's back, only moss */
    if(S.L.bronto){ if(r<0.4) put(S.flora,dTuft(pick(R,['#7e9468','#94a878'])),D.jx(),y,D.zb(1.2,3.6),1.3); return; }
    if(r<0.06&&D.free(4)&&D.open) put(S.flora,w13dCycad(R),D.jx(),y,D.zb(3.2,5.4),0.15);
    else if(r<0.15&&D.free(3)&&D.open) put(S.flora,w13dFern(R),D.jx(),y,D.zb(2.8,5),0.5);
    else if(r<0.19&&D.free(2)) put(S.near,w13dNest(R),D.jx(),y,D.zb(1.6,3.6));
    else if(r<0.22&&D.free(2)&&D.open) put(S.near,w13dRibs(),D.jx(),y,D.zb(2.4,4.4));
    else if(r<0.25) put(S.near,w13dBone(),D.jx(),y,D.zb(1.4,3.4));
    else if(r<0.29) put(S.near,w13dRock(),D.jx(),y,D.zb(1.4,4));
    else if(r<0.32) put(S.near,w13dVent(),D.jx(),y,D.zb(1.6,3.4));
    else if(lit&&r<0.38&&D.free(1)){ const x=D.jx(), z=D.zb(1.4,3.2), c=pick(R,['#5affc8','#8ab4ff','#ff8ae0']); put(S.near,w13dShroomStalks(),x,y,z); put(S.glow,w13dShroomCaps(c),x,y,z); lamps.push({x:x/8,y:D.ty+0.5,z:z/8,col:c==='#5affc8'?0x5affc8:c==='#8ab4ff'?0x8ab4ff:0xff8ae0,power:1.1,reach:5}); }
    else if(r<0.48&&D.free(2)) put(S.flora,w13dHorsetail(R),D.jx(),y,D.zb(1.3,4.4),0.6);
    else if(r<0.64) put(S.flora,dTuft(pick(R,['#6eb43e','#8ccc56'])),D.jx(),y,D.zb(1.2,4),1.3);
    const f=R();
    if(f<0.14) put(S.flora,scaled(w13dFern(R),0.32),D.jx(),y,D.zf(),0.8);
    else if(f<0.2) put(S.near,scaled(w13dRock(),0.4),D.jx(),y,D.zf());
    else if(f<0.32) put(S.flora,dTuft('#5ea836'),D.jx(),y,D.zf(),1.2);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w13Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
function w13Stub(){ const B=LevelBuilder(64,'dino'); B.ground(0,63).coins(8,3,3).drop(14,3).drop(22,3).drop(30,3).row(18,5,'?M?').goal(40); return B.L; }
/* 13-1: Fern Gully. A misty dawn in the valley: the first eggs that hatch and the first trikes that charge, a crossing
   of tar on sticky stepping-stones, big eggs to bounce on up to the stone ledges, a creeper vine over a tar pool,
   a steam geyser, bone ledges that fall away, and a pipe down to a nest in a hollow. */
function w13l1(){
  const B=LevelBuilder(266,'dino');
  B.room(0,230).room(235,265,0,15,true);
  B.ground(0,41).ground(57,87).ground(98,150).ground(167,230);
  B.sign(4,'Welcome to Dino Dell, where the dinosaurs never left!');
  B.coins(8,3,3).row(11,5,'?M?');
  B.sign(15,'Eggs hatch when you come close. Stomp the little ones!').enemy('dinoHatch',20);
  B.row(24,5,'B?B');
  B.sign(27,'Baby trikes paw the ground, then charge! Jump them, or stomp.').enemy('dinoTrike',33);
  /* for Blorp: a lone cycad trunk on a block */
  B.row(35,5,'?H?').fill(36,6,36,12,HARD).coinCol(36,13,2);
  /* the first tar: sticky stones over black pools. The first drop over the middle stone. */
  B.sign(40,'Tar! Slow to wade, low to jump from. Never fall in the pools.');
  B.sticky(42,1,46,1).sticky(48,1,51,1).sticky(53,1,56,1).coins(43,3,3).coins(53,3,3).drop(49,4);
  /* big eggs to bounce up to the ledges; the second drop on the high ledge */
  B.sign(59,'Big eggs are bouncy! Hold {jump} as you land to bounce high.');
  B.row(62,2,'JJ').coinCol(62,6,3).coinCol(63,6,3).row(65,9,'====').coins(65,10,4).row(70,12,'==').drop(70,14);
  B.sign(73,'A raptor jumps when you jump. Make it hop, then pounce!').enemy('copycat',78);
  /* for Pogo: a ledge too high to jump to */
  B.row(81,8,'==').coins(81,9,2).row(84,5,'?B?');
  /* a creeper vine over the tar */
  B.vine(92,12,6).coins(90,5,1).coins(95,5,1);
  /* a steam geyser up to a ledge, and a hidden life over it */
  B.geyser(103,2,6).coinCol(103,4,3).row(105,9,'===').coins(105,10,3).row(106,13,'I');
  B.enemy('dinoHatch',110).checkpoint(116);
  B.row(120,5,'?M?').enemy('dinoTrike',128);
  /* for Tumble: a stone hut with a cracked door */
  B.fill(132,2,136,4,HARD).clear(133,2,135,3).cracked(132,2,132,3).coinBox(133,2,135,3);
  B.enemy('dinoHatch',140).enemy('dinoHatch',142).row(144,5,'B?B');
  /* bone ledges over the tar; for Pip, coins far out */
  B.sign(146,'Old bones fall away soon after you land. Keep moving!');
  B.fall(153,4,3).fall(158,5,3).fall(163,4,3).coins(152,10,14);
  B.enemy('swoop',174,9).enemy('copycat',180).row(183,5,'B?B?B');
  B.warp(190,2,'in').enemy('dinoHatch',195).warp(199,3,'out',true);
  B.stairs(203,5).fill(208,2,208,6,HARD);
  B.goal(212);
  /* a nest in a hollow: big eggs up to a ledge, and the third drop */
  w13Hut(B,235,265,16);
  B.warp(237,2,'in',true).coinBox(241,3,243,4).row(246,2,'JJ').coinCol(246,6,3).row(248,10,'====').coins(248,11,2).drop(250,11).row(254,5,'?L?').warp(260,2,'out');
  return B.L;
}
/* 13-2: Stampede Plains. A hot noon, and the whole valley on the run (herds race across the far bank): trenches of
   boost pads with eggs rolling out of a nest behind, leaps over tar, eggs tumbling out of a nest overhead to be hopped,
   a flock of pterosaurs over the widest tar, and trikes charging on the open plain. */
function w13l2(){
  const B=LevelBuilder(290,'dino');
  B.set('stampede',1);
  B.room(0,255).room(260,289,0,15,true);
  B.ground(0,39).ground(40,50,5).ground(51,70).ground(78,120).ground(137,152).ground(153,160,5).ground(161,203).ground(214,255);
  B.sign(4,'Stampede! The whole valley is on the run today.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('dinoTrike',22).row(26,5,'B?B').enemy('copycat',33);
  /* the first trench: an egg rolls out of the nest behind, and the pads carry you over the tar. The first drop
     hangs over the tar on the way. */
  B.stairs(37,3).sign(44,'Ride the boost pads, and leap the tar at the end!',5);
  B.chute(50,2,3,1).boost(51,68,1).arc(70,4,7).drop(74,5);
  /* for Pogo: a ledge too high to jump to */
  B.row(82,8,'==').coins(82,9,2);
  /* eggs tumbling out of a nest overhead, rolling back along the plain until the pipe breaks them */
  B.pipe(86,2).sign(89,'Eggs roll out of the nests! Hop them, or bounce on top.');
  B.fill(100,8,102,8,HARD).chute(102,9,3.2,-1).coins(92,4,6).row(106,5,'?B?').enemy('dinoTrike',114);
  /* a flock of pterosaurs over the widest tar; a bounce reaches the second drop. For Pip, coins far out. */
  B.sign(117,'Pterosaurs glide by in flocks. Bounce from one to the next!');
  B.flock(118,140,4,1.6,-1,0.5).drop(129,10).coins(121,13,12);
  B.checkpoint(142).row(146,5,'?M?');
  /* the second trench: another egg behind, logs to hop at full tilt, then trikes on the plain */
  B.stairs(150,3).chute(160,2,2.8,1).boost(161,172,1).coins(166,4,4);
  B.fill(178,2,178,2,HARD).coins(177,5,3).fill(185,2,185,2,HARD).coins(184,5,3);
  /* for Nutmeg: a baby stegosaur pacing a fenced ledge of coins */
  B.row(188,6,'H=====H').row(188,7,'H').row(194,7,'H').enemy('spikit',191,7).coins(189,8,5);
  B.enemy('dinoTrike',190);
  /* the last leap: pads to fly the tar */
  B.boost(196,203,1).arc(204,5,9);
  B.enemy('copycat',216).row(219,5,'B?B');
  /* for Rocko: coins on a bed of spikes */
  B.row(223,2,'^^^').coins(223,3,3);
  B.warp(227,2,'in').warp(232,3,'out',true);
  B.goal(237);
  /* the nest at the end of the pipe: a heap of coins, eggs to bounce on, and the third drop */
  w13Hut(B,260,289,16);
  B.warp(262,2,'in',true).coinBox(266,3,268,4).row(271,2,'JJ').coinCol(271,6,3).row(273,10,'====').coins(273,11,2).drop(275,11).row(279,5,'?L?').warp(284,2,'out');
  return B.L;
}
/* 13-3: Big Bronto. A thunderstorm, and the whole level is one enormous brontosaurus standing in the tar: up its
   tail, along its back past raptors and hatchlings, a flock of pterosaurs over the shoulders, then up the long neck,
   step by step, while eggs from a nest on its head come bouncing down, to the flag on top of its head. Its ground
   is the brontosaur's hide (the look of this level paints it so); its head and eye are drawn beside the top. */
function w13l3(){
  const B=LevelBuilder(216,'dino',44);
  B.room(0,181).room(186,215,0,15,true).set('bronto',[178,34,181]);
  /* the tail, lying along the ground and rising to the hips */
  B.ground(0,20).ground(21,26,3).ground(27,31,4).ground(32,35,5).ground(36,39,6).ground(40,43,7).ground(44,47,8);
  /* the body, a band from the belly to the back, on four legs; then the neck in great steps, and the head */
  for(const q of [[48,53,9],[54,60,10],[61,100,11],[101,108,12],[109,116,13]]) B.fill(q[0],7,q[1],q[2]-1,GROUND);
  for(const x of [50,58,98,108]) B.fill(x,0,x+3,6,GROUND);
  for(const q of [[117,121,16],[122,126,19],[127,131,22],[132,136,25],[137,141,28],[142,146,31],[147,180,34]]) B.fill(q[0],q[2]-3,q[1],q[2]-1,GROUND);
  B.fill(151,29,180,30,GROUND);
  B.sign(4,'Thunder over the valley! Climb the big brontosaurus, tail to head.');
  B.coins(8,3,3).row(10,5,'?M?').enemy('dinoHatch',17);
  /* up the tail; the first drop over it */
  B.coins(22,4,3).coins(28,5,3).drop(33,7).enemy('dinoTrike',41,7);
  B.enemy('copycat',56,10);
  /* for Pogo: a ledge too high to jump to; for Blorp, a lone post on a block */
  B.row(56,16,'==').coins(56,17,2);
  B.row(60,14,'?H?').fill(61,15,61,21,HARD).coinCol(61,22,2);
  /* for Nutmeg: a baby stegosaur on a fenced ledge of coins */
  B.row(66,14,'H=====H').row(66,15,'H').row(72,15,'H').enemy('spikit',69,15).coins(67,16,5);
  B.enemy('dinoHatch',76,11).checkpoint(81,11).row(85,14,'?M?');
  /* a flock over the shoulders: a bounce reaches the second drop */
  B.flock(89,107,14,2,-1,0.4).drop(97,18).coins(91,19,3);
  B.enemy('dinoHatch',94,11).enemy('copycat',104,12);
  /* a ridge on the shoulders, where the eggs from the head break */
  B.fill(112,13,112,13,HARD);
  /* up the neck, step by step; eggs come bouncing down */
  B.sign(114,'Eggs are rolling down the neck! Hop them as you climb.',13);
  B.coins(118,17,3).row(119,20,'I').coins(123,20,3).coins(128,23,3).coins(133,26,3).coins(138,29,3).coins(143,32,3);
  /* the head: the nest that lets the eggs go, a pipe into the nest-hollow, and the flag */
  B.chute(149,34,3.4,-1);
  B.warp(152,2,'in',false,34).warp(155,2,'out',true,34);
  B.goal(159,34);
  /* the hollow: eggs to bounce on, and the third drop */
  w13Hut(B,186,215,44);
  B.warp(188,2,'in',true).coinBox(192,3,194,4).row(197,2,'JJ').coinCol(197,6,3).row(199,10,'====').coins(199,11,2).drop(201,11).row(205,5,'?L?').warp(210,2,'out');
  return B.L;
}
/* 13-4: Ashfall Rapids. Ash falls from a red sky and the river runs grey: rafts to ride down it with fish leaping
   round them, a steam vent up a cliff, a raft that shoots the rapids down the far side, stepping-stones of rock with
   geysers puffing between them, and a last long raft under swooping pterosaurs. A fall lands in the river, which
   can be swum. */
function w13l4(){
  const B=LevelBuilder(306,'dino');
  B.room(0,270).room(275,305,0,15,true);
  B.ground(0,30).ground(63,69).ground(70,95,8).ground(135,170).ground(199,205).ground(243,270);
  for(const x of [175,181,187,193]) B.fill(x,0,x+1,1,HARD);
  B.sign(4,'The volcano is grumbling! Down the river, quick.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('dinoTrike',20).row(24,5,'B?B');
  /* the first raft; the first drop over the river */
  B.sign(28,'Step on a raft and it floats you down the river. Mind the fish!');
  B.cart(31,2,3,[[29,0]],4.2).enemy('snapper',42,2,{rise:3.5,gap:2.2}).enemy('snapper',53,2,{rise:3.5,gap:2.2,phase:1});
  B.drop(47,5);
  /* a steam vent up the cliff */
  B.sign(64,'Hot steam! Ride the vent up the cliff.').geyser(67,2,8,4).coinCol(67,4,4);
  B.row(76,12,'?B?').enemy('copycat',80,8).enemy('dinoHatch',86,8);
  /* for Pogo: a ledge too high to jump to */
  B.row(90,14,'==').coins(90,15,2);
  /* the rapids: the raft runs off the cliff and down; a hop from it reaches the second drop */
  B.cart(96,8,3,[[8,0],[6,-6],[22,0]],4.6).coins(97,11,6).drop(121,6);
  B.checkpoint(139).row(143,5,'?M?').enemy('dinoTrike',151);
  B.warp(156,2,'in').enemy('dinoHatch',160).warp(163,3,'out',true);
  /* for Tumble: a stone hut with a cracked door */
  B.fill(165,2,169,4,HARD).clear(165,2,168,3).cracked(169,2,169,3).coinBox(165,2,168,3);
  /* stepping-stones over the river, fish leaping between; for Pip, coins far out over them */
  B.sign(166,'Hop the stepping-stones. Watch the fish!',5);
  B.enemy('snapper',172.5,2,{rise:4,gap:2}).enemy('snapper',178.5,2,{rise:4,gap:2,phase:0.7}).enemy('snapper',184.5,2,{rise:4,gap:2,phase:1.4}).enemy('snapper',190.5,2,{rise:4,gap:2}).enemy('snapper',196.5,2,{rise:4,gap:2,phase:0.7});
  B.coins(172,10,26).row(201,5,'?B?');
  /* the last raft, under swooping pterosaurs */
  B.cart(206,2,3,[[34,0]],4.4).enemy('swoop',218,8,{span:10,dir:1}).enemy('swoop',236,8,{span:10,dir:-1});
  /* for Splosh: a ledge high over the river */
  B.row(224,9,'==').coins(224,10,2);
  B.enemy('copycat',246).goal(250);
  /* a hollow in the cliff: eggs to bounce on, and the third drop */
  w13Hut(B,275,305,16);
  B.warp(277,2,'in',true).coinBox(281,3,283,4).row(286,2,'JJ').coinCol(286,6,3).row(288,10,'====').coins(288,11,2).drop(290,11).row(294,5,'?L?').warp(299,2,'out');
  return B.L;
}
/* 13-5: Comet Night. The valley by starlight, a comet overhead and toadstools glowing in the ferns, and everything
   the dell has to give, one after another: tar with a trike on it, a chain of creeper vines, a sleeping stegosaur
   whose plates are the stairs over its back, eggs rolling out of a nest, steam geysers on stepping-stones, bone
   ledges, a last flock of pterosaurs, and home. */
function w13l5(){
  const B=LevelBuilder(311,'dino');
  B.set('dark',0.45).set('stego',[100,118]);
  B.room(0,276).room(281,310,0,15,true);
  B.ground(0,31).ground(50,70).ground(92,145).ground(168,189).ground(206,216).ground(233,276);
  B.ground(100,118,4).ground(104,114,6);
  for(const x of [150,156,162]) B.fill(x,0,x+1,1,HARD);
  B.sign(4,'The comet is out! One last trek across the valley.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('dinoHatch',18).enemy('copycat',26);
  /* tar, and a trike wading in it */
  B.sticky(32,1,36,1).sticky(38,1,42,1).sticky(44,1,49,1).coins(39,4,3).enemy('dinoTrike',46);
  /* for Blorp: a lone cycad trunk on a block */
  B.row(54,5,'?H?').fill(55,6,55,12,HARD).coinCol(55,13,2).enemy('dinoHatch',62);
  /* two creeper vines over the widest tar; for Pip, coins far out over it */
  B.vine(75,12,6).vine(86,12,6,0.9,1.7,1.2).coins(73,14,16);
  B.enemy('copycat',96).row(97,5,'B?B');
  /* the sleeping stegosaur: its plates are the stairs over its back, and the first drop is on the top one */
  B.row(101,6,'==').row(105,8,'==').row(108,10,'==').drop(108,12).row(111,8,'==').row(116,6,'==').coins(105,9,2).coins(111,9,2);
  B.enemy('spikit',122);
  /* eggs out of a nest overhead, rolling back to the stegosaur */
  B.fill(128,8,130,8,HARD).chute(130,9,3.2,-1).coins(121,4,5);
  /* for Pogo: a ledge too high to jump to */
  B.row(133,8,'==').coins(133,9,2);
  B.checkpoint(137).row(141,5,'?M?');
  /* stepping-stones over the tar, each with a geyser; a ride up the middle one reaches the second drop */
  B.geyser(150,2,6,4,0).geyser(156,2,7,4,1.3).geyser(162,2,6,4,2.6).drop(156,11).coins(150,9,2).coins(162,9,2);
  B.enemy('copycat',174).enemy('dinoTrike',180).row(176,5,'?B?').row(177,9,'I');
  /* bone ledges over the tar */
  B.enemy('swoop',186,9).fall(192,4,3).fall(197,5,3).fall(202,4,3);
  /* for Rocko: coins on a bed of spikes */
  B.row(208,2,'^^^').coins(208,3,3);
  /* the last flock of pterosaurs */
  B.flock(214,236,4,1.6,-1,0.5).coins(220,9,10);
  B.enemy('dinoHatch',238).enemy('dinoHatch',240).row(243,5,'B?B');
  B.warp(246,2,'in').enemy('copycat',250).warp(253,3,'out',true);
  B.goal(258);
  /* a hollow under the ferns: eggs to bounce on, and the third drop */
  w13Hut(B,281,310,16);
  B.warp(283,2,'in',true).coinBox(287,3,289,4).row(292,2,'JJ').coinCol(292,6,3).row(294,10,'====').coins(294,11,2).drop(296,11).row(300,5,'?L?').warp(305,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:13,name:'Dino Dell',theme:'dino',levels:[w13l1,w13l2,w13l3,w13l4,w13l5],
  map:{
    /* jungle grass, black volcanic rock on the heights */
    ground:(h,p)=>[h>=5?(p<0.4?['#6a5e58','#625650']:['#5a4e4a','#544844']):p<0.3?['#8ccc56','#80c24c']:p>0.8?['#6eb43e','#66ac38']:['#7cc04a','#72b642'],h>=5?['#4a403c','#40363a']:['#9a5e36','#8a5230']],
    pond:['#6a5a70','#3a2e40','#1e1622'],
    scatter(M,c){ const r=c.r;
      if(c.h>=6&&r<0.12) M.smoke({x:c.x,y:c.y,z:c.z,col:'#d8d0d0',rise:1.4,drift:0.3,size:0.28,rate:0.14+c.r2*0.1});
      if(c.h>=5){ if(r<0.2) M.put(M.land,w13dRock(),c.x,c.y,c.z,0.8); return; }
      if(r<0.1&&c.clear(2.2)) M.put(M.flora,w13dCycad(c.R),c.x,c.y,c.z,0.5,0.15);
      else if(r<0.26) M.put(M.flora,w13dFern(c.R),c.x,c.y,c.z,0.55,0.5);
      else if(r<0.31) M.put(M.land,w13dNest(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.34) M.put(M.land,w13dRibs(),c.x,c.y,c.z,0.5);
      else if(r<0.42) M.put(M.flora,w13dHorsetail(c.R),c.x,c.y,c.z,0.7,0.6);
      else if(r<0.46){ M.put(M.land,w13dVent(),c.x,c.y,c.z,0.8); M.smoke({x:c.x,y:c.y+0.1,z:c.z,col:'#ffffff',rise:0.9,drift:0.2,size:0.16,rate:0.2+c.r2*0.1}); } },
    /* a brontosaurus munching a cycad, a nest of eggs at its feet */
    landmark(M,x,y,z){ const k=0.4;
      M.put(M.land,w13Bronto(),x-0.6,y,z-0.2,k);
      M.put(M.flora,w13dCycad(rng(3)),x+2.3,y,z-0.4,1.1,0.1);
      M.put(M.land,w13dNest(rng(9)),x-1,y,z+1.1,1);
      M.put(M.land,w13dRibs(),x+1.2,y,z+1.2,0.8);
      M.lamp(x,y+1.6,z+1.4,0xfff0c8,1,6); }
  }});
