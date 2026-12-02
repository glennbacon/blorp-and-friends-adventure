/* ================= World 24: Fossil Falls ================= */
/* A canyon of red and ochre rock laid down in courses, full of the bones of giants: ribs arching over the path, skulls
   the size of houses, hollow bones for pipes and spines for bridges. A river runs in the pits (it can be swum out of),
   tall waterfalls come down the far wall, a volcano smokes on the horizon and pterosaurs wheel over it all. The world's
   machine is the geyser, which here keeps time: one spout tops out as the next begins. Rib-cage bridges crumble under
   foot, piranhas fill the river and the pools, the diggers have left keys, carts and walls of fossil stone that a
   thunderbolt or a dash will break, stalactites drop in the cave behind the falls, and the last level climbs the great
   skeleton itself at sunset. Its creatures: the leaping piranha, the carved stone that drops, the stalactite, the
   three-horn that charges, and new here, the little raptor that jumps when the hero jumps, the ammonite that creeps
   round the rocks, and the piranha that patrols a pool. */

/* ---------- the tune ---------- */
/* @song */
/* A minor on five notes (A C D E G), drums first: toms and congas rolling three-three-two, the bass on the low drum's
   beats, a marimba with the tune and a flute that answers it in the gaps. */
SONGS.fossil=(()=>{
  const h='A4 . C5 . E5 D5 C5 .  A4 . C5 E5 . G5 E5 .  G5 . E5 . C5 D5 E5 .  D5 . G5 . D5 C5 D5 .  ';
  const a=h+'A5 . G5 E5 . C5 E5 .  A5 . G5 E5 C5 . A4 .  D5 . G5 . A5 G5 D5 .  E5 - . G5 E5 . . .  ';
  const a2=h+'A5 . G5 D5 . G5 A5 .  G5 . E5 . G5 E5 D5 .  C5 . E5 . A5 . G5 E5  A4 - . . A4 C5 E5 G5  ';
  const b='C6 . . G5 E5 . G5 .  C6 . A5 G5 . E5 G5 .  D6 . . C6 G5 . D5 .  G5 . D5 . G5 C6 D6 .  A5 . . G5 D5 . G5 .  A5 . D6 . A5 G5 D5 .  E5 . G5 . E5 . D5 E5  G5 . E5 D5 E5 G5 A5 C6  ';
  const f1='. . . . . . . .  . . . . . . E6 D6  E6 - - - . . . .  . . . . . . G5 A5  ';
  const fa=f1+'C6 - - - . . . .  . . . . . . E6 G6  A6 - - G6 - - D6 -  E6 - - - - - . .  ';
  const fa2=f1+'D6 - - - . . . .  . . . . . . G6 E6  A6 - - - E6 - C6 -  A5 - - - - - . .  ';
  const fb='E6 - - - - - G6 -  E6 - - - . . . .  D6 - - - - - G6 -  D6 - - - . . . .  A5 - - - - - D6 -  A5 - - - . . . .  G5 - - - E6 - - -  G6 - - - - - . .  ';
  const ch='Am Am C Gsus Am Am Dsus Em  Am Am C Gsus Dsus Em Am Am  C C Gsus Gsus Dsus Dsus Em Em  Am Am C Gsus Dsus Em Am Am';
  const d1='l c b l m b l c ', d2='l c b l m m l b ', df='l l m m c c b b ', dx='lr c b lr m b lr c ';
  const dA=d1+d1+d1+d2+d1+d1+d1+df;
  return song({key:'A minor',bpm:128,ec:0.75,fb:0.28},
    [{w:'triangle',v:0.14,h:4,g:0.45,lp:[9,2],r:0.3,pan:-0.15},a+a2+b+a2],
    [{w:'sine',v:0.05,vib:14,s:0.9,a:0.08,g:1,e:1,r:0.6,pan:0.3},fa+fa2+fb+fa2],
    [{w:'triangle',v:0.05,h:2,g:0.4,pan:0.4},musArp(ch,8,'. 3 8 3 . 3 8 3','A3')],
    [{w:'triangle',v:0.24,g:0.7},musArp(ch,8,'1 . . 1 . . 8 .','E2')],
    [{dr:1,v:0.8},dA+dA+dx+dx+dx+d2+dx+dx+dx+df+dA]);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
const w24Bone='#efe6cf', w24BoneD='#cfc4a6', w24BoneL='#fffaf0';
const w24Rock=['#c9603a','#e08a4a','#b54f33','#f0b070','#d9744a','#f6d6a0'];
function w24dFern(R){ const g=['#5fb85a','#4a9a48','#7fd06a'], b=[[-0.5,0,-0.5,1,1.4,1,'#3f8a3e']];
  [[1,0],[-1,0],[0,1],[0,-1],[0.7,0.7],[-0.7,-0.7]].forEach((d,i)=>{ const l=2+R()*1.6;
    for(let k=0;k<2;k++){ const u0=k*l/2+0.4, u1=(k+1)*l/2+0.6, x0=Math.min(d[0]*u0,d[0]*u1), z0=Math.min(d[1]*u0,d[1]*u1);
      b.push([x0-0.5,1.6-k*0.8,z0-0.5,Math.abs(d[0])*(u1-u0)+1,0.6,Math.abs(d[1])*(u1-u0)+1,g[(i+k)%3]]); } });
  return b; }
/* a cycad: a stubby ringed trunk, a cone in the middle and a crown of drooping fronds */
function w24dCycad(R){ const t='#8a5a3c',t2='#6f4630',g=['#4fa85a','#3f9050','#6cc46a'], b=[], n=3+((R()*2)|0);
  for(let i=0;i<n;i++) b.push([-1.6,i*3,-1.6,3.2,3,3.2,i%2?t:t2],[-1.9,i*3+2.2,-1.9,3.8,0.8,3.8,i%2?t2:t]);
  const top=n*3; b.push([-1.1,top,-1.1,2.2,1.8,2.2,'#e8a04a'],[-0.6,top+1.8,-0.6,1.2,1,1.2,'#ffc24a']);
  [[1,0],[-1,0],[0,1],[0,-1],[0.72,0.72],[-0.72,0.72],[0.72,-0.72],[-0.72,-0.72]].forEach((d,i)=>{ const l=6+R()*3;
    for(let k=0;k<3;k++){ const u0=k/3*l+1, u1=(k+1)/3*l+1.3, x0=Math.min(d[0]*u0,d[0]*u1), z0=Math.min(d[1]*u0,d[1]*u1);
      b.push([x0-0.7,top+0.6-k*k*0.7,z0-0.7,Math.abs(d[0])*(u1-u0)+1.4,0.7,Math.abs(d[1])*(u1-u0)+1.4,g[(i+k)%3]]); } });
  return b; }
function w24dHorsetail(R){ const b=[]; for(let i=0;i<3;i++){ const x=(i-1)*1.5+R()*0.6, z=R()*1.4-0.7, h=4+R()*4; b.push([x,0,z,0.7,h,0.7,'#6aa848']); for(let y=1.6;y<h;y+=1.8) b.push([x-0.3,y,z-0.3,1.3,0.4,1.3,'#9ad060']); b.push([x-0.1,h,z-0.1,0.9,0.8,0.9,'#d9c070']); } return b; }
/* half a ribcage: four ribs that rise behind the lane and curl forward over it, on a length of spine */
function w24dRibs(){ const w=w24Bone, d=w24BoneD, l=w24BoneL, b=[[-21,16.5,-2.8,42,2.6,2.6,d]];
  for(let i=0;i<4;i++){ const x=-18.8+i*12;
    b.push([x,0,-1,1.6,18,2,w],[x,17,0.5,1.6,7,2,w],[x,23,2,1.6,5,2.2,l],[x,27,3.6,1.6,3,4,l],[x,29,7,1.6,2,6,w],[x,27.5,12.5,1.6,2.2,4,w],[x,24.5,15.5,1.4,3.4,1.8,d],[x-0.5,18.4,-3.1,2.6,1.7,3.2,w]); }
  return b; }
/* a skull, looking out at the lane */
function w24dSkull(){ const w=w24Bone, d=w24BoneD, l=w24BoneL; return [[-6,3,-6,12,8,9,w],[-5,11,-5,10,1.5,7,l],[-4,2,3,8,5,6,w],[-3,7,3,6,1.5,4,l],
  [-5.2,7.4,3,2.8,2.8,0.4,INK],[2.4,7.4,3,2.8,2.8,0.4,INK],[-1.6,4.6,9,1.1,1.4,0.3,INK],[0.5,4.6,9,1.1,1.4,0.3,INK],
  [-3.6,0.6,7.6,1.3,1.6,1.3,l],[-1.8,0.6,7.6,1.3,1.6,1.3,l],[0,0.6,7.6,1.3,1.6,1.3,l],[1.8,0.6,7.6,1.3,1.6,1.3,l],[-3.6,0,2,7.2,1.2,6.5,d],
  [-6.6,3.5,-2,0.8,3,5,d],[5.8,3.5,-2,0.8,3,5,d],[1,11.6,-1,0.5,1.1,3,d]]; }
/* a hoodoo: a stack of soft rock under a cap of hard */
function w24dSpire(R){ const b=[], n=3+((R()*2)|0); let y=0, w=5;
  for(let i=0;i<n;i++){ const hh=3+R()*2; b.push([-w/2,y,-w/2,w,hh,w,w24Rock[(i*2+1)%5]]); y+=hh; w-=0.8; }
  b.push([-w/2-1.2,y,-w/2-1.2,w+2.4,1.6,w+2.4,'#b54f33'],[-w/2-0.6,y+1.6,-w/2-0.6,w+1.2,0.6,w+1.2,'#d9744a']); return b; }
function w24dAmber(){ return [[-1.6,0,-1.4,3.2,3.6,2.8,'#f09a1a'],[-0.9,3.6,-0.8,1.8,1.6,1.6,'#ffc24a'],[1.2,0,-0.2,1.8,2.2,1.8,'#e08a12'],[-2.6,0,0.2,1.4,1.6,1.4,'#ffb02e']]; }
function w24dStalag(c){ return [[-2,0,-2,4,3,4,c],[-1.4,3,-1.4,2.8,3,2.8,shade(c,1.1)],[-0.8,6,-0.8,1.6,3,1.6,shade(c,1.2)],[-0.3,9,-0.3,0.6,2,0.6,shade(c,1.3)]]; }
/* the diggers' things, for the dig site: a tent, a sieve on trestles, a barrow, a stack of crates and a pick */
function w24dTent(){ const c='#f2e2b8',d='#c8b080',p='#6f4630'; return [[-7,0,-5,14,0.6,10,'#b89a70'],[-6,0.6,-4,12,3,8,c],[-5,3.6,-4,10,2.6,8,c],[-3.5,6.2,-4,7,2.2,8,d],[-1.5,8.4,-4,3,1.2,8,d],
  [-1.6,0.6,4.05,3.2,6,0.2,'#5a4632'],[-0.3,0,-5.5,0.6,10.6,0.6,p],[-0.3,0,4.6,0.6,10.6,0.6,p],[-0.6,10.6,-0.8,1.2,0.6,1.6,'#e8504a']]; }
function w24dSieve(){ const w='#9a6a40',m='#d9c8a0'; return [[-5,0,-2,0.8,4,0.8,w],[4.2,0,-2,0.8,4,0.8,w],[-5,0,1.4,0.8,4,0.8,w],[4.2,0,1.4,0.8,4,0.8,w],
  [-5.4,4,-2.4,10.8,1,5,w],[-4.6,4.4,-1.8,9.2,0.7,3.8,m],[-3,5,-1,1.6,0.8,1.6,w24Bone],[0.6,5,0,2.4,0.6,0.8,w24BoneD],[2.4,5,-1.2,1,1,1,'#ffb02e']]; }
function w24dBarrow(){ const r='#c9603a',d='#8a4a30',k='#3a3024'; return [[-4,2,-2.4,7,3,4.8,r],[-3.4,4.6,-1.8,5.8,0.6,3.6,'#e8b062'],[-5,1.6,-0.3,1.6,1,0.6,d],[2.8,0.4,-2.8,0.8,2,0.8,k],[2.8,0.4,2,0.8,2,0.8,k],
  [-7,3.6,-2.6,3.2,0.6,0.6,d],[-7,3.6,2,3.2,0.6,0.6,d],[-3.2,0,-0.4,1.6,2.2,0.8,d]]; }
function w24dCrates(){ const w='#b07a48',d='#7a5232',l='#d09a62'; return [[-4,0,-3,6,5,6,w],[-4,4.6,-3,6,0.4,6,d],[-4.2,0,2.8,0.6,5,0.4,d],[1.4,0,2.8,0.6,5,0.4,d],[-3.6,2.2,3.05,5.2,0.6,0.2,l],
  [2.2,0,-2,4,4,4,l],[2.2,3.6,-2,4,0.4,4,d],[-2.5,5,-2,4,4,4,w],[-2.5,8.6,-2,4,0.4,4,d],[-1.6,6.6,2.05,2.2,0.6,0.2,l]]; }
function w24dPick(){ return [[-0.3,0,-0.3,0.6,7,0.6,'#9a6a40'],[-2.6,6.6,-0.4,5.2,0.8,0.8,'#8a8aa3'],[-3,6.2,-0.3,0.8,0.8,0.6,'#babad0'],[2.4,6.2,-0.3,0.8,0.8,0.6,'#babad0'],[-1.6,0,-1,3.2,0.6,2,'#c9603a']]; }
/* a lamp on a post, hung over the dig site; its light is drawn apart so that it can glow */
function w24dLampPost(){ return [[-0.4,0,-0.4,0.8,11,0.8,'#6f4630'],[-0.4,10.4,-0.4,3.4,0.6,0.8,'#6f4630'],[2.1,8.8,-0.7,1.4,0.4,1.4,'#3a3024'],[2.1,10.2,-0.7,1.4,0.3,1.4,'#3a3024'],[-1.2,0,-1.2,2.4,0.8,2.4,'#5a4632']]; }
/* the roller's body here: a boulder with a scowl */
function w24mBoulder(){ const c='#b0694a',d='#7f4630',l='#d08a62'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.2,-3.2,-3.8,6.4,6.4,7.6,d],
  [-2.4,2.2,3.4,2,1,0.45,l],[1,-2.8,3.4,1.6,1,0.45,l],[-3.75,-1,-1,0.2,1.6,2,d],[3.55,0.4,0.2,0.2,1.4,1.8,d],[-0.2,3.55,-1.5,1.6,0.2,2,l],
  [-1.7,-0.3,3.8,1.2,1.4,0.2,INK],[0.5,-0.3,3.8,1.2,1.4,0.2,INK],[-2.1,1.2,3.8,1.7,0.5,0.2,INK],[0.4,1.2,3.8,1.7,0.5,0.2,INK],[-0.9,-2.1,3.8,1.8,0.45,0.2,INK]]; }
