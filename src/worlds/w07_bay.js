/* ================= World 7: Barnacle Bay ================= */
/* A pirate cove in the tropics: sand, palms, jetties on stilts, rock pools under the ribs of old wrecks, barrels and
   crates and treasure everywhere, gulls overhead and a lighthouse on the headland. The water is clear and warm and can
   be swum in, except on the night of the storm, when the sea is far too rough. This time the bay is about treasure:
   keys and locks in chains (a key behind a lock behind a key), the ship's lever that throws the red and blue
   gangplanks over, cannons on the quay, the cabins of a wreck joined by doors, rowboats that row themselves along a
   line, barrels rolling down decks, and a rising tide to climb away from up the rigging. Every level has a treasure
   vault somewhere off the way. Its own creatures are the Squatter, a hermit crab whose shell is a springboard, Old
   Soak, a ghostly pirate who fades in and out, and the gulls. It runs from a sunny morning through noon and sunset
   into a storm, and ends at night, aboard a wrecked galleon. */

/* ---------- the tune ---------- */
/* @song */
/* D dorian, a jig in six-eight: a squeezebox (two reedy saws a shade apart) plays a tune that leaps a fifth and
   rolls back down, a mandolin picks the chords in quick triplets, a tuba-ish bass rocks root and fifth on the strong
   beats, and the banjo stabs the off-beats. Shaker, wood block and a deck-thumping kick keep the time; the middle
   section climbs to F and C and lands on A7 to bring the tune home. */
SONGS.bay=(()=>{
  const h='D5 - A4 D5 E5 F5  E5 - C5 G4 - C5  D5 E5 F5 A5 - F5  E5 - C5 A4 - .  ';
  const a=h+'F5 - E5 D5 - A4  G4 A4 C5 E5 - G5  F5 E5 D5 B4 - G4  A4 - - E5 - .  ';
  const a2=h+'F5 - A5 G5 F5 E5  E5 - G5 C5 - E5  D5 B4 G4 B4 C5 E5  D5 - - D5 - .  ';
  const b='A5 - - G5 F5 E5  G5 - - E5 - C5  F5 - E5 D5 E5 F5  E5 - - . A4 C5  A5 - A5 G5 - F5  E5 - C5 G5 - E5  D5 - B4 G5 - B4  C#5 - E5 A5 - .  ';
  const ch='Dm C Dm Am Dm C G Am  Dm C Dm Am F C G Dm  F C Dm Am F C G A7  Dm C Dm Am F C G Dm';
  const d1='k . r s . r ', d2='k . r s r w ', P='kx . r s . r '+d2+(d1+d2).repeat(2)+d1+'k s . s s o ';
  return song({key:'D dorian',bpm:104,spb:3,bpb:2,ec:0.5,fb:0.28},
    [{w:'sawtooth',v:0.042,det:9,a:0.02,s:0.75,g:0.92,lp:[3.2,2],vib:10,e:1,r:0.3,pan:-0.12},a+a2+b+a2],
    [{w:'triangle',v:0.05,h:3,g:0.4,lp:[8,2],pan:0.32},musArp(ch,6,'1 3 5 8 5 3','D4')],
    [{w:'square',v:0.022,g:0.3,lp:[5,1.4],pan:-0.3},musChord(ch,6,'. . x . . x','A3')],
    [{w:'triangle',v:0.25,g:0.8,s:0.5,lp:[4,2]},musArp(ch,6,'1 . . 5_ . .','C2')],
    [{dr:1,v:0.8},P.repeat(4)]);
})();
/* @endsong */

/* ---------- models (eighths of a tile) ---------- */
/* a palm: a curved trunk of rings, seven fronds that droop, and coconuts */
function w07Palm(R){ const t='#b5824e',t2='#93673c', g=['#3fae4a','#58c45a','#2f9440','#6fd060'], b=[]; const n=6+((R()*3)|0), lean=(R()<0.5?-1:1)*(0.6+R()*0.7); let x=0;
  for(let i=0;i<n;i++){ b.push([x-1.1,i*2.6,-1.1,2.2,2.6,2.2,i%2?t:t2],[x-1.3,i*2.6+2.1,-1.3,2.6,0.5,2.6,t2]); x+=lean*(i/n)*1.3; }
  const top=n*2.6;
  b.push([x-1.4,top,-1.4,2.8,1.4,2.8,'#6a8a3a']);
  for(let k=0;k<7;k++){ const a=k/7*6.283+R()*0.4, cx=Math.cos(a), cz=Math.sin(a)*0.8, c=pick(R,g);
    for(let s=1;s<=3;s++){ const r=s*2.5; b.push([x+cx*r-1.6,top+1.3-s*s*0.5,cz*r-1.6,3.2,0.7,3.2,s===3?shade(c,0.85):c]); } }
  b.push([x-1.7,top-0.7,0.5,1.4,1.4,1.4,'#6b4a2a'],[x+0.4,top-0.9,0.3,1.4,1.4,1.4,'#7a5530'],[x-0.6,top-1,-1.6,1.4,1.4,1.4,'#6b4a2a']);
  return b; }
function w07Barrel(){ const w='#a86a3a',d='#7d4a24',m='#5a5a66'; return [[-2,0,-2,4,5,4,w],[-2.2,0.5,-2.2,4.4,0.6,4.4,m],[-2.2,3.9,-2.2,4.4,0.6,4.4,m],[-2.25,2.2,-2.25,4.5,0.6,4.5,d],[-1.6,5,-1.6,3.2,0.2,3.2,'#c98a50'],[-0.4,5.2,-0.4,0.8,0.3,0.8,d]]; }
function w07Crate(){ const c='#d0a060',d='#8a5f30'; return [[-2.5,0,-2.5,5,5,5,c],[-2.5,0,2.5,5,0.7,0.2,d],[-2.5,4.3,2.5,5,0.7,0.2,d],[-2.5,0,2.5,0.7,5,0.2,d],[1.8,0,2.5,0.7,5,0.2,d],[-1.2,1.2,2.55,2.4,0.6,0.15,d],[-0.3,0.7,2.55,0.6,3.6,0.15,d],[-2.5,5,-2.5,5,0.2,5,shade(c,1.1)]]; }
/* barrels and crates, stacked anyhow */
function w07Cargo(R){ const b=[], n=1+((R()*3)|0); let x=-3;
  for(let i=0;i<n;i++){ const m=R()<0.5?w07Barrel():w07Crate(), z=R()*1.5-0.75; for(const q of m) b.push([q[0]+x,q[1],q[2]+z,q[3],q[4],q[5],q[6]]); if(i===0&&R()<0.5) for(const q of w07Barrel()) b.push([q[0]+x+0.3,q[1]+5.2,q[2]+z,q[3]*0.9,q[4]*0.9,q[5]*0.9,q[6]]); x+=5.2; }
  return b; }
function w07Anchor(){ const k='#5a6070',l='#7a8292'; return [[-0.6,0,-0.6,1.2,9,1.2,k],[-2,8.4,-0.5,4,1,1,k],[-0.9,9,-0.9,1.8,1.8,1.8,l],[-0.4,9.4,1,0.8,0.8,0.3,'#2a2a33'],[-4,0,-0.6,8,1.2,1.2,k],[-4.6,1,-0.6,1.4,2.4,1.2,k],[3.2,1,-0.6,1.4,2.4,1.2,k],[-5,3,-0.6,1.2,1,1.2,l],[3.8,3,-0.6,1.2,1,1.2,l],[1,7.6,-0.4,4,0.6,0.6,'#c9a060'],[4.4,2,-0.3,0.6,6,0.6,'#c9a060']]; }
/* a treasure chest left open, and the gold that shines in it */
function w07Chest(){ const w='#8a4a26',d='#5a2e16',g='#ffc928'; return [[-3,0,-2,6,3.4,4,w],[-3.1,0.4,-2.1,6.2,0.5,4.2,g],[-3.1,2.4,-2.1,6.2,0.5,4.2,g],[-0.6,1.8,2,1.2,1.4,0.3,g],[-3,3.4,-2.6,6,0.6,1,d],[-3,4,-3,6,3,0.8,w],[-3.1,5,-3.1,6.2,0.4,1,g]]; }
function w07Gold(){ return [[-2.4,3.4,-1.6,4.8,0.8,3.4,'#ffd84a'],[-1.4,4.2,-1,2.6,0.6,2,'#fff0a0'],[1.8,3.8,1.6,1,1,0.3,'#ff5a7a'],[-1.6,4,1.6,0.8,0.8,0.3,'#5ae0ff']]; }
/* a ship's cannon on its carriage, looking out to sea */
function w07CannonProp(){ const k='#3a3a48',l='#5a5a6a',w='#8a5a30'; return [[-3.6,0,-2.2,7.2,1.6,4.4,w],[-3,0,2.2,2,2,0.6,'#5a3a22'],[1,0,2.2,2,2,0.6,'#5a3a22'],[-3,0,-2.8,2,2,0.6,'#5a3a22'],[1,0,-2.8,2,2,0.6,'#5a3a22'],
  [-2,1.6,-1.6,4,3,3.2,k],[-1.6,2,-6.4,3.2,2.2,4.8,k],[-1.9,1.8,-7.2,3.8,2.6,1,l],[-0.7,2.5,-7.4,1.4,1.2,0.3,'#141418'],[-0.4,4.6,0,0.8,0.8,1.6,l],[-1.2,0,4,2.4,1,2.4,k]]; }
