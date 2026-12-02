/* ================= World 11: Jellybean Jungle ================= */
/* The second game's candy-bright jungle on a river, back at the gate of the Wildwood: trees in tiers with jellybeans
   for fruit, creepers hanging everywhere, ruins of a temple going green with moss, waterfalls off the far cliffs, and
   somewhere in it all, drums. It is the world of the rope: strings of creepers over the river, short ones that swing
   fast and long ones that swing slow; and of the flower cannons, launch pods that throw the hero from bank to bank and
   up the falls. The ruins crumble underfoot, and one long climb goes up the temple's face. Nutmeg has just been freed
   and has acorns to lob, and there is plenty here to lob them at. The pits hold river water, so a fall can be swum
   out of, but Snippers leap there. Monsters: Prickles, Boings, Snippys and Ribbits, Swoops as parrots, Copycats as
   mimicking monkeys; and of its own, the Beanbeak, a toucan that drops jellybeans on whoever walks under it, and the
   Swingabout, a monkey who swings on his own creeper across the way. The light goes from a clear morning through a
   white noon and a golden afternoon to a misty green dawn among fireflies, and the drums sound at dusk, where Big
   Bongo keeps his court. */

/* ---------- the tune ---------- */
/* @song */
/* D major, all bounce: the second game's jungle tune, its xylophone lead (a triangle with a sine two octaves up) kept
   note for note, now over a marimba arpeggio, off-beat stabs, an octave-hopping bass, a low wooden flute that answers
   in the middle section, and congas, shaker and claps. */