/* the swoop's body here: a pterosaur, long in the beak and crested, with wings of skin */
function w24mPtero(){ const c='#5fae9a',d='#3a7f72',bk='#ffb347',cr='#e8504a'; return [[-2,0.8,-3.2,4,3.2,6,c],[-1.4,0.4,-2.6,2.8,0.5,4.6,'#e8dcb0'],[-1.6,2.2,2.4,3.2,2.8,2.6,c],
  [-0.7,2.8,5,1.4,1,4.4,bk],[-0.5,2.3,5,1,0.5,3,shade(bk,0.8)],[-0.5,4.6,-1.4,1,1.2,4.2,cr],[-0.4,5.4,-2.6,0.8,0.9,2,cr],
  [1.6,3.5,3.4,0.15,1.2,1.2,WHITE],[1.7,3.8,3.9,0.12,0.6,0.6,INK],[-1.75,3.5,3.4,0.15,1.2,1.2,WHITE],[-1.82,3.8,3.9,0.12,0.6,0.6,INK],
  [-0.4,1.4,-5.4,0.8,1,2.4,d],[-0.7,1.1,-6.4,1.4,1.4,1.2,cr],[-1.1,0,-0.6,0.7,0.9,1,bk],[0.4,0,-0.6,0.7,0.9,1,bk]]; }
function w24mPteroWing(sx){ const d='#3a7f72',l='#8fd6c0',f='#e8dcb0', b=[[0,-0.4,-2.2,4.2,0.8,4.4,d],[4.2,-0.3,-1.8,2.8,0.6,3.4,d],[7,-0.2,-1.2,1.8,0.5,2.2,d],[8.6,-0.15,-0.6,1,0.4,1,f],[0.6,0.4,-1.6,5.4,0.12,3,l],[0,-0.3,2,6.6,0.6,0.6,f]];
  return sx>0?b:mirrored(b); }
function w24mPiranha(){ return recolor(mSnapper('#4f8a9a','#2a5a6a'),{'#ffe0e6':'#ff7a4a'}).concat([[-1.1,0.5,3.9,0.6,0.8,0.3,WHITE],[0.5,0.5,3.9,0.6,0.8,0.3,WHITE],[-0.3,1.5,4.05,0.6,0.7,0.3,WHITE],[-1.2,3.3,3.6,2.4,0.4,0.5,'#2a5a6a']]); }
function w24mBlock(){ return recolor(mClonk(),{'#8a8aa3':'#c98a5a','#babad0':'#e8b888','#5a5a73':'#8a5234','#d5dcea':'#f2e6cf'}); }
function w24mStal(){ return recolor(mIcicle(),{'#bfeaff':'#a88468','#e3f6ff':'#c8a488','#7cc4ee':'#7a5a48','#ffffff':'#ead8b8'}); }
/* a little three-horn, for the charger */
function w24mTrike(){ const c='#8fb85a',d='#5f8a3e',l='#d9e8a0',f='#e8a04a',fs='#c9603a',h='#fff2c2'; return [
  [-3.4,1.2,-4,6.8,4.8,7.4,c],[-2.8,6,-3.2,5.6,0.8,5.6,d],[-2.6,1.4,-4.6,5.2,3,1,d],[-0.6,2,-6.2,1.2,1.4,2,d],[-2.6,1.6,3.4,5.2,4.2,2.6,c],
  [-4.6,3.6,2.2,9.2,5.4,1.2,f],[-3.6,9,2.2,7.2,0.9,1.2,f],[-3.8,7,3.4,1.4,1.4,0.2,fs],[2.4,7,3.4,1.4,1.4,0.2,fs],[-0.7,8,3.4,1.4,1.2,0.2,fs],
  ...eye(-2.3,3.8,6,1.7,1.5,0.8,0.9,0.7,0.2),...eye(0.6,3.8,6,1.7,1.5,0.8,0.9,0.2,0.2),
  [-1.3,1.2,6,2.6,1.6,1.4,l],[-0.5,2.8,6.4,1,1.6,1.2,h],[-2.6,5.6,5,1,1,2.6,h],[-2.5,6.2,7,0.8,0.9,1.6,h],[1.6,5.6,5,1,1,2.6,h],[1.7,6.2,7,0.8,0.9,1.6,h],
  [-3.2,0,-3,2,1.2,2,d],[1.2,0,-3,2,1.2,2,d],[-3.2,0,1.4,2,1.2,2,d],[1.2,0,1.4,2,1.2,2,d]]; }
