/* ================= World 9: Fizzy Deep ================= */
/* Under the sea, fizzing with bubbles. Most of every level is flooded: the hero swims, monsters cannot be stomped
   while he does and must be swum round, currents carry him along or push him back, and air is found only on a sand
   bar, in a cave, in the cabins of a wreck and up at the surface. The "sky" is the water itself, bright at the top
   and dark below, and the far view is the sea bed: reefs, kelp, a wreck and old columns in the haze, shafts of light
   slanting down, fish crossing, a whale going by. The world runs from the sunlit shallows (9-1), through the kelp
   forest (9-2), the wreck of the Salty Muffin (9-3) and down into the glowing trench, the game's first dark level
   (9-4), and back up to the surface under the moon (9-5). Its own creatures are the Lanternjaw, an anglerfish whose
   lure lights the dark and who lunges when he sees you; the Snapclam, a giant clam that is a springboard while it is
   shut and bites while it gapes; and the Bobbin, a seahorse who bobs at the surface to be bounced on. */

/* ---------- the tune ---------- */
/* @song */
/* E flat major, a slow waltz: long sung notes with vibrato float over seventh-chord arpeggios, a pad swells under
   every bar, little bubbles of notes rise at the top, and a soft kick and a shaker rock it like a swell. Everything
   swims in echo. */