SONGS.jungle=(()=>{
  const h='D5 . F#5 . A5 . F#5 A5  D6 . A5 . F#5 - . .  G5 . B5 . D6 . B5 D6  E6 . D6 . B5 - . . ';
  const a=h+'A5 A5 . F#5 . D5 F#5 A5  D6 - . A5 - . F#5 .  E5 . A5 . C#6 . A5 C#6  E6 . C#6 A5 E5 - . . ';
  const a2=h+'A5 A5 . F#5 . D5 F#5 A5  G5 . E5 . C#5 . E5 G5  F#5 . A5 . D6 - . .  D6 D6 . A5 . F#5 D5 . ';
  const b='B5 - . F#5 B5 - D6 .  C#6 . B5 . F#5 - . .  B5 - . G5 B5 - D6 .  E6 . D6 . B5 - . .  G5 - . E5 G5 - B5 .  A5 . G5 . E5 - G5 .  A5 . C#6 . E6 . C#6 .  G6 . E6 . C#6 A5 G5 E5 ';
  const lead=a+a2+b+a2;
  /* the flute rests through the A sections and sings long notes under the B section */
  const rest='. . . . . . . .  '.repeat(8);
  const fl='B4 - - - - - D5 -  C#5 - - - - - . .  B4 - - - - - G4 -  E5 - - - D5 - . .  G4 - - - - - B4 -  A4 - - - - - . .  C#5 - - - E5 - - -  E5 - - - C#5 - . .  ';
  const ch='D D G G D D A A  D D G G D A D D  Bm Bm G G Em Em A A7  D D G G D A D D';
  const bar='kr . c cr s . b r ', bar2='kr . c cr s r bp r ', fill='kr . c c s b b b ';
  const eight=()=>(bar+bar2).repeat(3)+bar+fill;
  return song({key:'D major',bpm:144,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.12,h:4,g:0.6,e:1,r:0.2,pan:-0.05},lead],
    [{w:'sine',v:0.05,h:3,g:0.5,e:1,r:0.3,pan:0.35},musArp(ch,8,'1 5 8 5 3^ 5 8 5','D4')],
    [{w:'square',v:0.02,det:8,g:0.35,lp:[3,1.4],pan:-0.3},musArp(ch,8,'. 5 . 3^ . 5 . 3^','G3')],
    [{w:'triangle',v:0.25,g:0.6},musArp(ch,8,'1 . 8 1 . 8 5 .','E2')],
    [{w:'sine',v:0.06,vib:12,a:0.05,s:0.7,g:0.95,e:1,r:0.5,pan:0.2},rest+rest+fl+rest],
    [{dr:1,v:0.9},eight()+eight()+eight()+eight()]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w11Beans=['#ff4fa0','#ff9a2e','#ffe14d','#3fd0e6','#a35ce0','#5fdc5a'];
const w11Greens=['#1f9a52','#25a85a','#1a8c4a'];
const w11Stone=['#93a08c','#66735f','#b4c0a6','#3fae55'];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a jungle tree: a buttressed trunk, a canopy in tiers, creepers hanging from it and now and then a jellybean or two */
function w11dTree(R){ const b=[], tk='#8f5b34', td='#6f4326', n=17+((R()*11)|0), g=pick(R,w11Greens), gl=shade(g,1.22), gd=shade(g,0.82), w=19+R()*8;
  b.push([-1.6,0,-1.6,3.2,n+2,3.2,tk],[-2.8,0,-1,1.4,3.4,2,td],[1.4,0,-1,1.4,2.6,2,td],[-0.7,0,1.4,1.4,2,1.2,td],[-1.7,n*0.5,-1.7,3.4,1,3.4,td],[0.2,n*0.3,1.6,1,1.6,0.2,td]);
  b.push([-w/2,n,-7,w,5,14,gd],[-w/2-3,n+4,-8,w+6,6,16,g],[-w/2+1,n+10,-7,w-2,5,14,g],[-w/2+5,n+15,-5,w-10,4,10,gl]);
  b.push([-w/2+1,n+6,8,4,2.4,0.4,gl],[w/2-6,n+5,8,3,2,0.4,gl],[-2,n+12,7,5,2,0.4,gl],[-w/2+2,n+1.5,7,3,1.6,0.4,g]);
  const nv=2+((R()*3)|0); for(let i=0;i<nv;i++){ const vx=-w/2+1+R()*(w-2), len=4+R()*8; b.push([vx,n-len,6+R(),0.7,len,0.7,'#177a3c']); if(R()<0.6) b.push([vx-0.5,n-len-0.2,6.2,1.7,1.2,1.1,gl]); }
  const nf=(R()*4)|0; for(let i=0;i<nf;i++){ const fx=-w/2+2+R()*(w-4), c=pick(R,w11Beans); b.push([fx,n-2.6,5.5+R()*1.5,1.6,2.6,1.6,c],[fx+0.2,n-1.2,7.3,0.5,0.8,0.2,WHITE]); }
  return b; }
function w11dFern(c){ const d=shade(c,0.82), b=[[-0.5,0,-0.5,1,5.5,1,c],[-0.5,5.5,-0.5,1,1,1,shade(c,1.2)],[-0.6,0,-1.8,1.2,3.6,1,d],[-0.6,0,1,1.2,2.8,1,d]];
  for(const s of [-1,1]) for(let k=0;k<4;k++) b.push([s>0?0.5+k*1.3:-k*1.3-2.1,1.4+k*1.3-(k===3?1.7:0),-0.5,1.6,1.3,1,k%2?c:d]);
  return b; }
function w11dLeaf(c){ const l=shade(c,1.2), d=shade(c,0.8); return [[-0.4,0,-0.4,0.8,7,0.8,d],[-5,6,-0.6,5,5,1,c],[-6,7.5,-0.6,1,2.4,1,c],[-3,8,0.4,0.6,2.6,0.2,l],[0.4,4.4,-0.3,4.6,4.4,1,c],[5,5.6,-0.3,1,2.2,1,c],[2.4,6,0.7,0.6,2.2,0.2,l],[-0.3,0,0.8,0.7,4,0.7,d],[-2.6,3.4,0.8,3,2.6,0.9,l]]; }
function w11dBush(R){ const g=pick(R,w11Greens), l=shade(g,1.2), b=[[-4,0,-3,8,4,6,g],[-2.6,4,-2.2,5.2,2,4.4,l],[-5.4,0,-1.6,1.6,2.4,3.4,shade(g,0.85)],[3.8,0,-1.8,1.8,2.8,3.4,shade(g,0.85)]];
  for(const q of [[-3.6,2.2],[-0.8,4.6],[1.8,2.6],[3,0.8],[-1.6,0.8]]) if(R()<0.75){ const c=pick(R,w11Beans); b.push([q[0],q[1],3,1.8,1.3,0.9,c],[q[0]+0.2,q[1]+0.8,3.9,0.6,0.3,0.12,WHITE]); }
  return b; }
/* one fat jellybean hanging from a bent stalk */
function w11dBeanStalk(c){ const g='#2a9c50'; return [[-0.5,0,-0.5,1,9,1,g],[-0.5,9,-0.5,3.4,1,1,g],[2.2,7.6,-0.5,0.7,1.4,1,g],[1,2.6,-1.4,3,5,2.8,c],[1.4,1.9,-1,2.2,0.7,2,c],[1.4,7.6,-1,2.2,0.5,2,c],[1.4,5.6,1.4,0.7,1.4,0.15,WHITE],[-2.2,3,-0.3,1.8,1,0.7,g],[-2.6,5.5,-0.3,2.2,1,0.7,shade(g,1.2)]]; }
function w11dShroom(c){ const s='#fff0d6', l=shade(c,1.15); return [[-0.8,0,-0.8,1.6,3.4,1.6,s],[-3,3.4,-3,6,1.6,6,c],[-2.2,5,-2.2,4.4,1.2,4.4,c],[-1.2,6.2,-1.2,2.4,0.6,2.4,l],[-2.2,3.9,3,1.2,0.9,0.12,WHITE],[0.8,4.1,3,1,0.8,0.12,WHITE],[-0.6,5.4,2.2,0.9,0.6,0.12,WHITE],[2.6,0,0.4,1,1.8,1,s],[1.8,1.8,-0.4,2.6,1.2,2.6,c],[2.5,3,0.3,1.2,0.5,1.2,l]]; }
/* mossy stone: a totem of stacked faces, a big idol's head, and a broken column with one of its drums beside it */
function w11dTotem(R){ const s=w11Stone[0], d=w11Stone[1], l=w11Stone[2], m=w11Stone[3], b=[[-3,0,-2.4,6,1,4.8,d]], n=2+((R()*2)|0); let y=1;
  for(let k=0;k<n;k++){ const h=4.6; b.push([-2.6,y,-2,5.2,h,4,k%2?l:s],[-2.9,y+h-1.3,-2.2,5.8,0.9,4.4,d],
      ...eye(-2,y+1.9,2,1.6,1.4,0.8,0.8,0.5,0.2),...eye(0.4,y+1.9,2,1.6,1.4,0.8,0.8,0.3,0.2),[-1.4,y+0.5,2,2.8,0.8,0.2,INK],[-1,y+0.5,2.2,0.6,0.5,0.1,WHITE],[0.4,y+0.5,2.2,0.6,0.5,0.1,WHITE]);
    if(k===n-1) b.push([-4.6,y+1.2,-0.8,2,1.6,1.6,l],[2.6,y+1.2,-0.8,2,1.6,1.6,l]);
    y+=h; }
  b.push([-2.8,y,-2.2,5.6,0.7,4.4,m],[-1.5,y+0.7,-1.2,2.4,0.6,2,shade(m,1.15)],[-2.8,y-2,2,1,2,0.3,m],[1.6,3,2,1.2,1.4,0.3,m]);
  return b; }
function w11dIdol(){ const s=w11Stone[0], d=w11Stone[1], l=w11Stone[2], m=w11Stone[3]; return [[-4,0,-3,8,9,6,s],[-4.4,0,-3.4,8.8,1.2,6.8,d],[-3.4,9,-2.6,6.8,1.2,5.2,l],[-4.3,6,-3.2,8.6,1,6.5,d],
  [-3,4,3,2.2,1.6,0.3,INK],[0.8,4,3,2.2,1.6,0.3,INK],[-0.7,2.6,3,1.4,2.6,0.8,l],[-2,1.3,3,4,0.8,0.3,INK],[-1.5,1.3,3.3,0.8,0.5,0.1,WHITE],[0.7,1.3,3.3,0.8,0.5,0.1,WHITE],
  [-5,3,-1,1,3,2,l],[4,3,-1,1,3,2,l],[-4.2,10.2,-2.8,5,0.6,5,m],[-4.2,7,3,1.4,3.2,0.3,m],[2,10.2,-1,1.6,0.5,2,shade(m,1.15)]]; }
function w11dColumn(R){ const s='#a3ad98', d='#727d6a', l='#c2ccb4', h=6+((R()*9)|0), b=[[-2.4,0,-2.4,4.8,1.4,4.8,d],[-1.6,1.4,-1.6,3.2,h,3.2,s],[-1.6,1.4,1.6,0.6,h,0.12,l],[0.9,1.4,1.6,0.5,h,0.12,d],[-1.9,1.4+h*0.5,-1.9,3.8,0.8,3.8,d]];
  if(h>10) b.push([-2.2,1.4+h,-2.2,4.4,1.2,4.4,l],[-2.6,2.6+h,-2.6,5.2,0.8,5.2,s]); else b.push([-1.6,1.4+h,-1.6,1.6,1,3.2,s],[0.2,1.4+h,-1.6,1,0.5,2,l]);
  b.push([3.4,0,-0.5,3,2.6,2.8,s],[3.4,0,2.3,3,2.6,0.12,d],[-1.6,h*0.3,1.7,1.6,1.4,0.3,w11Stone[3]]);
  return b; }
function w11dLantern(){ const g='#2a9c50'; return [[-0.4,0,-0.4,0.8,6.5,0.8,g],[-0.4,6.5,-0.4,2.4,0.8,0.8,g],[1.6,5.2,-0.4,0.6,1.4,0.8,g],[-2,2,-0.3,1.8,0.9,0.7,g],[0.3,3.6,-0.3,1.8,0.9,0.7,shade(g,1.2)]]; }
/* a pair of temple drums on a stand, for the court of Big Bongo and the ruins round it */
function w11dDrums(){ const r='#d9432a', y='#ffc928', k='#fff2c2', w='#8a5a2b'; return [[-4.6,0,-1.6,1,3,1,w],[3.6,0,-1.6,1,3,1,w],[-5,0,1,1,3,1,w],[4,0,1,1,3,1,w],
  [-5,3,-2.4,5,4,5,r],[-5.2,3.4,-2.6,5.4,0.6,5.4,y],[-5.2,6.2,-2.6,5.4,0.6,5.4,y],[-4.6,7,-2,4.2,0.3,4.2,k],
  [0.6,3,-2,4,3,4,'#ff9a2e'],[0.4,3.3,-2.2,4.4,0.5,4.4,y],[0.4,5.4,-2.2,4.4,0.5,4.4,y],[1,6,-1.6,3.2,0.3,3.2,k],[-2.8,4.6,2.62,1,1.4,0.1,k],[2,4.2,2.02,1,1.2,0.1,k]]; }
/* far scenery, in tiles: a hill whose shoulders bulge with treetops; a cliff with a waterfall; a clump of trees on an islet */
function w11Hill(list,cx,top,z,w,col,R){ const l=shade(col,1.1), d=shade(col,0.9), steps=4+((R()*3)|0); let ww=w*0.3, y=top;
  for(let k=0;k<steps;k++){ const hh=1.4+R()*1.2; list.push([cx-ww/2,y-hh,z-2.5,ww,hh,5,k%2?col:l]);
    for(const s of [-1,1]) if(R()<0.8){ const bw=2+R()*3; list.push([cx+s*ww/2-bw/2,y-hh*0.5,z-2,bw,1+R()*1.4,4.2,R()<0.5?l:d]); }
    if(k===0) list.push([cx-ww*0.2+R()*ww*0.2,y,z-1.5,ww*0.35,0.8+R(),3,l]);
    y-=hh; ww+=w*0.7/steps; }
  list.push([cx-ww/2,y-36,z-2.5,ww,36,5,col]); }
function w11Falls(S,R,x,z,h,wy){ const s='#7f9684', sl='#96ad98', sd='#667c6c', g='#3fae62', far=S.far, gw=S.glowFar;
  far.push([x-13,0,z-4,26,h*0.8,8,s],[x-9,0,z-5,18,h,9,sl],[x-16,0,z-3,8,h*0.55,6,sd],[x+9,0,z-3,9,h*0.62,6,sd]);
  far.push([x-9.5,h,z-5.5,19,0.9,10,g],[x-13.5,h*0.8,z-4.5,5,0.8,9,g],[x+9,h*0.8,z-4.5,4.5,0.7,9,g],[x-16.5,h*0.55,z-3.5,4,0.7,7,shade(g,0.9)],[x+13,h*0.62,z-3.5,5.5,0.7,7,shade(g,0.9)]);
  for(let k=0;k<5;k++){ const tx=x-8+R()*16; if(Math.abs(tx-x)<3.5) continue; far.push([tx-1.5,h+0.9,z-3,3+R()*2,1.5+R()*1.5,4,pick(R,['#2c9a5a','#37ab66'])]); }
  gw.push([x-2.2,wy,z+4.05,4.4,h+0.9-wy,0.3,'#dff8ff'],[x-2.2,h+0.6,z-1,4.4,0.35,5.3,'#dff8ff']);
  for(let k=0;k<4;k++) gw.push([x-1.9+k*1.05+R()*0.3,wy,z+4.3,0.35,h+0.6-wy,0.12,'#a8e6f5']);
  for(let k=0;k<7;k++) gw.push([x-4+R()*7,wy,z+4.2+R()*2.5,1.2+R()*1.6,0.5+R()*0.9,1,WHITE]);
  S.soft.push([x-5,wy+0.4,z+5,10,2.2,2,'#f2fffb'],[x-3.5,wy+2.2,z+5.5,7,1.4,1.5,'#f2fffb']);
  for(let k=0;k<6;k++){ const m=new T.Mesh(geo('w11fleck',()=>[[-0.3,0,0,0.6,1.6,0.1,WHITE]],1),MAT.glow), ph=R(), v=5+R()*3; m.position.set(x-1.7+R()*3.4,h,z+4.5); world.add(m);
    critters.push({tick(dt,time){ const u=(time*v/(h-wy)+ph)%1; m.position.y=h-u*(h-wy); }}); }
}
function w11Clump(far,x,z,R,wy){ far.push([x-3,0,z-2,6,wy+0.4,4,'#4fbf5a'],[x-2,wy+0.4,z-1.4,2.2,0.5,2.4,'#62d84e']);
  if(R()<0.22){ const h=3+R()*4; far.push([x-0.6,wy,z-0.6,1.2,h,1.2,'#a3ad98'],[x-0.8,wy+h,z-0.8,1.6,0.4,1.6,'#c2ccb4'],[x+1.4,wy,z-0.5,1.1,h*0.5,1.1,'#93a08c'],[x-0.6,wy+h*0.6,z+0.6,0.7,0.6,0.08,'#3fae55']); return; }
  const n=1+((R()*3)|0); for(let i=0;i<n;i++){ const tx=x-2+R()*4, h=3.5+R()*5, g=pick(R,w11Greens), cw=4+R()*2.5;
    far.push([tx-0.35,wy,z-0.35,0.7,h,0.7,'#7a4d2c'],[tx-cw/2,wy+h,z-1.8,cw,1.9,3.6,g],[tx-cw/2+0.7,wy+h+1.9,z-1.3,cw-1.4,1.4,2.6,shade(g,1.15)],[tx-cw/2-0.5,wy+h+0.5,z-1.2,0.6,1,2.4,shade(g,0.85)]); } }
/* a parrot or a butterfly crossing the far view: a body and two wings that flap */
function w11Flyer(key,body,wl,wr,scale){ const g=new T.Group(), l=new T.Mesh(geo(key+'L',()=>wl),MAT.soft), r=new T.Mesh(geo(key+'R',()=>wr),MAT.soft); g.add(new T.Mesh(geo(key,()=>body),MAT.soft),l,r); g.scale.setScalar(scale||1); g.userData={l,r}; world.add(g); return g; }

/* ---------- the skins: the shared monsters dressed for the jungle ---------- */
/* a scarlet parrot on a Swoop's rules, with blue and gold wings */
function w11Parrot(){ return mSwoop('#ff3b4a','#c22036','#ffe9a0').concat([[-0.5,0.6,-7.6,1,0.6,3.6,'#3a7bff'],[-0.5,0.4,-9,1,0.5,2,'#ffe14d'],[-1.2,3.2,2.6,2.4,1.4,2.2,'#fff2c2']]); }
function w11ParrotWing(sx){ return mSwoopWing(sx,'#3a7bff','#ffe14d'); }
/* a monkey on a Copycat's rules: brown fur, a pale face, round ears and a curly tail */
function w11Monkey(){ const c='#8a5a2b', d='#5e3a18', l='#f2d29a'; return [[-2.6,1.6,-2.4,5.2,4,4.8,c],[-2.8,5.4,-2.4,5.6,3.6,4.8,c],[-2,5.6,2.4,4,2.8,0.4,l],[-1.2,5,2.4,2.4,1.2,0.6,l],
  ...eye(-1.9,6.6,2.8,1.6,1.7,0.8,1,0.5,0.4),...eye(0.3,6.6,2.8,1.6,1.7,0.8,1,0.3,0.4),[-0.8,5.4,3.05,1.6,0.35,0.15,INK],[-4.2,6.4,-0.6,1.6,1.8,1.2,c],[-3.9,6.7,0.6,1,1.2,0.2,l],[2.6,6.4,-0.6,1.6,1.8,1.2,c],[2.9,6.7,0.6,1,1.2,0.2,l],
  [-1.6,2,2.4,3.2,2.6,0.3,l],[-2.2,0,-0.8,1.6,1.8,2,d],[0.6,0,-0.8,1.6,1.8,2,d],[-3.8,2.4,-0.6,1.2,3,1.2,c],[2.6,2.4,-0.6,1.2,3,1.2,c],
  [-0.5,2,-3.6,1,1,1.4,c],[-0.5,2.6,-4.8,1,3,1,c],[-0.5,5.2,-4.4,1,1,1.6,c],[-0.5,4.8,-3.2,1,0.8,0.8,c]]; }
/* a coconut, for whatever rolls out of a hatch */
function w11Coconut(){ const c='#7a4a24', d='#5a3416', l='#a86a34'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.4,-3.4,-3.6,6.8,6.8,0.6,d],[-2.4,2.4,-2.4,4.8,1.6,4.8,l],
  [-1.6,-0.4,3.5,1.1,1.3,0.15,INK],[0.5,-0.4,3.5,1.1,1.3,0.15,INK],[-0.7,-2,3.5,1.4,0.9,0.15,INK],[-2.8,1.2,3.4,1.2,0.4,0.15,l],[1.6,1.2,3.4,1.2,0.4,0.15,l]]; }