/* a little raptor, all legs and grin, a sickle claw on each foot and a fluff of feathers on its head */
function w24mRaptor(){ const c='#e0a040',d='#b07028',l='#ffe2a0',s='#7a3a8a'; return [
  [-2.2,3.6,-3,4.4,3.4,5,c],[-1.8,3.4,-2.6,3.6,0.6,4.4,l],[-1.8,7,-0.6,3.6,3,4.2,c],[-1.4,7.4,3.4,2.8,1.4,1.8,c],[-1.4,6.9,3.4,2.8,0.5,1.8,l],
  [-1.2,7.2,5.1,2.4,0.3,0.2,INK],[-1,7,5.2,0.4,0.5,0.2,WHITE],[0.6,7,5.2,0.4,0.5,0.2,WHITE],
  ...eye(-1.9,8.6,3.2,1.5,1.3,0.7,0.8,0.6,0.2),...eye(0.4,8.6,3.2,1.5,1.3,0.7,0.8,0.2,0.2),
  [-0.8,10,-0.4,1.6,1,1.6,s],[-0.5,10.8,-1.2,1,0.8,1.4,shade(s,1.3)],[-0.6,4,-6.4,1.2,1.4,3.6,c],[-0.4,4.4,-8.4,0.8,1,2.2,d],[-0.5,5,-6.8,1,0.5,1.4,s],
  [-2,0,-1.2,1.2,3.8,1.4,d],[0.8,0,-1.2,1.2,3.8,1.4,d],[-2.2,0,0.2,1.6,0.6,1.8,d],[0.6,0,0.2,1.6,0.6,1.8,d],[-1.9,0.6,1.9,0.5,0.9,0.6,WHITE],[0.9,0.6,1.9,0.5,0.9,0.6,WHITE],
  [-2.6,5,2,0.6,1.8,0.8,d],[2,5,2,0.6,1.8,0.8,d]]; }
/* an ammonite: a coiled shell in bands, a fringe of tentacles and two eyes, its ridged back spiky to the touch */
function w24mAmmo(){ const c='#e8c898',d='#b88a5a',r='#d9744a', b=[[-3,0.6,-2.4,6,5.6,4.8,c],[-2.4,6.2,-1.8,4.8,0.6,3.6,d],[-3.6,1.2,-1.8,0.6,4.4,3.6,d],[3,1.2,-1.8,0.6,4.4,3.6,d],
  [-2,1.6,2.4,4,3.6,0.3,d],[-1.2,2.4,2.7,2.4,2,0.3,c],[-0.5,3.1,3,1,0.7,0.2,r]];
  for(let i=0;i<5;i++) b.push([-3.2+i*1.5,5.8,-0.4,0.6,1.2,0.8,r]);
  b.push(...eye(-2.6,0.8,3.2,1.4,1.2,0.7,0.7,0.5,0.2),...eye(1.2,0.8,3.2,1.4,1.2,0.7,0.7,0.2,0.2),
    [-2.4,0,2.4,0.7,0.8,1.2,'#c9a0c0'],[-1,0,2.6,0.7,0.6,1.2,'#c9a0c0'],[0.4,0,2.6,0.7,0.6,1.2,'#c9a0c0'],[1.7,0,2.4,0.7,0.8,1.2,'#c9a0c0']);
  return b; }
/* a piranha that patrols a pool: a blunt teal fish with an underbite of teeth, seen side on */
function w24mShoal(){ const c='#4f8a9a',d='#2a5a6a',r='#ff7a4a'; return [[-2.6,0.6,-3,5.2,5,6,c],[-2.2,0.2,-2.4,4.4,0.6,4.8,r],[-2,1,3,4,3.6,1.2,c],[-0.4,5.6,-1.6,0.8,1.2,2.6,d],
  [-0.6,1.4,-5,1.2,3.4,2,d],[-0.6,0.8,-5.8,1.2,1.2,1,d],[-0.6,4.2,-5.8,1.2,1.2,1,d],[-2.8,2.4,-1,0.4,1.4,2.2,d],[2.4,2.4,-1,0.4,1.4,2.2,d],
  ...eye(-1.9,3.2,4.2,1.4,1.2,0.6,0.7,0.6,0.2),...eye(0.5,3.2,4.2,1.4,1.2,0.6,0.7,0.2,0.2),
  [-1.6,1.2,4.2,3.2,0.7,0.3,r],[-1.4,1.9,4.3,0.5,0.6,0.2,WHITE],[-0.25,1.9,4.3,0.5,0.6,0.2,WHITE],[0.9,1.9,4.3,0.5,0.6,0.2,WHITE]]; }

/* ---------- the world's own monsters ---------- */
/* Each keeps the rules of a shared monster exactly and takes a body of this world's: the leaping piranha (a snapper),
   the carved stone that drops (a clonk), the stalactite (an icicle), the three-horn (a charger), the raptor (it jumps
   whenever the hero jumps, as a copycat does), the ammonite (it creeps all the way round a rock and cannot be stomped)
   and the pool piranha (it patrols the water and bristles when the hero comes near). */
defEnemy('fossilPiranha',Object.assign({},ETYPES.snapper,{mesh:()=>G1('fossilPiranha',w24mPiranha)}));
defEnemy('fossilBlock',Object.assign({},ETYPES.clonk,{mesh:()=>G1('fossilBlock',w24mBlock)}));
defEnemy('fossilStal',Object.assign({},ETYPES.icicle,{mesh:()=>G1('fossilStal',w24mStal)}));
defEnemy('fossilTrike',Object.assign({},ETYPES.rammy,{mesh:()=>G1('fossilTrike',w24mTrike)}));
defEnemy('fossilRaptor',Object.assign({},ETYPES.copycat,{mesh:()=>G1('fossilRaptor',w24mRaptor)}));
defEnemy('fossilAmmo',Object.assign({},ETYPES.skitter,{mesh:()=>G1('fossilAmmo',w24mAmmo)}));
defEnemy('fossilShoal',Object.assign({},ETYPES.puffer,{mesh:()=>G1('fossilShoal',w24mShoal)}));

/* one-way ledges are lengths of spine */
SEMI_LOOKS.fossil=function(g,part){ const w='#efe6cf',l='#fffaf0',d='#b8ad90',k='#8f8468';
  PX(g,w,0,0,16,16);
  if(part===0){ for(const x of [0,8]){ PX(g,l,x+1,0,5,16); PX(g,d,x+7,0,1,16); PX(g,d,x,0,1,16); } PX(g,d,0,7,16,1); PX(g,d,0,15,16,1); return; }
  PX(g,l,0,0,16,1); PX(g,d,0,5,16,1);
  for(const x of [0,8]){ PX(g,d,x+7,0,1,6); PX(g,l,x+1,1,5,1); PX(g,d,x+2,5,4,3); PX(g,k,x,6,2,2); PX(g,k,x+6,6,2,2); }
  if(part===2){ PX(g,INK,3,2,1,2); PX(g,INK,5,2,1,2); } };
SEMI_UNDER.fossil='#b8ad90';

/* ---------- scenery ---------- */
/* Rock in courses: every course keeps its colour wherever it is, so the layers run right across the far view. */
function w24Bands(list,x,w,y0,y1,z,d,bh,dim){
  for(let y=y0,k=Math.round(y0/bh);y<y1-0.01;y+=bh,k++){ const c=w24Rock[((k%6)+6)%6], n=((k*7)%3+3)%3*0.25; list.push([x+n,y,z-d,w-n*2,Math.min(bh,y1-y),d+n*0.6,dim?shade(c,dim):c]); } }
/* The same on the ground itself: thin courses along the front of every run of earth, read straight from the level. And
   where tar is set in the floor, the trench either side of the lane is filled with it. */