SONGS.deep=(()=>{
  const a='G5 - - - Bb5 -  Eb6 - - - - .  D6 - - - C6 -  G5 - - - - .  Ab5 - - - C6 -  Eb6 - - - C6 -  D6 - - - Bb5 -  F5 - - - - .  '+
    'G5 - - - Bb5 -  Eb6 - - - G6 -  F6 - - - D6 -  Bb5 - - - - .  C6 - Bb5 - Ab5 -  Bb5 - Ab5 - F5 -  Eb5 - - - - -  - - . . Bb5 - ';
  const b='C6 - - Bb5 Ab5 -  C6 - - - Eb6 -  Bb5 - - Ab5 G5 -  Bb5 - - - Eb6 -  Ab5 - - G5 F5 -  Ab5 - - - C6 -  Bb5 - - - D6 -  F6 - - - - .  '+
    'Eb6 - - D6 C6 -  G5 - - - C6 -  C6 - - Bb5 Ab5 -  Eb5 - - - Ab5 -  F5 - G5 - Ab5 -  C6 - Bb5 - Ab5 -  Bb5 - - - - -  Ab5 - F5 - D5 - ';
  const ch='EbM7 EbM7 Cm7 Cm7 AbM7 AbM7 Bb Bb  EbM7 EbM7 Gm7 Gm7 Ab Bb Eb Eb  AbM7 AbM7 EbM7 EbM7 Fm7 Fm7 Bb Bb  Cm7 Cm7 AbM7 AbM7 Fm7 Fm7 Bb Bb7';
  const d1='k . r . r .  k . r . r c  ', d2='k . r . r .  k . r b c c  ';
  return song({key:'Eb major',bpm:108,bpb:3,ec:1,fb:0.4},
    [{w:'sine',v:0.1,h:2,vib:12,vr:5,s:0.7,a:0.03,g:0.95,e:1,r:0.4,pan:-0.1},a+b],
    [{w:'triangle',v:0.05,g:0.8,lp:[6,1.2],e:1,pan:0.3},musArp(ch,6,'1 5 7 3^ 7 5','Ab3')],
    [{w:'sine',v:0.03,s:0.9,a:0.25,g:1,r:0.6,pan:-0.3},musChord(ch,6,'x - - - - -','Eb3')],
    [{w:'triangle',v:0.22,s:0.5,g:0.95},musArp(ch,6,'1 - - - 5 -','Ab2')],
    [{w:'sine',v:0.035,h:3,g:0.3,e:1,pan:0.45},musArp(ch,6,'. . 5^ . . 8^  . 3^ . . 5^ .','Eb5')],
    [{dr:1,v:0.5},(d1+d1+d1+d2).repeat(4)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w09Coral=['#ff7fb0','#ff9a4d','#a678ff','#b6f24a','#ff6b6b','#ffd166'];
const w09Rock=['#566b90','#637aa2','#4a5e82'];
const w09Kelp=['#3fae5a','#2f9c78','#5fbf4a'];
const w09Glows=['#7df9ff','#b58cff','#7dffb0','#ff8fe0'];

/* ---------- props on the sea bed (eighths of a tile) ---------- */
function w09dBranch(c,R){ const l=shade(c,1.25), h=5+R()*5, b=[[-0.8,0,-0.8,1.6,h,1.6,c],[-0.6,h,-0.6,1.2,1.2,1.2,l]], n=2+((R()*3)|0);
  for(let i=0;i<n;i++){ const s=i%2?1:-1, y=1.5+R()*(h-3.5), r=1.5+R()*2.2, ah=2+R()*3.5, z=(R()-0.5)*1.6, ux=s>0?r-0.2:-r-0.8;
    b.push([s>0?0.8:-0.8-r,y,z-0.5,r,1,1,c],[ux,y,z-0.5,1,ah,1,c],[ux,y+ah,z-0.5,1,0.9,1,l]); }
  return b; }
function w09dBrain(c){ const d=shade(c,0.8), l=shade(c,1.15); return [[-3,0,-2.5,6,2.4,5,c],[-2.2,2.4,-1.8,4.4,1.2,3.6,c],[-1.2,3.6,-1,2.4,0.6,2,l],[-3,0.8,2.5,6,0.4,0.12,d],[-2.2,2.8,1.8,4.4,0.3,0.12,d],[-1.5,1.6,2.5,0.4,0.8,0.12,d],[1,0,2.5,0.4,0.8,0.12,d]]; }
function w09dTubes(c,R){ const b=[], d=shade(c,0.5), l=shade(c,1.2);
  for(const q of [[-2.2,0],[0,-0.6],[1.9,0.4],[-0.6,1.4]]){ const h=3+R()*5; b.push([q[0]-0.9,0,q[1]-0.9,1.8,h,1.8,c],[q[0]-1.1,h,q[1]-1.1,2.2,0.7,2.2,l],[q[0]-0.6,h+0.7,q[1]-0.6,1.2,0.05,1.2,d]); }
  return b; }
function w09dAnemone(c){ const l=shade(c,1.3), b=[[-1.6,0,-1.6,3.2,1.6,3.2,shade(c,0.75)]];
  for(const q of [[-1.5,-1],[0,-1.4],[1.4,-0.8],[-1.2,0.9],[0.3,1.2],[1.5,0.6],[0,0]]) b.push([q[0]-0.35,1.6,q[1]-0.35,0.7,2.6,0.7,c],[q[0]-0.45,4.2,q[1]-0.45,0.9,0.9,0.9,l]);
  return b; }
/* kelp: n joints, each with a leaf, k times life size for the far view */
function w09dKelp(R,n,c,k){ k=k||1; const g=c||'#3fae5a', l=shade(g,1.25), d=shade(g,0.8), b=[]; let x=0;
  for(let i=0;i<n;i++){ const s=i%2?1:-1, y=i*4*k; b.push([x-0.5*k,y,-0.5*k,k,4*k,k,i%2?g:d],[s>0?x+0.5*k:x-3.3*k,y+1.2*k,-0.3*k,2.8*k,1.4*k,0.6*k,l],[s>0?x+2.6*k:x-4.4*k,y+2*k,-0.3*k,1.8*k,k,0.6*k,g]); x+=(R()-0.5)*0.8*k; }
  b.push([x-0.9*k,n*4*k,-0.5*k,1.8*k,1.6*k,k,l]); return b; }
function w09dGrass(c){ const d=shade(c,0.8); return [[-1.8,0,0,0.7,3.2,0.7,d],[-0.6,0,0.3,0.7,5,0.7,c],[0.6,0,-0.2,0.7,3.8,0.7,d],[1.7,0,0.2,0.7,2.4,0.7,c]]; }
function w09dClam(c){ const l=shade(c,1.2), d=shade(c,0.75); return [[-3,0,-2,6,1.4,4,c],[-2.4,1.4,-1.6,4.8,0.5,3.4,'#ffe9f2'],[-3,1.6,-2.4,6,3.2,1,c],[-2.4,4.8,-2.4,4.8,0.8,1,l],[-2.6,1.8,-1.4,0.5,2.6,0.12,d],[-0.9,1.8,-1.4,0.5,3,0.12,d],[0.8,1.8,-1.4,0.5,3,0.12,d],[2.2,1.8,-1.4,0.5,2.6,0.12,d]]; }
function w09dStar(c){ return [[-2.2,0,-0.6,4.4,0.6,1.2,c],[-0.6,0,-2.2,1.2,0.6,4.4,c],[-0.9,0.3,-0.9,1.8,0.6,1.8,shade(c,1.15)]]; }
function w09dShell(c){ return [[-1.2,0,-1,2.4,1.2,2,c],[-0.8,1.2,-0.7,1.6,0.6,1.4,shade(c,1.12)],[-0.3,1.8,-0.3,0.6,0.4,0.6,WHITE]]; }
function w09dUrchin(){ const c='#3a2a6b',s='#8f7ad9'; return [[-1.4,0.4,-1.4,2.8,2.2,2.8,c],[-2.6,1.2,-0.25,1.2,0.5,0.5,s],[1.4,1.2,-0.25,1.2,0.5,0.5,s],[-0.25,1.2,-2.6,0.5,0.5,1.2,s],[-0.25,1.2,1.4,0.5,0.5,1.2,s],[-0.25,2.6,-0.25,0.5,1.3,0.5,s],[-1.5,2.4,-1.5,0.5,0.9,0.5,s],[1,2.4,1,0.5,0.9,0.5,s]]; }
function w09dAmphora(){ const c='#c9824f',l='#e0a070',d='#9a5f38'; return [[-1.2,0,-1.2,2.4,1,2.4,c],[-1.8,1,-1.8,3.6,3,3.6,c],[-1.2,4,-1.2,2.4,1,2.4,c],[-0.7,5,-0.7,1.4,1.4,1.4,c],[-1.1,6.4,-1.1,2.2,0.5,2.2,l],[-2.4,3.6,-0.3,0.6,2.4,0.6,d],[1.8,3.6,-0.3,0.6,2.4,0.6,d],[-1.8,2.2,1.8,3.6,0.4,0.1,d]]; }
function w09dAnchor(){ const c='#55637f',l='#7486a6'; return [[-0.5,0.6,-0.5,1,8,1,c],[-2.2,7,-0.5,4.4,1,1,l],[-1,8.6,-0.5,2,0.6,1,c],[-1,10,-0.5,2,0.6,1,c],[-1,9.2,-0.5,0.6,0.8,1,c],[0.4,9.2,-0.5,0.6,0.8,1,c],[-3.6,0,-0.5,7.2,1,1,c],[-3.6,1,-0.5,1,1.8,1,l],[2.6,1,-0.5,1,1.8,1,l]]; }
function w09dBarrel(){ return [[-2,0,-2,4,5,4,'#8a5a3c'],[-2.15,1,-2.15,4.3,0.6,4.3,'#5a6a80'],[-2.15,3.4,-2.15,4.3,0.6,4.3,'#5a6a80'],[-1.4,5,-1.4,2.8,0.2,2.8,'#6e4526']]; }
function w09dSpire(c){ return [[-1.6,0,-1.6,3.2,3,3.2,c],[-1.1,3,-1.1,2.2,3,2.2,shade(c,1.1)],[-0.6,6,-0.6,1.2,2.4,1.2,c]]; }
function w09dPalm(R){ const t='#c9975a',t2='#b07f48',g='#3fbf6a',g2='#62d98a',b=[]; let x=0; const n=5+((R()*3)|0), lean=(R()-0.5)*1.2;
  for(let i=0;i<n;i++){ b.push([x-1,i*3,-1,2,3,2,i%2?t:t2]); x+=lean*(i>1?0.6:0.2); }
  const top=n*3; for(const q of [[1,0],[-1,0],[0,1],[0,-1],[0.7,0.7],[-0.7,-0.7],[0.7,-0.7],[-0.7,0.7]]) for(let k=0;k<4;k++) b.push([x-1.2+q[0]*(1.5+k*2.5),top-0.4-k*k*0.5,-1.2+q[1]*(1.5+k*2.5),2.6,1,2.6,k%2?g:g2]);
  b.push([x-1.6,top,-1.6,3.2,1.4,3.2,g],[x-0.2,top-1.7,1,1.5,1.5,1.5,'#8a5a2b']); return b; }
/* a ship's lantern on a post, for the wreck and the trench */
function w09dLantern(){ const c='#55637f'; return [[-1,0,-1,2,0.6,2,c],[-0.3,0.6,-0.3,0.6,2.6,0.6,c],[-1.1,5.2,-1.1,2.2,0.5,2.2,c],[-1,3.2,-1,0.3,2,0.3,c],[0.7,3.2,0.7,0.3,2,0.3,c]]; }
/* a buoy with a bell, bobbing at the surface under the moon */
function w09dBuoy(){ const r='#e8404f',w='#fff4e6',k='#3a3a4a'; return [[-2.4,0,-2.4,4.8,2.4,4.8,r],[-2,2.4,-2,4,0.8,4,w],[-1.6,3.2,-1.6,3.2,0.8,3.2,r],[-0.3,4,-0.3,0.6,4.4,0.6,k],[-1.4,8,-1.4,2.8,0.5,2.8,k],[-1,6.2,-1,2,1.8,2,'#d8b048'],[-0.3,5.6,-0.3,0.6,0.6,0.6,'#b08a30']]; }

/* ---------- the far view (tiles) ---------- */
/* a clump of reef: a rock with a handful of corals on it. In the dark the tips of the corals glow. */
function w09Reef(S,cx,y,z,s,R,glowTips){ const far=S.far, tip=glowTips?S.glowFar:far, rk=pick(R,w09Rock);
  far.push([cx-s*1.6,y-0.5,z-s,s*3.2,0.5+s*0.45,s*2,rk],[cx-s*0.9,y,z-s*0.7,s*2,s*0.8,s*1.4,shade(rk,1.1)]);
  const n=3+((R()*4)|0);
  for(let i=0;i<n;i++){ const c=pick(R,w09Coral), l=shade(c,1.22), px=cx+(R()-0.5)*s*2.6, pz=z+(R()-0.5)*s*1.2, by=y+(Math.abs(px-cx)<s*0.9?s*0.8:s*0.45)-0.05, k=R(), t=0.22*s+0.1;
    if(k<0.4){ const h=s*(0.8+R()*1.4); far.push([px-t/2,by,pz-t/2,t,h,t,c]); tip.push([px-t/2,by+h,pz-t/2,t,t,t,l]);
      for(const d of [-1,1]){ const r=s*(0.3+R()*0.4), ay=by+h*(0.25+R()*0.4), ah=h*(0.4+R()*0.5), ux=d>0?px+r-t:px-r; far.push([d>0?px:px-r,ay,pz-t/2,r,t,t,c],[ux,ay,pz-t/2,t,ah,t,c]); tip.push([ux,ay+ah,pz-t/2,t,t,t,l]); } }
    else if(k<0.6){ const h=s*(0.5+R()*0.8), w=s*(0.9+R()*0.8); far.push([px-t/2,by,pz-t/2,t,h,t,shade(c,0.8)],[px-w/2,by+h,pz-w/2,w,t*0.8,w,c]); tip.push([px-w*0.3,by+h+t*0.8,pz-w*0.3,w*0.6,t*0.4,w*0.6,l]); }
    else if(k<0.8){ const r=s*(0.4+R()*0.4); far.push([px-r,by,pz-r,2*r,r*0.9,2*r,c],[px-r*0.7,by+r*0.9,pz-r*0.7,r*1.4,r*0.45,r*1.4,l]); }
    else { const w=s*(0.8+R()*0.7), h=s*(0.8+R()*0.9); far.push([px-t/3,by,pz-t/3,t*0.66,h*0.35,t*0.66,shade(c,0.7)],[px-w/2,by+h*0.35,pz-0.06,w,h*0.65,0.12,c]); tip.push([px-w*0.35,by+h,pz-0.06,w*0.7,h*0.14,0.12,l]); } } }
/* a row of old columns on a plinth, some of them broken */
function w09Ruins(S,cx,y,z){ const c='#cfd8e6', d='#a9b6cc', far=S.far, hs=[6.5,6.5,3.2,6.5,1.6];
  far.push([cx-7,y-0.3,z-2,14,0.8,4,d],[cx-6.4,y+0.5,z-1.7,12.8,0.4,3.4,c]);
  for(let i=0;i<5;i++){ const x=cx-5.4+i*2.7, h=hs[i];
    far.push([x-0.55,y+0.9,z-0.55,1.1,h,1.1,c],[x-0.7,y+0.9,z-0.7,1.4,0.35,1.4,d],[x-0.56,y+1.3,z+0.56,0.14,h-0.5,0.03,d],[x+0.3,y+1.3,z+0.56,0.14,h-0.5,0.03,d]);
    if(h>6) far.push([x-0.75,y+0.9+h,z-0.75,1.5,0.4,1.5,d]); else far.push([x-0.4,y+0.9+h,z-0.4,0.7,0.3,0.8,d]); }
  far.push([cx-6.3,y+7.8,z-0.8,4.5,0.7,1.6,c],[cx+3.4,y+0.9,z+1.3,1.7,1,1,c],[cx-0.2,y+0.9,z+1.6,1,0.9,1.6,d],[cx-5,y+0.9,z+1.5,0.8,1.6,0.8,'#3fae5a'],[cx+1.6,y+4.1,z-0.3,0.5,0.7,0.5,'#ff7fb0']); }
function w09GiantShell(S,cx,y,z,s,R){ const c=pick(R,['#ffc9a8','#ffb3d0','#e8d9ff']), d=shade(c,0.8), l=shade(c,1.12);
  S.far.push([cx-2*s,y,z-1.2*s,4*s,2.6*s,2.4*s,c],[cx-1.4*s,y+2.6*s,z-s,2.8*s,s,2*s,l],[cx+1.6*s,y,z-0.9*s,1.6*s,1.5*s,1.8*s,c],[cx+2.8*s,y,z-0.6*s,s,0.8*s,1.2*s,l],[cx-0.6*s,y+3.6*s,z-0.6*s,1.2*s,0.6*s,1.2*s,c],
    [cx-2*s,y+0.8*s,z+1.2*s,4*s,0.2*s,0.05,d],[cx-2*s,y+1.7*s,z+1.2*s,4*s,0.2*s,0.05,d],[cx+2.2*s,y+0.15*s,z+0.9*s,0.9*s,0.7*s,0.05,'#5a2a4a']); }
/* a wreck lying at a tilt, with a broken mast and lit portholes */
function w09Ship(x,y,z,s,tilt,R){ const w='#6e4a3a',w2='#8a6248',dk='#3a2630',b=[],g=[];
  b.push([-9,0,-2.4,18,3,4.8,w],[-7.5,-0.8,-1.6,15,0.8,3.2,dk],[8.5,0.6,-2,2.4,3.2,4,w],[10.6,2,-1.4,1.8,2.6,2.8,w2],[12,3.6,-0.4,2.4,0.5,0.8,w2],
    [-10.5,1.5,-2.4,5,4,4.8,w],[-10.8,5.5,-2.6,5.6,0.5,5.2,w2],[-5.5,3,-2.4,14,0.5,0.4,w2],[-5.5,3,2,14,0.5,0.4,w2],
    [2.6,0.3,2.4,2.4,1.5,0.08,dk],[3.6,1.8,2.4,1,0.5,0.08,dk],
    [-1,3,-0.3,0.7,6,0.7,w2],[-0.8,8.6,-0.3,3.6,0.6,0.6,w2],[-1.6,6.6,-0.4,2.2,0.35,0.5,w2],
    [5,3,-0.3,0.6,9.5,0.6,w2],[2.6,9,-0.25,5.4,0.4,0.4,w2],[4.3,11,-0.9,2,0.5,1.8,w],[2.9,6.2,-0.15,2,2.8,0.12,'#d9cdb8'],[5.9,7.2,-0.15,1.6,1.8,0.12,'#c9bda8'],
    [-8,5.5,-0.3,0.5,5,0.5,w2],[-9.4,9.4,-0.25,3.2,0.35,0.35,w2]);
  for(const yy of [0.7,1.5,2.3]) b.push([-9,yy,2.4,18,0.14,0.06,w2]);
  for(const yy of [2.6,3.6,4.6]) b.push([-10.5,yy,2.4,5,0.14,0.06,w2]);
  for(let i=0;i<9;i++) b.push([-9+R()*18,3,-2.2+R()*4,0.5+R(),0.3+R()*0.9,0.5,pick(R,['#3fae5a','#ff7fb0','#b6f24a','#a678ff'])]);
  for(const px of [-9.6,-7.6,-4.5,-2,0.5,6.2]){ const py=px<-6?3.3:1.3; b.push([px-0.15,py-0.15,2.4,1.1,1.1,0.06,'#c9a04a']); g.push([px,py,2.42,0.8,0.8,0.1,'#ffd98a']); }
  const grp=new T.Group(); grp.add(new T.Mesh(tmpGeo(voxGeo(b,1)),MAT.vox),new T.Mesh(tmpGeo(voxGeo(g,1)),MAT.glow));
  grp.position.set(x,y,z); grp.scale.setScalar(s); grp.rotation.z=tilt; grp.rotation.y=(R()-0.5)*0.5; world.add(grp); }
/* shafts of light slanting down from the surface: one see-through mesh, turned to lean the way the light comes */
function w09Shafts(W,H,R,col,n,op){ const b=[], th=0.38, c=Math.cos(th), s=Math.sin(th);
  for(let i=0;i<n;i++){ const xt=-50+R()*(W+70), yt=H+12, z=-9-R()*62, w=1+R()*2.6, len=H+30+R()*12, lx=xt*c+yt*s, ly=-xt*s+yt*c;
    for(let k=0;k<3;k++) b.push([lx-w/2,ly-len*(k+1)/3,z,w,len/3,0.2,k===0?'#ffffff':k===1?'#b4b4b4':'#6a6a6a']); }
  const mat=new T.MeshBasicMaterial({vertexColors:true,color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,fog:false}); mat.userData.tmp=true;
  const m=new T.Mesh(tmpGeo(voxGeo(b,1)),mat); m.rotation.z=th; m.renderOrder=1; m.frustumCulled=false; world.add(m);
  critters.push({tick(dt,time){ mat.opacity=op*(0.82+0.18*Math.sin(time*0.7)); }}); }
/* little fish that cross in a school */
function w09School(W,x,y,z,n,col,v,R,glow){ const g=new T.Group(), fs=[];
  for(let i=0;i<n;i++){ const m=new T.Mesh(geo('w09fish'+col,()=>[[-0.3,-0.13,-0.07,0.52,0.26,0.14,col],[-0.52,-0.2,-0.04,0.24,0.4,0.08,shade(col,0.8)],[-0.05,0.13,-0.03,0.2,0.1,0.06,shade(col,0.8)],[0.08,0,0.07,0.07,0.07,0.02,INK],[0.08,0,-0.09,0.07,0.07,0.02,INK]],1),glow?MAT.glow:MAT.vox);
    m.position.set((R()-0.5)*(1+n*0.45),(R()-0.5)*1.8,(R()-0.5)*1.6); g.add(m); fs.push(m); }
  g.position.set(x,y,z); if(v<0) g.rotation.y=Math.PI; world.add(g); const ph=R()*9;
  critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; else if(g.position.x<-30) g.position.x=W+30; g.position.y=y+Math.sin(time*0.6+ph)*0.6; for(let i=0;i<fs.length;i++) fs[i].rotation.y=Math.sin(time*9+i*1.3)*0.3; }}); }
function w09Whale(W,y,z,R){ const c='#2c4a86',l='#9fb6d9';
  const m=new T.Mesh(tmpGeo(voxGeo([[-7,-1.6,-1.6,11,3.4,3.2,c],[4,-1.2,-1.4,3.5,2.8,2.8,c],[7.5,-0.6,-1,2,1.8,2,c],[-7,-1.8,-1.4,9,0.5,2.8,l],[-9.5,-0.6,-1,2.6,1.6,2,c],[-11.5,0,-0.6,2.2,1,1.2,c],[-13.6,-0.2,-2.6,2.2,0.7,5.2,c],[0,-2.6,1.4,2.4,1,1.6,c],[0,-2.6,-3,2.4,1,1.6,c],[6.6,0.4,1.4,0.5,0.5,0.1,INK]],1)),MAT.vox);
  m.position.set(R()*W,y,z); world.add(m);
  critters.push({tick(dt,time){ m.position.x+=0.7*dt; if(m.position.x>W+60) m.position.x=-60; m.position.y=y+Math.sin(time*0.35)*1.2; m.rotation.z=Math.sin(time*0.35+1.2)*0.06; }}); }
/* a string of bubbles rising from a spot */
function w09Bubbles(x,y0,z,top,R){ const ms=[], n=5, span=Math.max(2,top-y0), sp=1.5+R()*0.9, ph=R()*9;
  for(let k=0;k<n;k++){ const m=new T.Mesh(geo('w09bub',()=>[[-0.09,-0.09,-0.09,0.18,0.18,0.18,'#dffaff']],1),MAT.soft); world.add(m); ms.push(m); }
  critters.push({tick(dt,time){ for(let k=0;k<n;k++){ const u=(time*sp+ph+k*span/n)%span, m=ms[k]; m.position.set(x+Math.sin(time*2+k*1.7+ph)*0.22,y0+u,z); m.scale.setScalar(0.6+u/span*0.9); } }}); }
function w09GlowJelly(x,y,z,col,R){ const m=new T.Mesh(geo('w09gj'+col,()=>[[-0.5,0,-0.5,1,0.6,1,col],[-0.35,0.6,-0.35,0.7,0.3,0.7,col],[-0.4,-0.9,-0.1,0.12,0.9,0.12,col],[0,-1.2,0.1,0.12,1.2,0.12,col],[0.3,-0.8,-0.2,0.12,0.8,0.12,col]],1),MAT.glow);
  m.position.set(x,y,z); world.add(m); const ph=R()*9, sp=0.5+R()*0.5;
  critters.push({tick(dt,time){ m.position.y=y+Math.sin(time*sp+ph)*1.5; const k=1+Math.sin(time*sp*2+ph)*0.15; m.scale.set(1/k,k,1/k); }}); }
/* a wall right behind the lane, for the places that are indoors: the planks of a hull, or the rock of a cave */
function w09Wall(S,x0,x1,y0,y1,kind,R){ const z=(TH.back||-2.5)-0.04, far=S.far;
  if(kind==='hull'){ const w='#5e3f34', w2='#76523f';
    far.push([x0,y0,z-1,x1-x0,y1-y0,1,w]);
    for(let y=y0+0.9;y<y1;y+=1) far.push([x0,y,z,x1-x0,0.09,0.05,w2]);
    for(let x=x0+2;x<x1-3;x+=6+R()*3){ far.push([x,y0,z,0.5,y1-y0,0.3,w2]);
      for(let py=y0+3.2;py<y1-1.5;py+=5.5){ far.push([x+2.2,py-0.2,z,1.4,1.4,0.12,'#c9a04a']); S.glowFar.push([x+2.45,py+0.05,z+0.1,0.9,0.9,0.08,'#ffd98a']); lamps.push({x:x+2.9,y:py+0.5,z:z+1.6,col:0xffc070,power:1,reach:9}); } } }
  else { const r0='#3a4a6e', r1='#48598a';
    far.push([x0,y0,z-2,x1-x0,y1-y0,2,r0]);
    for(let i=0;i<(x1-x0)*(y1-y0)/14;i++){ const w=2+R()*6, x=x0+R()*(x1-x0-w), y=y0+R()*(y1-y0-1.5); far.push([x,y,z,w,0.5+R()*1.4,0.25+R()*0.6,R()<0.5?r1:shade(r0,0.85)]); }
    for(let x=x0+3;x<x1-3;x+=5+R()*7){ const y=y0+1+R()*(y1-y0-3), c=pick(R,w09Glows); S.glowFar.push([x,y,z,0.35,0.9+R()*0.9,0.3,c],[x+0.45,y,z,0.3,0.5+R()*0.5,0.3,c],[x-0.35,y+0.1,z,0.25,0.4,0.3,c]); lamps.push({x:x+0.2,y:y+0.8,z:z+1.6,col:c,power:0.9,reach:9}); } } }

/* ---------- the world's own creatures (eighths of a tile, facing +x) ---------- */
/* the Lanternjaw: a round, dark anglerfish with a jaw full of needles and a lure on a stalk */
function w09mAngler(){ const c='#3a3f7a',d='#262a58',l='#5a62a8',t='#f4f0ff', b=[[-4.5,1,-3,8,6.6,6,c],[-3.6,0.4,-2.6,6.4,0.8,5.2,d],[-3.6,7.4,-2.4,6,0.8,4.8,c],[-7,2.6,-0.5,2.6,3.6,1,l],[-8.6,1.8,-0.4,1.8,5.2,0.8,c],
    [-1,7.8,-0.4,2.6,1.4,0.8,l],[-2.6,4.8,2.9,3,1.2,0.4,l],[-2.6,4.8,-3.3,3,1.2,0.4,l],...eye(0.4,5,2.9,1.8,1.8,0.9,1,0.7,0.5),[0.4,5,-3.3,1.8,1.8,0.4,WHITE]];
  b.push([3.5,4,-2.6,1,0.6,5.2,d]); for(let i=0;i<4;i++) b.push([3.4,3.2-i*0.0,-2+i*1.3,0.5,0.8,0.3,t]);
  b.push([0.2,8.4,-0.25,0.5,3.6,0.5,d],[0.6,11.6,-0.25,3,0.5,0.5,d]); return b; }
function w09mAnglerJaw(){ const c='#2f3468',t='#f4f0ff', b=[[-0.2,-2.2,-2.8,4.4,2.2,5.6,c],[-0.2,-2.4,-2.6,4,0.4,5.2,'#262a58']]; for(let i=0;i<4;i++) b.push([3.4,0,-2+i*1.3,0.5,0.8,0.3,t]); return b; }
function w09mLure(){ return [[-0.9,-0.9,-0.9,1.8,1.8,1.8,'#fff6b0'],[-0.5,-1.3,-0.5,1,0.4,1,'#ffe060']]; }
/* the Snapclam: two great fluted shells, a pink mouth and a pearl; the lid is a piece of its own that opens */
function w09mClamBase(){ const c='#b58cff',l='#d8c4ff',d='#7d5cc8', b=[[-7,0,-5,14,2.4,10,c],[-6,2.4,-4.4,12,0.6,8.8,'#ff9ac2'],[-7.2,0,4.9,14.4,2.4,0.3,d]];
  for(let i=-3;i<=3;i++) b.push([i*2-0.4,0.2,5.1,0.8,2,0.2,l]); b.push([-1.4,2.6,-1.6,2.8,2.2,2.8,'#ffffff'],[-0.9,4.4,-1.1,1.4,0.6,1.4,'#e8f4ff']); return b; }
function w09mClamLid(){ const c='#c29cff',l='#e2d2ff',d='#8a66d6', b=[[-7,0,-10,14,2,10,c],[-5.6,2,-9,11.2,1.2,8,l],[-3.4,3.2,-7.4,6.8,0.8,5.4,c],[-7.2,0,-0.3,14.4,2,0.3,d]];
  for(let i=-3;i<=3;i++) b.push([i*2-0.4,0.3,-0.5,0.8,1.6,0.2,l]); for(let i=0;i<6;i++) b.push([-6+i*2.3,-0.6,-0.6,0.8,0.7,0.4,'#ffffff']); return b; }
/* the Bobbin: a yellow seahorse with a curled tail and a crest */
function w09mHorse(){ const c='#ffc23a',d='#e0901a',l='#ffe08a', b=[[-1.6,2.4,-1.4,3.2,4.4,2.8,c],[-1.2,6.6,-1.2,3,2.2,2.4,c],[1.6,7,-0.7,2.4,1,1.4,c],[3.8,7.1,-0.5,0.6,0.8,1,d],
    [-1.4,1,-1.2,2.4,1.6,2.4,c],[-0.4,-0.2,-1,2,1.4,2,d],[1,0.4,-0.8,1.2,1.2,1.6,c],[1.4,1.4,-0.6,1,0.8,1.2,d],[1.4,3,1.3,1,2.4,0.2,l],
    [-2.6,7.4,-0.4,1.2,2.4,0.8,d],[-2.2,4,-0.4,0.8,2,0.8,d],[-2.6,8.8,-0.3,0.8,0.8,0.6,'#ff6a5a'],...eye(0.6,7.4,1.2,1.2,1.2,0.6,0.7,0.5,0.3),[0.6,7.4,-1.6,1.2,1.2,0.4,WHITE]];
  for(let i=0;i<3;i++) b.push([-1.62,3+i*1.3,-1.42,3.24,0.3,2.84,l]); return b; }
/* skins for shared monsters: a lantern fish for the Wisps, a silver flying fish for the Snappers */
function w09mLanternFish(){ return [[-2.4,1.2,-1.4,4.8,3.2,2.8,'#8ae8ff'],[-4,1.6,-0.4,1.8,2.4,0.8,'#5ac8f0'],[1.8,1.6,-1.2,1.4,2.4,2.4,'#b8f4ff'],[2.6,4.2,-0.2,0.4,1.8,0.4,'#5ac8f0'],[2.2,5.8,-0.6,1.4,1.4,1.2,'#ffffff'],
  [1.4,3,1.42,0.9,0.9,0.1,INK],[1.4,3,-1.52,0.9,0.9,0.1,INK],[-1.6,1.6,1.42,2.6,0.4,0.1,'#e6fdff']]; }
function w09mFlyfish(){ return mSnapper('#cfe4f4','#5a8ad0').concat([[-3.4,2.4,-0.3,6.8,0.4,1.6,'#9fc8f0']]); }

/* ---------- blocks ---------- */
/* clam shells as bouncy blocks: fluted, with a pearly rim */
BOUNCE_LOOKS.deepClam=function(g,part,c){ PX(g,c[0],0,0,16,16);
  for(let x=1;x<16;x+=4){ PX(g,c[1],x,0,2,16); PX(g,c[2],x+2,0,1,16); }
  PX(g,'#fff4fa',0,0,16,2); PX(g,c[2],0,14,16,2);
  if(part===1){ PX(g,'#ff9ac2',0,6,16,3); PX(g,'#ffffff',6,6,3,3); PX(g,'#e8f4ff',7,7,1,1); } };

/* ---------- the Lanternjaw ---------- */
/* An anglerfish. He cruises to and fro on his beat with his lure lit (in the trench it is one of the lights to see
   by), and when the hero is in front of him and close, his lure flashes and his jaw drops for a moment (the tell),
   and then he lunges three tiles forward with his mouth open, and drifts back. He cannot be stomped, but a star or a
   dash puts his light out. Put him in water. */
defEnemy('deepAngler',{w:1.3,h:1.1,fly:true,glowing:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.dir=-1; e.st=0; e.stT=0; e.cool=0.8; e.sp=d.sp||1.1; },
  mesh(){ const g=G1('w09Angler',w09mAngler), u=g.userData; u.jaw=vmesh('w09AnglerJaw',w09mAnglerJaw); u.jaw.position.set(-0.3*S8,3.4*S8,0); g.add(u.jaw);
    u.lure=vmesh('w09Lure',w09mLure,MAT.glow); u.lure.position.set(3.4*S8,10.6*S8,0); g.add(u.lure); return g; },
  tick(e,dt){ const p=player; e.cool-=dt; e.stT-=dt;
    const go=(vx)=>{ const nx=e.x+vx*dt, fx=Math.floor(nx+Math.sign(vx)*0.7), ok=waterAt(nx,e.y+0.2)&&waterAt(nx,e.y+0.9)&&!solidAt(fx,Math.floor(e.y+0.2))&&!solidAt(fx,Math.floor(e.y+0.9));
      if(ok) e.x=nx; return ok; };
    if(e.st===0){ e.y+=(e.oy+Math.sin(e.t*1.3)*0.25-e.y)*Math.min(1,dt*2);
      if(!go(e.dir*e.sp)||(e.dir<0&&e.x<e.ox-e.rx)||(e.dir>0&&e.x>e.ox+e.rx)) e.dir=-e.dir;
      const dx=p.x-e.x; if(e.cool<=0&&!p.dead&&Math.sign(dx)===e.dir&&Math.abs(dx)<4.6&&Math.abs(p.y+p.h*0.5-e.y-0.5)<1.6){ e.st=1; e.stT=0.65; if(onScreen(e)){ soundAt(e.x); sfx.bump(); } } }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=0.45; if(onScreen(e)){ soundAt(e.x); sfx.swim(); } } }
    else if(e.st===2){ if(!go(e.dir*6.5)) e.stT=0; if(e.stT<=0){ e.st=3; e.stT=1.3; } }
    else { go(-e.dir*1.4); if(e.stT<=0){ e.st=0; e.cool=1.6; } } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir; m.rotation.z=Math.sin(time*1.6+e.ox)*0.06;
    const open=e.st===1?0.25+Math.sin(time*40)*0.06:e.st===2?0.55:e.st===3?0.2:0.05; u.jaw.rotation.z+=(-open-u.jaw.rotation.z)*Math.min(1,dt*14);
    const fl=e.st===1?(Math.sin(time*30)>0?1.6:0.7):1+Math.sin(time*3+e.ox)*0.12; u.lure.scale.setScalar(e.st===1?1.3:1);
    glowAt(e.x+e.dir*0.45,e.y+1.4,0.4,0xfff0a0,fl,6.5); }});