/* a butterfly, for whatever flies in a flock: wings of the flock's colour spread flat to land on */
function w11Butterfly(c){ const l=shade(c,1.25), d=shade(c,0.75); return [[-0.6,-0.4,-1.6,1.2,1,3.6,INK],[-0.5,0.6,1.4,1,1,1,INK],[-0.9,1.2,2,0.3,1.4,0.3,INK],[0.6,1.2,2,0.3,1.4,0.3,INK],
  [-5,0,-1.6,4.4,0.5,3.8,c],[0.6,0,-1.6,4.4,0.5,3.8,c],[-4.2,0,-3.8,3.4,0.5,2.4,d],[0.8,0,-3.8,3.4,0.5,2.4,d],[-3.6,0.5,-0.6,1.6,0.15,1.6,WHITE],[2,0.5,-0.6,1.6,0.15,1.6,WHITE],[-4.4,0.5,1.4,1.2,0.15,1.2,l],[3.2,0.5,1.4,1.2,0.15,1.2,l]]; }

/* ---------- the world's own creatures ---------- */
/* a jellybean, whatever it falls from */
function w11mBean(c){ const l=shade(c,1.25), d=shade(c,0.8); return [[-1.6,-1.2,-1.4,3.2,2.4,2.8,c],[-2,-0.6,-1.2,4,1.6,2.4,c],[-1.2,1.1,-1,2.2,0.4,2,d],[-1,-0.4,1.4,0.9,0.8,0.15,WHITE],[-1.4,-1.5,-1,2.6,0.4,2,l]]; }
/* The Beanbeak: a toucan who flies a beat high over the path with a jellybean in his great beak. When the hero comes
   under him he squawks, opens wide and lets it fall; then he goes off for another. A stomp knocks him out of the air.
   Head toward +z. */
function w11mToucan(c){ const k='#1c1a26', w='#fff4d8', o='#ff9a2e', y='#ffe14d'; return [[-2,0,-2.6,4,4,5.2,k],[-1.6,3.4,-1.8,3.2,3,3.6,k],[-1.7,2.4,1.8,3.4,2.6,0.6,w],
  ...eye(-1.8,4.6,1.2,1.2,1.2,0.6,0.6,0.3,0.3),...eye(0.6,4.6,1.2,1.2,1.2,0.6,0.6,0.3,0.3),[-1.8,4.4,1.1,1.3,1.4,0.1,'#5fdc5a'],[0.5,4.4,1.1,1.3,1.4,0.1,'#5fdc5a'],
  [-1.1,3.6,1.8,2.2,1.6,4.6,o],[-1,3.6,6.4,2,1.2,1,y],[-1.1,4.9,1.8,2.2,0.4,4.8,y],[-0.9,3.4,5.6,1.8,0.6,1.4,'#ff4f4f'],
  [-1.2,-1.4,-4.6,2.4,1.4,2.4,k],[-0.9,-0.8,-6,1.8,0.8,1.4,'#c22036'],[-1.4,-0.6,-0.6,0.8,0.8,1,o],[0.6,-0.6,-0.6,0.8,0.8,1,o],[-1.2,0.2,1.9,2.4,0.8,0.3,c]]; }
function w11mToucanWing(sx){ const k='#24222e'; return sx>0?[[0,-0.4,-2,3.6,0.8,3.8,k],[3.6,-0.3,-1.6,2,0.6,3,k],[5.6,-0.2,-1,1.2,0.5,1.8,'#ff4fa0']]:[[-3.6,-0.4,-2,3.6,0.8,3.8,k],[-5.6,-0.3,-1.6,2,0.6,3,k],[-6.8,-0.2,-1,1.2,0.5,1.8,'#ff4fa0']]; }
defEnemy('jungleToucan',{w:0.9,h:0.8,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx||4; e.vx=-1.7; e.st=0; e.stT=0; e.cool=0.6; e.ci=Math.floor(d.x*3)%w11Beans.length; e.full=true; },
  mesh(e){ const g=G1('w11toucan',()=>w11mToucan('#ffffff')), u=g.userData; u.wl=vmesh('w11toucanWL',()=>w11mToucanWing(-1)); u.wr=vmesh('w11toucanWR',()=>w11mToucanWing(1));
    u.wl.position.set(-2*S8,3*S8,-0.4*S8); u.wr.position.set(2*S8,3*S8,-0.4*S8); u.bean=vmesh('w11bean'+e.ci,()=>w11mBean(w11Beans[e.ci])); u.bean.position.set(0,4.3*S8,6.4*S8); u.bean.scale.setScalar(0.6); g.add(u.wl,u.wr,u.bean); return g; },
  tick(e,dt){ const p=player; e.cool-=dt; e.stT-=dt;
    if(e.st===1){ e.vx*=Math.max(0,1-dt*6); if(e.stT<=0){ e.st=0; e.full=false; e.cool=2.4;
        throwAt(e.x+e.vx*0.1,e.y-0.1,e.vx*0.3,-1,()=>w11mBean(w11Beans[e.ci]),'w11beanB'+e.ci,{g:15,r:0.34,col:w11Beans[e.ci]}); if(onScreen(e)){ soundAt(e.x); sfx.pop(); } } }
    else { if(!e.full&&e.cool<1.2) e.full=true;
      const s=e.vx<0?-1:1; e.vx=s*1.7; if((e.x<e.ox-e.rx&&s<0)||(e.x>e.ox+e.rx&&s>0)) e.vx=-e.vx;
      if(e.full&&e.cool<=0&&!p.dead&&Math.abs(p.x-e.x)<1.6&&p.y<e.y-0.8&&e.y-p.y<9){ e.st=1; e.stT=0.5; if(onScreen(e)){ soundAt(e.x); sfx.caw(); } } }
    e.x+=e.vx*dt; e.y=e.oy+Math.sin(e.t*2.2)*0.25; },
  anim(e,m,dt,time){ const u=m.userData, f=e.st===1?Math.sin(time*30)*0.4:Math.sin(time*11+e.ox)*0.7; u.wl.rotation.z=f; u.wr.rotation.z=-f; u.bean.visible=e.full;
    m.rotation.y=(e.vx<0?-1:1)*Math.PI/2; m.rotation.x=e.st===1?0.35:0; }});

/* The Swingabout: a monkey who hangs by one hand from his own creeper and swings across the way, hooting. His creeper
   cannot be grabbed, and he will knock over anyone he meets; time the dash under him or over him, or stomp him off it. */
function w11mSwinger(){ const c='#a0662e', d='#6e4218', l='#f2d29a', b=w11Monkey().map(q=>q.slice());
  for(const q of b) if(q[6]==='#8a5a2b') q[6]=c; else if(q[6]==='#5e3a18') q[6]=d;
  b.push([-3.6,8,-0.6,1.2,3.2,1.2,c],[-3.8,11,-0.8,1.6,1.2,1.6,l],[-1.6,8.6,-2.6,3.2,0.8,1,'#ff4fa0']); return b; }
function w11mCreeper(len){ const b=[], n=Math.max(1,Math.round(len*2)); for(let i=0;i<n;i++) b.push([-0.45,i*4,-0.45,0.9,4,0.9,i%2?'#1f7a3c':'#2f9c50']);
  for(let i=1;i<n;i+=3) b.push([0.4,i*4+1,-0.4,1.6,1,0.8,'#5fdc5a']); return b; }
defEnemy('jungleSwinger',{w:0.85,h:1.1,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.len=d.len||5; e.amp=d.amp||1; e.sp=d.sp||1.6; e.ph=d.phase||0; e.t=0; e.a=0; e.hoot=0; const a=e.amp*Math.sin(e.ph); e.x=e.ox+e.len*Math.sin(a); e.y=e.oy-e.len*Math.cos(a)-1.35; },
  mesh(e){ const g=new T.Group(), u=g.userData; u.body=vmesh('w11swinger',w11mSwinger); u.rope=vmesh('w11creeper'+e.len,()=>w11mCreeper(e.len)); u.rope.position.set(-0.37,1.35,0); g.add(u.body,u.rope); return g; },
  tick(e,dt){ const a=e.amp*Math.sin(e.t*e.sp+e.ph), was=e.a; e.a=a; e.x=e.ox+e.len*Math.sin(a); e.y=e.oy-e.len*Math.cos(a)-1.35;
    if(Math.abs(a)<0.08&&Math.abs(was)>=0.08&&onScreen(e)){ e.hoot-=1; if(e.hoot<=0){ e.hoot=2; soundAt(e.x); sfx.caw(); } } },
  anim(e,m,dt,time){ const u=m.userData; u.rope.rotation.z=e.a; u.rope.position.x=-0.37*Math.cos(e.a); u.body.rotation.z=e.a*0.6; u.body.rotation.y=Math.cos(e.t*e.sp+e.ph)>0?0.5:-0.5; }});