function w24Strata(S){
  const W=S.W, H=S.H, t=S.L.tiles, base=TH.dirt, cols=[mixc(base,'#ffe2a8',0.5),shade(base,0.74),mixc(base,'#fff4dc',0.72)], back=(TH.back||-2.5)*8;
  for(let y=0;y<H;y++){ let x=0;
    while(x<W){ if(t[y*W+x]!==GROUND){ x++; continue; } let x1=x; while(x1+1<W&&t[y*W+x1+1]===GROUND) x1++;
      const a=x===0?-14:x, b=x1===W-1?W+14:x1+1, k=(y*5)%3;
      S.near.push([a*8,y*8+0.8+k*0.5,12,(b-a)*8,0.9,0.3,cols[k===1?2:0]],[a*8,y*8+3.2+(k===2?0.6:0),12,(b-a)*8,0.6,0.3,cols[1]]);
      x=x1+1; } }
  for(let y=1;y<H-1;y++) for(let x=0;x<W;x++) if(t[y*W+x]===STICKY&&t[(y-1)*W+x]===GROUND&&t[(y+1)*W+x]!==STICKY){ const c=(TH.sticky||HONEY)[0]; S.near.push([x*8,y*8,8,8,8,4,c],[x*8,y*8,back,8,8,-8-back,c]); }
}
/* Streaks of white that run down a sheet of water for ever: one instanced mesh, each streak wrapping from the bottom to
   the top by itself. */
const w24Dummy=new T.Object3D(), w24Foam=new T.MeshBasicMaterial({color:0xf4fdff,opacity:0.86}), w24FoamGlow=new T.MeshBasicMaterial({color:0xe6fbff,opacity:0});
function w24Streaks(R,x,y0,y1,z,w,n,glow){
  const m=new T.InstancedMesh(partGeo,glow?w24FoamGlow:w24Foam,n), st=[], hh=y1-y0;
  for(let i=0;i<n;i++) st.push({x:x-w/2+0.3+R()*(w-0.6),w:0.25+R()*0.35,h:0.7+R()*1.5,v:(2.6+R()*1.6)/hh,o:R()});
  m.frustumCulled=false; world.add(m);
  critters.push({tick(dt,time){ for(let i=0;i<n;i++){ const s=st[i], u=(time*s.v+s.o)%1; w24Dummy.position.set(s.x,y1-s.h/2-u*hh,z); w24Dummy.scale.set(s.w,s.h,0.12); w24Dummy.updateMatrix(); m.setMatrixAt(i,w24Dummy.matrix); } m.instanceMatrix.needsUpdate=true; }});
}
function w24Rainbow(S,cx,cy,z,r){ const C=['#ff7a7a','#ffb860','#ffe66a','#9be89a','#7cc4ff','#c09cff'];
  for(let b=0;b<6;b++){ const rr=r-b*0.36; for(let q=0.3;q<=2.85;q+=0.4/rr) S.soft.push([cx+Math.cos(q)*rr-0.21,cy+Math.sin(q)*rr-0.21,z,0.42,0.42,0.06,C[b]]); } }
/* a waterfall: a blue sheet over the lip of the wall, streaks running down it, mist at the foot, and for the big ones a rainbow in the mist */
function w24Fall(S,R,x,y0,y1,z,w,big){
  const hh=y1-y0+1.2;
  S.far.push([x-w/2,y0-1.2,z,w,hh,0.5,'#49b4e0'],[x-w/2,y0-1.2,z+0.5,0.45,hh,0.1,'#8fd8f5'],[x+w/2-0.45,y0-1.2,z+0.5,0.45,hh,0.1,'#8fd8f5'],
    [x-w/2-0.2,y1-0.5,z+0.2,w+0.4,0.7,0.6,'#d6f4ff'],[x-w/2-1.6,y1-1.4,z-0.2,1.6,2.2,1.4,'#b54f33'],[x+w/2,y1-1.4,z-0.2,1.6,2.2,1.4,'#b54f33']);
  w24Streaks(R,x,y0,y1-0.3,z+0.6,w,Math.min(150,Math.round(w*(y1-y0)/2.2)+4),false);
  S.soft.push([x-w/2-1.4,y0-0.3,z+0.9,w+2.8,1.3,1.8,'#ffffff'],[x-w/2-2.6,y0-0.3,z+1.8,2.4,0.8,1.4,'#eafcff'],[x+w/2+0.4,y0-0.3,z+1.8,2.6,0.9,1.4,'#eafcff'],[x-1,y0+0.8,z+1.3,2,0.9,1.2,'#ffffff'],[x-w/2-0.6,y0+0.6,z+1.1,1.4,0.7,1,'#f4fdff']);
  if(big) w24Rainbow(S,x+w/2+2.6,y0+0.4,z+2.4,4.2);
}
/* a pterosaur a long way off, going round and round */
function w24Flyer(x0,y0,z,rad,sp,ph){
  const g=new T.Group(), body=new T.Mesh(geo('w24PteroFar',w24mPtero),MAT.vox), wl=new T.Mesh(geo('w24PteroFarL',()=>w24mPteroWing(-1)),MAT.vox), wr=new T.Mesh(geo('w24PteroFarR',()=>w24mPteroWing(1)),MAT.vox);
  wl.position.set(-2*S8,3.2*S8,-0.4*S8); wr.position.set(2*S8,3.2*S8,-0.4*S8); g.add(body,wl,wr); g.scale.setScalar(1.7); g.position.set(x0,y0,z); world.add(g);
  critters.push({tick(dt,time){ const a=time*sp+ph, f=Math.sin(time*4.4+ph)*0.5; g.position.set(x0+Math.cos(a)*rad,y0+Math.sin(a*0.5)*1.2,z+Math.sin(a)*rad*0.35);
    g.rotation.y=Math.atan2(-Math.sin(a),0.35*Math.cos(a)); g.rotation.z=Math.sin(a)*0.25; wl.rotation.z=f; wr.rotation.z=-f; }});
}
/* Inside the cave: a back wall of dark rock with windows in it onto the back of the falls, which is where the light
   comes from; teeth of stone above and below; amber here and there; drips. */
function w24CaveView(S,R){
  const W=S.W, H=S.H, far=S.far, ly=S.L.liquidY, rock=['#4a3542','#3f2c3a','#57404c','#463240'], top=H+2;
  let x=-30, n=0;
  while(x<W+30){ const w=5+R()*6;
    if(n%4===3){ const ww=6+R()*3;
      S.glowFar.push([x-0.5,-2,-13,ww+1,top+2,0.4,'#6fc4e6'],[x+ww*0.2,-2,-12.8,ww*0.25,top+2,0.2,'#a8e2f8']);
      w24Streaks(R,x+ww/2,ly-1,top,-12.4,ww,14,true);
      far.push([x-0.5,top-4.5,-9.6,ww+1,8,2,rock[0]],[x-0.5,-3,-9.6,ww+1,3.6+R()*1.4,2,rock[1]]);
      for(let k=0;k<3;k++) far.push([x+R()*ww,top-7.4+R()*1.6,-9.4,0.9,3.4,0.9,rock[2]]);
      lamps.push({x:x+ww/2,y:6,z:-7,col:0x9fdcff,power:1.5,reach:11});
      x+=ww; }
    else { far.push([x,-3,-11-R()*1.5,w+0.4,top+4,3+R()*2,rock[n%4]]); if(R()<0.5) far.push([x+w*0.3,-3,-8.4,w*0.5,2+R()*4,1.2,rock[(n+1)%4]]); x+=w; }
    n++; }
  for(let q=-10;q<W+10;q+=3+R()*5){ const z=-5.6-R()*2.6, l=1.5+R()*3.5, c=pick(R,rock);
    far.push([q,top-5-l,z,1.2,l+1,1.2,c],[q+0.3,top-5-l-1.2,z+0.3,0.6,1.3,0.6,shade(c,1.15)]);
    if(R()<0.5){ const hh=1+R()*2.5; far.push([q+1.5,ly-0.5,z-0.5,1.6,hh+0.5,1.6,c],[q+1.9,ly+hh,z-0.1,0.8,1,0.8,shade(c,1.15)]); }
    if(R()<0.25){ S.glowFar.push([q+0.2,ly+0.3,z+1.3,0.7,1.1,0.5,'#ffb02e']); lamps.push({x:q+0.5,y:ly+1,z:z+1.5,col:0xffb02e,power:1.1,reach:6}); } }
  S.addWeather('rain',{n:46,size:[0.045,0.32],vel:[0,-9,0],tilt:0,cols:['#bfeaff','#e6fbff'],op:0.7});
  S.addWeather('firefly',{n:26,cols:['#9ff0ff','#d9fbff']});
  for(let q=12;q<W;q+=22+R()*18) S.addShaft(q,3,-4-R()*2,2+R()*2,9,'#9fdcff',-0.25);
}