function w07RopeCoil(){ const r='#d8b478',d='#a8844a'; return [[-2.4,0,-2.4,4.8,0.7,4.8,r],[-2,0.7,-2,4,0.6,4,d],[-1.6,1.3,-1.6,3.2,0.6,3.2,r],[-0.8,1.3,-0.8,1.6,0.7,1.6,'#5a4a30'],[2.2,0,-0.4,3,0.5,0.8,r]]; }
function w07Shell(c){ return [[-1.4,0,-1,2.8,0.9,2,c],[-1,0.9,-0.7,2,0.6,1.4,shade(c,1.12)],[-0.4,1.5,-0.4,0.8,0.4,0.8,shade(c,0.85)],[-1.8,0,0.6,0.6,0.6,0.6,shade(c,0.9)],[1.2,0,0.6,0.6,0.6,0.6,shade(c,0.9)]]; }
function w07Starfish(c){ return [[-0.8,0,-0.8,1.6,0.6,1.6,c],[-0.4,0,0.8,0.8,0.5,1.8,c],[-0.4,0,-2.6,0.8,0.5,1.8,c],[0.8,0,-0.4,1.8,0.5,0.8,c],[-2.6,0,-0.4,1.8,0.5,0.8,c],[-0.3,0.6,-0.3,0.6,0.15,0.6,shade(c,1.2)]]; }
function w07Bollard(){ const k='#5a4030',r='#d8b478'; return [[-1.2,0,-1.2,2.4,4,2.4,k],[-1.6,4,-1.6,3.2,0.8,3.2,shade(k,1.2)],[-1.3,2.2,-1.3,2.6,0.7,2.6,r],[1.2,2.2,-0.3,3,0.5,0.6,r]]; }
/* a rock with barnacles and a lick of weed */
function w07Rock(c){ const l=shade(c,1.15); return [[-3,0,-2,6,2.6,4,c],[-2,2.6,-1.4,3.6,1.4,2.8,l],[-1.6,1.2,2,0.6,0.6,0.15,'#f4f0e0'],[0.4,1.8,2,0.6,0.6,0.15,'#f4f0e0'],[1.6,0.6,2,0.6,0.6,0.15,'#f4f0e0'],[-0.6,3.2,1.4,0.5,0.5,0.15,'#f4f0e0'],[-3.2,0,-0.4,1,1.6,1.2,'#3f8a5a']]; }
function w07Grass(R){ const b=[]; for(let i=0;i<5;i++){ const x=-2.4+i*1.1+R()*0.5, s=2.5+R()*3.5; b.push([x,0,R()*1.4-0.7,0.45,s,0.45,i%2?'#a8c868':'#c8d880']); } return b; }
function w07Weed(R){ const b=[]; for(let i=0;i<3;i++){ const x=-1.5+i*1.4+R()*0.4, s=3+R()*5; for(let y=0;y<s;y+=1.4) b.push([x+((y/1.4)%2?0.3:-0.3),y,-0.3,0.6,1.4,0.6,i%2?'#2f9a6a':'#45b070']); } return b; }
/* a lantern on a post, and its flame */
function w07LampPost(){ const k='#3a2a22',w='#6a4a30'; return [[-0.6,0,-0.6,1.2,14,1.2,w],[-1.2,0,-1.2,2.4,1,2.4,k],[-0.6,14,-0.6,4.4,0.9,1.2,w],[2.8,12.4,-0.2,0.4,1.6,0.4,k],[1.8,8.4,-1.3,2.4,0.5,2.4,k],[1.8,12,-1.3,2.4,0.5,2.4,k],[1.8,8.9,-1.3,0.3,3.1,0.3,k],[3.9,8.9,-1.3,0.3,3.1,0.3,k],[1.8,8.9,0.8,0.3,3.1,0.3,k],[3.9,8.9,0.8,0.3,3.1,0.3,k]]; }
function w07Flame(c){ return [[2.2,8.9,-0.9,1.6,3.1,1.6,c],[2.6,9.6,-1.05,0.8,1.6,1.9,'#fffbe0']]; }
/* a beach shack on stilts, with a palm-thatch roof */
function w07Hut(){ const w='#b5824e',d='#7a5530',r='#d8b060',rd='#b08a40'; return [[-7,0,-5,1.2,6,1.2,d],[5.8,0,-5,1.2,6,1.2,d],[-7,0,3.8,1.2,6,1.2,d],[5.8,0,3.8,1.2,6,1.2,d],[-8,5,-6,16,1,12,d],[-7,6,-5,14,7,10,w],
  [-2,6,5,4,5.6,0.3,'#4a3020'],[3,8,5,2.6,2.4,0.3,'#3a2a20'],[-6,8,5,2.6,2.4,0.3,'#3a2a20'],[-9,13,-7,18,1.2,14,r],[-7.5,14.2,-5.5,15,1.2,11,rd],[-5.5,15.4,-4,11,1.2,8,r],[-3,16.6,-2,6,1,4,rd],[-9.5,12.4,6.6,19,0.8,0.6,rd],[8,0,0,1,5,1,d],[8,2,-1,4,0.6,3,w]]; }
function w07HutGlow(){ return [[3.1,8.1,5.05,2.4,2.2,0.15,'#ffd27a'],[-5.9,8.1,5.05,2.4,2.2,0.15,'#ffd27a']]; }
/* the Jolly Roger on a pole */
function w07Flag(){ const k='#1a1a22',w='#f4f0e6',p='#7a5530', b=[[-0.5,0,-0.5,1,22,1,p],[-0.8,22,-0.8,1.6,0.8,1.6,'#ffc928'],[0.5,13.5,-0.2,10,7,0.4,k]];
  for(const q of [[4,17.6,2.4,1.6],[3.6,16.6,3.2,1],[4.2,16,0.6,0.6],[5.4,16,0.6,0.6],[2.6,14.6,0.8,0.8],[7.4,14.6,0.8,0.8],[3.4,15.2,4.4,0.6],[2.6,18.6,0.8,0.8],[7.4,18.6,0.8,0.8]]) b.push([q[0],q[1],0.2,q[2],q[3],0.15,w]);
  b.push([4.5,17.2,0.36,0.6,0.6,0.1,k],[5.9,17.2,0.36,0.6,0.6,0.1,k]); return b; }
/* a rowboat pulled up on the sand, and one at its mooring */
function w07Rowboat(c){ const w='#8a5a30'; return [[-7,0,-2.4,14,1.2,4.8,w],[-6,1.2,-2.8,12,1.6,5.6,c],[-8,1.6,-1.8,2,1.4,3.6,c],[6,1.6,-1.8,2,1.4,3.6,c],[-5,2.8,-2.8,10,0.4,0.6,'#fff2c2'],[-5,2.8,2.2,10,0.4,0.6,'#fff2c2'],[-1,1.4,-2.2,2,0.5,4.4,w],[-3,2,2.6,8,0.4,0.4,'#d8b478']]; }
/* a sea stack: a pillar of rock with a cap of green */
function w07Stack(R){ const c='#a09080',l='#bcae9a', b=[], n=3+((R()*3)|0); let w=10;
  for(let i=0;i<n;i++){ b.push([-w/2,i*5,-w/2,w,5,w*0.8,i%2?c:l]); w-=1+R()*1.2; }
  b.push([-w/2-1,n*5,-w/2-1,w+2,1.6,w*0.8+2,'#5fae5a'],[-w/2,n*5+1.6,-w/2,w,1,w*0.8,'#7fc66a']);
  for(let i=0;i<6;i++) b.push([-4+R()*7,R()*n*4,4.1,0.7,0.7,0.2,'#f4f0e0']); return b; }
/* a hull on its side in the shallows, ribs showing, a broken mast */
function w07Wreck(){ const h='#6a4428',d='#4a2c18',l='#8a5a34'; const b=[[-14,0,-5,28,4,10,h],[-16,0,-4,4,7,8,h],[10,2,-4,6,6,8,h],[-14,4,-5,28,1,1,d]];
  for(let i=0;i<5;i++) b.push([-10+i*4.6,4,-4.6,1.2,6-i*0.5,1.2,l],[-10+i*4.6,4,3.4,1.2,5.4-i*0.4,1.2,l]);
  b.push([2,4,-0.6,1.2,18,1.2,d],[2,18,-0.6,10,1,1,d],[-3,12,-0.3,5,0.5,0.6,'#d8b478'],[4,10,-0.2,6,6,0.4,'#e8dcc0'],[5,11,0.2,2,2,0.1,'#c8b8a0']); return b; }
/* a big ship for the horizon: hull, castles, three masts with sails that face us */
function w07Galleon(sail){ const h='#7a4a2a',d='#4a2c18',l='#a8703e',g='#ffc928', b=[[-20,-3,-5,40,7,10,h],[-17,-4,-4,34,1,8,d],[-20,4,-5.5,40,1,11,d],[12,4,-5,10,5,10,h],[12,9,-5.5,10,1,11,d],[-25,2,-4,6,5,8,h],[-33,6,-0.5,9,1,1,l]];
  for(let i=0;i<5;i++) b.push([-15+i*6,0.6,5,2,1.6,0.3,'#2a1a10']);
  b.push([14,5.5,5.1,2,2,0.2,g],[18,5.5,5.1,2,2,0.2,g],[-20,-0.4,5.05,40,0.6,0.2,g]);
  for(const q of [[-11,28],[1,34],[12,26]]){ const mx=q[0], mh=q[1]; b.push([mx-0.6,5,-0.6,1.2,mh,1.2,d],[mx-7,9,-0.4,14,mh*0.34,0.8,sail],[mx-6,10+mh*0.38,-0.4,12,mh*0.28,0.8,sail],[mx-5,mh*0.72+5,-0.3,10,0.6,0.6,d],[mx,5+mh-2.4,-0.2,4,2,0.4,'#e0303a']); }
  b.push([-30,7,-0.3,10,7,0.6,shade(sail,0.94)],[-27,14,-0.3,6,5,0.6,shade(sail,0.94)]);
  return b; }