/* ---------- the boss ---------- */
/* Big Bongo, the drumming ape, three heroes tall in a band of jellybean pink. He knuckles up to the hero and then, by
   turns: beats his chest so that the trees shake and jellybeans fall where the rings show; leaps, and lands with a
   ripple along the ground to be jumped; or heaves a barrel overhead and bowls it along the floor (two, once he is
   cross). Then he roars, lowers his head and charges. He cannot stop, hits the wall, and sits there dizzy with stars
   round his head: stomp him then. Each stomp makes him quicker. */
function w11bBody(){ const c='#7a4a22', d='#4e2c10', l='#e8c58a', p='#ff4fa0'; return [[-4,0,-2.6,3.4,3,5.2,d],[0.6,0,-2.6,3.4,3,5.2,d],[-4.4,-0.2,-1,4,1,4.4,d],[0.4,-0.2,-1,4,1,4.4,d],
  [-5.2,2.6,-3.6,10.4,8.2,7.2,c],[-4.6,3,-3.6,9.2,7,7.6,c],[-3.6,3.2,3.6,7.2,5.8,0.5,l],[-2.8,8.4,3.9,2.4,1,0.3,shade(l,0.9)],[0.4,8.4,3.9,2.4,1,0.3,shade(l,0.9)],
  [-5,10.4,-3,10,1.2,6,c],[-4,10.8,-3,8,5.6,6.2,c],[-3,11,3.2,6,3.2,0.7,l],[-4.2,14,3,8.4,1,1,d],
  ...eye(-3,12.2,3.4,2.4,2,1.1,1.2,0.9,0.4),...eye(0.6,12.2,3.4,2.4,2,1.1,1.2,0.4,0.4),[-1,11.6,3.9,0.7,0.6,0.2,INK],[0.3,11.6,3.9,0.7,0.6,0.2,INK],[-2,10.9,3.9,4,0.6,0.2,INK],[-1.4,10.6,3.95,0.9,0.5,0.15,WHITE],[0.5,10.6,3.95,0.9,0.5,0.15,WHITE],
  [-5.6,12.2,-0.8,1.6,2.2,1.6,c],[-5.4,12.6,0.8,1,1.2,0.2,l],[4,12.2,-0.8,1.6,2.2,1.6,c],[4.4,12.6,0.8,1,1.2,0.2,l],
  [-4.1,15.4,-3.1,8.2,1,6.4,p],[-0.6,16.4,-0.6,1.2,1.2,1.2,'#ffe14d'],[-0.4,17.6,-0.4,0.8,2,0.8,'#3fd0e6'],[3.4,15.2,0.6,1,1.4,1,p],[3.6,14.4,0.8,0.8,0.9,0.8,'#ff9a2e'],
  [-3.6,3.2,4.1,1,1,0.2,'#ffe14d'],[2.6,3.2,4.1,1,1,0.2,'#ffe14d'],[-0.6,6.4,4.1,1.2,1.2,0.2,'#3fd0e6'],[-5.4,6.2,-3.8,10.8,0.8,0.4,shade(c,0.85)]]; }