/* ---------- the Snapclam ---------- */
/* A giant clam on the sea bed or a ledge. Shut, it is a springboard: land on it out of the water and it throws you
   higher than any jump (about 7 tiles), and touching it anywhere else does nothing. Every few seconds it shivers
   (the tell), gapes for a second and a half with its pearl showing, and while it gapes it bites whoever touches it.
   `per` is how long a whole round takes (default 4.2 seconds) and `phase` where in it the clam starts. */
defEnemy('deepClam',{w:1.7,h:0.8,fly:true,heavy:true,noFreeze:true,
  init(e,d){ e.per=d.per||4.2; e.u=(d.phase||0)%e.per; e.open=false; e.warn=false; e.y=d.y; },
  mesh(){ const g=G1('w09ClamBase',w09mClamBase), u=g.userData; u.lid=vmesh('w09ClamLid',w09mClamLid); u.lid.position.set(0,2.4*S8,5*S8); g.add(u.lid); return g; },
  tick(e,dt){ e.u=(e.u+dt)%e.per; const was=e.open; e.open=e.u>e.per-1.5; e.warn=!e.open&&e.u>e.per-2.1;
    if(e.open&&!was&&onScreen(e)){ soundAt(e.x); sfx.bump(); } },
  box:e=>[e.y,e.open?1.5:0.8],
  touch(e){ const p=player;
    if(e.open){ hurtPlayer(); return; }
    if(!p.swim&&p.vy<0&&p.y>e.y+0.4){ stompBounce(e.y+0.8); p.vy=19; sfx.bump(); e.u=Math.min(e.u,e.per-2.4); } },
  anim(e,m,dt,time){ const u=m.userData, want=e.open?-1.05:e.warn?-0.08-Math.abs(Math.sin(time*30))*0.08:0; u.lid.rotation.x+=(want-u.lid.rotation.x)*Math.min(1,dt*(e.open?14:8));
    m.position.x=e.x+(e.warn?Math.sin(time*50)*0.04:0); }});