/* the sweep of the lighthouse's beam: two long rays, turned about the lamp */
function w07Beam(){ return [[6,-1.4,-1.4,150,2.8,2.8,'#fff6c8'],[-156,-1.4,-1.4,150,2.8,2.8,'#fff6c8']]; }
/* a bolt of lightning for the storm */
function w07Bolt(){ const b=[], c='#f4f8ff'; let x=0; for(let i=0;i<9;i++){ const nx=x+(i%2?2.2:-1.6); b.push([Math.min(x,nx),40-i*5,0,Math.abs(nx-x)+0.8,5.4,0.8,c]); x=nx; } return b; }
/* a ship's sail hung behind a mast in the lane: canvas, its seams, and a patch */
function w07Sail(h,torn){ const c='#efe6d2',s='#d8ccb0', b=[[-1.2,0,-2,2.4,h+6,2.4,'#5a3a22']], w=26;
  for(let y=6;y<h-4;y+=Math.max(10,(h-10)/2)){ const hh=Math.min(y+(h-10)/2,h-4)-y-1; b.push([-w/2,y,0,w,hh,1,c],[-w/2-1,y+hh,-0.6,w+2,1.2,1.8,'#6a4428']);
    for(let k=1;k<4;k++) b.push([-w/2+k*w/4,y,1,0.5,hh,0.2,s]);
    if(torn) b.push([w/2-8,y,1.05,6,hh*0.35,0.2,'#3a4048']); }
  b.push([-3,h*0.45,1.1,6,5,0.2,torn?'#5a6068':'#e0303a']); return b; }

/* ---------- the bay's own creatures ---------- */
/* other bodies for shared monsters: a gull for the Swoop, a pirate for the Flinger, a barrel for the roller */
function w07mGull(){ return mSwoop('#f8f9fc','#c4ccd8','#ffb020').concat([[-2.3,2.6,-3.4,4.6,1.6,2,'#c4ccd8'],[-1,1,-4.6,2,1.6,1.6,'#2a2a33']]); }
function w07mGullWing(sx){ const g='#c4ccd8',w='#f6f8fb',k='#2a2a33'; return sx>0?[[0,-0.5,-2,4,1,4,w],[4,-0.3,-1.6,2.6,0.7,3.2,g],[6.6,-0.2,-1,1.8,0.5,2,k]]:[[-4,-0.5,-2,4,1,4,w],[-6.6,-0.3,-1.6,2.6,0.7,3.2,g],[-8.4,-0.2,-1,1.8,0.5,2,k]]; }
function w07mPirate(){ const s='#ffcfa6',st='#f4f2ea',r='#d8303a',k='#2a2433',bl='#3a5aa0'; return [[-2.6,0,-1.2,2,1.2,2.6,k],[0.6,0,-1.2,2,1.2,2.6,k],[-2.6,1.2,-1.6,5.2,1.6,3.2,bl],
  [-3,2.8,-2.3,6,3,4.6,st],[-3.05,3.3,-2.35,6.1,0.6,4.7,r],[-3.05,4.5,-2.35,6.1,0.6,4.7,r],[-3.1,2.8,-2.4,6.2,0.5,4.8,'#5a3a22'],[-0.5,2.8,2.4,1,0.6,0.2,'#ffc928'],
  [-2.4,5.8,-2,4.8,2.6,4,s],[-2.6,8.2,-2.2,5.2,1.2,4.4,r],[-2.6,8.6,-2.6,5.2,0.5,0.6,r],[2.4,7.2,-2.8,0.9,1.6,0.9,r],
  ...eye(0.3,6.5,2,1.7,1.5,0.8,0.9,0.4,0.2),[-2.1,6.5,2,1.8,1.5,0.3,k],[-2.5,7.7,2,4.9,0.3,0.25,k],[-1.4,5.9,2,2.6,0.5,0.2,'#7a1f2a'],[-0.6,5.6,2,1.2,0.4,0.2,'#5a3a22'],
  [-4.2,3.4,-0.6,1.2,2.4,1.2,st],[3,3.4,-0.6,1.2,2.4,1.2,st],[-4.2,2.6,-0.6,1.2,0.9,1.2,s],[3,2.6,-0.6,1.2,0.9,1.2,s],[3.1,0.4,0.2,1,2.2,0.5,'#c9ccd6']]; }
function w07mCutlass(){ return [[-3.6,-0.4,-0.3,5,0.9,0.6,'#e6eef6'],[1.4,-0.4,-0.35,0.6,0.9,0.7,'#b8c2cc'],[1.4,-1.2,-0.4,0.7,2.5,0.8,'#ffc928'],[2,-0.35,-0.35,1.6,0.8,0.7,'#6a4428'],[-3.6,0.3,-0.32,4.6,0.2,0.64,'#ffffff']]; }
function w07mBarrelRoll(){ return mRoller('#b06a34','#4a4a58'); }

/* The Squatter: a hermit crab in a borrowed conch. He sidles to and fro and turns at ledges. Stomped, he pulls into
   his shell for a few seconds, and the shell is then a springboard: land on it and up you go, higher than a jump.
   Only a star, a dash, a roll or a blast gets him out of it for good. */
function w07mConch(){ const c='#f2b8a0',l='#ffd8c4',d='#c97a6a',p='#fff0e0'; return [[-3.4,0.4,-2.8,6.8,4.4,5.6,c],[-2.8,4.8,-2.2,5.6,1.4,4.4,l],[-1.8,6.2,-1.4,3.6,1.1,2.8,c],[-0.8,7.3,-0.7,1.6,1,1.4,p],
  [-3.5,1.6,-2.9,7,0.6,5.8,d],[-3,4.2,-2.3,6,0.5,4.6,d],[-2,5.9,-1.5,4,0.4,3,d],[-4,2.4,-1,0.8,1,1,l],[3.2,2.4,-1,0.8,1,1,l],[-1,5,-2.6,0.8,0.9,0.8,l],[0.6,6.6,-1.8,0.7,0.8,0.7,l],[-3,0.4,2.6,6,2.2,0.4,'#e8a088']]; }
function w07mHermitBody(){ const c='#ff7a4d',d='#c9432a',l='#ffc2a8'; return [[-2.4,0,1.6,4.8,1.6,2.2,c],[-1.6,1.6,3,0.5,1.8,0.5,d],[1.1,1.6,3,0.5,1.8,0.5,d],
  ...eye(-2.2,3.2,3,1.4,1.4,0.7,0.8,0.5,0.3),...eye(0.9,3.2,3,1.4,1.4,0.7,0.8,0.2,0.3),[-4,0.4,2.6,1.8,1.6,1.8,c],[2.2,0.4,2.6,1.8,1.6,1.8,c],[-4.2,1.6,3.4,1.2,0.8,1.2,l],[3,1.6,3.4,1.2,0.8,1.2,l],
  [-3.6,0,0.6,0.6,0.8,0.6,d],[3,0,0.6,0.6,0.8,0.6,d],[-3.4,0,-0.8,0.6,0.7,0.6,d],[2.8,0,-0.8,0.6,0.7,0.6,d],[-0.8,0.5,3.8,1.6,0.4,0.2,'#7a1f3d']]; }
defEnemy('bayHermit',{w:0.9,h:0.9,stomp:true, init(e){ e.vx=-1.3; e.hide=0; e.sq=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.shell=vmesh('bayConch',w07mConch); u.body=vmesh('bayHermitBody',w07mHermitBody); g.add(u.shell,u.body); return g; },
  touch(e){ const p=player, above=p.vy<0&&p.y>e.y+e.h*0.4&&!p.swim;
    if(p.star>0||p.dash>0||(p.roll&&!above)){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,e.y+e.h); return; }
    if(above){ stompBounce(e.y+e.h); soundAt(e.x);
      if(e.hide>0){ p.vy=21; p.springHold=true; e.sq=0.35; sfx.spring(); ring(e.x,e.y+e.h,'#ffffff',1.6,0.3); }
      else { e.hide=4.2; sfx.stomp(p.combo); comboScore(e.x,e.y+e.h); }
      return; }
    if(e.hide<=0) hurtPlayer(); },
  tick(e,dt){ e.sq=Math.max(0,e.sq-dt);
    if(e.hide>0){ e.hide-=dt; const v=e.vx; e.vx=0; walk(e,dt); e.vx=v||-1.3; return; }
    if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData, hid=e.hide>0, peek=hid&&e.hide<0.7; u.body.visible=!hid||peek; u.body.position.y=peek?-0.08:0;
    const k=e.sq>0?1-Math.sin(e.sq/0.35*Math.PI)*0.3:1; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k));
    m.rotation.y=hid?0.3:(e.vx>0?0.35:-0.35); m.rotation.z=peek?Math.sin(time*40)*0.08:hid?0:Math.sin(time*12+e.x)*0.06;
    if(!hid) m.position.y+=Math.abs(Math.sin(time*14+e.x))*0.03; }});

/* Old Soak: a pirate drowned long ago, who has not noticed. He drifts after the hero, never far from where he haunts,
   and fades out and back in, again and again. While he can be seen he can be stomped; while he cannot, he is not
   there at all. He shines a little in the dark. */