/* an arm, hung from the shoulder: a long hairy arm and a big knuckly hand */
function w11bArm(){ const c='#7a4a22', d='#4e2c10'; return [[-1.6,-7.6,-1.8,3.2,8.4,3.6,c],[-1.9,-9.6,-2,3.8,2.4,4,d],[-1.6,-9.8,1.6,3.2,0.8,0.6,'#e8c58a'],[-1.8,-2.4,-2,3.6,1,4,shade(c,0.9)]]; }
/* the barrel he throws, and the jellybeans that fall when he drums */
function w11Barrel(){ const w='#b5793f', d='#7d4f24', h='#4a5468'; return [[-3,-3.4,-3.4,6,6.8,6.8,w],[-3.4,-3,-3,6.8,6,6,w],[-3.5,-3.5,-3.5,7,1,7,h],[-3.5,2.5,-3.5,7,1,7,h],[-3.2,-0.5,-3.6,6.4,1,7.2,d],[-2,-1.6,3.5,4,3.2,0.15,'#ff4fa0']]; }
defBoss('bongo','Big Bongo','Big Bongo sits down hard and drums a slow, sorry beat. Out of his great drum roll three rainbow drops.',{
  init(e,d){ bossInit(e,d); e.w=2.3; e.h=2.7; e.st='wait'; e.stT=1.4; e.spiky=true; e.dir=-1; e.n=0; e.f0=0; e.f1=0; e.f2=0; e.f3=0; e.fn=0; e.ringT=0; e.shots=0; e.beat=0; e.lift=0; },
  mesh(){ const g=new T.Group(), body=new T.Group(), s=1.75, k=S8*s, mk=(n,f)=>{ const m=vmesh(n,f); m.scale.setScalar(s); return m; };
    const torso=mk('w11bongo',w11bBody), aL=mk('w11bongoArm',w11bArm), aR=mk('w11bongoArm',w11bArm), bar=mk('w11barrel',w11Barrel);
    aL.position.set(-6.4*k,10*k,0); aR.position.set(6.4*k,10*k,0); bar.position.set(0,21*k,0); bar.visible=false;
    body.add(torso,aL,aR,bar); g.add(body); Object.assign(g.userData,{body,aL,aR,bar}); return g; },
  box:e=>e.st==='dizzy'?[e.y,e.h-0.4]:[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    e.spiky=e.st!=='dizzy';
    const face=()=>{ e.dir=p.x<e.x?-1:1; };
    if(e.st==='wait'||e.st==='walk'){ face(); const near=Math.abs(p.x-e.x)<3.2;
      e.vx=e.st==='walk'&&!near&&e.onGround?e.dir*(1.8+rage*1.4):0;
      if(e.st==='wait'&&e.stT<=0){ e.st='walk'; e.stT=1.6; }
      else if(e.st==='walk'&&e.stT<=0&&e.onGround){ e.vx=0; const k=[0,2,1,2][e.n%4]; e.n++;
        if(k===0){ e.st='drum'; e.stT=1.5; e.beat=0; e.fn=2+Math.round(rage*2); e.ringT=0;
          const base=clamp(p.x,e.x0+1,e.x1-1); for(let i=0;i<4;i++){ const v=clamp(base+(i-(e.fn-1)/2)*2.6+(Math.random()-0.5)*0.6,e.x0+0.6,e.x1-0.6); e['f'+i]=v; } soundAt(e.x); sfx.bossRoar(); }
        else if(k===1){ e.st='crouch'; e.stT=0.55; }
        else { e.st='lift'; e.stT=0.85-rage*0.15; e.shots=rage>0.3?2:1; e.lift=0; } } }
    else if(e.st==='drum'){ e.vx=0; e.beat+=dt; e.ringT-=dt;
      if(e.ringT<=0){ e.ringT=0.22; for(let i=0;i<e.fn;i++) ring(e['f'+i],e.y+0.05,'#ff4fa0',1.2,0.3); if(onScreen(e)){ soundAt(e.x); sfx.thud(); } }
      if(e.stT<=0){ for(let i=0;i<e.fn;i++){ const c=w11Beans[i%w11Beans.length]; throwAt(e['f'+i],e.y+9.5,0,-2,()=>w11mBean(c),'w11beanB'+(i%w11Beans.length),{g:16,r:0.42,col:c,scale:1.3}); }
        shake(0.15); e.st='walk'; e.stT=1.6-rage*0.4; } }
    else if(e.st==='crouch'){ e.vx=0; face(); if(e.stT<=0){ e.st='leap'; e.vy=15+rage*2; e.vx=clamp((p.x-e.x)/1.1,-7,7); e.onGround=false; } }
    else if(e.st==='lift'){ e.vx=0; face(); e.lift=Math.min(1,e.lift+dt*3); if(e.stT<=0){ e.st='throw'; e.stT=0; } }
    else if(e.st==='throw'){ e.vx=0;
      if(e.stT<=0&&e.shots>0){ e.shots--; e.stT=0.75; throwAt(e.x+e.dir*1.7,e.y+0.46,e.dir*(6.5+rage*1.5),0,w11Barrel,'w11barrelB',{g:0,r:0.44,flat:true,life:5,col:'#b5793f'}); soundAt(e.x); sfx.kick(); e.lift=e.shots>0?1:0; }
      else if(e.stT<=0){ e.st='roar'; e.stT=0.9-rage*0.2; face(); soundAt(e.x); sfx.bossRoar(); } }
    else if(e.st==='roar'){ e.vx=0; if(e.stT<=0){ e.st='charge'; e.vx=e.dir*(8+rage*2.5); } }
    else if(e.st==='dizzy'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=1.2; } }
    else if(e.st==='up'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=1; } }
    const thud=bossMove(e,dt);
    if(e.st==='leap'&&e.onGround&&e.vy<=0){ e.st='walk'; e.stT=1.4-rage*0.4; e.vx=0; if(thud) shockwave(e.x,e.y); }
    if(e.st==='charge'){ if(e.wall){ e.st='dizzy'; e.stT=2.6-rage*0.5; e.vx=0; shake(0.35); sfx.thud(); dust(e.x+e.dir*1.2,e.y+1.5,5,-e.dir); } else if(Math.random()<dt*24) dust(e.x-e.dir,e.y,1,-e.dir); } },
  hurt(e){ e.st='up'; e.stT=0.9; e.vx=0; },
  anim(e,m,dt,time){ const u=m.userData;
    u.body.rotation.y=e.dir*0.6; u.body.rotation.x=e.st==='roar'||e.st==='charge'?0.3:e.st==='crouch'?0.15:0;
    u.body.position.y=e.st==='walk'?Math.abs(Math.sin(time*7))*0.08:e.st==='crouch'?-0.15:0;
    const drum=e.st==='drum'?Math.sin(e.beat*28):0, up=e.st==='lift'||(e.st==='throw'&&e.lift>0)?Math.PI*0.95*e.lift:0, sw=e.st==='walk'?Math.sin(time*7)*0.35:0;
    u.aL.rotation.x=e.st==='drum'?0.9+drum*0.4:sw; u.aR.rotation.x=e.st==='drum'?0.9-drum*0.4:-sw;
    u.aL.rotation.z=up?-up:e.st==='dizzy'?-0.3:0; u.aR.rotation.z=up?up:e.st==='dizzy'?0.3:0; u.bar.visible=!!up&&e.lift>0.3;
    u.body.rotation.z=e.st==='dizzy'?Math.sin(time*7)*0.18:0;
    if(e.st==='dizzy') bossStars(e,time); bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.jungle={ music:'jungle', air:'birds',
  sky:['#2a9be8','#9ee4dc','#f9f6c2'], skyMid:0.5, glowCol:0xfff3b0, sunGlow:0.8, cloud:0.35, cloudY:0.7, spokes:0.15,
  fog:0xd6f0c0, fogNear:14, fogFar:135,
  hemiSky:0xfdfff0, hemiGround:0x9fc47a, hemiI:0.6, sunI:0.68, sunCol:0xfff1c8, sunDir:[-0.5,0.72,0.5],
  top:'#62d84e', topS:['#7be662','#52c843','#6fe058','#49bd3c'], dirt:'#a4552f', dirtS:['#8f4526','#b96a3c','#7d3a1f'], cap:'#62d84e', capL:'#a2f27c', capD:'#2f8f34',
  brick:['#ff9a3d','#c25a12','#ffd08a'], hard:['#9aa890','#c9d6b8','#5f6e5a'], pipe:['#a35ce0','#d9b3ff','#6f35a8','#3a1a5c'],
  semi:'plank', plat:['#ff7ac0','#c2478a'], dust:'#e8f7c0', back:-7, fringe:['#62d84e','#49bd3c','#8cf06a','#ff4fa0','#ffe14d'],
  liquid:{kind:'water',a:'#17897a',b:'#b6f2dc',op:0.82,far:34}, pool:{kind:'water',a:'#1f9a88',b:'#c8f7e4',op:0.6},
  rope:['#2f9c50','#1f7a3c','#ff4fa0'], bumper:['#ff4fa0','#fff2c2','#ffe14d'], bounce:{kind:'jelly',cols:['#ff9a2e','#ffd08a','#c25a12']}, bounceCol:'#ffe0b0',
  crack:['#a3ad98','#c9d6b8','#66735f'], door:['#93a08c','#8a5a2b','#ffe14d'], cart:['#8a5a2b','#ff4fa0','#3a2a1a'], rail:['#5e3a18','#3fae55'],
  kiteCols:['#ff4fa0','#ffe14d','#3fd0e6','#ff9a2e','#a35ce0'], rollerCol:'#7a4a24', heapCol:'#8f4526',
  skins:{swoop:w11Parrot,swoopWL:()=>w11ParrotWing(-1),swoopWR:()=>w11ParrotWing(1),copycat:w11Monkey,roller:w11Coconut,kite:w11Butterfly},
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.85, hi:0.12, rays:0.4, sat:1.1, grade:{shadow:[0.96,0.99,1.03],high:[1.05,1.03,0.95]},
  looks:[null,
    /* 11-2: a white-hot noon over the falls */
    {sky:['#1787e0','#7fd0f0','#e9f9d0'],fog:0xcfeed6,sunCol:0xffffff,sunI:0.74,sunDir:[-0.25,0.9,0.42],cloud:0.6,cloudY:0.6,rays:0.25},
    /* 11-3: a golden afternoon on the temple's face */
    {sky:['#f0a23c','#ffd98a','#fff3c0'],fog:0xf4dc9a,sunCol:0xffd890,hemiSky:0xfff0d0,glowCol:0xffc060,sunGlow:1,sunDir:[-0.6,0.5,0.5],disc:['#ffb03d','#ffe08a','#b3620f'],cloud:0.4,cloudCol:'#fff0c8',cloudShade:'#f0b070',rays:0.55,
      liquid:{kind:'water',a:'#3fae8c',b:'#fff0b0',op:0.8,far:34},grade:{shadow:[1.0,0.96,1.0],high:[1.08,1.02,0.92]}},
    /* 11-4: a misty green dawn in the ruins, with fireflies */
    {sky:['#3f8f7a','#9fd6a8','#e6f5c0'],fog:0xb9dfae,fogNear:5,fogFar:80,hemiSky:0xd8f5d8,hemiGround:0x6fa070,hemiI:0.58,sunI:0.5,sunCol:0xf0ffd0,sunDir:[-0.4,0.6,0.6],fireflies:true,sunGlow:0.5,disc:['#f4ffc8','#ffffe6','#9ab36a'],
      cloud:0,rays:0.6,air:'frogs',liquid:{kind:'water',a:'#2a9a86',b:'#d8ffe0',op:0.8,far:34},grade:{shadow:[0.94,1.0,1.02],high:[1.02,1.05,0.96]}},
    /* 11-5: dusk, with long shadows, and the drums */
    {sky:['#5a2a6a','#e8603c','#ffc070'],fog:0xe89a6a,sunCol:0xff9a50,hemiSky:0xffc8a8,hemiGround:0x8a6a5a,hemiI:0.5,sunI:0.8,glowCol:0xff6a3a,sunDir:[-0.85,0.28,0.4],stars:0.35,fireflies:true,disc:['#ff6a3d','#ffb37a','#a8320f'],
      cloud:0.4,cloudCol:'#ffb090',cloudShade:'#a05070',rays:0.5,air:'crickets',liquid:{kind:'water',a:'#3a7a8a',b:'#ffc8a0',op:0.8,far:34},grade:{shadow:[1.0,0.92,1.04],high:[1.08,0.98,0.9]}}],
  /* The far view: the river, a far bank of hills fading into mist, a waterfall or two, a stepped temple, islets of
     trees, great trunks close behind the shelf with the canopy overhead, and parrots and butterflies. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, tall=H>20, lk=S.TH, wy=Math.max(0.6,S.L.liquidY);
    far.push([-90,0,-140,W+180,wy+0.3,106,'#49a85e']);
    for(let x=-90;x<W+90;x+=7+R()*7) far.push([x,0,-36+R()*2.5,8,wy+0.5,5,'#55b866'],[x+R()*4,wy+0.5,-34.5,2.5+R()*2,0.8+R()*1.2,2,pick(R,w11Greens)]);
    for(let x=-80;x<W+80;x+=20+R()*22) w11Hill(far,x,10+R()*10+(tall?R()*H*0.55:0),-64-R()*30,24+R()*24,pick(R,['#3aa868','#33a060','#44b472']),R);
    for(let x=-60;x<W+60;x+=16+R()*18) w11Hill(far,x,5+R()*6+(tall?R()*H*0.3:0),-41-R()*12,14+R()*14,pick(R,['#2c9a5a','#279152','#33a663']),R);
    for(const fx of (tall?[W*0.5+8]:[W*0.2+R()*12,W*0.7+R()*16])) w11Falls(S,R,fx,-54-R()*5,tall?H*0.85:15+R()*4,wy);
    /* the temple: a stepped pyramid with a stair up its face, a shrine on top, and Big Bongo's drum lit inside it */
    { const tx=tall?W*0.5-22:W*0.45+R()*20, tz=-47, tw=24, n=6, hh=tw*0.55/n, th=wy+n*hh;
      pyramid(far,tx,wy,tz,tw,n,'#a9b39c');
      for(let k=0;k<n;k++){ const ww=tw*(1-k/n); far.push([tx-1.5,wy+k*hh,tz+ww/2,3,hh,0.5,'#d2dbc4']); if(R()<0.8) far.push([tx-ww/2+R()*(ww-4),wy+(k+1)*hh,tz+ww/2-1.2,2+R()*3,0.3,1.2,'#3fae62']); }
      far.push([tx-2.6,th,tz-2.6,5.2,3,5.2,'#97a28c'],[tx-3.4,th+3,tz-3.4,6.8,0.9,6.8,'#b9c3ab'],[tx-2.2,th+3.9,tz-2.2,4.4,0.8,4.4,'#97a28c']);
      S.glowFar.push([tx-0.8,th,tz+2.6,1.6,2.2,0.15,'#ffd95e']); }
    for(let x=-30;x<W+30;x+=8+R()*11) w11Clump(far,x,-14-R()*15,R,wy);
    for(let x=-10;x<W+10;x+=2.5+R()*5){ const z=-9.5-R()*14; far.push([x,wy+0.03,z,1.3,0.05,1,'#4fc46a']); if(R()<0.4) far.push([x+0.4,wy+0.08,z+0.3,0.36,0.22,0.36,pick(R,['#ff8fc7','#fff3a0'])]); }
    /* great trees close behind the shelf: their crowns are the canopy overhead (or, in a tall level, tier upon tier of it) */
    for(let x=-12;x<W+12;x+=12+R()*11){ const z=-9.4-R()*3.6, top=tall?H+6:18, g=pick(R,w11Greens), gl=shade(g,1.18), gd=shade(g,0.84);
      far.push([x-0.75,0,z-0.75,1.5,top,1.5,'#7a4d2c'],[x-1.6,0,z-0.6,0.8,2.4+R()*2,1.2,'#63391f'],[x+0.8,0,z-0.6,0.9,1.8+R()*2,1.2,'#63391f'],[x-1,top*0.3,z-1,2,0.4,2,'#63391f']);
      for(let cy=tall?9+R()*5:12.3+R()*0.8;cy<top;cy+=tall?8+R()*6:99){ const w=9+R()*5, ox=tall?(R()-0.5)*8:(R()-0.5)*2, c8=(x+ox)*8, y8=cy*8, z8=z*8, sw=1.6/cy;
        S.flora.push([c8-w*4,y8,z8-24,w*8,15,48,gd,0,sw],[c8-w*4-10,y8+13,z8-28,w*8+20,20,56,g,0,sw],[c8-w*4+12,y8+31,z8-22,w*8-24,16,44,gl,0,sw]);
        for(let k=0;k<4;k++){ const vx=c8-w*4+6+R()*(w*8-12), len=10+R()*26; S.flora.push([vx,y8-len,z8+20+R()*4,1.1,len,1.1,'#177a3c',0,sw]); if(R()<0.5) S.flora.push([vx-1,y8-len-1.5,z8+20,3,2,2,gl,0,sw]); }
        if(R()<0.5){ const fx=c8-w*3+R()*w*6; S.flora.push([fx,y8-3,z8+22,2.2,3.4,2.2,pick(R,w11Beans),0,sw]); } } }
    for(let x=-50;x<W+50;x+=14+R()*14) S.addCloud(x,(tall?8+R()*H:9+R()*8),-50-R()*40,R,lk.cloudCol&&mixc(lk.cloudCol,'#ffffff',0.4));
    skyDisc(lk.disc,null,tall?H*0.74:14.5);
    /* parrots cross the sky; butterflies dither about just behind the lane */
    for(let i=0;i<Math.ceil(W/45)+(tall?3:0);i++){ const c=pick(R,[['#ff3b4a','#3a7bff','#ffe14d'],['#3a7bff','#ffe14d','#ff3b4a'],['#3fcf5a','#ff3b4a','#3a7bff']]), k='w11parrot'+c[0];
      const g=w11Flyer(k,[[-1,-0.7,-2.4,2,1.6,4.6,c[0]],[-0.5,-0.3,2.2,1,0.7,1.1,'#fff2c2'],[-0.5,-0.4,-6,1,0.5,3.8,c[1]],[-0.8,0.1,1,1.6,1,0.2,WHITE]],[[-5,0,-1.2,5,0.6,2.6,c[1]],[-6.6,0,-0.8,1.6,0.5,1.6,c[2]]],[[0,0,-1.2,5,0.6,2.6,c[1]],[5,0,-0.8,1.6,0.5,1.6,c[2]]]);
      const z=-8-R()*14, y0=tall?6+R()*(H-10):8.5+R()*3.5, v=(R()<0.5?-1:1)*(1.8+R()*1.6), ph=R()*9; g.position.set(R()*W,y0,z); g.rotation.y=v>0?Math.PI/2:-Math.PI/2;
      critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; else if(g.position.x<-30) g.position.x=W+30; g.position.y=y0+Math.sin(time*0.6+ph)*0.9; const f=Math.sin(time*8+ph)*0.7; g.userData.l.rotation.z=-f; g.userData.r.rotation.z=f; }}); }
    for(let i=0;i<Math.ceil(W/16);i++){ const c=pick(R,w11Beans), g=w11Flyer('w11fly'+c,[[-0.3,-0.2,-1.4,0.6,0.5,2.8,INK]],[[-3,0,-1.6,3,0.3,3.2,c],[-2.2,0.3,-0.8,1.2,0.1,1.4,WHITE]],[[0,0,-1.6,3,0.3,3.2,c],[1,0.3,-0.8,1.2,0.1,1.4,WHITE]],0.55);
      const x0=R()*W, y0=tall?3+R()*(H-8):3+R()*5, z=-1.6-R()*3.5, ph=R()*9, a=0.3+R()*0.3; g.rotation.y=Math.PI/2;
      critters.push({tick(dt,time){ const t=time*a+ph; g.position.set(x0+Math.sin(t)*4+Math.sin(t*2.7)*0.8,y0+Math.sin(t*1.9)*1.1+Math.sin(time*6+ph)*0.12,z); g.rotation.y=Math.cos(t)>0?Math.PI/2:-Math.PI/2; const f=Math.abs(Math.sin(time*11+ph))*1.25; g.userData.l.rotation.z=-f; g.userData.r.rotation.z=f; }}); }
    if(lk.fireflies) S.addMotes(0xe6ff7a,Math.round(70*H/16),0.13,0,true); else S.addMotes(0xfff6b8,Math.round(46*H/16),0.07);
    if(!lk.fireflies) S.addWeather('leaf',{n:40,cols:['#5fdc5a','#3fc45a','#ff4fa0','#ffe14d']});
    for(let x=10;x<W;x+=18+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,tall?H*0.6:9,lk.fireflies?'#e8ffd0':'#fff4c8',-0.35);
  },
  /* On the grass: trees, totems, idols and broken columns at the back; ferns, great leaves, bean bushes, mushrooms,
     drums and lantern flowers among them; flowers along the lip. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, gl=S.L.goal;
    /* where the flag stands high up, the terraces under the hut keep their props well back from it */
    const deep=gl&&gl.y>2&&D.x>=gl.x+3&&D.x<=gl.x+9, zb=(a,b)=>D.zb(deep?Math.max(a,3.9):a,deep?Math.max(b,6.2):b);
    if(D.wet){ if(r<0.35) put(S.flora,dTuft('#2f9c78'),D.jx(),y,zb(1.2,5),1.5); else if(r<0.5) put(S.near,dRock('#8f9a86'),D.jx(),y,zb(1.2,5)); return; }
    if(r<0.075&&D.free(7)&&D.open) put(S.flora,w11dTree(R),D.jx(),y,zb(3,5.8),0.3);
    else if(r<0.1&&D.free(3)&&D.open) put(S.near,w11dTotem(R),D.jx(),y,zb(2.2,5.6));
    else if(r<0.118&&D.free(3)&&D.open){ const x=D.jx(), z=zb(2.4,5.6); put(S.near,w11dIdol(),x,y,z); put(S.glow,[[-2.7,4.4,3.3,1.5,0.8,0.1,'#7dffe6'],[1.1,4.4,3.3,1.5,0.8,0.1,'#7dffe6']],x,y,z); }
    else if(r<0.15&&D.free(3)&&D.open) put(S.near,w11dColumn(R),D.jx(),y,zb(2,5.8));
    else if(r<0.165&&D.free(2)) put(S.near,w11dDrums(),D.jx(),y,zb(1.8,5));
    else if(r<0.24) put(S.flora,w11dLeaf(pick(R,['#3fc45a','#35b552','#52d06a'])),D.jx(),y,zb(1.5,6.2),1.1);
    else if(r<0.33) put(S.flora,w11dFern(pick(R,['#2fae58','#3fc45a','#279a4c'])),D.jx(),y,zb(1.3,6.4),1.3);
    else if(r<0.385) put(S.near,w11dBush(R),D.jx(),y,zb(1.7,6.2));
    else if(r<0.42&&D.free(2)) put(S.flora,w11dBeanStalk(pick(R,w11Beans)),D.jx(),y,zb(1.5,5.8),0.8);
    else if(r<0.465) put(S.near,w11dShroom(pick(R,w11Beans)),D.jx(),y,zb(1.3,6));
    else if(r<0.495){ const x=D.jx(), z=zb(1.4,5.5); put(S.near,w11dLantern(),x,y,z); put(S.glow,[[0.9,2.4,-1.1,2,2.8,2.2,'#ffd95e'],[1.2,2,-0.8,1.4,0.4,1.6,'#ffb02e']],x,y,z); if(S.TH.fireflies) lamps.push({x:x/8,y:D.ty+0.6,z:z/8+0.4,col:0xffc85a,power:0.9,reach:6}); }
    else if(r<0.54) put(S.near,dRock(pick(R,['#93a08c','#7f8c7a'])),D.jx(),y,zb(1.2,6));
    const f=R();
    if(f<0.14) put(S.flora,dFlower(pick(R,w11Beans)),D.jx(),y,D.zf(),1.5);
    else if(f<0.2) put(S.near,dShroom(pick(R,w11Beans)),D.jx(),y,D.zf());
    else if(f<0.26) put(S.flora,dTuft('#49bd3c'),D.jx(),y,D.zf(),2);
    if(R()<0.22) put(S.flora,dFlower(pick(R,w11Beans)),D.jx(),y,zb(1.1,6.6),1.5);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w11Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 11-1: Vine Valley. A clear morning on the river, and the first ropes: one over a ditch where a miss costs a swim,
   then strings of two and three across the wide reaches, short creepers that swing fast and long ones that swing slow.
   Nutmeg has just come along, with a Spikit to lob acorns at; Beanbeaks drop jellybeans from overhead, parrots swoop,
   and a flower cannon throws the hero up into the canopy. */