/* ---------- the Bobbin ---------- */
/* A seahorse who bobs up and down where he is put, `ry` tiles either way. He minds nobody, and landing on him from
   the air bounces the hero like a springboard: a row of them at the surface makes a way across open water. */
defEnemy('deepHorse',{w:0.9,h:1.2,fly:true,bouncy:true,harmless:true,noFreeze:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.ry=d.ry===undefined?0.6:d.ry; e.sp=d.sp||1.6; e.t=d.phase||0; e.sq=0; },
  mesh:()=>G1('w09Horse',w09mHorse),
  tick(e,dt){ e.y=e.oy+Math.sin(e.t*e.sp)*e.ry; e.sq=Math.max(0,e.sq-dt*3); },
  bounced(e){ e.sq=1; sfx.bump(); },
  anim(e,m,dt,time){ const p=player; m.scale.x=p&&p.x<e.x?-1:1; const k=1-e.sq*0.25; m.scale.y=k; m.rotation.z=Math.sin(time*2+e.ox)*0.08; }});

/* ---------- the theme ---------- */
THEMES.deep={ music:'deep', air:'bubbles',
  sky:['#c6f7ff','#39aee8','#1560b8'], skyMid:0.55, glowCol:0xeaffff, sunGlow:0.7,
  fog:0x2f8fd6, fogNear:8, fogFar:105,
  hemiSky:0xeaffff, hemiGround:0x8fb8d8, hemiI:0.66, sunI:0.6, sunCol:0xfff6d8, sunDir:[-0.35,0.85,0.4],
  top:'#f2e2b0', topS:['#fff0c4','#e6d199','#f7e7b8','#dcc68a'], dirt:'#5f7799', dirtS:['#52698a','#6f88ab','#48607f'], cap:'#f2e2b0', capL:'#fff6d6', capD:'#b9a06a',
  brick:['#ff8f8f','#d0506a','#ffc4bd'], hard:['#a8734a','#d19a66','#6e4526'], pipe:['#f5b942','#ffe7a0','#b9791c','#5a3508'],
  semi:'plank', plat:['#ffb38a','#d9774f'], dust:'#fff0c9', back:-6,
  liquid:{kind:'void'}, pool:{kind:'water',a:'#3fb6f0',b:'#e6fcff',op:0.28},
  bounce:{kind:'deepClam',cols:['#ff9ac2','#ffc4dc','#d0608e']}, bounceCol:'#ffe0ee', crack:['#c8d4e4','#eef4ff','#8a9ab8'],
  rope:['#3fae5a','#2a7a40','#ffd166'], bumper:['#ff7a3a','#fff4e6','#ffe14d'], door:['#6e4a3a','#a8734a','#ffd166'],
  geyser:['#dffaff','#ffffff'], cart:['#8a6248','#ffd166','#3a2630'], rail:['#55637f','#6e4a3a'], scale:['#ffc9a8','#c98a6a'],
  wispCol:0x9ff0ff, disc:['#fff6c9','#fff0a0','#f0b84a'], bloom:0.9, hi:0.1, sat:1.08,
  skins:{wisp:w09mLanternFish, snapper:w09mFlyfish},
  looks:[null,
    /* 9-2: the kelp forest, green and gold */
    {sky:['#b4f5c8','#27a08a','#0c5560'],fog:0x1f8f80,hemiSky:0xe0ffe8,hemiGround:0x5fa890,sunCol:0xf0ffd0,pool:{kind:'water',a:'#3fd0a0',b:'#e6fff2',op:0.26}},
    /* 9-3: deeper, in violet light, where the wreck lies */
    {sky:['#b59cff','#5b3fb8','#24155e'],fog:0x4a38a8,hemiSky:0xe0d0ff,hemiGround:0x6a58b0,hemiI:0.6,sunI:0.5,sunCol:0xffc9e8,bloom:1.05,pool:{kind:'water',a:'#7a6af0',b:'#f0e0ff',op:0.26}},
    /* 9-4: the trench, nearly black, lit by whatever glows */
    {sky:['#33429c','#151d5a','#060924'],fog:0x0e1648,fogNear:6,fogFar:80,hemiSky:0x8fa0ff,hemiGround:0x2a3070,hemiI:0.5,sunI:0.28,sunCol:0x9fb8ff,bloom:1.25,hi:0.25,darkAmb:0x1c2450,
      pool:{kind:'water',a:'#3a4fd0',b:'#bcd0ff',op:0.3}},
    /* 9-5: back up to the surface, under the moon and the stars */
    {sky:['#0e1a4a','#1e3c86','#3a6ab8'],skyMid:0.5,fog:0x1a3270,fogNear:8,fogFar:95,hemiSky:0xb8c8ff,hemiGround:0x3a4a88,hemiI:0.56,sunI:0.42,sunCol:0xd0dcff,sunDir:[0.4,0.8,0.45],
      glowCol:0xd8e4ff,sunGlow:0.6,stars:0.8,shoot:1,disc:['#f4f2ff','#ffffff','#a8b0d8'],bloom:1.1,hi:0.16,air:'bubbles',night:true,
      pool:{kind:'water',a:'#3a5ad0',b:'#e0e8ff',op:0.3},grade:{shadow:[0.92,0.95,1.12],high:[1.04,1.02,1.04]}}],

  /* The far view: the sea bed running off into the haze, with reefs, kelp, a wreck, old columns and giant shells on
     it, light slanting down from above, fish crossing and bubbles rising. A level can say where the sea bed stands
     higher (`floor`: [x0,x1,top,z from]), where the surface is (`surf`), where there is a wall behind the lane
     (`walls`: [x0,x1,y0,y1,'hull' or 'rock']), or that it is a cave (`cave`). */
  scenery(S,R){
    const W=S.W, H=S.H, Lv=S.L, st=Lv.look===null?Lv.stage:Lv.look, far=S.far, back=TH.back||-2.5, dark=st===3, night=st===4, surf=Lv.surf, segs=Lv.floor||[];
    const fy=(x,z)=>{ for(const s of segs) if(x>=s[0]&&x<s[1]&&z>=(s[3]===undefined?-999:s[3])) return s[2]; return 1.6; };
    const land=y=>surf!==undefined&&y>surf;
    const sand=dark?'#8a90b8':'#e9d9a8', rk=dark?'#2e3a66':'#56698c';
    far.push([-90,-40,-150,W+180,41.3,150+back-0.02,rk],[-90,1.3,-150,W+180,0.3,150+back-0.02,sand]);
    for(const s of segs){ const zf=s[3]===undefined?-150:s[3]; far.push([s[0],s[2]-60,zf,s[1]-s[0],59.7,back-0.02-zf,rk],[s[0],s[2]-0.3,zf,s[1]-s[0],0.3,back-0.02-zf,land(s[2])?'#f2e2b0':sand]); }
    for(let i=0;i<W*0.7;i++){ const x=-40+R()*(W+80), z=back-0.6-R()*70; if(fy(x,z)!==1.6) continue; far.push([x,1.6,z,3+R()*8,0.04+R()*0.1,0.4+R()*1.1,dark?(R()<0.5?'#9aa0c8':'#7a80a8'):(R()<0.5?'#f6e8bc':'#d6c38c')]); }
    /* big shapes far off: sea mounts, with a reef on top of each */
    for(let x=-50;x<W+50;x+=22+R()*26){ const z=-46-R()*30, y=fy(x,z); if(land(y)) continue; const top=y+5+R()*9; hill(far,x,top,z,12+R()*14,dark?pick(R,['#28305a','#2e3866']):pick(R,w09Rock),R,false); w09Reef(S,x,top,z+2.3,1.8+R()*1.4,R,dark||night); }
    /* reefs at every depth */
    for(let x=-30;x<W+30;x+=5+R()*8){ const z=back-1.6-R()*R()*55, y=fy(x,z); if(land(y)) continue; w09Reef(S,x,y,z,0.8+R()*1.2-z*0.03,R,dark||(night&&R()<0.4)); }
    /* kelp, thick in the forest */
    for(let x=-30;x<W+30;x+=(st===1?2.2:9)+R()*(st===1?3:9)){ const z=back-1-R()*(st===1?46:34), y=fy(x,z); if(land(y)) continue;
      const k=1.5-z*0.035, room=(surf!==undefined?surf:H+5)-y-1, n=Math.max(3,Math.min(Math.floor(room*8/(4*k)),7+((R()*10)|0)));
      put(S.flora,w09dKelp(R,n,dark?'#2a7a6a':night?'#2f7a6a':pick(R,w09Kelp),k),x*8,y*8,z*8,1.6+R()); }
    /* palms on whatever stands above the water */
    for(const s of segs) if(land(s[2])) for(let x=s[0]+3;x<s[1]-3;x+=5+R()*7){ const z=back-1.5-R()*Math.min(40,back-2-(s[3]===undefined?-60:s[3])); if(x>-60&&x<W+60) put(S.flora,w09dPalm(R),x*8,s[2]*8,z*8,0.5); }
    /* set pieces: a wreck, a row of columns, giant shells */
    if(!dark&&!land(fy(W*0.3,-30))) w09Ship(W*0.3+R()*16,fy(W*0.3,-30)+1.2,-30,1.25,0.13,R);
    if(st===2){ w09Ship(W*0.74,2.4,-19,1.5,-0.1,R); w09Ship(W*0.08,2.6,-40,1.2,0.2,R); }
    if(!dark&&!land(fy(W*0.66,-24))) w09Ruins(S,W*0.66+R()*14,1.6,-24-R()*6);
    for(let x=18+R()*30;x<W;x+=45+R()*40){ const z=back-4-R()*12, y=fy(x,z); if(!land(y)) w09GiantShell(S,x,y,z,0.7+R()*0.7,R); }
    /* in the trench: walls of rock to either side far off, with crystals on their ledges, and glowing jellies drifting */
    if(dark){ for(let z=back-6;z>-80;z-=4+R()*6) for(let x=-40;x<W+40;x+=8+R()*14){ const w=2+R()*4, y=2+R()*(H-4);
        if(R()<0.35){ far.push([x,y,z,w,0.7,2.4,'#2a3460']); S.glowFar.push([x+w*0.3,y+0.7,z+1,0.35,0.7+R()*1.3,0.35,pick(R,w09Glows)],[x+w*0.3+0.5,y+0.7,z+1.2,0.3,0.5+R()*0.6,0.3,pick(R,w09Glows)]); } }
      for(let i=0;i<Math.ceil(W/5);i++) w09GlowJelly(-10+R()*(W+20),4+R()*(H-6),back-2-R()*26,pick(R,['#ff8fe0','#7df9ff','#b58cff']),R); }
    w09Shafts(W,H,R,[0xffffff,0xd8ffd0,0xe6d0ff,0x8fa8ff,0xc8d8ff][st],Math.ceil(W/(dark?18:night?10:6)),[0.11,0.1,0.075,0.04,0.06][st]);
    /* a whale, a long way off */
    if(!dark) w09Whale(W,(surf!==undefined?surf:H)-5,-72,R);
    /* walls behind the indoor parts */
    for(const w of Lv.walls||[]) w09Wall(S,w[0],w[1],w[2],w[3],w[4],R);
    /* clusters of glowing crystal on the rock where a level wants a light to see by */
    for(const q of Lv.lights||[]){ const c=pick(R,w09Glows), z=back-0.04, x=q[0]+0.3, y=q[1]+0.6;
      S.glowFar.push([x,y,z,0.4,1.2,0.4,c],[x+0.5,y,z,0.35,0.7,0.35,c],[x-0.4,y+0.1,z,0.3,0.5,0.3,c],[x+0.15,y+1.2,z,0.15,0.3,0.15,WHITE]); lamps.push({x:x+0.2,y:y+0.6,z:z+2,col:c,power:1.2,reach:9}); }
    /* where there is a surface: the water's top seen from below, the sun or the moon above it, and clouds */
    if(surf!==undefined){
      const sm=new T.Mesh(tmpGeo(new T.PlaneGeometry(W+200,150,1,1)),liquidMat(night?{a:'#2a4ab0',b:'#d8e4ff',op:0.5}:{a:'#43b8ee',b:'#ecfdff',op:0.5},0)); sm.geometry.rotateX(-Math.PI/2); sm.material.side=T.DoubleSide; sm.position.set(W/2,surf,back-75.02); sm.renderOrder=1; world.add(sm);
      skyDisc(TH.disc,null,H-3.5);
      for(let x=-40;x<W+40;x+=12+R()*12) S.addCloud(x,surf+6+R()*6,-36-R()*40,R,night?'#6a7ab8':null,0.3+R()*0.3);
      /* buoys at the surface far off, with a light each under the moon */
      if(night) for(let x=10+R()*20;x<W;x+=30+R()*30){ const z=-14-R()*20; put(far,scaled(w09dBuoy(),1/8*1.6),x,surf-0.3,z); S.glowFar.push([x-0.15,surf+1.55,z-0.15,0.3,0.3,0.3,'#ffe48a']); }
    }
    /* fish in schools, at every distance */
    const cols=dark||night?['#7df9ff','#b6f24a','#ff8fe0','#ffd166']:['#ffb347','#ff6b9d','#ffe14d','#ffffff','#7ee0ff','#ff8a5c'];
    for(let i=0;i<Math.ceil(W/16);i++){ const z=Math.max(back-(Lv.cave?9:22),-3.4-R()*20), y=3.5+R()*((surf!==undefined?surf:H)-6.5);
      w09School(W,R()*W,y,z,4+((R()*5)|0),pick(R,cols),(R()<0.5?-1:1)*(0.8+R()*1.2),R,(dark||night)&&R()<0.7); }
    /* strings of bubbles from the sea bed beside the lane */
    const tl=Lv.tiles;
    for(let x=4+((R()*6)|0);x<W-2;x+=7+((R()*9)|0)){ let ty=0; while(ty<H&&tl[ty*W+x]===GROUND) ty++; if(!ty||ty>=H-3) continue;
      let top=ty; while(top<H&&tl[top*W+x]!==GROUND) top++; const wv=Lv.waters.find(q=>x>=q.x0&&x<q.x1&&ty>=q.y0&&ty<q.y1); if(!wv) continue;
      w09Bubbles(x+0.5,ty+0.2,back+0.5+R()*(-back-2),Math.min(top,wv.y1-0.3),R); }
    S.addMotes(0xdffaff,Math.round(W*H/26),0.1,-1.1,true);
    S.addWeather('bubble',{n:40});
  },
  /* On the sea bed: corals, sponges, anemones, kelp, shells and urchins, and whatever each level adds (barrels and
     amphorae by the wreck, glowing crystals in the trench); on dry ground, a beach with palms, or the deck of a ship. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, Lv=S.L, st=Lv.look===null?Lv.stage:Lv.look, zm=Math.max(1.7,-D.back-0.7), zb=(a,b)=>D.zb(Math.min(a,zm-0.3),Math.min(b,zm)), dark=st===3;
    const gx=D.x+0.5, lamp=(c,p)=>lamps.push({x:gx,y:D.ty+0.9,z:-1.8,col:c,power:p||0.9,reach:8});
    if(!D.wet){
      if(!D.open) return;
      if(Lv.surf!==undefined&&!dark){
        if(r<0.1&&D.free(6)) put(S.flora,w09dPalm(R),D.jx(),y,zb(2.6,5),0.55);
        else if(r<0.32) put(S.flora,w09dGrass('#9bd95a'),D.jx(),y,zb(1.2,5.4),1.6);
        else if(r<0.42) put(S.near,dRock(pick(R,['#e0c9a0','#cdb68c'])),D.jx(),y,zb(1.2,5));
        else if(r<0.52) put(S.near,w09dShell(pick(R,['#ffc2d6','#fff2c2','#c9b8ff'])),D.jx(),y,zb(1.2,5));
        else if(st===4&&r<0.56&&D.free(2)){ const jx=D.jx(), jz=zb(1.4,4); put(S.near,w09dLantern(),jx,y,jz); put(S.glow,[[-0.8,3.2,-0.8,1.6,2,1.6,'#ffd98a']],jx,y,jz); lamp(0xffc070,1.1); }
        if(R()<0.16) put(S.near,w09dStar(pick(R,['#ff8fa8','#ffb347'])),D.jx(),y,D.zf());
      } else if(st===2){
        if(r<0.12&&D.free(2)) put(S.near,w09dBarrel(),D.jx(),y,zb(1.4,5));
        else if(r<0.22&&D.free(2)) put(S.near,w09dAmphora(),D.jx(),y,zb(1.4,5));
        else if(r<0.32&&D.free(2)) put(S.near,dCrate(pick(R,['#a8734a','#8a5a3c'])),D.jx(),y,zb(1.4,5));
        else if(r<0.4&&D.free(2)){ const jx=D.jx(), jz=zb(1.4,4); put(S.near,w09dLantern(),jx,y,jz); put(S.glow,[[-0.8,3.2,-0.8,1.6,2,1.6,'#ffd98a']],jx,y,jz); lamp(0xffc070,1.1); }
      } else {
        if(r<0.14&&D.free(2)) put(S.near,w09dSpire('#5a6f96'),D.jx(),y,zb(1.4,5));
        else if(r<0.26&&D.free(2)){ const c=pick(R,w09Glows); put(S.glow,dCrystal(c),D.jx(),y,zb(1.4,5)); if(R()<0.6) lamp(c,1); }
        else if(r<0.34){ const c=pick(R,w09Glows); put(S.glow,dShroom(c),D.jx(),y,zb(1.2,5)); }
        else if(r<0.46) put(S.near,dRock('#6f84a8'),D.jx(),y,zb(1.2,5));
      }
      return;
    }
    const c=pick(R,w09Coral), kelp=st===1?0.2:0.05;
    let q=0.09;
    if(r<q&&D.free(2)){ const m=w09dBranch(c,R); put(S.near,m,D.jx(),y,zb(1.5,5.4)); if(dark&&R()<0.5){ const p=m[1]; put(S.glow,[[p[0],p[1],p[2],p[3],p[4],p[5],shade(c,1.3)]],D.jx(),y,zb(1.5,5)); } }
    else if(r<(q+=0.07)) put(S.near,w09dBrain(c),D.jx(),y,zb(1.3,5.4));
    else if(r<(q+=0.07)&&D.free(2)) put(S.near,w09dTubes(c,R),D.jx(),y,zb(1.5,5.4));
    else if(r<(q+=0.07)) put(S.flora,w09dAnemone(pick(R,['#ff8fc7','#ff9a4d','#b58cff','#7ee0d0'])),D.jx(),y,zb(1.3,5.2),3);
    else if(r<(q+=kelp)&&D.open){ let h=0; while(h<8&&D.free(h+1)) h++; if(h>=3) put(S.flora,w09dKelp(R,Math.min(h*2-1,5+((R()*9)|0)),dark?'#2a7a6a':pick(R,w09Kelp)),D.jx(),y,zb(1.6,5.4),2.2); }
    else if(r<(q+=0.1)) put(S.flora,w09dGrass(dark?'#2f8f7a':pick(R,['#4fbf6a','#3fae8a'])),D.jx(),y,zb(1.2,5.4),2.6);
    else if(r<(q+=0.035)){ const jx=D.jx(), jz=zb(1.6,5); put(S.near,w09dClam(pick(R,['#ffb3d0','#c9b8ff','#ffd9a8'])),jx,y,jz); put(S.glow,[[-0.8,1.9,-0.5,1.6,1.6,1.6,'#ffffff']],jx,y,jz); if(dark) lamp(0xdfe8ff,0.8); }
    else if(r<(q+=0.05)) put(S.near,dRock(pick(R,['#6f84a8','#8094b8'])),D.jx(),y,zb(1.2,5.4));
    else if(r<(q+=0.03)) put(S.near,w09dUrchin(),D.jx(),y,zb(1.2,5));
    else if(st===2&&r<(q+=0.07)&&D.free(2)) put(S.near,pick(R,[w09dAmphora,w09dBarrel,w09dAnchor])(),D.jx(),y,zb(1.5,5));
    else if(dark&&r<(q+=0.09)&&D.free(2)){ const g=pick(R,w09Glows); put(S.glow,dCrystal(g),D.jx(),y,zb(1.4,5)); lamp(g,1); }
    const f=R();
    if(f<0.1) put(S.near,w09dStar(pick(R,['#ff8fa8','#ffb347','#ff6b6b'])),D.jx(),y,D.zf());
    else if(f<0.18) put(S.near,w09dShell(pick(R,['#ffc2d6','#fff2c2','#c9b8ff'])),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* Open water has no roof, so a firm downward current along the top keeps a swimmer from rising over everything. */
function w09Lid(B,x0,x1,y,h){ B.wind(x0,y,x1,y+(h||9),0,-60); return B; }
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w09Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

function w09stub(){ const B=LevelBuilder(64,'deep'); B.ground(0,63).coins(8,3,3).drop(14,3).drop(22,3).drop(30,3).row(18,5,'?M?').goal(40); return B.L; }
/* 9-1: Sunlit Shallows. Off a sunny beach into a shallow reef: learning to swim and to leap out of the water onto
   rocks, a first current to ride, a sandbar with a Snapclam to bounce from up to a ledge, the drop-off into deeper
   water with a clam on the bed and Jellies and a Puffer, an islet with a pipe on it, a current that pushes the wrong
   way, and up the slope onto the far beach. The pipe leads to a flooded grotto past the hut. */
function w09l1(){
  const B=LevelBuilder(254,'deep',20);
  B.room(0,223).room(228,253,0,19,true).start(3,12);
  B.set('surf',10.86).set('floor',[[-90,11,12,-36],[196,340,12,-70]]);
  B.ground(0,223).ground(0,10,12).ground(11,38,4).water(11,0,196,10);
  B.sign(3,'Dive in! Under water, tap {jump} to swim up. Let go and you sink.',12).row(6,15,'?M?');
  /* the shallows: a trail of coins down, blocks to bump from below, the first drop among the coral */
  B.coins(13,9,1).coins(14,8,1).coins(15,7,1).coins(16,6,1).row(20,8,'?B?').enemy('jelly',27,7,{ry:1.4}).coins(29,5,3).drop(33,5);
  /* a rock standing out of the sea, with a way under it at the bottom */
  B.sign(35,'At the top of the water, {jump} leaps right out of it.',4);
  B.ground(39,45,14).clear(39,2,45,4).coins(40,3,5).row(41,17,'?B?').enemy('snippy',44,14);
  /* the first current, with coins along it, a Puffer underneath and urchins on the bed */
  B.sign(48,'A current! Stop swimming and let it carry you.',2);
  B.wind(49,6,78,9,10,0); for(let x=50;x<=77;x+=2) B.coins(x,x%4===2?8:7,1);
  B.enemy('puffer',58,3.5,{rx:3}).spikes(66,70,2).coins(66,3,5);
  /* the sandbar: a Snapclam to bounce from, up to the ledge with the second drop */
  B.ground(82,99,12).sign(83,'A Snapclam! Land on it while it is shut, and hold {jump} to fly.',12);
  B.enemy('deepClam',89,12).row(87,16,'====').coins(87,17,2).drop(90,17);
  B.checkpoint(94,12).row(96,15,'?M?');
  /* the drop-off: a Snapper leaping at the surface, a clam on the bed, Jellies, a hidden life */
  B.enemy('snapper',103,11,{rise:3.4}).enemy('deepClam',109,2,{phase:1.5}).arc(107,4,5);
  B.enemy('jelly',118,5,{ry:2}).row(122,8,'I').enemy('jelly',126,7,{ry:2,sp:1.3}).coins(120,3,8);
  /* for Splosh: a ledge high over open water */
  B.row(130,17,'===').coins(130,18,3);
  /* an islet with a pipe on it, and a lone pillar for Blorp */
  B.ground(140,148,13).warp(142,2,'in',false,13).fill(148,13,148,17,HARD).coins(148,18,1).enemy('puffer',137,5,{rx:2});
  /* for Pip: coins far out from the islet */
  B.coins(153,16,4);
  /* a current along the bottom that pushes back: swim over it */
  B.sign(151,'Some currents push the wrong way. Swim around them.',2);
  B.wind(153,2,172,5,-14,0).coins(155,7,14).enemy('jelly',164,8.5,{ry:1}).enemy('puffer',176,4,{rx:2});
  /* up the slope and out onto the beach */
  B.ground(180,183,4).ground(184,187,6).ground(188,191,8).ground(192,196,10).ground(197,223,12);
  B.coins(180,5,2).coins(184,7,2).coins(188,9,2).enemy('snippy',203,12);
  B.warp(199,2,'out',true,12);
  B.goal(204,12);
  /* the grotto: flooded, with a clam on the bed and the third drop down among the coins */
  w09Hut(B,228,253,20).fill(229,12,252,19,GROUND).water(229,0,252,9);
  B.warp(231,2,'in',true).coinBox(235,3,240,5).enemy('deepClam',244,2,{phase:2}).drop(237,7).row(236,10,'?L?').warp(249,2,'out');
  return B.L;
}
/* 9-2: Kelp Currents. A green-gold forest of kelp where the water never keeps still: a current to ride, one that
   presses down on a bed of urchins, an Inky or two, then up into a cave of air where bubbles from the vents lift
   you to a high shelf; down again through a pool to the rapids, a fast current in a rocky channel with a nook in its
   roof, and up into the last cave and the flag. A pipe there leads to a dry grotto with a Snapclam in it. */
function w09l2(){
  const B=LevelBuilder(282,'deep',20);
  B.room(0,251).room(256,281,0,19,true);
  B.set('walls',[[104,152,7,20,'rock'],[206,252,7,20,'rock'],[256,282,0,20,'rock']]);
  B.ground(0,251).water(0,0,103,23); w09Lid(B,0,103,15);
  B.sign(4,'The kelp forest. Tap {jump} to swim, and hold {down} to sink faster.');
  B.row(9,5,'?M?').coins(14,3,4).enemy('snippy',19).enemy('inky',24,8);
  /* for Splosh: coins up where the water pushes everybody else back down */
  B.coins(8,16,12);
  B.fill(30,2,32,19,GROUND).clear(30,8,32,11).coins(30,9,3);
  /* a current to ride, with the first drop in it */
  B.sign(34,'The kelp is full of currents. Ride the ones that go your way.');
  B.wind(36,6,62,9,11,0); for(let x=37;x<=61;x+=2) B.coins(x,x%4===1?8:7,1);
  B.drop(57,7).enemy('jelly',46,12,{ry:1.5}).enemy('puffer',50,3.5,{rx:3});
  B.fill(64,2,66,19,GROUND).clear(64,3,66,6).coins(64,4,3);
  /* a current that presses down on a bed of urchins; Rocko's coins among the spines */
  B.sign(68,'This current pushes down. Keep swimming!');
  B.spikes(72,90,2).wind(72,3,90,14,0,-14).arc(73,8,17).coins(76,3,3).coins(85,3,3);
  B.enemy('inky',94,9).enemy('puffer',98,5,{rx:2.5});
  /* under the wall, up through a pool into a cave full of air */
  B.fill(104,17,151,19,GROUND).fill(104,7,106,16,GROUND).water(104,0,112,6).ground(113,146,7).coins(108,3,4);
  B.sign(115,'Air! A bubble from a vent is a lift. Step off before it pops.',7).checkpoint(119,7).row(116,11,'?M?');
  /* the bubble lift up to the high shelf, and the second drop */
  B.bubbles(126,7,9,1.7,4.5).row(133,13,'=====').coins(133,14,3).drop(136,14);
  /* for Blorp: a lone post; for Tumble: a cracked door into a cache */
  B.fill(140,7,140,13,HARD).coins(140,14,1);
  B.fill(142,7,145,9,HARD).clear(143,7,145,8).cracked(142,7,142,8).coinBox(143,7,145,8);
  /* down through the second pool and under the wall to the sea again */
  B.clear(147,2,151,6).water(147,0,151,6).fill(150,7,151,16,GROUND).water(152,0,205,23); w09Lid(B,152,205,15);
  B.enemy('inky',159,9).coins(156,4,6).enemy('deepClam',163,2,{phase:1});
  /* the rapids: a fast current down a rocky channel, Jellies in it, and a hidden life up in a nook */
  B.sign(165,'Rapids ahead! Let them take you.');
  B.ground(168,196,5).fill(168,11,196,19,GROUND).wind(168,5,196,10,12,0);
  B.coins(170,7,8).enemy('jelly',178,8,{ry:0.6}).clear(182,11,184,12).row(183,12,'I').coins(186,7,8).enemy('jelly',191,6.5,{ry:0.6,sp:1.3});
  B.enemy('puffer',201,7,{rx:2});
  /* up into the last cave: a Spikit on a ledge of coins for Nutmeg, a pipe, and the flag */
  B.fill(206,17,251,19,GROUND).fill(206,7,207,16,GROUND).water(206,0,211,6).ground(212,251,7).coins(208,3,3);
  B.warp(216,2,'in',false,7).row(220,11,'=====').coins(220,12,5).enemy('spikit',222,12).warp(228,2,'out',true,7);
  B.goal(232,7);
  /* the grotto: a Snapclam to bounce up to the third drop */
  w09Hut(B,256,281,20).fill(257,13,280,19,GROUND);
  B.warp(258,2,'in',true).enemy('deepClam',264,2,{phase:0.5}).row(266,7,'====').drop(268,8).coinBox(271,3,274,5).warp(277,2,'out');
  return B.L;
}
/* 9-3: The Salty Muffin. Into the wreck in the violet deep. In through a hole in the bow to the flooded fo'c'sle,
   through a door to the cargo hold, where a pocket of air is trapped over waist-deep water and crates; a key there
   opens the way to the flooded galley, up through a hatch to the half-flooded cabin over it with the second key,
   and a door from there to a dry cabin where a Snapclam throws you up to a shelf. The second key opens the
   captain's cabin, still full of air, where the flag stands, and a door off it to the ship's strongroom. */
function w09l3(){
  const B=LevelBuilder(210,'deep',22);
  B.room(0,179).room(184,209,0,21,true);
  B.set('walls',[[30,180,0,22,'hull'],[184,210,0,22,'hull']]);
  B.ground(0,179).water(0,0,29,25); w09Lid(B,0,29,17);
  B.sign(4,'The wreck of the Salty Muffin lies ahead. Mind who lives in it now.');
  B.row(9,5,'?M?').coins(14,3,4).enemy('snippy',17).enemy('deepAngler',22,7,{rx:3}).coins(6,18,10);
  /* the hull: its roof, the bow with a hole low down, the deck between, and the walls of the cabins */
  B.fill(30,19,179,21,HARD).fill(30,2,31,18,HARD).clear(30,3,31,5).fill(32,9,129,9,HARD).fill(32,10,61,18,HARD);
  B.fill(61,2,62,8,HARD).fill(95,10,95,18,HARD).fill(129,10,129,18,HARD).fill(176,2,179,18,HARD);
  /* the fo'c'sle, flooded: a Jelly, urchins with coins for Rocko, the first drop, and a door */
  B.water(30,0,60,8).coins(33,4,3).enemy('jelly',39,5,{ry:1.6}).spikes(44,47,2).coins(44,3,4).drop(50,6).enemy('puffer',53,4,{rx:2});
  B.sign(56,'Doors go somewhere. Stand at one and press {down}.').door(59,2,'a');
  /* the cargo hold: air over waist-deep water, crates to climb, the first key, and its lock */
  B.door(64,2,'a').water(63,0,94,3);
  B.fill(68,2,71,4,HARD).fill(76,2,80,5,HARD).checkpoint(78,6).row(73,8,'?M?').enemy('snippy',86);
  B.fill(88,2,91,5,HARD).row(88,6,'H').key(90,6).coins(66,5,1);
  B.sign(85,'A key opens a lock. Carry it to the gate.',2).locks(95,2,95,8);
  /* the galley, flooded; a hatch in its roof up to the cabin over it */
  B.water(96,0,128,11).enemy('inky',103,5).coins(98,3,5).clear(110,9,112,9).coinCol(111,4,4).enemy('jelly',120,5,{ry:2});
  /* the cabin over the galley: the second key on a shelf, and a door on a crate */
  B.fill(99,10,103,12,HARD).door(101,13,'b').row(118,14,'====').key(120,15).enemy('puffer',115,10.8,{rx:3}).coins(105,13,4);
  B.locks(129,2,129,8);
  /* the dry cabin behind the door: a Snapclam to throw you up to the second drop */
  B.door(66,10,'b').enemy('deepClam',76,10).row(78,15,'====').drop(80,16).coins(84,10,6).row(90,13,'?');
  /* the captain's cabin, still full of air: a cracked door for Tumble, a high shelf for Pogo, a door, and the flag */
  B.coins(131,3,3).fill(134,2,137,4,HARD).clear(135,2,137,3).cracked(134,2,134,3).coinBox(135,2,137,3);
  B.row(141,9,'==').coins(141,10,2).enemy('snippy',143).door(146,2,'x');
  B.goal(152);
  /* the strongroom: chests of coins and the third drop */
  w09Hut(B,184,209,22);
  B.door(186,2,'x').fill(190,2,193,3,HARD).coinBox(190,4,193,5).fill(195,2,199,4,HARD).drop(197,6).coins(195,5,5).row(201,6,'?L?').fill(203,2,206,3,HARD).coinBox(203,4,206,5);
  return B.L;
}
/* 9-4: The Glowing Trench. The first dark level, and a kind one: down a long shaft past drifting Jellies, along the
   bottom where Lanternjaws patrol with their lures lit and urchins carpet the floor, up into a little cave of air
   for the checkpoint, then up the far side on a rising current with lanternfish circling, and out through a gap in
   the rock to a dry ledge and the flag. Glowing crystals on the walls mark the way. A pipe in the cave of air leads
   to a grotto. */
function w09l4(){
  const B=LevelBuilder(180,'deep',44);
  B.room(0,149).room(154,179,0,15,true).start(5,34);
  B.set('dark',0.6).set('lightR',5.2).set('walls',[[0,104,0,34,'rock'],[102,150,34,44,'rock'],[154,180,0,44,'rock']]);
  B.set('lights',[[16,36],[30,26],[21,14],[34,5],[48,5],[62,11],[78,5],[88,5],[98,12],[89,24],[98,30],[110,37],[128,37]]);
  B.fill(0,0,149,33,GROUND).water(0,0,53,47).water(54,0,59,8).water(71,0,103,47); w09Lid(B,0,101,41);
  B.sign(8,'The trench is dark. Lanternjaws and lanternfish carry lights: follow them, and mind their teeth.',34);
  B.coins(12,35,3).row(15,37,'?M?').coins(4,42,8);
  /* nothing gets across the top */
  B.fill(40,34,45,43,GROUND);
  /* the way down: Jellies drifting, a lanternfish, and the first drop half way */
  B.clear(22,2,29,33).coinCol(25,26,6).enemy('jelly',24,28,{ry:1.2,rx:1.5}).drop(26,20).enemy('wisp',25.5,15,{rx:2,ry:1,sp:0.9});
  B.coinCol(26,8,5).enemy('jelly',27,11,{ry:1.5});
  /* the bottom: urchins (and Rocko's coins among them), and two Lanternjaws on patrol */
  B.clear(22,2,97,6).spikes(36,40,2).coins(36,3,5).enemy('deepAngler',46,4,{rx:4}).coins(44,5,5);
  B.spikes(74,77,2).coins(74,3,4).enemy('deepAngler',82,4.5,{rx:4,sp:1.3}).enemy('inky',88,4);
  /* a cave of air off the bottom: the checkpoint, a power-up and a pipe */
  B.clear(54,7,70,13).fill(60,7,70,8,GROUND).coins(55,4,4);
  B.checkpoint(61,9).row(63,12,'M').warp(65,2,'in',false,9).warp(68,2,'out',true,9);
  /* the way up: a rising current, lanternfish circling, and a nook off to one side with the second drop */
  B.clear(90,7,97,33).sign(86,'A rising current. Stop swimming and ride it.').wind(92,5,95,32,0,26);
  for(let y=8;y<=30;y+=3) B.coins(93,y,2);
  B.enemy('wisp',91,16,{rx:1,ry:1.5,sp:1}).enemy('wisp',96,24,{rx:1,ry:1.5,sp:1.2,phase:2}).clear(98,18,101,20).drop(100,19).coins(98,18,2);
  /* out through the gap in the rock to a dry ledge: a cracked door for Tumble and a Spikit for Nutmeg */
  B.fill(102,34,103,43,GROUND).clear(102,34,103,36).fill(102,41,117,43,GROUND).coins(98,35,3);
  B.fill(107,34,110,36,HARD).clear(108,34,110,35).cracked(107,34,107,35).coinBox(108,34,110,35);
  B.row(113,37,'====').coins(113,38,4).enemy('spikit',115,38);
  B.goal(122,34);
  /* the grotto: a lanternfish lights a pile of coins and the third drop */
  w09Hut(B,154,179,44).fill(155,16,178,43,GROUND).water(155,0,178,8);
  B.warp(156,2,'in',true).enemy('wisp',166,7,{rx:2.5,ry:1,sp:0.8}).coinBox(161,2,171,3).drop(166,4).row(165,11,'?L?').warp(175,2,'out');
  return B.L;
}
/* 9-5: Moonlight Bay. Back up at the surface, at night under the moon, and everything the deep has taught: Bobbins
   to bounce across open water, a reef to swim with a current and a Lanternjaw, a Snapclam up to a rock and a rope off
   it to a higher one, stepping stones with Snappers leaping between, and at the end a sea cliff too high to jump,
   climbed by bubble or by clam, to a lantern-lit clifftop and the flag. A pipe on an islet leads down to a grotto. */
function w09l5(){
  const B=LevelBuilder(254,'deep',24);
  B.room(0,223).room(228,253,0,23,true).start(3,12);
  B.set('surf',10.86).set('floor',[[-90,15,12,-30],[181,340,18,-70]]);
  B.ground(0,223).ground(0,14,12).water(15,0,180,10);
  B.sign(3,'Back up to the surface, under the moon. One last swim!',12).row(7,15,'?M?');
  /* Bobbins to bounce across the water */
  B.sign(11,'A Bobbin! Land on him and bounce on to the next.',12);
  B.enemy('deepHorse',19,11.6,{ry:0.5}).enemy('deepHorse',24,11.8,{ry:0.5,phase:1}).enemy('deepHorse',29,11.6,{ry:0.5,phase:2}).arc(18,15,13);
  /* an islet with a pipe on it */
  B.ground(34,41,13).warp(37,2,'in',false,13);
  /* the reef: a current, a Lanternjaw, the first drop on the bed */
  B.ground(48,52,5).ground(64,67,4).wind(43,6,62,8,9,0).coins(44,7,8).enemy('deepAngler',56,4,{rx:3}).drop(58,3).enemy('jelly',71,6,{ry:2});
  /* for Splosh: a ledge high over open water */
  B.row(72,18,'===').coins(72,19,3);
  /* a Snapclam up onto a high rock, a rope from it across to a higher one, and the second drop */
  B.ground(80,83,13).enemy('deepClam',81,13).ground(84,87,16).vine(91,20,5).ground(98,101,16).drop(100,17).coins(98,17,2);
  B.ground(104,114,12).checkpoint(107,12).row(110,15,'?M?').enemy('snippy',113,12);
  /* stepping stones, with Snappers leaping between, a Puffer and an Inky below; for Pip, coins far out */
  B.ground(120,121,12).ground(128,129,12).ground(136,137,12).ground(144,145,12);
  B.enemy('snapper',124,11,{rise:4}).enemy('snapper',132,11,{rise:4,phase:0.6}).enemy('snapper',140,11,{rise:4,phase:1.1});
  B.enemy('puffer',132,5,{rx:4}).enemy('inky',142,6).coins(149,17,5).row(126,8,'I');
  /* open water, Bobbins and a Jelly, and the cliff: a rock with a clam, or a bubble from the deep */
  B.enemy('deepHorse',153,11.6,{ry:0.6}).enemy('deepHorse',159,11.8,{ry:0.6,phase:1.5}).enemy('jelly',163,6,{ry:2.5}).enemy('deepHorse',166,11.6,{ry:0.6,phase:0.7});
  B.ground(171,174,13).enemy('deepClam',172,13,{phase:2}).bubbles(177,9,11,1.7,4.5).ground(181,223,18).coins(176,20,4);
  /* the clifftop: a cracked door for Tumble, a Spikit on a ledge of coins for Nutmeg, the way out of the pipe, the flag */
  B.warp(184,2,'out',true,18).fill(188,18,191,20,HARD).clear(189,18,191,19).cracked(188,18,188,19).coinBox(189,18,191,19);
  B.row(194,21,'====').coins(194,22,4).enemy('spikit',196,22);
  B.goal(204,18);
  /* the grotto: a Lanternjaw keeps watch over the third drop */
  w09Hut(B,228,253,24).fill(229,13,252,23,GROUND).water(229,0,252,8);
  B.warp(231,2,'in',true).coinBox(236,3,240,4).enemy('deepAngler',242,5,{rx:4}).drop(245,3).row(237,9,'?L?').warp(249,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:9,name:'Fizzy Deep',theme:'deep',levels:[w09l1,w09l2,w09l3,w09l4,w09l5],
  map:{
    /* pale sand round the lagoons, with patches of pink coral rock */
    ground:(h,p)=>[p<0.25?['#ffc4d0','#f8b4c4']:p>0.8?['#fff0c4','#f6e4b0']:['#f2e2b0','#e9d6a0'],['#5f7799','#52698a']],
    pond:['#9ff0ff','#3fc6e8','#1f7ab8'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(2.2)) M.put(M.flora,w09dPalm(c.R),c.x,c.y,c.z,0.4,0.3);
      else if(r<0.2) M.put(M.land,w09dBranch(w09Coral[(c.r2*w09Coral.length)|0],c.R),c.x,c.y,c.z,0.9);
      else if(r<0.28) M.put(M.land,w09dBrain(w09Coral[(c.r2*w09Coral.length)|0]),c.x,c.y,c.z,0.8);
      else if(r<0.36) M.put(M.flora,w09dAnemone(['#ff8fc7','#ff9a4d','#b58cff','#7ee0d0'][(c.r2*4)|0]),c.x,c.y,c.z,0.8,1);
      else if(r<0.44) M.put(M.land,w09dShell(['#ffc2d6','#fff2c2','#c9b8ff'][(c.r2*3)|0]),c.x,c.y,c.z,0.9);
      else if(r<0.5) M.put(M.land,w09dStar(c.r2<0.5?'#ff8fa8':'#ffb347'),c.x,c.y,c.z,0.9);
      if(r>0.93) M.mote({kind:0,x:c.x,y:c.y+0.3,z:c.z,col:'#dffaff',size:0.05,span:1.2,rate:0.4+c.r2*0.3}); },
    /* the great clam on its reef, open, with its pearl glowing, and a bathysphere moored beside it */
    landmark(M,x,y,z){ const k=1.7;
      M.put(M.land,w09mClamBase(),x,y,z,k); M.part(w09mClamLid(),x,y+2.4*k*S8,z+5*k*S8,k).rotation.x=-0.95;
      M.put(M.glow,[[-1.4,2.6,-1.6,2.8,2.2,2.8,'#ffffff']],x,y,z,k);
      for(let i=0;i<6;i++){ const a=i/6*6.283+0.2, px=x+Math.cos(a)*1.35, pz=z+Math.sin(a)*1.15; if(pz<z-0.6) continue; M.put(M.land,w09dBranch(w09Coral[i%6],rng(30+i)),px,y,pz,1); }
      M.mote({kind:0,x:x,y:y+0.6,z:z,col:'#dffaff',size:0.07,span:1.6,rate:0.6});
      M.lamp(x,y+1,z+0.6,0xe8f4ff,1.2,5); }
  }});