const w07GhostMat=voxMat({transparent:true,opacity:0.8,emissive:0x2a6a5a});
function w07mGhost(){ const c='#c8f4e6',d='#8ad4c0',k='#1f3a40',r='#d8303a'; return [[-3,1.6,-2.4,6,5.6,4.8,c],[-2.4,7.2,-2,4.8,1,4,c],[-3,0,-2.4,1.4,1.6,4.8,c],[-0.7,0.5,-2.4,1.4,1.1,4.8,c],[1.6,0,-2.4,1.4,1.6,4.8,c],
  [-3.6,7.8,-2.8,7.2,0.8,5.6,k],[-2.6,8.6,-2,5.2,1.6,4,k],[-1,9.4,2,2,1,0.2,WHITE],[-0.6,9.8,2.1,0.4,0.4,0.15,k],[0.2,9.8,2.1,0.4,0.4,0.15,k],
  [-2.2,4.6,2.4,1.6,1.6,0.3,k],[0.6,4.6,2.4,1.6,1.6,0.3,k],[-1.7,5,2.6,0.6,0.6,0.15,'#9affe0'],[1.1,5,2.6,0.6,0.6,0.15,'#9affe0'],[-1.6,2.8,2.4,3.2,0.6,0.3,k],[-1,2.2,2.4,0.6,0.6,0.3,k],[0.5,2.2,2.4,0.6,0.6,0.3,k],
  [-4.4,3.4,-0.6,1.4,2.2,1.2,d],[3,3.4,-0.6,1.4,2.2,1.2,d],[-3,6.4,2.2,6,0.5,0.3,r]]; }
defEnemy('bayGhost',{w:0.9,h:1.1,fly:true,stomp:true,fireproof:true,noFreeze:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?3:d.rx; e.per=d.per||4.4; e.ph=d.phase||0; e.dir=-1; e.vis=1; },
  box:e=>e.vis>0.6?[e.y,e.h]:null,
  tick(e,dt){ const p=player, u=((e.t+e.ph)%e.per)/e.per;
    e.vis=u<0.6?1:u<0.7?1-(u-0.6)*10:u<0.9?0:(u-0.9)*10;
    if(e.vis>0.6&&!p.dead){ const tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.x+=clamp(tx-e.x,-1.3*dt,1.3*dt); e.dir=p.x<e.x?-1:1; }
    e.y=e.oy+Math.sin(e.t*2.1)*0.22; },
  mesh:()=>{ const g=G1('bayGhost',w07mGhost,w07GhostMat); g.children[0].castShadow=false; return g; },
  anim(e,m,dt,time){ const f=e.vis; m.visible=f>0.95||(f>0.02&&((time*24|0)%2===0)); m.scale.set(0.7+f*0.3,0.6+f*0.4,0.7+f*0.3); m.rotation.y=e.dir*0.6; m.rotation.z=Math.sin(time*3+e.ox)*0.08;
    if(f>0.3&&onScreen(e,2)) glowAt(e.x,e.y+0.6,0.3,0x8affd8,0.7*f,4.5);
    if(f>0.5&&Math.random()<dt*5) spawnPart(e.x+(Math.random()-0.5)*0.6,e.y+0.2,0,'#c8f4e6',0,-0.6,0,0.6,0.07,0.4,true); }});

/* ---------- jetty planks: grey-gold boards, nail heads, and a lashing of rope ---------- */
SEMI_LOOKS.bayplank=function(g,part){
  PX(g,'#c08a52',0,0,16,16); PX(g,'#e0b078',0,0,16,1); PX(g,'#6a4428',0,7,16,1); PX(g,'#6a4428',5,0,1,16); PX(g,'#6a4428',11,0,1,16);
  for(const q of [[1,3],[7,5],[13,2],[8,11],[2,13]]) PX(g,'#a87444',q[0],q[1],2,1);
  PX(g,'#2c2430',2,2); PX(g,'#2c2430',8,2); PX(g,'#2c2430',14,2);
  if(part===0){ PX(g,'#6a4428',0,15,16,1); return; }
  PX(g,'#e8d0a0',3,0,2,7); PX(g,'#b8985a',3,2,2,1); PX(g,'#b8985a',3,5,2,1); };
SEMI_UNDER.bayplank='#5a3a22';