function w11l1(){
  const B=LevelBuilder(236,'jungle');
  B.room(0,202).room(207,235,0,15,true);
  B.ground(0,36).ground(45,70).ground(91,140).ground(149,152).ground(167,202);
  B.sign(3,'The Jellybean Jungle! Ropes hang everywhere here.');
  B.coins(8,3,3).row(12,5,'?M?B').enemy('snippy',19);
  /* Nutmeg's first chance: a Spikit pacing a fenced ledge of coins */
  B.sign(22,'Nutmeg lobs acorns: press {run}.');
  B.row(26,6,'H=====H').row(26,7,'H').row(32,7,'H').enemy('spikit',29,7).coins(27,8,5);
  /* the first rope, over a ditch where a miss only means a swim */
  B.sign(34,'Jump to the end of a rope to grab it. Press {jump} to let go.');
  B.vine(40,12,6).coins(39,9,3);
  B.row(50,5,'?B?').drop(51,8);
  B.sign(54,'A Beanbeak! Do not dawdle under him.');
  B.enemy('jungleToucan',60,8,{rx:4}).enemy('boing',66);
  /* two ropes across the reach; Snippers leap in it. For Pip, coins far out over it. */
  B.vine(75,12,6,0.9,1.7).vine(84,12,6,0.9,1.7,1.2).enemy('snapper',80,2,{rise:4}).coins(76,13,10);
  B.row(96,5,'B?B').enemy('copycat',101).enemy('swoop',108,8,{span:9});
  /* a flower cannon up into the canopy: the second drop waits on a branch */
  B.sign(112,'A flower cannon! Hop in and it fires you up.');
  B.pod(116,2,0,24).row(113,11,'=======').coins(113,12,3).drop(118,12).row(121,8,'==').coins(121,9,2);
  /* for Pogo: a branch too high to jump to */
  B.row(105,9,'==').coins(105,10,2);
  B.checkpoint(127);
  B.row(130,5,'?M?').row(134,8,'I').enemy('snippy',137);
  /* three ropes, short and quick, then long and slow, with an islet halfway */
  B.vine(144,11,5,0.9,2.1).enemy('jungleToucan',150,9,{rx:2});
  B.vine(157,13,7,0.9,1.4).vine(163,12,6,0.9,1.8,0.8).enemy('snapper',160,2,{rise:4.5,phase:0.6});
  B.enemy('ribbit',174).row(172,5,'?B?B');
  /* for Tumble: a temple shed with a cracked door; for Blorp, a lone column */
  B.fill(176,2,180,4,HARD).clear(177,2,179,3).cracked(180,2,180,3).coinBox(177,2,179,3);
  B.fill(182,2,182,9,HARD).coinCol(182,10,2);
  B.sign(167,'This pipe goes down to a secret pool...');
  B.warp(168,2,'in').warp(171,3,'out',true);
  B.goal(184);
  /* the secret pool: a rope over it to the ledge with the third drop */
  w11Hut(B,207,235,16);
  B.warp(209,2,'in',true).coinBox(212,3,214,4).fill(216,0,226,1,AIR).water(216,0,226,1).vine(221,12,6).coins(219,8,5)
   .row(228,5,'===').drop(229,7).row(212,6,'?L?').warp(231,2,'out');
  return B.L;
}
/* 11-2: Flower Cannon Falls. A white noon where the river comes down in steps from the falls. The far bank of each
   reach is a cliff too high to leap to out of the water, so the way on is by flower cannons, fired from one into the
   next in mid-air; a cannon down at the water's edge throws a swimmer back to try again. Between the reaches a
   Swingabout swings over the path, and butterflies are good for a bounce across the last reach. */