THEMES.fossil={ music:'fossil', air:'birds',
  sky:['#3a8ee0','#9fd8f5','#ffe6c0'], skyMid:0.52, glowCol:0xfff0c0, sunGlow:0.9, cloud:0.35, cloudShade:'#f2d6c0', cloudY:0.7, spokes:0.35,
  fog:0xf2d4b4, fogNear:20, fogFar:150,
  hemiSky:0xfff6e6, hemiGround:0xd8a888, hemiI:0.62, sunI:0.74, sunCol:0xfff0d8, sunDir:[-0.45,0.76,0.5],
  top:'#e8b062', topS:['#f2c27a','#d99a50','#eebb70','#f7d090'], dirt:'#c0583a', dirtS:['#a84a32','#d06a44','#b05038'], cap:'#e8b062', capL:'#f8d898', capD:'#a85a34',
  brick:['#d98a4a','#9a5a2e','#f2b878'], hard:['#e6dcc4','#fbf4e2','#a89a80'], pipe:['#efe6cf','#fffaf0','#b8ad90','#3a3024'],
  semi:'fossil', plat:['#f2ead6','#c4b89a'], dust:'#f2d2a0', back:-5, fringe:['#8fc45a','#6aa848','#d9c070','#a8d070'],
  liquid:{kind:'water',a:'#2aa5c8',b:'#eafcff',op:0.8,far:70}, pool:{kind:'water',a:'#3ab4d6',b:'#eafcff',op:0.6},
  sticky:['#2a2430','#5a5068','#141018'], stickyCol:'#3a3040', geyser:['#bfeaff','#ffffff'],
  /* fossil stone: sandstone with bones set in it, which a bolt, a dash, a roll or a pound breaks */
  crack:['#d8b888','#f2dcae','#a8845a'], rope:['#6a8a3a','#4a6a2a','#efe6cf'], cart:['#9a5a2e','#efe6cf','#3a3024'], rail:['#8a7a68','#6f4630'],
  door:['#efe6cf','#9a5a2e','#ffb02e'], bumper:['#f09a1a','#fff2c2','#ffe14d'], heapCol:'#d9744a', scale:['#efe6cf','#b8ad90'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.16, rays:0.35, grade:{shadow:[0.99,0.95,1.03],high:[1.05,1.01,0.95]},
  skins:{swoop:w24mPtero,swoopWL:()=>w24mPteroWing(-1),swoopWR:()=>w24mPteroWing(1),roller:w24mBoulder},
  stackCols:['#d9cdb0','#ece4cc','#fff8e6'], rollerCol:'#b0694a',
  looks:[null,
    /* 2: later in the morning, more cloud */
    {sky:['#2f86e0','#8fd0f7','#ffedd0'],fog:0xf4dcc0,cloud:0.5,sunDir:[-0.5,0.72,0.5]},
    /* 3: noon, and hot */
    {sky:['#2a7ee0','#7fc8f8','#fff2d8'],fog:0xf6e2c8,sunCol:0xfff6e6,sunI:0.8,sunDir:[-0.3,0.86,0.42],cloud:0.22,haze:0.0006,grade:{shadow:[1.0,0.96,1.0],high:[1.06,1.02,0.94]}},
    /* 4: the cave behind the falls */
    {cave:1,air:'drips',dark:0.55,darkAmb:0x2c2840,sky:['#120e1a','#1c1626','#2a2030'],fog:0x1e1a2a,fogNear:10,fogFar:80,cloud:0,spokes:0,sunGlow:0,rays:0,
      hemiSky:0xa8c0e0,hemiGround:0x5a4650,hemiI:0.6,sunI:0.4,sunCol:0xbfe0ff,sunDir:[-0.3,0.8,0.55],bloom:1.05,
      top:'#8f7466',topS:['#9c8172','#7f665a','#96796a','#a88c7c'],dirt:'#6a4c4c',dirtS:['#5c4042','#785858','#644648'],cap:'#8f7466',capL:'#b89c8a',capD:'#4a3438',fringe:['#5aa890','#3f8a78','#7fc8b0'],
      liquid:{kind:'water',a:'#1c6f8c',b:'#bfefff',op:0.82,far:30,mirror:0.4},grade:{shadow:[0.92,0.96,1.1],high:[1.02,1.0,1.0]}},
    /* 5: sunset on the falls */
    {dusk:1,sky:['#4a3590','#f0785a','#ffd27a'],skyMid:0.45,fog:0xf0a078,sunCol:0xffb07a,hemiSky:0xffd6c0,hemiGround:0xb07868,hemiI:0.56,sunI:0.66,glowCol:0xff9050,sunGlow:1,sunDir:[-0.7,0.42,0.5],
      disc:['#ff8a3d','#ffc27a','#b3520f'],cloud:0.45,cloudCol:'#ffd9b0',cloudShade:'#d8707a',rays:0.55,stars:0.2,spokes:0.5,
      liquid:{kind:'water',a:'#4a7fc0',b:'#ffd9b8',op:0.8,far:70},grade:{shadow:[1.02,0.92,1.06],high:[1.1,0.99,0.9]}}],
  /* the far view: a volcano smoking on the horizon, mesas, the far wall of the canyon with its waterfalls, and on the
     far bank of the river the bones of giants among the cycads. In a tall level the wall stands as high as the rim, and
     the mesas and the volcano stand on top of it. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, ly=S.L.liquidY, tall=H>24, rim=tall?(S.L.rim||H-12):0;
    w24Strata(S);
    if(TH.cave){ w24CaveView(S,R); return; }
    { const vx=W*0.62, vz=-104, base=tall?rim-6:-2, n=9, vw=64, vh=28;
      for(let k=0;k<n;k++){ const ww=vw*Math.pow(1-k/(n+1.5),1.15); far.push([vx-ww/2,base+k*vh/n,vz-4,ww,vh/n,8,k%2?'#8a5650':'#7a4a48']); }
      S.glowFar.push([vx-4,base+vh-0.3,vz+4.05,8,0.9,0.1,'#ff9a3d'],[vx-1,base+vh-3,vz+4.05,1.4,2.8,0.1,'#ffb347']);
      for(let k=0;k<6;k++){ const s=5+k*1.6; S.soft.push([vx-s/2+k*2.6+R()*2,base+vh+1+k*3,vz-2,s,s*0.55,3,k%2?'#cfc4c0':'#b8aaa8']); } }
    for(let x=-70;x<W+70;x+=24+R()*30){ const z=-46-R()*38, w=14+R()*18, base=tall?rim-3:-3, top=base+9+R()*10;
      far.push([x-w*0.65,base,z-9,w*1.3,2+R()*2.5,10.5,'#b85a3c']);
      w24Bands(far,x-w/2,w,base,top,z,8,2.4,0.96); far.push([x-w/2-0.4,top,z-8.2,w+0.8,0.5,8.6,'#f0b070']);
      if(R()<0.5){ const w2=w*0.4; w24Bands(far,x-w2/2,w2,top+0.5,top+3.5,z-1,5,2.4,0.96); } }
    /* the far wall, and the falls that come over it */
    let lastFall=-999, nf=0;
    for(let x=-44;x<W+44;){ const w=9+R()*9;
      if(!tall&&R()<0.2){ x+=4+R()*4; continue; }
      const top=tall?rim+1+((R()*3)|0):8+((R()*7)|0), z=-23-R()*5;
      w24Bands(far,x,w+0.5,-3,top,z,10,tall?3:2.2); far.push([x-0.3,top,z-10,w+1.1,0.5,10.5,'#e8b062']);
      if(R()<0.6) put(S.flora,scaled(w24dCycad(R),2.2),(x+w*(0.2+R()*0.6))*8,(top+0.5)*8,(z-2.5)*8,0.15);
      if(tall) for(let k=0;k<2;k++){ const yl=5+R()*(rim-9), lx=x+R()*(w-5); far.push([lx,yl,z,5,0.9,2.6,'#e8b062'],[lx+0.4,yl-1.2,z,4.2,1.2,1.8,'#b54f33']); put(S.flora,scaled(w24dCycad(R),1.8),(lx+2.5)*8,(yl+0.9)*8,(z+1.3)*8,0.15); }
      if(w>=10&&x+w/2-lastFall>(tall?26:38)+R()*16&&x>-20&&x<W+20){ lastFall=x+w/2; nf++; w24Fall(S,R,x+w/2,ly,top,z+0.3,tall?5.5+R()*2:2.8+R()*2,nf%2===1); }
      x+=w; }
    /* the far bank */
    for(let x=-20;x<W+20;x+=10+R()*12){ const z=-9-R()*6, q=R(), by=(ly+0.25)*8;
      far.push([x-5,ly-1.5,z-3,10,1.8,6,'#e8b062'],[x-3.6,ly+0.3,z-2,7.2,0.3,4,'#f2c27a']);
      if(q<0.22) put(S.near,scaled(w24dSkull(),2.8),x*8,by,z*8);
      else if(q<0.42) put(S.near,scaled(w24dRibs(),1.9),x*8,by,(z-1.5)*8);
      else if(q<0.8) put(S.flora,scaled(w24dCycad(R),1.7),x*8,by,z*8,0.2);
      else put(S.near,scaled(w24dSpire(R),2.4),x*8,by,z*8); }
    for(let x=-50;x<W+50;x+=14+R()*14) S.addCloud(x,(tall?rim+7:9)+R()*8,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,tall?rim+11:14.5);
    S.addWeather('dust',{n:60,cols:['#fff3c9','#ffe0a0','#ffffff'],size:[0.07,0.07]});
    if(TH.dusk) S.addWeather('ember',{n:22,z:-5});
    for(let x=10;x<W;x+=14+R()*16) S.addShaft(x,(tall?R()*(rim-6):0)+5+R()*3,-3.5-R()*2,2.2+R()*2,9,TH.dusk?'#ffc49a':'#fff1c8',-0.42);
    for(let i=0;i<Math.ceil(W/60)+1;i++) w24Flyer(R()*W,tall?8+R()*(rim-2):8.5+R()*4.5,-9-R()*10,5+R()*5,0.25+R()*0.2,R()*6.28);
  },
  /* on the ground: ribs that curl over the lane, cycads, skulls, hoodoos, ferns, loose bones, amber; at the dig site
     (a level that says so) tents, sieves, barrows, crates and lamps. In the cave: teeth of stone, amber that glows
     (those are the lamps), and pale blue mushrooms. */
  decor(S,D,R){
    const r=R(), y=D.ty*8;
    if(D.wet) return;
    if(TH.cave){ const rk=pick(R,['#5c4350','#4f3846','#684c58']);
      if(r<0.07&&D.free(3)) put(S.near,w24dStalag(rk),D.jx(),y,D.zb(1.8,4.4));
      else if(r<0.2){ const x=D.jx(), z=D.zb(1.5,4.2); put(S.near,w24dAmber(),x,y,z); S.glow.push([x-0.9,y+0.8,z+1.45,1.8,2,0.15,'#ffe08a'],[x-0.5,y+3.9,z+0.85,1,1,0.15,'#ffd86a']); lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.3,col:0xffb02e,power:1.25,reach:6.5}); }
      else if(r<0.3){ const x=D.jx(), z=D.zb(1.3,4.6); put(S.near,dShroom('#3fb8a8'),x,y,z); S.glow.push([x-1,y+3.3,z-1,2,0.5,2,'#7dfff0']); }
      else if(r<0.4) put(S.near,dBones(),D.jx(),y,D.zb(1.3,4.4));
      else if(r<0.52) put(S.near,dRock(rk),D.jx(),y,D.zb(1.2,4.6));
      if(R()<0.14) put(S.near,scaled(dRock(rk),0.6),D.jx(),y,D.zf());
      return; }
    if(S.L.dig){
      if(r<0.03&&D.free(3)&&D.open) put(S.near,w24dTent(),D.jx(),y,D.zb(3,4.4));
      else if(r<0.07&&D.free(2)&&D.open) put(S.near,w24dSieve(),D.jx(),y,D.zb(1.8,4.4));
      else if(r<0.1&&D.free(2)) put(S.near,w24dBarrow(),D.jx(),y,D.zb(1.6,4.4));
      else if(r<0.14&&D.free(2)&&D.open) put(S.near,w24dCrates(),D.jx(),y,D.zb(1.8,4.4));
      else if(r<0.17&&D.free(2)) put(S.near,w24dPick(),D.jx(),y,D.zb(1.3,4.4));
      else if(r<0.2&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(2.4,4.2); put(S.near,w24dLampPost(),x,y,z); S.glow.push([x+2.2,y+9.2,z-0.6,1.2,1,1.2,'#ffe08a']); lamps.push({x:(x+2.8)/8,y:D.ty+1.2,z:z/8,col:0xffd080,power:0.9,reach:5}); }
      else if(r<0.28) put(S.near,dBones(),D.jx(),y,D.zb(1.3,4.6));
      else if(r<0.36) put(S.flora,w24dFern(R),D.jx(),y,D.zb(1.4,4.7),0.9);
      else if(r<0.42) put(S.near,dRock(pick(R,['#c9603a','#e08a4a','#b54f33'])),D.jx(),y,D.zb(1.3,4.7));
      if(R()<0.15) put(S.near,scaled(dBones(),0.6),D.jx(),y,D.zf());
      return; }
    if(r<0.016&&D.free(5)&&D.open) put(S.near,w24dRibs(),D.jx(),y,D.zb(3.7,4.3));
    else if(r<0.07&&D.free(4)&&D.open) put(S.flora,w24dCycad(R),D.jx(),y,D.zb(2.6,4.5),0.22);
    else if(r<0.1&&D.free(3)&&D.open) put(S.near,w24dSkull(),D.jx(),y,D.zb(2.6,4));
    else if(r<0.15&&D.free(3)&&D.open) put(S.near,w24dSpire(R),D.jx(),y,D.zb(2.4,4.4));
    else if(r<0.3) put(S.flora,w24dFern(R),D.jx(),y,D.zb(1.4,4.7),0.9);
    else if(r<0.37) put(S.near,dBones(),D.jx(),y,D.zb(1.3,4.6));
    else if(r<0.45) put(S.near,dRock(pick(R,['#c9603a','#e08a4a','#b54f33'])),D.jx(),y,D.zb(1.3,4.7));
    else if(r<0.49){ const x=D.jx(), z=D.zb(1.4,4.4); put(S.near,w24dAmber(),x,y,z); S.glow.push([x-0.7,y+1,z+1.45,1.4,1.6,0.15,'#ffe08a']); }
    else if(r<0.55) put(S.flora,w24dHorsetail(R),D.jx(),y,D.zb(1.3,4.6),1);
    const f=R();
    if(f<0.1) put(S.flora,scaled(w24dFern(R),0.55),D.jx(),y,D.zf(),0.8);
    else if(f<0.17) put(S.near,scaled(dBones(),0.6),D.jx(),y,D.zf());
    else if(f<0.23) put(S.near,scaled(dRock('#d9744a'),0.5),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w24Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 24-1: Geyser Gulch. A morning on the canyon floor. The first geyser lifts the hero onto a shelf; then a river with
   three geysers on rocks, each going up as the one before it tops out, a stair of spouts to the high bank; and a rib
   bridge, broken in three, that crumbles under foot while piranhas leap through the gaps. A pipe on the high bank
   leads down to a cellar with a geyser of its own. */
function w24l1(){
  const B=LevelBuilder(240,'fossil');
  B.room(0,211).room(216,239,0,15,true);
  B.ground(0,71).ground(36,50,8).ground(76,76).ground(82,82).ground(88,88).ground(92,108,9).ground(109,125).ground(126,131,3).ground(153,211);
  B.sign(4,'Fossil Falls! Giants\' bones, a river, and geysers that keep time.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('bones',20);
  /* the first geyser, up onto a shelf with the first drop on it */
  B.sign(28,'A geyser will not hurt you. Ride it up, then {jump} off the top.');
  B.geyser(33,2,7,4.5).coinCol(33,4,4).drop(44,10).coins(39,9,3);
  /* for Tumble: a hollow in the foot of the shelf behind a cracked stone */
  B.cracked(36,2,36,3).clear(37,2,44,3).coinBox(38,2,43,3);
  B.enemy('fossilTrike',58).row(62,5,'B?B').row(63,9,'I');
  /* for Pogo: a ledge too high to jump to */
  B.row(66,10,'==').coins(66,11,2);
  /* the river of geysers: three rocks, three spouts, each up as the last tops out, to the high bank */
  B.sign(70,'Each geyser goes up as the one before it tops out. Ride them across.');
  B.geyser(76,2,4,4,0).geyser(82,2,6,4,3).geyser(88,2,8,4,2).coinCol(76,4,2).coinCol(82,4,4).coinCol(88,4,6);
  B.enemy('fossilPiranha',79,2,{rise:3.5}).enemy('fossilPiranha',85,2,{rise:4,phase:0.8});
  B.drop(85,13);
  B.enemy('bones',99,9).warp(104,2,'h',false,9);
  B.checkpoint(116).row(120,5,'?M?').enemy('fossilRaptor',124);
  /* the rib bridge: three spans that crumble, two gaps for the piranhas */
  B.sign(128,'Rib bridges crumble under you. Keep moving!',3);
  B.row(132,2,'KKKKKK').row(140,2,'KKKKKK').row(148,2,'KKKKK').coins(133,5,4).coins(141,5,4).coins(148,5,4);
  B.enemy('fossilPiranha',138.5,2,{rise:4.5}).enemy('fossilPiranha',146.5,2,{rise:4.5,phase:0.9}).enemy('swoop',152,10,{span:10});
  /* for Pip: coins far out over the river, high up */
  B.coins(134,10,14);
  B.sign(156,'Little raptors jump whenever you do.').enemy('fossilRaptor',162).enemy('fossilRaptor',165);
  /* for Blorp: a lone post */
  B.row(168,5,'?H?').fill(169,6,169,12,HARD).coinCol(169,13,2);
  /* an ammonite creeping round a rock over the path: it cannot be stomped */
  B.row(174,5,'HHH').enemy('fossilAmmo',175,6).coins(174,2,3);
  B.enemy('fossilTrike',181).stairs(184,5).fill(189,2,189,6,HARD);
  B.goal(193);
  /* the cellar under the high bank: ride its geyser to the rafter for the third drop */
  w24Hut(B,216,239,16);
  B.warp(218,2,'h',true).coinBox(221,3,223,4).geyser(227,2,7,4).coinCol(227,4,4).row(229,9,'====').drop(231,11).coins(229,10,2).row(234,5,'?L?').warp(236,2,'g');
  B.warp(112,2,'g',true);
  return B.L;
}
/* 24-2: Piranha Pools. Later in the morning, on a shelf of rock above the river where the falls have filled hollows
   with water and the piranhas patrol them. A first pool to swim past one; a cliff that comes right down into a pool,
   to be swum under; a cascade of three pools, each a leap out of the water up to the next; boulders down the steps
   from the top; and ribs on chains over the river. A door at the top of the cascade opens on a grotto. */
function w24l2(){
  const B=LevelBuilder(254,'fossil',20);
  B.room(0,224).room(229,253,0,19,true);
  B.ground(0,25).ground(26,27,3).ground(28,29,4).ground(30,31,5).ground(32,100,6);
  B.coins(6,3,3).row(10,5,'?M?').enemy('bones',18).coins(26,4,2).coins(30,6,2);
  /* the first pool, and its piranha */
  B.sign(33,'Piranhas patrol the pools. Wait for one to turn, then swim.',6);
  B.clear(36,1,47,5).water(36,1,47,5).enemy('fossilShoal',41,3,{rx:4}).coins(38,2,8);
  B.enemy('fossilRaptor',52,6).row(53,10,'B?B');
  /* for Pogo: a ledge too high to jump to */
  B.row(56,13,'==').coins(56,14,2);
  /* the cliff in the pool: down and under it, past the second drop */
  B.sign(58,'The cliff comes right down into the water. Swim under it!',6);
  B.clear(60,1,79,5).water(60,1,79,5).fill(67,3,72,19,GROUND).drop(69,1).coins(62,2,3).coins(75,2,3);
  B.enemy('fossilShoal',63,3,{rx:2}).enemy('fossilShoal',76,3,{rx:2,sp:1.1});
  B.enemy('fossilTrike',87,6).row(84,10,'?B?');
  /* the cascade: three pools, each a leap out of the water up onto the next */
  B.sign(91,'Leap out of each pool to the one above.',6);
  B.clear(93,1,100,5).water(93,1,100,5).enemy('fossilShoal',96,3,{rx:2});
  B.ground(101,110,9).clear(102,5,110,8).water(102,5,110,8).enemy('fossilShoal',106,6,{rx:3});
  B.ground(111,140,12).clear(112,8,121,11).water(112,8,121,11).enemy('fossilShoal',116,9,{rx:3,sp:1});
  B.coins(97,9,3).coins(105,12,3).coins(115,15,3);
  /* the first drop on a spine above the top pool */
  B.row(117,15,'===').drop(118,16);
  B.checkpoint(125,12).row(128,16,'?M?').enemy('bones',131,12);
  /* the door to the grotto, at the top of the cascade */
  B.door(122,12,'s');
  /* boulders down the steps from the top; they break on the kerb at the bottom */
  B.sign(134,'Boulders roll down the steps. Follow one down, and jump the next.',12);
  B.chute(137,12,4.5,1);
  B.ground(141,146,10).ground(147,152,8).ground(153,158,6).ground(159,164,4).ground(165,184);
  B.coins(143,11,3).coins(149,9,3).coins(155,7,3).coins(161,5,3).fill(180,2,180,2,HARD);
  /* for Blorp: a lone post; for Pip: coins far out over the river */
  B.row(169,5,'?H?').fill(170,6,170,13,HARD).coinCol(170,14,3);
  B.row(174,5,'?B?').enemy('fossilRaptor',176);
  /* ribs on chains over the river, piranhas leaping between */
  B.sign(181,'Ribs on chains: step on at the near end of the swing.');
  B.plat(189,3,3,'s',6,1.2).plat(199,3,3,'s',6,1.2,1.6).ground(194,194).coins(187,13,16);
  B.enemy('fossilPiranha',187,2,{rise:4}).enemy('fossilPiranha',197,2,{rise:4.5,phase:0.8});
  B.ground(204,224).enemy('bones',212).door(167,2,'t',true);
  B.goal(206);
  /* the grotto behind the door: a geyser to a ledge, the third drop, a life */
  w24Hut(B,229,253,20);
  B.door(231,2,'s',true).coinBox(234,3,236,4).geyser(240,2,8,4).coinCol(240,4,5).row(242,11,'====').drop(244,12).coins(242,12,2).row(238,15,'?L?').door(250,2,'t');
  return B.L;
}
/* 24-3: The Dig Site. Noon among the diggers' tents, on a shelf of fossil stone with the quarry cut deep below it (a
   fall there is a long one). The thunderplum and its bolt; a cracked floor to pound through into the dig, where the key
   lies; Duggs in their spoil heaps, and a carved stone that drops into the trench; the locked gate; a cart over the
   quarry; a tunnel under the cliff, with a drop in the cliff face that only a bolt opens; and a cache under a cracked
   floor near the end. */
function w24l3(){
  const B=LevelBuilder(250,'fossil');
  B.set('dig',1).liquid(0).start(3,6);
  B.ground(0,90,6);
  B.coins(7,7,3).row(11,9,'?T?').sign(16,'A thunderplum! In storm form {run} throws a bolt. It breaks fossil stone from afar.',6).enemy('fossilRaptor',22,6);
  /* the dig: a cracked floor over a chamber with the key in it, and a trench to climb out of */
  B.sign(26,'Fossil stone cracks. Pound it from above: {down} in mid-air.',6);
  B.clear(30,2,45,4).cracked(30,5,34,5).key(40,2).coins(35,2,4).drop(43,2);
  B.clear(46,2,57,5).stairs(54,4).enemy('fossilBlock',49.5,4);
  /* for Pogo: a ledge too high to jump to */
  B.row(60,13,'==').coins(60,14,2);
  B.enemy('dugg',63,6).row(66,9,'?B?').enemy('dugg',71,6).enemy('fossilTrike',75,6);
  B.sign(77,'Locked! The key is back in the dig.',6).locks(80,6,80,9).fill(80,10,80,15,HARD);
  /* the cart over the quarry */
  B.sign(85,'Step onto the cart, and it runs along its rail.',6);
  B.cart(91,6,3,[[12,0],[6,3],[13,0]]).arc(95,8,7).coins(110,12,4).enemy('swoop',112,13,{span:8});
  B.ground(125,150,9).checkpoint(129,9).row(133,12,'?T?').enemy('fossilRaptor',140,9).row(146,13,'I');
  /* the cliff: a tunnel under it for the way on, and high in its face an alcove that only a bolt opens */
  B.ground(151,185).fill(155,5,185,15,GROUND).cracked(155,9,155,10).clear(156,9,158,10).drop(157,9,'storm');
  B.sign(152,'A bolt reaches the stone up there. Then jump in!');
  B.enemy('dugg',166).enemy('fossilAmmo',176,4,{leash:3}).coins(160,2,4).coins(170,3,4);
  B.ground(186,249).row(188,5,'B?B').enemy('fossilTrike',194);
  /* a shelf with a cache under a cracked floor */
  B.stairs(196,4).ground(200,212,6).clear(201,3,207,4).cracked(202,5,205,5).drop(206,3).coins(201,3,4).row(203,9,'?L?');
  B.enemy('dugg',210,6);
  /* for Rocko: coins over spikes in a dip; for Blorp: a lone post */
  B.spikes(215,218).coins(215,3,4).row(221,5,'?H?').fill(222,6,222,12,HARD).coinCol(222,13,2);
  B.goal(228);
  return B.L;
}
/* 24-4: Behind the Falls. A cave behind the water, dim, lit by amber and by the daylight that comes through the falls.
   Stalactites that shiver and drop; a creeper to swing over the underground river; the spray behind the falls,
   rising in bubbles to a high road over a flooded gallery where piranhas patrol (fall in, and swim to a gap to leap
   back up); bone scales over the river; a chimney up into the light with a geyser in it; and a tar wall to kick up, out into the open at the end. */
function w24l4(){
  const B=LevelBuilder(254,'fossil');
  B.room(0,225).room(230,253,0,15,true);
  B.fill(0,12,193,15,GROUND).clear(140,12,160,15);
  B.ground(0,36).ground(50,55).ground(56,90).ground(91,104).ground(116,117).ground(130,177).ground(178,205,9).ground(206,225);
  B.sign(4,'Behind the falls. Mind the roof!').coins(8,3,3).row(11,5,'?M?').enemy('bones',16);
  B.sign(19,'Stalactites shiver, then drop. Tease them down, or run under.');
  B.enemy('fossilStal',23,11).enemy('fossilStal',26,11).enemy('fossilStal',29,11).coins(22,3,9);
  /* a creeper over the underground river */
  B.vine(43,11,8,0.9,1.7).enemy('fossilPiranha',40,2,{rise:3}).enemy('fossilPiranha',46,2,{rise:3,phase:0.9});
  /* the spray behind the falls rises in bubbles to the high road; under it, a flooded gallery */
  B.sign(50,'Ride the bubbles up to the high road.');
  B.bubbles(52,2,9,1.7).water(56,2,90,5).fill(56,7,90,7,GROUND).clear(66,7,67,7).clear(79,7,80,7);
  B.enemy('fossilShoal',62,3,{rx:4}).enemy('fossilShoal',73,3,{rx:4,sp:1}).enemy('fossilShoal',85,3,{rx:3}).coins(68,2,10);
  B.enemy('bones',61,8).enemy('fossilStal',71,11).enemy('fossilStal',75,11).drop(73,8).enemy('bones',86,8).coins(58,8,3).coins(82,8,3);
  B.checkpoint(96).row(100,5,'?M?');
  /* bone scales over the river: the pan stood on sinks, the other rises */
  B.sign(103,'Bone scales! Jump from the sinking pan to the rising one.');
  B.scales(106,5,111,5,3,3).scales(119,5,124,5,3,3).enemy('fossilPiranha',114,2,{rise:4}).enemy('fossilPiranha',127.5,2,{rise:4,phase:0.7});
  /* for Tumble: a cracked door into a cache of coins */
  B.fill(133,2,137,4,HARD).clear(134,2,136,3).cracked(133,2,133,3).coinBox(134,2,136,3);
  /* the chimney into the light: a geyser to a ledge with the second drop, and a pipe */
  B.geyser(146,2,9,4.5).coinCol(146,4,6).row(150,12,'========').drop(151,13).warp(155,1,'b',false,13).enemy('fossilRaptor',138);
  /* for Blorp: a lone post up the chimney */
  B.row(141,5,'?H?').fill(142,6,142,13,HARD).coins(142,14,1);
  B.warp(163,2,'c',true).enemy('fossilAmmo',168,5,{leash:2}).row(167,4,'HHH').coins(167,2,3);
  /* a tar wall and a shelf, to kick up between */
  B.sign(172,'Tar holds you while you kick your way up.').sticky(174,3,174,8).fill(174,2,174,2,HARD);
  B.coinCol(176,4,4).enemy('fossilStal',186,11).enemy('fossilStal',192,11).enemy('bones',198,9).row(190,9,'I');
  B.goal(209);
  /* an amber pocket off the pipe: a geyser, a shelf, the third drop */
  w24Hut(B,230,253,16);
  B.warp(232,2,'b',true).coinBox(235,3,237,4).geyser(241,2,6,4).coinCol(241,4,4).row(243,9,'====').drop(245,10).row(237,7,'L').warp(250,2,'c');
  return B.L;
}
/* 24-5: The Great Skeleton. Sunset, and the climb up the bones of the biggest giant of all, from the river to the top
   of its skull. Slabs that drop away over the river; then geysers in step up the shins; ribs that crumble, zigzagging up
   to the hips (the checkpoint); a creeper swung from the hips out to a ledge on the canyon wall, and spine bones up
   from it to the shoulders; the neck, with raptors on it; and the flag on the skull. A fall lands on the bones below.
   A pipe on the hips goes down to a hollow bone with the third drop in it. */
function w24l5(){
  const B=LevelBuilder(128,'fossil',60);
  B.set('rim',50).room(0,99,0,59).room(104,127,0,15,true);
  B.ground(0,19).ground(35,99).fill(96,2,99,59,GROUND).fill(100,16,127,59,GROUND);
  /* the river at the giant's feet: slabs that drop a moment after they are stood on */
  B.coins(6,3,3).row(9,5,'?M?').enemy('bones',15);
  B.sign(17,'These slabs drop a moment after you land. Do not hang about!');
  B.fall(21,4,3).fall(26,5,3).fall(31,4,3).enemy('fossilPiranha',24.5,2,{rise:4}).enemy('fossilPiranha',29.5,2,{rise:4.5,phase:0.8}).coins(21,11,13);
  B.enemy('fossilTrike',40);
  /* the spine, from the hips to the neck */
  B.fill(46,6,47,44,HARD);
  /* the shins: two geysers in step, up onto the first ribs */
  B.sign(50,'Climb the great skeleton! Start with the geysers.');
  B.geyser(52,2,5,4,0).row(55,7,'====').geyser(58,8,5,4,3).row(61,13,'=====').coinCol(52,4,3).coinCol(58,10,3).drop(63,15);
  /* for Pogo: a ledge too high to jump to */
  B.row(89,9,'==').coins(89,10,2).enemy('fossilRaptor',80);
  /* ribs that crumble, zigzagging up to the hips */
  B.row(68,16,'KKK').row(73,19,'KKK').row(78,22,'KKK').coins(68,18,3).coins(73,21,3);
  B.fill(48,25,75,25,HARD).checkpoint(56,26).row(62,29,'?M?').enemy('fossilRaptor',66,26).row(59,30,'I');
  B.warp(70,2,'s',false,26).warp(50,2,'t',true,26);
  /* the creeper from the hips to a ledge on the canyon wall, and spine bones up to the shoulders */
  B.sign(73,'Swing out on the creeper to the ledge on the wall.',26);
  B.vine(79,35,8,0.9,1.7).fill(88,29,95,29,HARD).row(89,32,'====').row(84,35,'====').coins(90,31,4).enemy('swoop',93,42,{span:10});
  B.fill(62,37,82,37,HARD).enemy('fossilRaptor',70,38).row(66,41,'?B?');
  /* the neck, with an ammonite creeping round a bone */
  B.row(56,40,'====').row(50,43,'====').row(55,46,'===').row(63,43,'H').enemy('fossilAmmo',63,44);
  /* the skull, the flag, and a spring up to a ledge over it with the second drop */
  B.fill(48,49,95,49,HARD).row(54,49,'=====').spring(62,50).row(52,56,'====').drop(53,57).coins(57,52,3);
  B.enemy('swoop',70,55,{span:9}).goal(74,50);
  /* the hollow bone */
  w24Hut(B,104,127,16);
  B.warp(106,2,'s',true).coinBox(109,3,111,4).geyser(115,2,6,4).coinCol(115,4,4).row(117,9,'====').drop(119,10).row(111,7,'L').warp(124,2,'t');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the great skeleton: a giant on two legs, tail out behind, jaws open to the east */
function w24mpRex(){ const w=w24Bone, d=w24BoneD, l=w24BoneL, b=[
  [-11,0,-8,22,1,16,'#c9603a'],[-9.5,1,-6.5,19,0.8,13,'#e08a4a'],
  [-3.4,1.8,-2.6,1.6,7,1.6,w],[-0.6,1.8,1.2,1.6,7,1.6,w],[-3.8,1.8,-3,3.6,1,2.4,d],[-1,1.8,0.8,3.6,1,2.4,d],
  [-4.4,8.6,-2,5.4,2.4,4.2,w],[-7.6,9.4,-0.8,3.4,1.6,1.6,w],[-10.4,8.2,-0.7,3,1.4,1.4,d],[-12.4,6.8,-0.6,2.4,1.2,1.2,d],
  [0.8,10,-1,3,1.8,2,w],[3.4,11.2,-1,3,1.8,2,w],[5.8,12.6,-0.9,2.6,1.8,1.8,w],[7.4,14,-0.8,1.8,3.2,1.6,w],
  [6.6,16.8,-2,6.4,4.2,4,w],[12.6,16.6,-1.6,3.2,2.8,3.2,l],[7.8,15.4,-1.6,7,1,3.2,d],
  [8.4,18.6,2,1.7,1.7,0.2,INK],[14.2,18,1.6,0.8,0.8,0.2,INK],[10.2,16,1.5,0.6,0.9,0.3,l],[11.6,16,1.5,0.6,0.9,0.3,l],[13,16,1.5,0.6,0.9,0.3,l],
  [5.4,9.6,1.1,0.8,2.4,0.8,d],[6,9,1.1,1.4,0.7,0.8,d]];
  for(const x of [0.6,2.6,4.6]) b.push([x,6,-2.7,0.9,4.6,0.8,l],[x,6,1.9,0.9,4.6,0.8,l],[x,5.4,-2.7,0.9,0.8,5.4,l]);
  return b; }
defWorld({n:24,name:'Fossil Falls',theme:'fossil',levels:[w24l1,w24l2,w24l3,w24l4,w24l5],
  map:{
    /* red rock on the mesas, ochre sand below, paler by the river */
    ground:(h,p)=>[h>=7?(p<0.3?['#e07a48','#d87040']:['#d0643c','#c85c36']):h<=2?['#d6bc7c','#ccb272']:p<0.3?['#f0c078','#e8b66e']:['#e8b062','#dfa658'],['#b85436','#a84a30']],
    pond:['#4fc4e0','#2a9fd0','#1f70b8'],
    scatter(M,c){ const r=c.r;
      if(r<0.07&&c.clear(1.8)) M.put(M.flora,w24dCycad(c.R),c.x,c.y,c.z,0.5+c.r2*0.15,0.2);
      else if(r<0.13) M.put(M.flora,w24dFern(c.R),c.x,c.y,c.z,0.8,0.8);
      else if(r<0.18) M.put(M.land,dBones(),c.x,c.y,c.z,0.9);
      else if(r<0.21) M.put(M.land,w24dSkull(),c.x,c.y,c.z,0.4);
      else if(r<0.27&&c.clear(1.2)) M.put(M.land,w24dSpire(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.3){ M.put(M.land,w24dAmber(),c.x,c.y,c.z,0.7); M.glow.push([c.x-0.06,c.y+0.09,c.z+0.13,0.12,0.14,0.02,'#ffe08a']); }
      else if(r<0.36) M.put(M.land,dRock(pick(c.R,['#c9603a','#e08a4a'])),c.x,c.y,c.z,0.8);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffe0a0',size:0.04,span:0.8,rate:0.2+c.r2*0.2}); },
    /* the great skeleton on its slab of mesa, with amber in its eye */
    landmark(M,x,y,z){ M.put(M.land,w24mpRex(),x-0.15,y,z,0.9); M.glow.push([x+0.8,y+2.1,z+0.23,0.19,0.19,0.04,'#ffb02e']); M.lamp(x+0.6,y+1.6,z+1.2,0xffb02e,1.2,6); }
  }});