/* ---------- the theme ---------- */
THEMES.bay={ music:'bay', air:'birds',
  sky:['#1f8fe8','#86d6ff','#e8fbff'], skyMid:0.5, glowCol:0xfff4c8, sunGlow:0.9, cloud:0.5, cloudShade:'#cfe2f2', cloudY:0.66,
  fog:0xcfeef6, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xe8d6b0, hemiI:0.64, sunI:0.72, sunCol:0xfff4e0, sunDir:[-0.4,0.78,0.48],
  top:'#f4dc9c', topS:['#f0d690','#f8e4ae','#ecd088','#f6e0a6'], dirt:'#dcb474', dirtS:['#d2aa68','#e6c286','#c69e5e'], cap:'#f4dc9c', capL:'#fff0c4', capD:'#c69e5e',
  brick:['#e8907a','#b05a4a','#ffc0a8'], hard:['#a87448','#d09a64','#6a4428'], pipe:['#3fb8a0','#b0f4e4','#23806e','#0c3a32'],
  semi:'bayplank', plat:['#b5793f','#6a4428'], dust:'#fff2c8', back:-5, fringe:['#a8c868','#8cb85a','#c8d880'],
  liquid:{kind:'water',a:'#12a6c4',b:'#d8fff8',op:0.78,far:80,mirror:0.5,glint:'#ffffff',flow:0.6}, pool:{kind:'water',a:'#1cc0c8',b:'#e6fffa',op:0.55},
  bounce:{kind:'drum',cols:['#2f6fb8','#ffe0a0','#1a3a70']}, bounceCol:'#fff2c8', crack:['#e8cf9a','#fff0c8','#b89a62'],
  cart:['#8a5a30','#ffc928','#3a2a22'], rail:['#7a7a8a','#5a3a22'], rollerCol:'#a86a3a', heapCol:'#e0c080',
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.16, rays:0.35, grade:{shadow:[0.94,0.98,1.06],high:[1.05,1.02,0.96]},
  skins:{swoop:w07mGull,swoopWL:()=>w07mGullWing(-1),swoopWR:()=>w07mGullWing(1),flinger:w07mPirate,rang:w07mCutlass,roller:w07mBarrelRoll},
  bayDisc:14.5, bayCols:{sand:'#ecd49a',isle:'#4fae5a',trunk:'#8a6a44',cliff:'#c8b496',deep:'#0e7a98',sails:['#fff8ec','#f4ecd8','#ffffff','#2a2a33']},
  looks:[null,
    /* 2: noon, the sun high, the water at its clearest */
    {sky:['#1a86e6','#7ad2ff','#f0fff6'],fog:0xd6f6f4,sunDir:[-0.25,0.86,0.45],sunI:0.78,cloud:0.32,
      liquid:{kind:'water',a:'#08b4c8',b:'#e4fffa',op:0.74,far:80,mirror:0.45,glint:'#ffffff',flow:0.6},grade:{shadow:[0.93,1.0,1.05],high:[1.04,1.03,0.96]}},
    /* 3: sunset over the quay */
    {sky:['#4a4aa8','#ff8a7a','#ffd890'],skyMid:0.48,fog:0xffc8a8,fogNear:16,sunCol:0xffb888,hemiSky:0xffe0d0,hemiGround:0xc89a8a,glowCol:0xffa060,sunDir:[-0.7,0.38,0.5],sunI:0.66,
      disc:['#ff8a3d','#ffd27a','#b3520f'],bayDisc:9,cloudCol:'#ffd8b8',cloudShade:'#e88a8a',cloud:0.45,rays:0.55,lit:true,
      liquid:{kind:'water',a:'#3a6ab0',b:'#ffd0a0',op:0.8,far:80,mirror:0.6,glint:'#ffe8b0',flow:0.5},grade:{shadow:[1.0,0.92,1.04],high:[1.08,1.0,0.92]},
      bayCols:{sand:'#e8c090',isle:'#5a8a5a',trunk:'#6a4a3a',cliff:'#b89080',deep:'#2a4a8a',sails:['#ffe8d0','#f8d8c0','#ffffff','#2a2a33']}},
    /* 4: the storm: a black-green sky, rain, lightning, and a sea that will not be swum in */
    {sky:['#20282f','#3c4a52','#6a7a78'],skyMid:0.5,fog:0x56666a,fogNear:12,fogFar:110,hemiSky:0xb8c8d0,hemiGround:0x3a4a4a,hemiI:0.6,sunI:0.4,sunCol:0xd0e0e8,sunDir:[-0.3,0.8,0.5],glowCol:0x9ab0c0,sunGlow:0.3,
      cloud:0.9,cloudCol:'#6a767c',cloudShade:'#2f383f',cloudY:0.6,air:'rain',storm:true,lit:true,rays:0.1,stars:0,bloom:1,dof:0.6,
      liquid:{kind:'surf',a:'#1f4a50',b:'#e0f4ec',op:0.92,far:80,mirror:0.25,glint:'#e8fff8',flow:1.6},grade:{shadow:[0.9,0.98,1.08],high:[1.0,1.03,1.02]},sat:0.92,
      bayCols:{sand:'#a8a088',isle:'#3a5a4a',trunk:'#4a3a30',cliff:'#6a6a68',deep:'#1a3a40',sails:['#d8d4c8','#c8c4b8','#3a3a40']}},
    /* 5: night at the wreck, under a big moon */
    {sky:['#070c26','#152a58','#2f5478'],skyMid:0.5,fog:0x1a3048,fogNear:12,fogFar:110,hemiSky:0x9ab8e8,hemiGround:0x1f2f48,hemiI:0.56,sunI:0.5,sunCol:0xbcd4ff,sunDir:[-0.5,0.6,0.45],glowCol:0xcfe0ff,sunGlow:0.6,
      stars:0.9,shoot:1,cloud:0.25,cloudCol:'#2f4a70',cloudShade:'#16283f',air:'crickets',lit:true,disc:['#e6ecff','#ffffff','#7a88b0'],discX:0.6,bayDisc:12,darkAmb:0x1c2a4a,rays:0.25,
      liquid:{kind:'water',a:'#0a2a4a',b:'#a8d8ff',op:0.86,far:80,mirror:0.7,glint:'#dfeeff',flow:0.4},grade:{shadow:[0.9,0.96,1.12],high:[1.02,1.02,1.0]},
      bayCols:{sand:'#7a8094',isle:'#1f3a40',trunk:'#2a2a33',cliff:'#3a4458',deep:'#061a30',sails:['#c8d0e0','#b8c0d0','#1a1a22']}}],
  /* the far view: islands on the horizon, a headland with a lighthouse, galleons sailing by, sandbars with palms,
     stilt shacks, sea stacks and old wrecks across the water, gulls wheeling, clouds; rain and lightning in the storm */
  scenery(S,R){
    const W=S.W, far=S.far, lv=S.L, wy=lv.liquidY>0?lv.liquidY:1.3, lit=!!TH.lit, storm=!!TH.storm, C=TH.bayCols, back=TH.back||-2.5;
    /* islands on the horizon, each with a palm or two */
    for(let x=-90;x<W+90;x+=26+R()*40){ const z=-74-R()*14, w=12+R()*22, h=1.4+R()*2.6;
      far.push([x-w/2,wy-1,z-3,w,1.5,6,C.sand],[x-w*0.38,wy+0.5,z-2.4,w*0.76,h,4.8,C.isle],[x-w*0.22,wy+0.5+h,z-1.6,w*0.44,h*0.5,3.2,shade(C.isle,1.1)]);
      for(let k=0;k<2+((R()*3)|0);k++){ const px=x+(R()-0.5)*w*0.7, ph=3+R()*2.5; far.push([px-0.2,wy+0.5,z+1.5,0.4,ph,0.4,C.trunk],[px-1.3,wy+0.5+ph,z+0.5,2.6,0.5,2.6,C.isle],[px-0.5,wy+0.2+ph,z+0.5,1,0.4,2.6,C.isle]); } }
    /* the headland and its lighthouse, once */
    { const x=W*(0.3+R()*0.4), z=-82; let top=wy-1;
      for(let k=0;k<5;k++){ const w=26-k*4+R()*2; far.push([x-w/2+(R()-0.5)*2,top,z-5+k*0.5,w,1.6,10-k,shade(C.cliff,k%2?0.82:0.9)]); top+=1.6; }
      far.push([x-6,top,z-3,12,0.8,6,C.isle],[x-9,top-1.6,z-4,4,1.2,5,C.isle]); top+=0.8;
      for(let k=0;k<7;k++) far.push([x-1.3+k*0.07,top+k*2,z-1.3+k*0.07,2.6-k*0.14,2,2.6-k*0.14,k%2?'#ffffff':'#e0303a']);
      const ly=top+14; far.push([x-1.6,ly,z-1.6,3.2,0.4,3.2,'#3a3a44'],[x-1.2,ly+1.8,z-1.2,2.4,0.6,2.4,'#e0303a'],[x-0.5,ly+2.4,z-0.5,1,0.6,1,'#3a3a44']);
      S.glowFar.push([x-0.9,ly+0.4,z-0.9,1.8,1.4,1.8,'#fff3b0']);
      far.push([x+3,top,z-1,4,3,3,'#f4f0e6'],[x+2.6,top+3,z-1.4,4.8,0.6,3.8,'#e0303a']);
      if(lit){ const m=new T.Mesh(geo('w07beam',w07Beam),MAT.glow); m.position.set(x,ly+1.1,z); world.add(m); critters.push({tick(dt,time){ m.rotation.y=time*1.3; }}); } }
    /* galleons going about their business */
    for(let i=0;i<Math.max(2,Math.round(W/110));i++){ const sail=pick(R,C.sails), m=new T.Mesh(geo('w07ship'+sail,()=>w07Galleon(sail)),MAT.vox), z=-30-R()*24, x0=R()*W, sp=(R()<0.5?-1:1)*(0.2+R()*0.3), k=1.4+R()*0.6, ph=R()*9;
      m.scale.setScalar(k); m.position.set(x0,wy-0.25,z); if(sp<0) m.rotation.y=Math.PI; world.add(m);
      critters.push({tick(dt,time){ const span=W+140; let x=x0+time*sp; x=((x+70)%span+span)%span-70; m.position.x=x; m.position.y=wy-0.25+Math.sin(time*1.1+ph)*(storm?0.3:0.1); m.rotation.z=Math.sin(time*0.9+ph)*(storm?0.12:0.04); }}); }
    /* across the water: sandbars with palms, stilt shacks, sea stacks, wrecks and moored boats */
    for(let x=-20;x<W+20;x+=9+R()*12){ const z=-(9+R()*8), r=R();
      far.push([x-6,wy-1.3,z-3,12+R()*5,1.6,6,C.sand]);
      if(r<0.42){ put(S.flora,scaled(w07Palm(R),1.35),x*8,(wy+0.3)*8,z*8,0.2); if(R()<0.6) put(S.flora,scaled(w07Palm(R),1.1),(x+3+R()*2)*8,(wy+0.3)*8,(z-1)*8,0.2); }
      else if(r<0.58){ put(S.near,scaled(w07Hut(),1.2),x*8,(wy+0.2)*8,z*8); if(lit){ put(S.glow,scaled(w07HutGlow(),1.2),x*8,(wy+0.2)*8,z*8); lamps.push({x,y:wy+1.4,z:z+0.8,col:0xffc060,power:1.1,reach:7}); } }
      else if(r<0.74) put(S.near,scaled(w07Stack(R),1.3),x*8,(wy-0.6)*8,z*8);
      else if(r<0.88) put(S.near,scaled(w07Wreck(),1.15),x*8,(wy-0.8)*8,z*8);
      else put(S.near,w07Rowboat(pick(R,['#e0303a','#2f6fb8','#3fb8a0'])),x*8,(wy-0.3)*8,(z+2)*8);
      if(R()<0.4){ const jx=x+4; for(let k=0;k<4;k++) S.near.push([(jx+k*1.6)*8,(wy-1)*8,(z+3)*8,2.4,16,2.4,'#5a3a22'],[(jx+k*1.6)*8,(wy-1)*8,(z+5.2)*8,2.4,16,2.4,'#5a3a22']); S.near.push([(jx-0.4)*8,(wy+0.8)*8,(z+2.8)*8,(6.6)*8,1.6,2.8*8,'#b5824e']); } }
    for(let x=-50;x<W+50;x+=12+R()*13){ if(storm) S.addCloud(x,8+R()*7,-18-R()*30,R,pick(R,['#5a646c','#4a545c','#6a767c']),0.9+R()*0.8);
      else S.addCloud(x,10+R()*8,-36-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4)); }
    if(!storm) skyDisc(TH.disc,null,TH.bayDisc||14.5);
    /* gulls wheeling about the bay */
    for(let i=0;i<Math.ceil(W/45)+(storm?0:2);i++){ const g=new T.Group(), wl=new T.Mesh(geo('w07gullWL',()=>w07mGullWing(-1)),MAT.vox), wr=new T.Mesh(geo('w07gullWR',()=>w07mGullWing(1)),MAT.vox);
      wl.position.set(-2*S8,3.4*S8,-0.4*S8); wr.position.set(2*S8,3.4*S8,-0.4*S8); g.add(new T.Mesh(geo('w07gull',w07mGull),MAT.vox),wl,wr);
      const cx=R()*W, cy=7+R()*6, z=-4-R()*12, rr=3+R()*5, sp=(0.25+R()*0.3)*(R()<0.5?-1:1), ph=R()*9; g.scale.setScalar(0.45); world.add(g);
      critters.push({tick(dt,time){ const a=time*sp+ph; g.position.set(cx+Math.cos(a)*rr,cy+Math.sin(a*2)*0.6,z+Math.sin(a)*rr*0.35); g.rotation.y=Math.atan2(-Math.sin(a)*sp,Math.cos(a)*0.35*sp); const f=Math.sin(time*6+ph)*0.5; wl.rotation.z=f; wr.rotation.z=-f; }}); }
    /* weather */
    if(storm){ S.addWeather('rain',{n:280}); S.addWeather('rain',{n:40,z:6,box:[46,18,4]});
      const bolt=new T.Mesh(geo('w07bolt',w07Bolt),MAT.glow); bolt.visible=false; world.add(bolt);
      critters.push({tick(dt,time){ const u=time%6.7, on=u<0.12||(u>0.22&&u<0.3); if(on&&!bolt.visible){ flash(0.16); bolt.position.set(camX+((time*37|0)%40-20),wy+2,-60); } bolt.visible=on; }}); }
    else if(TH.stars>0.5) S.addWeather('firefly',{n:40,cols:['#fff3a0','#c8f0ff']});
    else { S.addWeather('dust',{n:36,cols:['#ffffff','#fff2c8']}); for(let x=10;x<W;x+=14+R()*14) S.addShaft(x,5+R()*3,-3.5-R()*2,2.2+R()*2,9,lit?'#ffc890':'#fff4c8',-0.42); }
    /* a secret room is a cave: a wall of dark rock behind it */
    for(const q of lv.rooms) if(q.bonus) far.push([q.x0,-1,back-0.6,q.x1-q.x0,q.y1+1,0.5,shade(C.cliff,0.5)]);
    /* rooms inside a hull have a back wall of dark timber, with a beam or two */
    for(const q of lv.holds||[]){ far.push([q[0],q[1],back+0.02,q[2]-q[0]+1,q[3]-q[1]+1,0.3,'#4a2e1a']); for(let x=q[0]+2;x<q[2];x+=5) far.push([x,q[1],back+0.3,0.5,q[3]-q[1]+1,0.3,'#3a2212']); }
    /* pools have a back wall of deep water, so they read as full */
    for(const w of lv.waters) if(!w.base) far.push([w.x0,w.y0,back+0.05,w.x1-w.x0,w.y1-w.y0-0.2,0.25,C.deep]);
    /* a level's own sails behind its masts, and its lanterns */
    for(const q of lv.masts||[]) put(S.near,w07Sail((q[2]-q[1])*8,storm),(q[0]+0.5)*8,q[1]*8,-30);
    for(const q of lv.lanterns||[]){ const x=q[0], y=q[1];
      put(S.near,w07LampPost(),x*8,y*8,-14); put(S.glow,w07Flame(lit?'#ffd27a':'#ffe9a0'),x*8,y*8,-14);
      lamps.push({x:x+0.38,y:y+1.3,z:-1.6,col:0xffc870,power:lit?1.5:0.8,reach:lit?9:6}); }
  },
  /* on the sand: palms, barrels and crates, lanterns, an anchor, a chest of gold, a cannon, a flag, shacks, rocks,
     rope, shells and beach grass; weed and starfish under water */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(S.L.rooms.some(q=>q.bonus&&D.x>=q.x0&&D.x<q.x1)){ if(r<0.2&&D.free(2)) put(S.near,w07Cargo(R),D.jx(),y,D.zb(1.6,4)); else if(r<0.3&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4); put(S.near,w07Chest(),x,y,z); put(S.glow,w07Gold(),x,y,z); } else if(r<0.45) put(S.near,w07Rock('#8a7c70'),D.jx(),y,D.zb(1.3,4)); return; }
    if(D.wet){ if(r<0.35) put(S.flora,w07Weed(R),D.jx(),y,D.zb(0.3,4.4),1.4); else if(r<0.45) put(S.near,w07Starfish(pick(R,['#ff7a5a','#ffb347','#ff5a8a'])),D.jx(),y,D.zb(0.3,4.4)); return; }
    if(r<0.07&&D.free(8)&&D.open) put(S.flora,w07Palm(R),D.jx(),y,D.zb(3,5),0.25);
    else if(r<0.1&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(1.8,4.4); put(S.near,w07LampPost(),x,y,z); put(S.glow,w07Flame(lit?'#ffd27a':'#ffe9a0'),x,y,z); if(lit) lamps.push({x:x/8+0.38,y:D.ty+1.3,z:z/8,col:0xffc870,power:1.3,reach:8}); }
    else if(r<0.16&&D.free(2)) put(S.near,w07Cargo(R),D.jx(),y,D.zb(1.6,4.8));
    else if(r<0.175&&D.free(6)&&D.open){ const x=D.jx(), z=D.zb(4,4.8); put(S.near,w07Hut(),x,y,z); if(lit){ put(S.glow,w07HutGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+1.2,z:z/8+0.8,col:0xffc060,power:1.3,reach:8}); } }
    else if(r<0.19&&D.free(2)) put(S.near,w07Anchor(),D.jx(),y,D.zb(1.6,4.4));
    else if(r<0.205&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4.4); put(S.near,w07Chest(),x,y,z); put(S.glow,w07Gold(),x,y,z); }
    else if(r<0.22&&D.free(2)) put(S.near,w07CannonProp(),D.jx(),y,D.zb(1.8,4.4));
    else if(r<0.232&&D.free(4)&&D.open) put(S.near,w07Flag(),D.jx(),y,D.zb(2.4,4.6));
    else if(r<0.24&&D.free(2)) put(S.near,w07Rowboat(pick(R,['#e0303a','#2f6fb8','#3fb8a0'])),D.jx(),y,D.zb(2.6,4.6));
    else if(r<0.34) put(S.flora,w07Grass(R),D.jx(),y,D.zb(1.2,5.2),1.3);
    else if(r<0.4) put(S.near,w07Rock(pick(R,['#b0a090','#9a8c7e'])),D.jx(),y,D.zb(1.3,5));
    else if(r<0.44) put(S.near,w07RopeCoil(),D.jx(),y,D.zb(1.3,4.6));
    else if(r<0.47) put(S.near,w07Bollard(),D.jx(),y,D.zb(1.3,4.6));
    else if(r<0.54) put(S.near,w07Shell(pick(R,['#ffc2b0','#fff0e0','#ffd88a'])),D.jx(),y,D.zb(1.2,5));
    const f=R();
    if(f<0.1) put(S.near,w07Shell(pick(R,['#ffc2b0','#fff0e0','#ffb0c8'])),D.jx(),y,D.zf());
    else if(f<0.17) put(S.near,w07Starfish(pick(R,['#ff7a5a','#ffb347'])),D.jx(),y,D.zf());
    else if(f<0.25) put(S.flora,dTuft('#a8c868'),D.jx(),y,D.zf(),1);
  }
};