function w11l2(){
  const B=LevelBuilder(250,'jungle');
  B.room(0,214).room(219,249,0,15,true);
  B.ground(0,28).ground(45,62,7).ground(63,80).ground(105,140).ground(141,148,4).ground(165,180,6).ground(181,214);
  B.sign(3,'Cannons all down the river! One fires you into the next.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('boing',18).enemy('snippy',24);
  /* the first reach: a cannon off the bank into one in mid-air, up onto the cliff; one at the water's edge for a swimmer */
  B.pod(30,3,30,22).pod(37,9,35,20).pod(33,1,-35,19).enemy('snapper',40,2,{rise:4});
  B.coins(41,14,3).drop(52,9).enemy('jungleToucan',55,11,{rx:4});
  /* for Pogo: a branch too high to jump to from the cliff */
  B.row(58,14,'==').coins(58,15,2);
  /* down off the cliff, and a Swingabout over the path */
  B.sign(64,'A Swingabout! Wait for him to swing away, then run under.');
  B.enemy('jungleSwinger',73,9,{len:5,sp:1.7}).coins(70,3,7);
  B.row(76,5,'B?B').enemy('copycat',79);
  /* the second reach, wide: three cannons in a chain, and one in the water to try again */
  B.pod(81,3,40,22).pod(89,9,45,20).pod(97,10,50,18).pod(86,1,-40,20).enemy('snapper',93,2,{rise:4.5,phase:0.7});
  B.coins(90,13,10);
  B.enemy('swoop',112,8,{span:10}).row(110,5,'?B?');
  /* a cannon straight up past a branch in the canopy: drift onto it for the second drop */
  B.pod(118,2,0,24).row(120,10,'=====').drop(122,12).coins(120,11,2).coins(123,11,2);
  B.checkpoint(130);
  B.row(133,5,'?M?').enemy('ribbit',138);
  /* the last reach: butterflies across to an islet, then a cannon up the cliff */
  B.sign(142,'Butterflies! Each is good for one bounce.',4);
  B.flock(149,166,5,2,-1,0.5).enemy('snapper',152,2,{rise:4});
  B.ground(155,157).pod(156,2,25,22).pod(152,1,-30,18).coins(158,12,4);
  B.enemy('jungleToucan',172,11,{rx:4}).row(174,10,'I');
  /* for Nutmeg: a Prickle on a pedestal over the cliff path; for Tumble, a shed with a cracked door */
  B.fill(184,2,186,4,HARD).enemy('prickle',185,5).enemy('boing',190);
  B.fill(193,2,197,4,HARD).clear(194,2,196,3).cracked(193,2,193,3).coinBox(194,2,196,3);
  B.sign(181,'A pipe down to the cannon garden...').warp(199,2,'in').warp(202,3,'out',true);
  B.goal(205);
  /* the cannon garden: a cannon up to the treetop with the third drop */
  w11Hut(B,219,249,16);
  B.warp(221,2,'in',true).coinBox(225,3,228,4).pod(231,2,0,22).row(229,9,'=====').drop(231,11).coins(229,10,2).row(238,5,'?L?').warp(245,2,'out');
  return B.L;
}
/* 11-3: The Temple Stair. A golden afternoon, and the long climb up the face of the temple, tier upon tier, back and
   forth: steps of crumbling stone, a cannon up to the next tier, a bridge that falls away behind, a shaft to kick up,
   a rope across a broken terrace, and a cannon over the lip of the top. A fall only costs a tier. */
function w11l3(){
  const H=52, B=LevelBuilder(100,'jungle',H);
  B.room(0,71,0,H-1).room(76,99,0,13,true);
  B.ground(0,71).fill(0,17,1,H-1,HARD);
  /* the foot of the temple */
  B.sign(3,'Up the temple! Old stones crumble: keep moving.');
  B.coins(4,3,3).row(7,5,'?M?').enemy('snippy',30);
  B.row(13,5,'KKK');
  /* for Rocko: a bed of spikes under the first tier, with coins on it */
  B.spikes(40,50,2).coins(40,3,11);
  /* tier one: a cannon up to tier two */
  B.fill(19,7,71,8,GROUND);
  B.fill(23,9,27,11,HARD).clear(24,9,26,10).cracked(27,9,27,10).coinBox(24,9,26,10);
  B.enemy('copycat',34,9).drop(42,11).coins(40,10,5).enemy('ribbit',52,9);
  B.pod(66,9,-20,24).coinCol(64,11,3);
  /* past the cannon, a pipe down to the drum room */
  B.warp(69,2,'in',false,9).warp(58,2,'out',true,9);
  /* tier two: a crumbling bridge, then the shaft at the far end */
  B.fill(0,15,30,16,GROUND).row(31,16,'KKKKKKK').fill(38,15,61,16,GROUND);
  B.enemy('jungleToucan',34,22,{rx:4}).enemy('boing',46,17).coins(32,18,5);
  B.sign(10,'Kick up the shaft: jump at one wall, then at the other.',17);
  B.fill(6,20,6,23,HARD);
  /* tier three: the halfway flag, a Swingabout, a Prickle on a pedestal, and a rope across the broken terrace */
  B.fill(6,24,40,25,GROUND).fill(52,24,71,25,GROUND);
  B.checkpoint(10,26).row(14,29,'?M?');
  B.enemy('jungleSwinger',25,32,{len:4,sp:1.8});
  B.fill(33,26,34,27,HARD).enemy('prickle',33,28);
  B.vine(46,32,5).coins(44,30,5).drop(46,30);
  B.row(67,29,'KK').row(64,32,'KK');
  /* tier four: a cannon up over the lip */
  B.fill(20,33,62,34,GROUND);
  B.enemy('jungleToucan',40,40,{rx:5}).enemy('copycat',36,35).row(28,38,'?B?');
  B.pod(21,35,25,26).coinCol(24,40,3);
  /* the top */
  B.fill(30,42,71,43,GROUND).row(33,48,'?L?').enemy('boing',38,44);
  B.goal(47,44);
  /* the drum room inside the temple: a cannon up to the drum with the third drop */
  w11Hut(B,76,99,H).fill(77,14,98,H-1,HARD);
  B.warp(78,2,'in',true).coinBox(82,3,85,4).pod(88,2,0,22).row(86,8,'=====').drop(88,10).coins(86,9,2).row(92,5,'?m?').warp(95,2,'out');
  return B.L;
}
/* 11-4: Ruins in the Mist. A green dawn among fireflies, and the old town round the temple, falling to bits: a
   causeway of crumbling stones over the river, a long slow creeper and a short quick one, then a ruined hall walled
   to the sky, entered by its door, with a stair of crumbling steps up to a door high in the far wall. Ledges that drop
   away carry the hero over the last reach, under a parrot. Behind a door at the foot of the hall's stair is a store
   room with the third drop up a swing. */
function w11l4(){
  const B=LevelBuilder(250,'jungle');
  B.room(0,219).room(224,249,0,15,true);
  B.ground(0,34).ground(59,88).ground(108,154).ground(170,219);
  B.sign(3,'Dawn in the ruins. Crumbled stones come back after a while.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('snippy',18).enemy('jungleToucan',27,9,{rx:3});
  /* for Pogo: a branch too high to jump to */
  B.row(21,9,'==').coins(21,10,2);
  /* the causeway: crumbling stones over the river, the first drop over the middle gap */
  B.row(37,4,'KKK').row(42,5,'KKK').row(47,4,'KKK').row(52,5,'KKK').drop(45,8).enemy('snapper',56,2,{rise:4,phase:0.5});
  B.row(63,5,'B?B?B').enemy('copycat',68).row(60,6,'i');
  /* for Nutmeg: a Prickle keeping a fenced ledge of coins */
  B.row(71,7,'H====H').row(71,8,'H').row(76,8,'H').enemy('prickle',73,8).coins(72,9,4);
  B.enemy('ribbit',82);
  /* a long slow creeper and a short quick one over the reach; for Pip, coins far out over it */
  B.vine(93,12,6,0.9,1.4).vine(101,11,5,0.9,2.1,1).coins(92,14,12).enemy('snapper',97,2,{rise:4});
  B.checkpoint(112);
  B.row(116,5,'?M?').enemy('swoop',121,9,{span:9}).row(119,9,'I');
  /* the ruined hall: walled to the sky, a door in, a stair of crumbling steps up to a door out high in the far wall */
  B.sign(118,'A door! Stand in front of it and press {down}.');
  B.fill(124,2,124,15,HARD).fill(145,2,145,15,HARD).door(122,2,'a').door(126,2,'a');
  B.row(128,4,'KK').row(131,6,'KK').row(134,8,'KK').row(137,10,'KK').fill(140,11,144,11,HARD).door(142,12,'b').door(148,2,'b');
  B.drop(135,13).coins(128,5,2).coins(131,7,2);
  /* at the foot of the stair, a door to the store room */
  B.door(142,2,'c').coinBox(132,2,134,3);
  /* for Tumble: coins under a fallen lintel, too low to walk under when big */
  B.fill(150,3,153,3,HARD).coins(150,2,4);
  /* ledges that drop away over the last reach, a parrot above */
  B.fall(156,3,3).fall(161,4,3).fall(166,3,3).enemy('swoop',165,10,{span:8}).coins(161,7,3);
  B.enemy('jungleSwinger',180,9,{len:5,sp:1.7}).coins(177,3,7);
  B.row(186,5,'?B?').enemy('ribbit',191);
  /* for Rocko: coins on a bed of thorns */
  B.spikes(195,197,2).coins(195,3,3).enemy('copycat',199);
  B.goal(201);
  /* the store room: a swing up to the shelf with the third drop */
  w11Hut(B,224,249,16);
  B.door(226,2,'c').coinBox(229,3,231,4).plat(234,3,3,'s',6,1.2).row(240,8,'=====').drop(242,10).coins(240,9,2).row(245,4,'?L?');
  return B.L;
}
/* 11-5: Bongo's Court. Dusk, and the drums. Drums to bounce across the first reach, a string of three creepers over
   the second, the halfway flag, a pipe down to a drum store, and a chain of flower cannons up onto the last cliff.
   Down off it is the court itself, walled to the sky, with a gate at floor level, where Big Bongo drums. */
function w11l5(){
  const B=LevelBuilder(240,'jungle');
  B.room(0,205).room(214,239,0,15,true);
  B.ground(0,30).ground(49,80).ground(106,130).ground(147,163,7).ground(164,205);
  B.sign(3,'Drums in the dusk... Big Bongo is near.');
  B.coins(7,3,3).row(10,5,'?M?').enemy('snippy',18).enemy('boing',25);
  /* drums over the river: the first drop over the middle one */
  B.sign(28,'Drums! Land on one to bounce. Hold {jump} for more.');
  B.bumper(33,3).bumper(37,4).bumper(41,4).bumper(45,3).drop(39,8).coins(36,7,7);
  /* for Nutmeg: a Spikit pacing a fenced ledge of coins */
  B.row(55,5,'?B?').row(60,7,'H====H').row(60,8,'H').row(65,8,'H').enemy('spikit',62,8).coins(61,9,4).enemy('copycat',67);
  /* for Pogo: a branch too high to jump to */
  B.row(70,9,'==').coins(70,10,2).enemy('jungleToucan',75,10,{rx:3}).enemy('ribbit',78);
  /* three creepers in a string: long and slow, short and quick, long again */
  B.vine(85,12,6,0.9,1.5).vine(93,11,5,0.9,2.0,1).vine(101,12,6,0.9,1.6,0.5).enemy('snapper',89,2,{rise:4}).enemy('snapper',97,2,{rise:4.5,phase:0.7});
  B.checkpoint(108);
  B.row(111,5,'?M?').warp(115,3,'out',true).sign(118,'A pipe down to the drum store...').warp(121,2,'in');
  B.enemy('jungleSwinger',126,9,{len:5,sp:1.7});
  /* the chain of cannons up onto the cliff, and one at the water's edge to try again */
  B.pod(132,3,30,22).pod(139,9,35,20).pod(135,1,-35,19).enemy('snapper',142,2,{rise:4});
  /* the second drop on a branch over the cliff top, past a Beanbeak */
  B.row(152,9,'====').drop(153,11).enemy('jungleToucan',156,13,{rx:3}).enemy('boing',160,7);
  /* a last power-up before the court */
  B.row(166,6,'?M?').coins(166,3,3);
  B.sign(168,'Big Bongo! Jump his barrels and ripples. When he hits the wall, stomp him!');
  /* the court: a gate at floor level, the far wall up to the sky */
  B.fill(172,5,172,15,HARD).fill(201,2,205,15,HARD);
  B.boss(192,174,199,9,'bongo');
  /* the drum store: crumbling steps up to the drop on top of the big drum */
  w11Hut(B,214,239,16);
  B.warp(216,2,'in',true).coinBox(219,3,221,4).row(222,4,'KK').row(225,7,'KK').row(228,10,'KK').drop(229,13).row(232,5,'?L?').warp(235,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* a jungle tree for the map, a fern, the temple with Big Bongo's drum on top, and the lamps by its stair */
function w11mpTree(c,f){ const l=shade(c,1.16); return [[-1.2,0,-1.2,2.4,9,2.4,'#8a5a2b'],[-6,7,-5,12,4,10,shade(c,0.86)],[-7,11,-6,14,5,12,c],[-5,16,-4,10,4,8,c],[-3,20,-2.5,6,2.4,5,l],[-6,12,6,3,2,0.4,l],[-5.6,8.6,5.1,1.8,2,1.8,f],[3.2,11,6.1,1.8,2,1.8,f],[5,16.4,1,1.8,2,1.8,f]]; }
function w11mpFern(c){ const d=shade(c,0.85); return [[-0.4,0,-0.4,0.8,3,0.8,d],[-2.6,2,-0.5,2.4,0.8,1,c],[0.4,2.4,-0.5,2.6,0.8,1,c],[-0.5,2.2,0.4,1,0.8,2.4,d],[-0.5,3,-2.4,1,0.8,2.2,c],[-1,3.6,-1,2,1,2,c]]; }
function w11mpGiantTree(c){ const d=shade(c,0.82), l=shade(c,1.16), t='#8a5a2b', r='#7a4a20', b=[[-3,0,-3,6,14,6,t],[-4.6,0,-1.5,1.6,5,3,r],[3,0,-1.5,1.6,4,3,r],[-1.5,0,3,3,4,1.6,r],[-0.4,5,3,0.8,5,0.3,r],
    [-11,12,-9,22,6,18,d],[-13,18,-11,26,7,22,c],[-10,25,-9,20,5,18,c],[-6,30,-6,12,4,12,l],[-12,20,11,7,3,0.5,l],[3,26,9,6,2,0.5,l],[-9,13,9,5,2,0.5,c]];
  [[-9.6,15,9.4],[7,15,9.4],[-2.5,21,11.3],[11.4,21,3],[-13.6,22,-2],[3,13.6,9.4],[8,27,9.2],[-7,27,9.2]].forEach((q,i)=>b.push([q[0],q[1],q[2],2.2,2.6,2.2,w11Beans[i%w11Beans.length]]));
  return b; }
function w11mpTemple(){ const s='#d2c290', s2='#c2b17e', m='#58b866', b=[];
  for(let k=0;k<4;k++){ const w=22-k*5; b.push([-w/2,k*4,-w/2-1,w,3.4,w,k%2?s2:s],[-w/2,k*4+3.4,-w/2-1,w,0.6,w,shade(s,1.1)],[-2.6,k*4,w/2-1,5.2,2,2.4,'#efe3b6'],[-2.6,k*4+2,w/2-1,5.2,2,1.2,'#efe3b6']); }
  b.push([-11,3.9,3,4,0.5,6,m],[6,3.9,-9,5,0.5,5,m],[-8.5,7.9,-8,4,0.5,3,m],[4,11.9,1,2,0.5,3,m],[-11.4,1,6,0.5,3,3,m],[10.9,2,-3,0.5,2,4,m]);
  b.push([-3.6,16,-4.6,7.2,5,7.2,'#d9432a'],[-3.9,16.8,-4.9,7.8,0.8,7.8,'#ffc928'],[-3.9,19.4,-4.9,7.8,0.8,7.8,'#ffc928'],[-3.2,21,-4.2,6.4,0.5,6.4,'#fff2c2'],
    [-6.5,21.6,-1.6,5.6,0.8,0.8,'#8a5a2b'],[-7.6,21.3,-1.9,1.4,1.4,1.4,'#fff2c2'],[1.2,21.6,0.4,5.6,0.8,0.8,'#8a5a2b'],[6.4,21.3,0.1,1.4,1.4,1.4,'#fff2c2'],
    [-9.6,4,8,1.2,4,1.2,'#8a5a2b'],[8.4,4,8,1.2,4,1.2,'#8a5a2b']);
  return b; }
function w11mpTempleGlow(){ return [[-9.8,8,7.8,1.6,1.8,1.6,'#ffb02e'],[8.2,8,7.8,1.6,1.8,1.6,'#ffb02e'],[-9.5,9.8,8.1,1,1,1,'#ffe14d'],[8.5,9.8,8.1,1,1,1,'#ffe14d']]; }
function w11mpDrumsticks(){ return [[-6.5,0,-0.4,5.6,0.8,0.8,'#8a5a2b'],[-7.6,-0.3,-0.7,1.4,1.4,1.4,'#fff2c2']]; }

defWorld({n:11,name:'Jellybean Jungle',theme:'jungle',levels:[w11l1,w11l2,w11l3,w11l4,w11l5],
  map:{
    /* bright jungle green with darker patches, over red earth */
    ground:(h,p)=>[p<0.3?['#4cc45a','#42b850']:p>0.8?['#6ed860','#62cc56']:['#58cc52','#4ec048'],['#a4552f','#8f4526']],
    pond:['#9ff2dc','#3fbfa8','#17897a'],
    scatter(M,c){ const r=c.r;
      if(r<0.16&&c.clear(2.4)) M.put(M.flora,w11mpTree(pick(c.R,['#2fae5a','#3ab85b','#27a060','#4cc45a']),w11Beans[(c.r2*w11Beans.length)|0]),c.x,c.y,c.z,0.72+c.r2*0.3,0.16);
      else if(r<0.36) M.put(M.flora,w11mpFern(pick(c.R,['#2a9c50','#35b060','#1f8a48'])),c.x,c.y,c.z,0.9+c.r2*0.5,1.2);
      else if(r<0.42) M.put(M.land,w11dBush(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.46) M.put(M.land,w11dTotem(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.6) M.put(M.flora,dFlower(w11Beans[(c.r2*w11Beans.length)|0]),c.x,c.y,c.z,0.8,1.2); },
    /* the temple of the drums, a giant jellybean tree beside it, and Big Bongo's sticks going up and down */
    landmark(M,x,y,z){
      M.put(M.land,w11mpTemple(),x,y,z-0.2,1);
      M.put(M.glow,w11mpTempleGlow(),x,y,z-0.2,1);
      M.put(M.flora,w11mpGiantTree('#2fae5a'),x+1.9,y,z-1.1,0.6,0.12);
      M.bob(M.part(w11mpDrumsticks(),x,y+21.6*S8,z-0.2-0.2*S8,1),0.12,5.5,0.3);
      M.lamp(x-1.2,y+1.2,z+1.1,0xffb02e,1.2,6); M.lamp(x+1.1,y+1.2,z+1.1,0xffb02e,1.2,6); }
  }});