/* a level's lanterns on posts (a list of x, or [x, height of the foot]), and its masts' sails ([x, foot, top]) */
function w07Lamps(B,list){ B.L.lanterns=(B.L.lanterns||[]).concat(list.map(q=>typeof q==='number'?[q,2]:q)); return B; }
function w07Masts(B,list){ B.L.masts=(B.L.masts||[]).concat(list); return B; }

/* ---------- the levels ---------- */
/* a treasure vault past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w07Vault(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 7-1: Doubloon Docks, on a bright morning. Treasure, and the keys to it: a key on a crate, the lock of a harbour shed
   with the next key inside and a second lock out the other side; the first cannons on the quay; a lagoon; a Squatter;
   a sunk cabin under a cracked hatch; a rope over the harbour mouth; and a pipe down to a vault where the treasure
   hangs in a strongbox of locks. */
function w07l1(){
  const B=LevelBuilder(252,'bay');
  B.room(0,222).room(227,251,0,15,true);
  B.ground(0,62).ground(77,151).ground(161,222);
  w07Lamps(B,[20,58,110,168,196]);
  B.coins(6,3,3).row(10,5,'?M?').enemy('snippy',16);
  /* the first cannon, on the quay */
  B.sign(19,'Cannons fire at whoever comes near. Jump the ball, or stomp it!');
  B.cannon(28,2,3.4).arc(25,5,5);
  /* the first key, on a crate; the harbour shed is locked, and the next key is inside */
  B.sign(31,'A key! Carry it to a lock block to open it. Some keys are locked away behind others.');
  B.fill(34,2,36,3,HARD).fill(35,4,35,4,HARD).key(35,5).coins(34,4,1).coins(36,4,1);
  B.locks(42,2,42,5).fill(42,6,42,15,HARD).fill(52,6,52,15,HARD).locks(52,2,52,5);
  B.row(46,5,'===').key(47,6).coins(44,2,3).coins(49,2,2).enemy('snippy',49);
  B.row(56,5,'B?B').enemy('snippy',59);
  /* the jetty over the harbour, a fish under it, and the first drop over the gap */
  B.row(63,1,'=====').row(72,1,'=====').enemy('snapper',69.5,2,{rise:3.5}).drop(70,6).coins(63,3,3).coins(73,3,3);
  B.row(80,5,'?B?B').enemy('flinger',88);
  /* the lagoon: a pool cut into the raised quay, deep enough to dive for coins */
  B.stairs(91,3).ground(94,114,5).clear(97,2,111,4).water(97,2,111,4).stairs(115,3,-1);
  B.coins(98,2,3).coinBox(103,2,105,2).coins(109,3,2).enemy('puffer',104,3.4,{rx:3}).row(101,9,'?I?');
  B.checkpoint(122);
  B.row(125,5,'?M?');
  B.sign(129,'A Squatter! Stomp him and he hides in his shell. Land on the shell again to spring up high.');
  B.enemy('bayHermit',134).row(132,10,'===').coins(132,11,3);
  /* the sunk cabin: pound through its cracked hatch for the second drop */
  B.fill(139,2,147,4,HARD).clear(140,2,146,3).cracked(142,4,143,4).drop(145,2).coins(140,2,2);
  B.sign(137,'A cracked hatch! Jump, then press {down} to pound through it.');
  /* a rope over the harbour mouth; for Pip, coins far out */
  B.vine(156,11,6).coins(153,8,7).enemy('snapper',156.5,2,{rise:3});
  B.row(166,5,'B?B').enemy('snippy',170).cannon(176,2,3.2,1.5);
  /* for Pogo, a ledge too high to jump to; for Blorp, a lone mast */
  B.row(180,8,'HH').coins(180,9,2);
  B.row(185,5,'?H?').fill(186,6,186,13,HARD).coins(185,14,3);
  w07Masts(B,[[186,6,13]]);
  /* for Tumble, a cabin with a cracked door */
  B.fill(189,2,193,4,HARD).clear(190,2,192,3).cracked(189,2,189,3).coinBox(190,2,192,3);
  B.warp(195,2,'in').warp(200,3,'out',true);
  B.goal(204);
  /* the vault: the key by the door, crates for steps, and the treasure in a strongbox of locks up high */
  w07Vault(B,227,251,16);
  B.warp(229,2,'in',true).key(233,2).coins(232,3,3).enemy('snippy',235);
  B.stairs(237,3).locks(240,7,242,9).clear(241,8,241,8).drop(241,8).coinBox(244,2,246,3).row(244,6,'?L?').warp(247,2,'out');
  return B.L;
}
/* 7-2: Gangplank Galleys, at noon. The ship's lever: bumped from below, it throws every red plank out of the way and
   lays every blue one (and back again). A red gate and a blue gangplank to learn it on; barrels down the deck of the
   first ship; a cabin with a blue door and the lever up the rigging; the key inside it for the bow; barrels down the
   warehouse steps; a Squatter in a pen; two gates with a lever before each; and a vault where the key is caged. */
function w07l2(){
  const B=LevelBuilder(262,'bay',18);
  B.room(0,232).room(237,261,0,17,true);
  B.ground(0,31).ground(39,72).ground(73,79,1).ground(80,232);
  w07Lamps(B,[14,36,[60,5],[96,8],118,150,182,200]);
  B.coins(6,3,3).row(10,5,'?M?').enemy('snippy',15);
  /* the lever, a red gate, and a blue gangplank over the water; for Pip, coins far out */
  B.sign(18,'A ship\'s lever! Bump it from below and the red planks and the blue planks swap over.');
  B.row(23,5,'X').coins(22,2,3).fill(28,2,28,17,RED).row(32,2,'UUUUUUU').coins(31,9,8);
  /* the first ship: barrels roll down her deck from the poop */
  B.stairs(40,3).fill(43,0,72,4,HARD);
  w07Masts(B,[[50,5,17],[61,5,17]]);
  B.sign(45,'Barrels roll down the deck. Hop them, or bounce on top!',5);
  B.coins(47,6,4).row(52,9,'?B?').enemy('snippy',57,5);
  B.fill(66,5,72,7,HARD).chute(65,5,3.4,-1).row(69,11,'X');
  /* a blue gangplank to the second ship, the first drop over it, and coins in the deep water under it */
  B.row(73,7,'UUUUUUU').drop(76,10).water(73,1,79,3).coins(74,2,5);
  /* the second ship: a cabin with a blue door; the lever is up the rigging, and the key for the bow is inside */
  B.fill(80,0,110,4,HARD);
  w07Masts(B,[[88,5,17],[104,5,17]]);
  B.sign(82,'A blue door shut fast? Up the rigging, and bump the lever.',5);
  B.row(83,7,'===').row(86,10,'===').row(87,14,'X').coins(86,11,3);
  B.fill(92,5,102,7,HARD).clear(93,5,101,6).fill(92,5,92,6,BLUE).key(99,5).coins(94,5,3);
  B.set('holds',[[93,5,101,6]]);
  B.locks(107,5,107,8).fill(107,9,107,17,HARD).enemy('snippy',104,5);
  B.checkpoint(117);
  B.row(120,5,'?M?');
  /* barrels down the warehouse steps; for Pogo, a ledge too high to jump to */
  B.stairs(124,3).fill(127,2,135,4,HARD).fill(136,2,146,7,HARD).chute(145,8,3.6,-1).row(130,9,'B?B').coins(137,8,4);
  B.row(140,15,'HH').coins(140,16,2);
  /* a Squatter in a pen, and the second drop high over it: spring off his shell */
  B.fill(149,2,149,3,HARD).fill(158,2,158,3,HARD).enemy('bayHermit',153).drop(153,11).coins(151,7,5);
  /* two gates and a lever before each */
  B.sign(161,'Two gates, two levers. Bump each as you come to it.');
  B.row(164,5,'X').fill(168,2,168,17,RED).row(173,5,'X').fill(178,2,178,17,BLUE).coins(170,2,3);
  /* for Blorp, a lone mast; for Tumble, a cabin with a cracked door */
  B.row(185,5,'?H?').fill(186,6,186,14,HARD).coins(185,15,3);
  w07Masts(B,[[186,6,14]]);
  B.fill(190,2,194,4,HARD).clear(191,2,193,3).cracked(190,2,190,3).coinBox(191,2,193,3);
  B.enemy('flinger',199).enemy('swoop',205,9,{span:8});
  B.warp(206,2,'in').warp(211,3,'out',true);
  B.goal(214);
  /* the vault: the key is caged in blue bars, the lever beside it, the treasure in a locked chest */
  w07Vault(B,237,261,18);
  B.warp(239,2,'in',true).row(243,5,'====').fill(243,6,243,8,BLUE).fill(246,6,246,8,BLUE).row(243,9,'UUUU').key(244,6).coins(245,6,1);
  B.row(248,6,'X').fill(250,2,254,4,HARD).clear(251,2,253,3).locks(250,2,250,3).drop(252,2).coins(251,5,4).row(250,9,'?L?').warp(257,2,'out');
  return B.L;
}
/* 7-3: Rowboat Regatta, at sunset. Rowboats on lines across the bay: step aboard and they row themselves. A first
   boat past a leaping fish; a boat that hands you on to another climbing to the high pier; a long row under a
   lookout's perch, where a drop waits for whoever dares jump ship; a cannon on the far shore firing down the line;
   and a vault in a sea grotto, with a boat of its own across the treasure pool. */
function w07l3(){
  const B=LevelBuilder(268,'bay');
  B.room(0,236).room(241,267,0,15,true);
  B.ground(0,30).ground(56,75).ground(178,236);
  w07Lamps(B,[12,26,60,72,[118,6],[130,6],184,206,222]);
  B.coins(5,3,3).row(9,5,'?M?').enemy('snippy',14).enemy('flinger',22);
  /* the first boat, past a fish; the first drop over the line; for Pip, coins far out */
  B.sign(27,'A rowboat on a line! Step aboard and she rows you across. Hop, and she rows on under you.');
  B.cart(31,2,3,[[22,0]]).enemy('snapper',42.5,2,{rise:3.5}).arc(38,5,5).drop(47,6).coins(40,10,9);
  B.row(60,5,'B?B').cannon(70,2,3.6).enemy('snippy',65);
  /* a boat that hands you on to another, which climbs to the high pier */
  B.cart(76,2,3,[[16,0]]).cart(97,4,3,[[6,2],[8,0]]).enemy('swoop',92,10,{span:8}).coins(80,4,6).coins(99,7,3);
  B.fill(114,0,136,5,HARD).stairs(137,3,-1).ground(137,140);
  w07Masts(B,[[121,6,15]]);
  B.checkpoint(118,6);
  B.row(124,9,'?M?').enemy('snippy',131,6);
  /* for Pogo, a ledge too high to jump to */
  B.row(127,13,'HH').coins(127,14,2);
  /* the long row, under the lookout's perch: jump ship for the second drop, and swim on */
  B.cart(141,2,3,[[34,0]]).row(156,4,'===').row(159,7,'==').drop(160,9).coins(156,5,3);
  B.enemy('snapper',167.5,2,{rise:3.5,phase:0.8}).arc(164,5,5);
  /* a cannon on the far shore fires down the line */
  B.sign(180,'Cannons fire at whatever is coming. Stomp the ball, or hop it!');
  B.cannon(186,2,3.4).row(190,5,'?B?').enemy('bayHermit',196);
  /* for Blorp, a lone mast; for Tumble, a boathouse with a cracked door */
  B.row(200,5,'?H?').fill(201,6,201,13,HARD).coins(200,14,3);
  w07Masts(B,[[201,6,13]]);
  B.fill(204,2,208,4,HARD).clear(205,2,207,3).cracked(204,2,204,3).coinBox(205,2,207,3).row(205,7,'I');
  B.warp(210,2,'in').warp(214,3,'out',true);
  B.goal(218);
  /* the grotto: a boat across the treasure pool, and the drop on a shelf over the far side */
  w07Vault(B,241,267,16);
  B.clear(246,0,258,1).water(246,0,258,0);
  B.warp(243,2,'in',true).cart(246,2,3,[[10,0]]).coins(247,5,8).row(259,5,'===').row(262,8,'===').drop(263,10).coins(262,9,1);
  B.row(250,8,'?L?').coinBox(259,2,262,3).warp(264,2,'out');
  return B.L;
}
/* 7-4: The Spring Tide, in the storm. The sea is too rough to swim and the tide is coming in behind you, so up and
   along a pile of wrecks, each deck higher than the last: swing across on the rigging, climb the yards, mind the
   cannon firing down the third deck, and dare a crow's nest for a drop while the water climbs. High and dry at the
   top, the captain's vault has a drum to bounce up to its treasure shelf. */
function w07l4(){
  const B=LevelBuilder(232,'bay',34);
  B.room(0,203).room(208,231,0,33,true);
  B.rise(0.12,15,6);
  B.ground(0,25);
  w07Lamps(B,[4,18]);
  B.sign(3,'The tide is coming in, and the sea is far too rough to swim. Climb, and keep climbing!');
  B.coins(6,3,3).row(9,5,'?M?').enemy('snippy',15);
  /* the first wreck, and the rigging across to the second */
  B.stairs(22,4).fill(26,0,48,5,HARD).row(31,10,'B?B').enemy('flinger',39,6);
  w07Masts(B,[[34,6,20]]);
  B.vine(52,12,5).coins(51,10,3);
  B.fill(56,0,80,6,HARD).arc(61,9,6).drop(64,10).enemy('snippy',72,7);
  w07Masts(B,[[70,7,22]]);
  /* yards on a broken mast up to the third wreck; for Pip, coins far out */
  B.row(81,9,'===').fill(84,0,112,11,HARD).coins(79,15,6);
  B.checkpoint(90,12);
  B.row(94,16,'?M?').enemy('flinger',104,12);
  w07Masts(B,[[100,12,27]]);
  /* rigging across to the fourth wreck, where a cannon fires down the deck */
  B.vine(116,18,5).coins(115,16,3);
  B.fill(121,0,146,13,HARD).enemy('bayHermit',127,14).cannon(145,14,3.6);
  /* a crow's nest up the yards, off the way, and the second drop at its top */
  B.row(134,16,'===').row(137,19,'===').row(134,22,'===').drop(135,24).coins(137,20,3);
  w07Masts(B,[[136,14,27]]);
  /* up a yard to the last deck, high and dry */
  B.row(147,16,'===').fill(150,0,203,17,HARD);
  /* for Pogo, a ledge too high to jump to; for Blorp, a lone mast; for Tumble, a cabin with a cracked door */
  B.row(155,24,'HH').coins(155,25,2).enemy('swoop',158,25,{span:8});
  B.row(159,21,'?H?').fill(160,22,160,29,HARD).coins(159,30,3);
  w07Masts(B,[[160,22,29]]);
  B.fill(163,18,167,20,HARD).clear(164,18,166,19).cracked(163,18,163,19).coinBox(164,18,166,19).enemy('flinger',170,18);
  B.warp(172,2,'in',false,18).warp(175,3,'out',true,18);
  B.goal(180,18);
  /* the captain's vault, high and dry: a drum up to the treasure shelf */
  B.fill(204,0,207,33,GROUND).fill(208,0,231,17,HARD).fill(208,18,208,33,HARD).fill(231,18,231,33,HARD);
  B.warp(210,2,'in',true,18).row(215,18,'J').coinCol(215,21,4).row(217,27,'====').drop(219,28).coins(217,28,2);
  B.row(222,22,'?L?').coinBox(222,18,225,19).warp(227,2,'out',false,18);
  return B.L;
}
/* 7-5: The Sorry Sally's Hold, by night. The old galleon lies on the beach, and the way on is through her: in at a
   door in her side, along the gun deck with a cannon at its end, down to the flooded hold where the first key lies
   under the bilge, through its lock to the galley and the second key, through that lock to the captain's passage,
   and out by a door onto the poop deck. Old Soak haunts every cabin. A purser's cabin up a door off the passage
   hides a drop, and her treasure room has a loft that only a door reaches. */
function w07l5(){
  const B=LevelBuilder(270,'bay',20);
  B.room(0,240).room(245,269,0,19,true);
  B.ground(0,240);
  B.fill(34,2,150,19,HARD).fill(151,2,190,9,HARD);
  w07Lamps(B,[6,20,[44,2],[100,2],[134,2],[158,10],202]);
  B.coins(5,3,3).row(9,5,'?M?').enemy('snippy',14);
  B.sign(17,'Old Soak, the ghostly pirate. He fades out and back in: stomp him while you can see him, slip by while you cannot.');
  B.enemy('bayGhost',25,2.4,{rx:3});
  /* the door in her side, and the gun deck: a cannon at the far end, and the first drop */
  B.door(31,2,'a').clear(35,2,62,7).door(36,2,'a').set('holds',[[35,2,62,7],[64,2,96,8],[98,2,122,7],[124,2,150,7],[126,10,146,13]]);
  B.row(42,5,'?B?').enemy('bayGhost',48,2.4,{rx:3,phase:1.5}).drop(53,4).coins(51,2,5).cannon(62,2,3.6).door(59,2,'b');
  /* the hold, half full of bilge water: the first key is on the bottom, by Inky */
  B.clear(64,2,96,8).door(65,2,'b').water(70,2,92,5).enemy('inky',78,3.5).key(87,2).coinBox(80,2,83,2).coins(72,6,4);
  B.locks(97,2,97,8);
  /* the galley: the second key on a shelf, and another lock */
  B.clear(98,2,122,7).enemy('bayGhost',104,2.4,{rx:3}).row(110,5,'===').key(111,6).coins(113,6,2).enemy('snippy',117);
  B.locks(123,2,123,7);
  /* the captain's passage: a door up to the purser's cabin, and a door out onto the poop deck */
  B.clear(124,2,150,7).checkpoint(128).row(131,5,'?M?').door(138,2,'d').door(148,2,'c');
  B.clear(126,10,146,13).door(127,10,'d').enemy('bayGhost',136,10.4,{rx:3,phase:2.2}).drop(144,10).coins(131,10,4).row(140,13,'I');
  /* the poop deck: a Squatter, a gull, and a pirate; for Pogo, a ledge too high to jump to */
  B.door(153,10,'c').enemy('bayHermit',161,10).enemy('swoop',170,16,{span:8}).row(176,16,'HH').coins(176,17,2).enemy('flinger',186,10);
  w07Masts(B,[[164,10,19],[181,10,19]]);
  B.stairs(191,8,-1).enemy('bayGhost',203,2.4,{rx:3,phase:0.7});
  /* for Blorp, a lone post; for Tumble, a beach hut with a cracked door */
  B.row(206,5,'?H?').fill(207,6,207,13,HARD).coins(206,14,3);
  B.fill(210,2,214,4,HARD).clear(211,2,213,3).cracked(210,2,210,3).coinBox(211,2,213,3);
  B.warp(216,2,'in').warp(219,3,'out',true);
  B.goal(222);
  /* the treasure room: a door up to the loft where the treasure is kept */
  w07Vault(B,245,269,20);
  B.warp(247,2,'in',true).door(252,2,'v').row(250,6,'?L?').coinBox(254,2,256,4);
  B.fill(258,2,268,9,HARD).door(260,10,'v').drop(266,10).coins(261,12,3).warp(264,2,'out',false,10);
  return B.L;
}

/* ---------- the island on the map ---------- */
function w07mpLighthouse(){ const b=[[-9,0,-9,18,3,18,'#9a8c7e'],[-7,3,-7,14,2,14,'#b0a090'],[-5.5,5,-5.5,11,1,11,'#8fd46a']];
  for(let i=0;i<8;i++){ const s=8-i*0.45; b.push([-s/2,6+i*4,-s/2,s,4,s,i%2?'#ffffff':'#e0303a']); }
  b.push([-3.6,38,-3.6,7.2,1,7.2,'#3a3a44'],[-2.6,39,-2.6,0.6,4,0.6,'#3a3a44'],[2,39,-2.6,0.6,4,0.6,'#3a3a44'],[-2.6,39,2,0.6,4,0.6,'#3a3a44'],[2,39,2,0.6,4,0.6,'#3a3a44'],
    [-3.2,43,-3.2,6.4,1.4,6.4,'#e0303a'],[-2,44.4,-2,4,1.4,4,'#e0303a'],[-0.6,45.8,-0.6,1.2,1.6,1.2,'#3a3a44'],[-1.2,10,3.9,2.4,3.4,0.3,'#3a2a22'],[-1,22,3.5,2,2.4,0.3,'#2a3a5a']); return b; }
function w07mpLamp(){ return [[-2,39.2,-2,4,3.6,4,'#fff3b0'],[-1,40,-2.2,2,2,4.4,'#ffffff']]; }
defWorld({n:7,name:'Barnacle Bay',theme:'bay',levels:[w07l1,w07l2,w07l3,w07l4,w07l5],
  map:{
    /* sand round the lagoon, grass on the headland */
    ground:(h,p)=>[h>=4?(p<0.35?['#9ad870','#8ece66']:['#84c860','#7abe58']):p<0.3?['#f8e6b0','#f2dea4']:['#f2d898','#ead08e'],h>=4?['#b8946a','#a8865e']:['#e0bc80','#d6b072']],
    pond:['#8ff0e4','#3cc8d0','#1a8aac'],
    scatter(M,c){ const r=c.r;
      if(r<0.13&&c.clear(2.2)) M.put(M.flora,w07Palm(c.R),c.x,c.y,c.z,0.5+c.r2*0.2,0.2);
      else if(r<0.19) M.put(M.land,w07Cargo(c.R),c.x,c.y,c.z,0.55);
      else if(r<0.22){ M.put(M.land,w07Chest(),c.x,c.y,c.z,0.6); M.put(M.glow,w07Gold(),c.x,c.y,c.z,0.6); M.mote({kind:1,x:c.x,y:c.y+0.3,z:c.z,col:'#fff0a0',size:0.05,span:0.5,rate:0.4}); }
      else if(r<0.25&&c.clear(1.4)){ M.put(M.land,w07LampPost(),c.x,c.y,c.z,0.6); M.put(M.glow,w07Flame('#ffe9a0'),c.x,c.y,c.z,0.6); if(c.r2<0.5) M.lamp(c.x+0.2,c.y+0.7,c.z,0xffd27a,1,4.5); }
      else if(r<0.27) M.put(M.land,w07Rowboat(pick(c.R,['#e0303a','#2f6fb8','#3fb8a0'])),c.x,c.y,c.z,0.55);
      else if(r<0.29&&c.clear(1.6)) M.put(M.land,w07Flag(),c.x,c.y,c.z,0.55);
      else if(r<0.36) M.put(M.land,w07Rock(pick(c.R,['#b0a090','#9a8c7e'])),c.x,c.y,c.z,0.7);
      else if(r<0.48) M.put(M.flora,w07Grass(c.R),c.x,c.y,c.z,0.7,1);
      else if(r<0.55) M.put(M.land,w07Shell(pick(c.R,['#ffc2b0','#fff0e0','#ffb0c8'])),c.x,c.y,c.z,0.9); },
    pondScatter(M,c){ if(c.r<0.12) M.put(M.land,w07Rock('#9a8c7e'),c.x,c.y-0.2,c.z,0.6); else if(c.r<0.2) M.put(M.flora,w07Weed(c.R),c.x,c.y-0.3,c.z,0.6,1); },
    /* the lighthouse on its rock, its lamp blinking, and a wreck run aground beside it */
    landmark(M,x,y,z){ M.put(M.land,w07mpLighthouse(),x-0.2,y,z,1); M.blink(M.part(w07mpLamp(),x-0.2,y,z,1,MAT.glow),0); M.lamp(x-0.2,y+5.2,z+0.4,0xfff0a0,1.6,8,true);
      M.put(M.land,scaled(w07Wreck(),0.9),x+1.1,y,z+0.8,0.7); M.put(M.land,w07Flag(),x+1.3,y+0.2,z+0.5,0.7); }
  }});
