/* ================= World 16: Glowshroom Grotto ================= */
/* The way into the Dim: a cave under the hills where giant mushrooms glow like lamps. Purple rock, a roof of stone
   that comes down low in places, moss on the floor, crystals in the walls, water dripping from the stalactites and
   pools of green goo in every low place (the goo is no bath). Spores drift and glitter in the air. The levels are
   moderately dark, and the mushrooms light the way: pound the ground beside one and it flares. Mushroom caps are
   bouncy and carry the way over the goo; there are ferry ledges, ledges that fall, ropes of glow-worm silk, low
   roofs, spike beds for Rocko, who has just joined, and floors of brick for him to pound. Every level ends where the
   cave opens to the sky, and the sky moves on from one to the next: starlight, moonlight, a deep midnight with the
   northern lights, the first grey of dawn, and sunrise at the great cave mouth. Its own creatures are the Sporeling,
   a puffball that blows itself up and drifts after the hero, the Glow-worm, which drops on its thread and climbs
   back, and the Toddlestool, a mushroom that walks, and runs off without its cap when stomped. */

/* ---------- the tune ---------- */
/* @song */
/* A minor, the first game's cave tune: its rising arpeggios now on a soft marimba with a bell in it, over a glassy
   music-box line, a slow organ pad and a round triangle bass. The drums are drips and ticks: a soft kick, a shaker,
   congas that plink like water. A middle section climbs through C and G toward the light before the tune goes back
   down into the dark. */
SONGS.grotto=(()=>{
  const a='A4 . C5 . E5 . C5 .  A4 . C5 E5 A5 - - .  F4 . A4 . C5 . A4 .  F4 . A4 C5 F5 - - .  '+
          'D5 . F5 . A5 . F5 .  D5 F5 A5 F5 D5 - . .  E5 . G#5 . B5 . G#5 .  E5 G#5 B5 E6 B5 G#5 E5 .  ';
  const b='E5 . G5 . C6 . G5 .  D5 . G5 B5 D6 - - .  C6 . B5 . A5 . E5 .  G5 - E5 - B4 - . .  '+
          'A4 . C5 . F5 . A5 .  G5 - E5 - C5 - . .  D5 . F5 . A5 . D6 .  B5 - G#5 - E5 - D5 .  ';
  const lead=a+b+a;
  const ch='Am Am F F Dm Dm E E  C G Am Em F C Dm E  Am Am F F Dm Dm E E';
  const bar='k t r c . t r b ', bar2='k t r c k t s T ', drip='k . c . c t c b ';
  const eight=x=>bar+bar2+bar+bar2+bar+bar2+bar+(x?drip:bar2);
  return song({key:'A minor',bpm:126,spb:2,bpb:4,ec:0.75,fb:0.38},
    [{w:'triangle',v:0.2,h:4,a:0.004,g:0.6,e:1,r:0.45,pan:-0.12},lead],
    [{w:'sine',v:0.055,h:3,g:0.4,e:1,r:0.6,pan:0.35},musArp(ch,8,'8 5 3 5 8^ 5 3 5','A4')],
    [{w:'square',v:0.02,det:12,a:0.25,s:0.8,g:0.95,lp:[1.6,2.6],r:0.7,pan:-0.3},musChord(ch,8,'x - - - - - - -','C4')],
    [{w:'triangle',v:0.26,g:0.7},musArp(ch,8,'1 . . 1 . . 5 .','E2')],
    [{dr:1,v:0.7},eight(0)+eight(1)+eight(1)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w16Glows=['#39f0d0','#ff7ad9','#ffe14d','#b6ff6a'];
const w16Stalk='#e8e0ff', w16Moss='#35c9a8';

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a giant glowshroom's stalk, `h` tall, with a skirt under its cap; the cap is a piece of its own (it flares) */
function w16dStalk(h){ return [[-1.3,0,-1.3,2.6,h,2.6,w16Stalk],[-1.7,0,-1.7,3.4,1.2,3.4,'#cfc4f0'],[-1.6,h*0.62,-1.6,3.2,0.6,3.2,'#f6f2ff'],[-2,h*0.62-0.8,-2,4,0.8,4,'#ddd4fa'],[-1.32,h*0.3,1.0,2.64,0.4,0.4,'#cfc4f0']]; }
function w16dCap(c){ const l=mixc(c,'#ffffff',0.45), d=shade(c,0.7);
  return [[-6,0,-6,12,1.4,12,d],[-6.4,0.6,-6.4,12.8,1.6,12.8,c],[-5.2,2.2,-5.2,10.4,1.4,10.4,c],[-3.6,3.6,-3.6,7.2,1.2,7.2,l],[-1.6,4.8,-1.6,3.2,0.6,3.2,'#ffffff'],
    [-4.6,1.4,6.42,2,1.4,0.2,'#ffffff'],[1.8,2.4,5.22,2.2,1.4,0.2,'#ffffff'],[-1.2,3.9,3.62,1.6,1,0.2,'#ffffff'],[6.42,1.2,-2,0.2,1.4,2,'#ffffff'],[-6.62,1.4,1,0.2,1.2,1.8,'#ffffff']]; }
/* a clump of small glowing mushrooms: stalks to be lit, caps to glow */
function w16dClumpStalks(){ return [[-2.4,0,-0.3,0.6,2.2,0.6,w16Stalk],[0.2,0,0.4,0.7,3.2,0.7,w16Stalk],[2,0,-0.6,0.5,1.6,0.5,w16Stalk]]; }
function w16dClumpCaps(c){ const l=mixc(c,'#ffffff',0.4); return [[-3.4,2.2,-1.3,2.6,0.8,2.6,c],[-2.8,3,-0.7,1.4,0.4,1.4,l],[-1,3.2,-0.8,3.4,1,3.4,c],[-0.2,4.2,-0.1,1.8,0.5,1.8,l],[1.2,1.6,-1.4,2.1,0.7,2.1,c]]; }
/* crystals in a crack of the floor */
function w16dCrystal(c){ const l=mixc(c,'#ffffff',0.45); return [[-0.9,0,-0.9,1.8,4.6,1.8,c],[-0.5,4.6,-0.5,1,1.2,1,l],[0.9,0,-0.4,1.2,2.6,1.2,shade(c,0.8)],[1.1,2.6,-0.2,0.8,0.7,0.8,l],[-2.2,0,0,1.1,1.8,1.1,c],[-2,1.8,0.2,0.7,0.5,0.7,l]]; }
/* a stalagmite of banded purple rock, and one that hangs from the roof (built upside down from its root) */
function w16dStalag(R){ const c=pick(R,['#5a4ea3','#4a3f8f','#6c60b8']), h=4+R()*5, b=[]; let w=4.2, y=0;
  for(let i=0;i<5;i++){ const hh=h/5; b.push([-w/2,y,-w/2,w,hh+0.05,w,i%2?c:shade(c,1.12)]); y+=hh; w*=0.72; } b.push([-0.3,y,-0.3,0.6,0.8,0.6,'#8a7ad0']); return b; }
function w16dStalac(R,ln){ const c=pick(R,['#4a3f8f','#5a4ea3']), b=[]; let w=3.2, y=0; const n=4;
  for(let i=0;i<n;i++){ const hh=ln/n; b.push([-w/2,y-hh,-w/2,w,hh+0.05,w,i%2?c:shade(c,1.1)]); y-=hh; w*=0.7; } return b; }
/* a mossy rock */
function w16dRock(c){ return [[-2.4,0,-1.8,4.8,2,3.6,c],[-1.4,2,-1.2,3,1,2.4,shade(c,1.12)],[-2.5,1.6,-1.9,5,0.5,3.8,w16Moss],[-1.2,2.9,-1,2,0.3,2,'#52e0bf']]; }

/* far away, in whole tiles: a giant mushroom of the far cavern; its stalk is lit, its cap glows */
function w16fStalk(h){ return [[-0.5,0,-0.5,1,h,1,'#bfb4e8'],[-0.7,0,-0.7,1.4,0.6,1.4,'#9a8ccf'],[-0.75,h*0.65,-0.75,1.5,0.25,1.5,'#d8d0f6']]; }
function w16fCap(c,r){ const l=mixc(c,'#ffffff',0.4), d=shade(c,0.65); return [[-r,0,-r,2*r,0.4,2*r,d],[-r*1.06,0.3,-r*1.06,2.12*r,0.6,2.12*r,c],[-r*0.8,0.9,-r*0.8,1.6*r,0.55,1.6*r,c],[-r*0.5,1.45,-r*0.5,r,0.4,r,l],[-r*0.6,0.5,r*1.07,r*0.3,0.3,0.05,'#ffffff'],[r*0.3,0.7,r*1.07,r*0.25,0.3,0.05,'#ffffff']]; }

/* ---------- the world's own creatures ---------- */
/* The Sporeling: a puffball on two stubby feet, lilac with paler spots. Head toward +x. */
function w16mSpore(){ const c='#c8a8ff',l='#ecdcff',d='#9a78e0', b=[[-3,0.8,-3,6,4.6,6,c],[-3.6,1.6,-2.4,7.2,3,4.8,c],[-2.4,1.6,-3.6,4.8,3,7.2,c],[-2,5.4,-2,4,0.8,4,l],[-0.6,6.2,-0.6,1.2,0.6,1.2,d],
  [-2.8,4,-2.8,1.2,1.2,0.2,l],[1.4,2.4,-3.62,1.4,1.2,0.2,l],[-3.62,2.6,0.4,0.2,1.2,1.2,l],[-1.8,0,-1,1.4,1,2,d],[0.6,0,-1,1.4,1,2,d],[-0.8,1.6,3.6,1.6,0.4,0.2,INK]];
  b.push(...eye(-2.2,2.6,3.2,1.6,1.8,0.9,1.1,0.5,0.3),...eye(0.6,2.6,3.2,1.6,1.8,0.9,1.1,0.2,0.3)); return b; }
/* The Glow-worm: a fat green grub in bands, glowing, hung head down on a thread of silk */
function w16mWorm(){ const c='#b6ff6a',l='#e8ffb0',d='#6ac83a', b=[];
  for(let i=0;i<4;i++){ const y=1.2+i*1.5, w=3.2-Math.abs(i-1.4)*0.5; b.push([-w/2,y,-w/2,w,1.4,w,i%2?c:l],[-w/2-0.05,y+1.3,-w/2-0.05,w+0.1,0.25,w+0.1,d]); }
  b.push([-1.4,0,-1.4,2.8,1.4,2.8,c],[-1.1,0.2,1.35,0.8,0.8,0.2,INK],[0.3,0.2,1.35,0.8,0.8,0.2,INK],[-0.8,0.5,1.5,0.3,0.3,0.1,WHITE],[0.6,0.5,1.5,0.3,0.3,0.1,WHITE],[-0.5,-0.2,1.0,1,0.3,0.4,d]); return b; }
function w16mThread(){ return [[-0.15,0,-0.15,0.3,8,0.3,'#e8fff4']]; }
/* The Toddlestool: a fat stalk on two little feet with a face, under a broad spotted cap. Head toward +z. */
function w16mToddleStalk(){ const s='#f2e8ff',d='#cfc0ee'; return [[-2,0,-1.8,1.7,1.1,3.2,'#8a6ad0'],[0.3,0,-1.8,1.7,1.1,3.2,'#8a6ad0'],[-2.2,1,-2,4.4,4.6,4,s],[-2.3,1,-2.1,4.6,0.6,4.2,d],
  [-1.6,3.2,1.9,1.1,1.3,0.3,INK],[0.5,3.2,1.9,1.1,1.3,0.3,INK],[-1.3,3.9,2.15,0.4,0.4,0.1,WHITE],[0.8,3.9,2.15,0.4,0.4,0.1,WHITE],[-0.7,2.2,1.95,1.4,0.4,0.2,INK],[-2,2.6,1.95,0.7,0.4,0.2,'#ff9ad0'],[1.3,2.6,1.95,0.7,0.4,0.2,'#ff9ad0']]; }
function w16mToddleCap(c){ const l=mixc(c,'#ffffff',0.4), d=shade(c,0.7); return [[-4.6,0,-4.6,9.2,1,9.2,d],[-5,0.6,-5,10,1.6,10,c],[-3.8,2.2,-3.8,7.6,1.4,7.6,c],[-2.2,3.6,-2.2,4.4,0.8,4.4,l],
  [-3.6,1.2,5.02,1.8,1.2,0.2,WHITE],[1.4,1.6,5.02,2,1.2,0.2,WHITE],[-1.2,2.6,3.82,1.6,1,0.2,WHITE],[5.02,1.2,-1.6,0.2,1.2,1.8,WHITE],[-5.22,1.2,0.6,0.2,1.2,1.6,WHITE],[-0.8,4.4,-0.8,1.6,0.2,1.6,WHITE]]; }
/* skins: a drip of the roof for the Icicle (a stalactite with a bead of water), and a spore-wisp */
function w16mDrip(){ return [[-1.6,4.6,-1.6,3.2,2.4,3.2,'#5a4ea3'],[-1.1,2.6,-1.1,2.2,2,2.2,'#6c60b8'],[-0.7,1,-0.7,1.4,1.6,1.4,'#8a7ad0'],[-0.4,0,-0.4,0.8,1,0.8,'#b6e8ff'],[-0.5,-0.6,-0.5,1,0.7,1,'#d6f4ff']]; }
function w16mWisp(){ return mWisp('#b6ff6a','#f0ffd0'); }

/* The Sporeling: ambles about its patch, and when the hero comes near it swells up, floats off the ground and drifts
   after him for a while at about head height, then lets its air out and sinks back down. A stomp pops it, swollen
   or not. While it swells it cannot go anywhere, which is the moment to get past or on top of it. */
defEnemy('grottoSporeling',{w:0.8,h:0.75,stomp:true,fly:true,
  init(e,d){ e.vx=-0.8; e.st=0; e.wait=1.2+Math.random()*1.2; e.ox=d.x; e.rx=d.rx||3.5; e.lift=d.lift||2.4; e.base=d.y; e.puff=0; },
  mesh:()=>G1('w16Spore',w16mSpore),
  tick(e,dt){ const p=player;
    if(e.st===0){ if(ledgeAhead(e)||Math.abs(e.x+e.vx*0.3-e.ox)>e.rx) e.vx=-e.vx; walk(e,dt); e.puff=Math.max(0,e.puff-dt*2);
      e.wait-=dt; if(e.wait<=0&&e.onGround&&!p.dead&&Math.abs(p.x-e.x)<7&&Math.abs(p.y-e.y)<4){ e.st=1; e.wait=0.7; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); e.puff=Math.min(1,e.puff+dt/0.7); e.wait-=dt; if(e.wait<=0){ e.st=2; e.base=e.y; e.wait=2.8; } }
    else if(e.st===2){ const ty=e.base+e.lift; moveY(e,clamp(ty-e.y,-2*dt,2*dt));
      const want=clamp(p.x-e.x,-1,1)*1.1; if(Math.abs(e.x+want*dt-e.ox)<e.rx) moveX(e,want*dt);
      e.wait-=dt; if(e.wait<=0){ e.st=3; if(onScreen(e)){ soundAt(e.x); sfx.puff(); } } }
    else { e.puff=Math.max(0,e.puff-dt*1.2); if(moveY(e,-1.4*dt)===1){ e.st=0; e.vy=0; e.onGround=true; e.wait=2.4+Math.random(); e.vx=p.x<e.x?-0.8:0.8; } }
    e.w=0.8+e.puff*0.45; e.h=0.75+e.puff*0.55; },
  anim(e,m,dt,time){ const k=1+e.puff*0.6+(e.st===1?Math.sin(time*30)*0.04:0), s=Math.sin(time*(e.st===2?3:6)+e.x)*0.04;
    m.scale.set(k+s,k-s,k+s); m.rotation.y=(player.x>e.x?1:-1)*0.6; m.rotation.z=e.st===2?Math.sin(time*2+e.x)*0.12:0;
    if(e.st>=2&&Math.random()<dt*5) spawnPart(e.x,e.y+0.2,0.2,'#e8d8ff',(Math.random()-0.5)*0.6,-0.6,0,0.6,0.07,0,true); }});

/* The Glow-worm: hangs from the roof on its thread and lights the dark round it. When the hero walks under, it
   wriggles, drops down its thread to just above the floor, hangs there a moment and climbs back. Stomp it from above
   while it hangs high, or wait until it climbs. A star or a dash puts it out. */
defEnemy('grottoWorm',{w:0.6,h:0.85,stomp:true,fly:true,glowing:true,
  init(e,d){ e.oy=d.y; e.st=0; e.wait=0; const tx=Math.floor(d.x); let fy=Math.floor(d.y); while(fy>0&&!solidAt(tx,fy-1)&&!semiAt(tx,fy-1)) fy--; e.low=Math.min(d.y,Math.max(fy+0.35,d.y-(d.drop||7)));
    let ty=Math.floor(d.y)+1; while(ty<L.H&&!solidAt(tx,ty)) ty++; e.top=ty; },
  mesh(){ const g=G1('w16Worm',w16mWorm,MAT.glow), u=g.userData; u.th=vmesh('w16Thread',w16mThread,MAT.glow); g.add(u.th); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.y=e.oy; if(!p.dead&&Math.abs(p.x-e.x)<2.2&&p.y<e.y&&p.y>e.low-1){ e.st=1; e.wait=0.4; if(onScreen(e)){ soundAt(e.x); sfx.squelch(); } } }
    else if(e.st===1){ e.wait-=dt; if(e.wait<=0) e.st=2; }
    else if(e.st===2){ e.y=Math.max(e.low,e.y-7*dt); if(e.y<=e.low){ e.st=3; e.wait=1.3; } }
    else if(e.st===3){ e.wait-=dt; if(e.wait<=0) e.st=4; }
    else { e.y=Math.min(e.oy,e.y+1.6*dt); if(e.y>=e.oy){ e.st=0; } } },
  anim(e,m,dt,time){ const u=m.userData, len=Math.max(0.1,e.top-e.y-0.85); u.th.position.y=0.85; u.th.scale.y=len;
    m.rotation.z=e.st===1?Math.sin(time*40)*0.25:Math.sin(time*2+e.x)*0.08; m.rotation.y=Math.sin(time*1.3+e.x)*0.4;
    glowAt(e.x,e.y+0.4,0.6,0xb6ff6a,0.9,5.5); }});

/* The Toddlestool: a mushroom that walks its ledge and turns back at the edge. Stomp it and its cap pops off; the
   bare stalk runs, twice as fast, until it is stomped again. */
const w16CapCols=['#ff5fa8','#b58cff','#ff8a3a','#39d0f0'];
defEnemy('grottoToddle',{w:0.85,h:1.15,stomp:true,
  init(e,d){ e.vx=-1.1; e.bare=false; e.ci=Math.floor(d.x)%w16CapCols.length; },
  mesh(e){ const c=w16CapCols[e.ci], g=G1('w16ToddleS',w16mToddleStalk), u=g.userData; u.cap=vmesh('w16ToddleC'+c,()=>w16mToddleCap(c)); u.cap.position.y=5.4*S8; g.add(u.cap); return g; },
  stomped(e){ if(e.bare){ killEnemy(e,'squish'); return; } e.bare=true; e.h=0.65; e.vx=(player.x<e.x?1:-1)*2.4; const c=w16CapCols[e.ci];
    burst(e.x,e.y+1,c,8,4,0.14,0.5); burst(e.x,e.y+1,'#ffffff',4,3,0.1,0.4); e.mesh.userData.cap.visible=false; },
  tick(e,dt){ if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=(e.vx>0?1:-1)*0.9; const f=e.bare?16:8; m.position.y+=Math.abs(Math.sin(time*f+e.x))*0.05; m.rotation.z=Math.sin(time*f+e.x)*0.07;
    u.cap.rotation.z=Math.sin(time*4+e.x)*0.05; }});

/* ---------- blocks ---------- */
/* the one-way ledges are bracket fungus, the shelves that grow out of the cave wall, with a glowing rim */
SEMI_LOOKS.grottoShelf=function(g,part){ const c='#e89a5a',l='#ffd2a0',d='#a8603a';
  if(part===0){ PX(g,c,0,0,16,16); for(let y=2;y<16;y+=4) PX(g,l,0,y,16,1); PX(g,d,0,15,16,1); return; }
  PX(g,c,0,0,16,4); PX(g,l,0,0,16,1); PX(g,'#7fffd8',0,4,16,1); PX(g,'#f6e6d0',0,5,16,3); for(let x=1;x<16;x+=2) PX(g,'#d8c0a8',x,5,1,3);
  if(part===2){ PX(g,INK,6,1,1,2); PX(g,INK,9,1,1,2); } };
SEMI_UNDER.grottoShelf='#d8c0a8';
const w16Cap=(a,b,c)=>({kind:'cap',cols:[a,b,c]});

/* ---------- the theme ---------- */
/* The outside sky of each look is what shows at the cave mouth; inside, the rock hides it. `glows` are the colours of
   the mushrooms and crystals, `rock` the cave wall. */
THEMES.grotto={ music:'grotto', air:'drips',
  sky:['#0e0a2a','#2a1c5c','#5a3a8a'], skyMid:0.5, glowCol:0xc8b8ff, sunGlow:0.4, stars:0.8, shoot:1,
  fog:0x1c1440, fogNear:14, fogFar:90,
  hemiSky:0xe0d6ff, hemiGround:0x6a5aa8, hemiI:0.64, sunI:0.42, sunCol:0xe6dcff, sunDir:[-0.35,0.8,0.48],
  top:'#35c9a8', topS:['#52e0bf','#27a88c','#6ff0d0','#3fd4b0'], dirt:'#5a4ea3', dirtS:['#6c60b8','#4a3f8f','#7a6fc8'], cap:'#35c9a8', capL:'#6ff0d0', capD:'#1f8a74',
  brick:['#7a6ff0','#4336b0','#aaa2ff'], hard:['#5fb7c9','#a4e8f2','#357f91'], pipe:['#c15cf0','#e3a6ff','#8b36b8','#4c1670'],
  semi:'grottoShelf', plat:['#7ef0d0','#2f9c82'], dust:'#d8ccff', back:-6, fringe:['#52e0bf','#35c9a8','#6ff0d0','#b6ff6a','#27a88c'],
  liquid:{kind:'goo',a:'#78c424',b:'#d8ff8a',op:1,mask:0.7,mirror:0.12,glint:'#f4ffc0',flow:0.35}, pool:{kind:'water',a:'#2a7ab8',b:'#a8f0ff',op:0.66},
  bounce:w16Cap('#ff5fa8','#ffb0d8','#b8306a'), bounceCol:'#ffd0ea', crack:['#8a7ad0','#b0a4ec','#5a4ea3'],
  rope:['#e8fff4','#a8d8c8','#b6ff6a'], bumper:['#c86cf0','#f4e0ff','#b6ff6a'], door:['#4a3a7a','#8a5a3a','#ffe14d'],
  dark:0.45, darkAmb:0x2a2458, bloom:1.0, hi:0.14, rays:0, vig:0.5, sat:1.1, grade:{shadow:[0.94,0.93,1.1],high:[1.04,1.0,1.0]},
  skins:{icicle:w16mDrip,wisp:w16mWisp}, wispCol:0xb6ff6a, disc:['#f6f2ff','#ffffff','#b8a8e0'],
  glows:['#39f0d0','#ff7ad9','#ffe14d','#b6ff6a'], rock:'#3a2c78',
  looks:[null,
    /* 16-2: the teal grotto, and moonlight at the mouth */
    {glows:['#39f0d0','#7fe8ff','#b6ff6a'],rock:'#143a4a',sky:['#06142a','#12305a','#3a6a9a'],fog:0x10283a,hemiSky:0xd6f4ff,hemiGround:0x3a6a7a,sunCol:0xd8f0ff,glowCol:0xd8f0ff,sunGlow:0.6,stars:0.5,
      bounce:w16Cap('#39d0f0','#b0f4ff','#1a7ab0'),bounceCol:'#d0f8ff',grade:{shadow:[0.9,0.97,1.1],high:[1.0,1.03,1.04]}},
    /* 16-3: the deep magenta hollow at midnight, the darkest; northern lights over the mouth */
    {glows:['#ff7ad9','#c86cff','#ffe14d'],rock:'#3d1746',sky:['#08040f','#1a0a2a','#2a1240'],fog:0x1e0c28,hemiSky:0xf0d6ff,hemiGround:0x5a2a6a,hemiI:0.58,sunI:0.34,sunCol:0xf0d0ff,stars:1,band:'#6affc0',sunGlow:0.2,
      dark:0.7,darkAmb:0x24143a,bounce:w16Cap('#ff7ad9','#ffc8ee','#b0308a'),bounceCol:'#ffd8f4',wispCol:0xff9ae6},
    /* 16-4: the blue chimney, and the first grey of dawn at the top */
    {glows:['#7fb0ff','#39f0d0','#ffe14d'],rock:'#16245e',sky:['#1a2a6a','#6a6aa8','#e8a8b0'],fog:0x1a2450,hemiSky:0xdce4ff,hemiGround:0x3a4a8a,sunCol:0xffd8e0,glowCol:0xffb8c8,sunGlow:0.7,stars:0.35,sunDir:[-0.6,0.5,0.5],
      bounce:w16Cap('#ffb03a','#ffe0a0','#c0701a'),bounceCol:'#ffe8c0',grade:{shadow:[0.92,0.95,1.1],high:[1.05,1.0,0.98]}},
    /* 16-5: the green cavern of the great mushrooms, and sunrise at the mouth */
    {glows:['#b6ff6a','#39f0d0','#ffe14d','#ff7ad9'],rock:'#1c3f3a',sky:['#3a78d8','#ffb878','#ffe8a8'],fog:0x183a34,hemiSky:0xfff0d8,hemiGround:0x4a7a5a,hemiI:0.66,sunI:0.6,sunCol:0xffe0b0,glowCol:0xffb060,sunGlow:1,stars:0,shoot:0,
      sunDir:[-0.7,0.42,0.5],disc:['#ffb03a','#ffe08a','#c8620f'],cloud:0.45,cloudCol:'#ffe0c0',cloudShade:'#f0a080',
      bounce:w16Cap('#b6ff6a','#e8ffc0','#5aa82a'),bounceCol:'#e8ffc8',grade:{shadow:[0.95,0.96,1.06],high:[1.06,1.01,0.95]}}],

  /* The cave. A wall of purple rock close behind the shelf, with glowing mushrooms and crystals in relief on it and
     stalactites on the roof; where the goo runs under the lane in a long lake, the wall falls away and a far cavern
     shows, with giant mushrooms standing in the goo and its own far wall. Glowshrooms stand along the way as lamps
     (`grottoLamps` adds more where a level wants them), and pounding the ground beside one makes it flare. A level
     that says `grottoOpen` comes out under the sky from that column on, and the dark lifts there. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, t=L.tiles, far=S.far, gf=S.glowFar, cols=TH.glows, rock=TH.rock, tall=H>18, open=L.grottoOpen,
      sec=L.rooms.slice(1).reduce((m,r)=>Math.min(m,r.x0),W+999), out=x=>open!==undefined&&x>=open&&x<sec-1,
      sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[t[y*W+x]]===1, roof=x=>{ let y=H-1; if(!sol(x,y)) return H+2; while(y>0&&sol(x,y-1)) y--; return y; };
    /* where the goo lies open under the lane, eight columns or more */
    const wet=x=>x>=0&&x<W&&t[W+x]!==GROUND&&t[W+x]!==HARD, lakes=[];
    for(let x=0;x<W;x++) if(wet(x)){ let e=x; while(e+1<W&&wet(e+1)) e++; if(e-x>=7) lakes.push([x,e+1]); x=e; }
    const inLake=x=>lakes.some(q=>x>=q[0]+1&&x<=q[1]-1);
    /* the near wall, a stretch at a time, and glowing things in relief on it */
    for(let x=-30;x<W+30;){ const w=2.5+R()*3, x0=x, mid=x+w/2; x+=w; if(out(mid)||inLake(mid)) continue;
      const z=-6.4-R()*0.8;
      for(let y=-4;y<H+12;y+=2.2) far.push([x0,y,z-2.2+R()*0.4,w+0.05,2.25,2.2,shade(rock,0.75+R()*0.5)]);
      if(R()<0.45){ const c=pick(R,cols), y=2.4+R()*(tall?H-8:6); gf.push([x0+0.4,y,z+0.1,0.5,0.5,0.4,shade(c,0.8)],[x0+0.2,y+0.5,z+0.1,1.1,0.35,0.6,c]); }
      if(R()<0.3){ const c=pick(R,cols), cx=x0+R()*w, y=2+R()*(tall?H-6:5); gf.push([cx,y,z+0.2,0.35,1+R()*1.2,0.35,c],[cx+0.4,y,z+0.2,0.3,0.7,0.3,shade(c,0.8)]); } }
    /* the far cavern over the lakes: a floor of goo and moss, giant mushrooms, a far wall and a roof */
    for(const q of lakes){ const a=q[0], b=q[1], len=b-a; if(out(a)) continue;
      far.push([a-3,-6,-52,len+6,7.2,44,shade(rock,0.9)]);
      for(let x=a-3;x<b+3;x+=3+R()*4) far.push([x,1.21,-14-R()*30,2+R()*4,0.06,1.5+R()*3,'#6ab82a']);
      for(let i=0;i<2+len/7;i++){ const px=a-2+R()*(len+4), pz=-13-R()*30, h=4+R()*9, r=1.6+R()*2.4, c=pick(R,cols);
        put(far,w16fStalk(h),px,1.2,pz); put(gf,w16fCap(c,r),px,1.2+h,pz);
        lamps.push({x:px,y:4,z:pz,col:c,power:0.6,reach:14}); }
      for(let y=-4;y<H+24;y+=3) far.push([a-6,y,-56,len+12,3.05,4,shade(rock,0.6+R()*0.25)]);
      far.push([a-6,(tall?H:13.5)+R(),-56,len+12,40,49,shade(rock,0.7)]);
      for(let i=0;i<len/2;i++){ const sx=a+R()*len, sz=-12-R()*38, ln=1+R()*3, y0=tall?H:13.6; far.push([sx-0.5,y0-ln*0.5,sz-0.5,1,ln*0.5+0.2,1,shade(rock,0.85)],[sx-0.25,y0-ln,sz-0.25,0.5,ln*0.5,0.5,shade(rock,1.05)]); } }
    /* the far wall behind everything, so that no sky shows where there is none */
    const fw=(x0,x1)=>far.push([x0,-12,-66,x1-x0,H+60,4,'#140c28']);
    if(open===undefined) fw(-60,W+60); else { fw(-60,open+4); if(sec<W) fw(sec-6,W+60); }
    /* stalactites under the lane's roof, behind the lane */
    for(let x=1;x<W-1;x+=1+R()*2.5){ const tx=Math.floor(x), ry=roof(tx); if(ry>=H||out(x)) continue;
      const ln=4+R()*10; put(S.near,w16dStalac(R,ln),x*8,ry*8,-(2.2+R()*3)*8);
      if(R()<0.25) S.glow.push([x*8-0.3,ry*8-ln-0.9,-(2.0)*8,0.6,0.7,0.6,'#d6f4ff']); }
    /* glowshrooms along the way, the lamps of the grotto */
    S.flares=[];
    const cpX=L.checkpoint?L.checkpoint.x:-99, hutX=L.goal?L.goal.x+HUT_DX+1.5:-99, busy=x=>Math.abs(x-cpX)<4.5||Math.abs(x-hutX)<6||L.signs.some(s=>Math.abs(s.x-x)<2)||L.warps.some(w=>Math.abs(w.x-x)<2.5)||L.buttons.some(b=>Math.abs(b.x-x)<2);
    const lamp=(x,fy,c,big)=>{ const h=big?9+R()*5:6+R()*3, z=-(2.7+R()*1.4)*8, k=big?1:0.75;
      put(S.near,scaled(w16dStalk(h),k),x*8,fy*8,z);
      const m=new T.Mesh(geo('w16Cap'+c,()=>w16dCap(c),S8),MAT.glow); m.position.set(x,fy+h*k/8,z/8); m.scale.setScalar(k); world.add(m);
      const lp={x,y:fy+1.6,z:z/8+0.6,col:c,power:big?1.25:1,reach:big?10:8}; lamps.push(lp); S.flares.push({x,y:fy,m,k,l:lp,p:lp.power,r:lp.reach,f:0,c}); };
    const floorAt=(x,y)=>{ const tx=Math.floor(x); let fy=Math.min(H-1,Math.floor(y)); while(fy>0&&!sol(tx,fy-1)) fy--; return fy>0&&t[(fy-1)*W+tx]===GROUND?fy:-1; };
    const room=(tx,fy,n)=>{ for(let k=0;k<n;k++) if(sol(tx,fy+k)) return false; return true; };
    for(const q of L.grottoLamps||[]){ const fy=floorAt(q[0]+0.5,q[1]); if(fy>0) lamp(q[0]+0.5,fy,pick(R,cols),q[2]!==0); }
    for(let x=6+R()*4;x<W-4;x+=((L.dark===undefined?TH.dark:L.dark)>0.6?7:10)+R()*5){ const tx=Math.floor(x), fy=floorAt(x,tall?H-2:11);
      if(fy<0||busy(x)||!room(tx,fy,3)||S.flares.some(f=>Math.abs(f.x-x)<4&&Math.abs(f.y-fy)<3)||out(x)) continue; lamp(x,fy,pick(R,cols),room(tx,fy,4)); }
    if(tall) for(let y=8;y<H-6;y+=6) for(let x=4+R()*6;x<W-4;x+=9+R()*6){ const tx=Math.floor(x), fy=floorAt(x,y+4);
      if(fy<y-2||busy(x)||!room(tx,fy,3)||S.flares.some(f=>Math.abs(f.x-x)<4&&Math.abs(f.y-fy)<3)) continue; lamp(x,fy,pick(R,cols),false); }
    /* pound the ground beside a glowshroom and it flares, throwing out spores */
    { const fl=S.flares; let seen=false;
      critters.push({tick(dt){ const p=typeof player!=='undefined'?player:null; if(!p) return;
        const now=p.pound===0&&p.poundT>0.1&&!p.dead;
        if(now&&!seen) for(const q of fl) if(Math.abs(q.x-p.x)<4.5&&Math.abs(q.y-p.y)<3){ q.f=1; burst(q.x,q.y+1.6*q.k,q.c,8,3,0.1,0.7,true); }
        seen=now;
        for(const q of fl) if(q.f>0){ q.f=Math.max(0,q.f-dt*1.1); const k=q.k*(1+q.f*0.3); q.m.scale.set(k,q.k*(1+q.f*0.15),k); q.l.power=q.p*(1+q.f*1.8); q.l.reach=q.r*(1+q.f*0.5); } }}); }
    /* stalks under the mushroom caps that stand in the goo */
    for(let x=0;x<W;x++) for(let y=1;y<H-1;y++){ if(t[y*W+x]!==BOUNCE) continue; let b=y-1; while(b>=0&&t[b*W+x]===AIR) b--;
      if(b>=0) continue; put(S.near,[[-1.6,0,-1.6,3.2,(y-0.5)*8,3.2,w16Stalk],[-2,(y-0.5)*8-1.2,-2,4,1.2,4,'#ddd4fa']],x*8+4,-4,-6); }
    /* out under the sky: hills of moss and rock with giant mushrooms on them, and the moon or the sun */
    if(open!==undefined){ const xr=Math.min(W+60,sec), gy=L.goal?L.goal.y:2;
      for(let k=0;k<5;k++){ const zb=-7-(k+1)*5; far.push([open-1+k,gy-40,zb,xr-open+1-k,39.7+k*0.9,5,k%2?'#2a8a74':'#35a888']); }
      for(let x=open-6;x<xr+20;x+=14+R()*14) hill(far,x,gy+4+R()*6,-42-R()*20,18+R()*14,pick(R,['#3a2c78','#4a3f8f','#2c2260']),R,false,'#35c9a8');
      for(let x=open;x<xr;x+=6+R()*8){ const h=2+R()*4, r=1+R()*1.4, z=-14-R()*16, c=pick(R,cols), y=gy-0.3+(-z-12)*0.18; put(far,w16fStalk(h),x,y,z); put(gf,w16fCap(c,r),x,y+h,z); }
      if(TH.cloud) for(let x=open-20;x<xr+40;x+=12+R()*12) S.addCloud(x,gy+8+R()*6,-50-R()*20,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.3);
      skyDisc(TH.disc,null,gy+11.5);
      const d0=L.dark===undefined?(TH.dark||0):L.dark;
      critters.push({tick(){ const v=camX<sec-12?clamp((camX-(open-10))/10,0,1):0; L.dark=d0*(1-v); }}); }
    /* spores glittering in the air, near and far, and drips falling from the roof */
    S.addWeather('spore',{n:70,cols:cols.concat(['#ffffff'])});
    S.addWeather('spore',{n:12,z:6,size:[0.16,0.16],box:[46,18,4],cols:cols});
    for(let i=0;i<8;i++){ const m=new T.Mesh(geo('w16Drip',()=>[[-0.3,-1,-0.3,0.6,2,0.6,'#c8ecff'],[-0.2,1,-0.2,0.4,0.6,0.4,'#c8ecff']]),MAT.glow), x0=R()*30, z=-1.8-R()*3.5, sp=0.25+R()*0.2, ph=R();
      m.position.set(0,-50,z); world.add(m);
      critters.push({tick(dt,time){ const u=(time*sp+ph)%1, dx=((x0-camX)%30+45)%30-15, x=camX+dx, ry=roof(Math.floor(x)); m.position.x=x; m.position.y=Math.min(ry,camY+8)-u*u*12; m.visible=ry<H+1&&!out(x)&&m.position.y>1.5; }}); }
  },
  /* On the moss: clumps of small glowing mushrooms, crystals, stalagmites and mossy rocks; on the lip, small
     glowing mushrooms and pebbles. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, cols=TH.glows;
    if(r<0.12&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,5.4), c=pick(R,cols); put(S.near,w16dClumpStalks(),x,y,z); put(S.glow,w16dClumpCaps(c),x,y,z); }
    else if(r<0.2&&D.free(2)) put(S.glow,w16dCrystal(pick(R,cols)),D.jx(),y,D.zb(2,5.6));
    else if(r<0.26&&D.free(3)&&D.open) put(S.near,w16dStalag(R),D.jx(),y,D.zb(2.2,5.6));
    else if(r<0.36) put(S.near,w16dRock(pick(R,['#5a4ea3','#4a3f8f','#6c60b8'])),D.jx(),y,D.zb(1.3,5.6));
    else if(r<0.5) put(S.flora,dTuft(pick(R,['#35c9a8','#52e0bf'])),D.jx(),y,D.zb(1.2,4.5),1.2);
    const f=R();
    if(f<0.1) put(S.glow,scaled(w16dClumpCaps(pick(R,cols)),0.6),D.jx(),y,D.zf());
    else if(f<0.2) put(S.near,scaled(dRock('#4a3f8f'),0.6),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* the cave roof, from row y up to the top of the level */
function w16Roof(B,x0,x1,y){ return B.fill(x0,y===undefined?12:y,x1,B.L.H-1,GROUND); }
/* a glowshroom the scenery is to stand at this spot (big unless `small`), for a level that needs light there */
function w16Lamp(B,x,y,small){ (B.L.grottoLamps=B.L.grottoLamps||[]).push([x,y||2,small?0:1]); return B; }
/* a secret room past the hut: walled in to the top, roofed, a pipe in at the left and a pipe out at the right */
function w16Hut(B,x0,x1){ const H=B.L.H; B.room(x0,x1,0,H-1,true); B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return w16Roof(B,x0+1,x1-1,12); }

/* 16-1: Glowshroom Mouth. Into the grotto by starlight: the roof comes down low, the first goo to jump, the first
   mushroom cap to bounce on, Sporelings, Toddlestools and a Glow-worm, Rocko's first spike bed, ledges that fall
   away over a wide goo pit, a high shelf that only a big bounce reaches, a floor of bricks for Rocko to pound, and a
   pipe down to a mushroom cellar. The cave opens to the night sky at the flag. */
function w16l1(){
  const B=LevelBuilder(262,'grotto');
  B.room(0,231); w16Hut(B,236,261);
  B.ground(0,40).ground(49,83).ground(98,135).ground(150,231);
  w16Roof(B,0,199).set('grottoOpen',200).set('dark',0.35).set('lightR',5.5);
  B.sign(5,'Green goo is no bath. Jump it!');
  B.coins(8,3,3).row(12,5,'?M?B').enemy('grottoToddle',19);
  /* the roof comes down low */
  w16Roof(B,23,33,6).coins(24,3,9);
  /* the first cap over the goo; a big bounce reaches the first drop */
  B.sign(37,'Mushroom caps are bouncy. Hold {jump} as you land to bounce high!');
  B.row(44,2,'J').drop(44,8).coins(44,5,1).enemy('icicle',53,11);
  B.enemy('grottoSporeling',58).row(61,5,'B?B').enemy('grottoWorm',67,11);
  /* for Rocko: coins over a bed of spikes */
  B.sign(71,'Rocko walks on spikes as if they were moss.');
  B.spikes(74,78).coins(74,3,5);
  /* ledges that drop away over a wide goo pit; for Pip, coins far out over it */
  B.fall(86,3,3).fall(91,4,3).coins(85,10,12).enemy('batty',92,7.5,{rx:2,ry:0.5});
  /* for Tumble: a stone cell with a cracked door */
  B.fill(101,2,105,4,HARD).clear(102,2,104,3).cracked(101,2,101,3).coinBox(102,2,104,3);
  B.checkpoint(111);
  B.row(115,5,'?M?').enemy('grottoToddle',121);
  /* for Pogo: a shelf too high to jump to */
  B.row(126,8,'==').coins(126,9,2).enemy('grottoSporeling',131);
  /* caps across the goo; the second drop is on a shelf that only a big bounce reaches */
  B.row(139,2,'J').row(145,3,'J').coins(139,5,1).coins(145,6,1).row(141,9,'===').drop(142,10).coins(141,10,1).coins(143,10,1);
  /* for Rocko: coins under a floor of bricks (and a way in from the far side for everyone else) */
  B.ground(155,166,5).clear(158,2,166,3).coinBox(158,2,165,3).row(158,4,'BBBBBBBBB').enemy('grottoToddle',162,5);
  /* for Blorp: a lone pillar */
  B.row(170,5,'?').fill(171,6,171,9,HARD).fill(170,6,170,9,HARD).coins(170,10,2).enemy('grottoWorm',176,11);
  B.warp(181,2,'a').enemy('grottoSporeling',186).warp(191,3,'b',true).enemy('batty',196,6,{rx:2,ry:0.8});
  /* out under the stars */
  B.stairs(203,5).fill(208,2,208,6,HARD);
  B.goal(214);
  /* the mushroom cellar: a cap to bounce up to the shelf and the third drop, and a life */
  B.warp(238,2,'a',true).coinBox(241,3,243,4).row(246,2,'J').coinCol(246,5,3).row(248,8,'====').drop(250,9).coins(248,9,2).row(253,5,'?L?').warp(257,2,'b');
  return B.L;
}
/* 16-2: Goo Ferry. The teal grotto by moonlight, and a chain of goo lakes: a ferry ledge and caps over the first, a
   lift and a rope of glow-worm silk over the second, caps and puffball bumpers over the third. Between them, a high
   chamber with a deep pool, a Spikit on a shelf, a mound with a crawlway through it, and a door to a flooded grotto. */
function w16l2(){
  const B=LevelBuilder(270,'grotto');
  B.room(0,237); w16Hut(B,242,269);
  B.ground(0,30).ground(53,98).ground(127,153).ground(177,237);
  w16Roof(B,0,72); w16Roof(B,73,96,15); w16Roof(B,97,205);
  B.set('grottoOpen',206);
  B.coins(6,3,3).row(10,5,'?M?').enemy('grottoToddle',17).enemy('grottoSporeling',25);
  /* the first lake: a ferry, then caps; the first drop over the ferry's way */
  B.plat(33,2,3,'x',6,1.2).drop(37,6).row(45,2,'J').row(49,3,'J').coins(45,5,1).coins(49,6,1).enemy('batty',43,8,{rx:3,ry:0.6});
  B.enemy('grottoSporeling',59).row(62,5,'B?B').enemy('grottoWorm',67,11);
  /* a high chamber with a deep pool; for Splosh, coins deep down and a shelf high over the water */
  B.stairs(70,4).ground(74,94,6).clear(77,2,91,5).water(77,2,91,5).coins(79,2,4).coins(86,2,4).row(83,12,'===').coins(83,13,3).stairs(95,4,-1);
  /* the second lake: a lift, a rope of silk, ledges that fall; for Pip, coins far out */
  B.plat(101,2,3,'y',4,1.1).vine(110,11,7).fall(118,4,2).fall(122,4,2).coins(103,10,14).coins(109,4,2);
  B.checkpoint(133);
  B.row(137,5,'?M?').enemy('grottoToddle',143);
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(146,6,'H=====H').coins(147,7,5).enemy('spikit',149,7);
  /* the third lake: caps and puffball bumpers by turns; the second drop hangs over the middle bumper */
  B.row(157,2,'J').bumper(162,4).row(167,3,'J').bumper(172,4).drop(162,9).coins(157,5,1).coins(167,6,1);
  /* for Rocko: coins on spikes */
  B.spikes(182,185).coins(182,3,4).enemy('grottoWorm',189,11);
  /* for Tumble (or anyone small): a crawlway through the mound */
  B.ground(192,198,5).clear(192,2,198,2).coins(193,2,5).enemy('grottoToddle',195,5).enemy('icicle',199,11);
  B.door(203,2,'d').enemy('grottoSporeling',210);
  B.goal(220);
  /* the flooded grotto: the third drop lies at the bottom of the pool, and a life hangs over it */
  B.fill(243,2,245,6,HARD).door(244,7,'d').water(246,2,268,6).coins(248,3,4).coins(254,4,4).drop(256,2).row(251,10,'L').coins(260,2,3).coins(264,5,3);
  return B.L;
}
/* 16-3: Lights Out Hollow. The deep magenta hollow at midnight, the darkest of the grotto: glowshrooms and Wisps are
   all there is to see by. Falling ledges over goo, three doors of which only one goes on (one goes home, one goes
   somewhere better), a crawl under a low roof with spikes in the floor, caps in the dark, Wisps to slip between, a
   cracked lid to pound through into a cell with a door out, and a ferry over the last goo. Northern lights at the
   mouth. */
function w16l3(){
  const B=LevelBuilder(270,'grotto');
  B.room(0,241); w16Hut(B,246,269);
  B.ground(0,27).ground(41,100).ground(119,174).ground(196,241);
  w16Roof(B,0,209).set('grottoOpen',210).set('dark',0.72).set('lightR',4.6);
  B.sign(4,'Dark in here! Pound beside a glowshroom to make it flare.');
  B.coins(7,3,3).row(11,5,'?M?').enemy('grottoToddle',18);
  B.enemy('wisp',23,6.5,{rx:1.6}).door(8,2,'c',true);
  /* falling ledges over the goo, a Wisp lighting them */
  B.fall(30,2,3).fall(35,3,3).enemy('wisp',34,9.6,{rx:1.1,sp:1}).coins(30,4,3).coins(35,5,3);
  /* three doors and a wall: one goes on, one goes back to the start, one goes to a secret grotto */
  B.sign(45,'Three doors. Only one of them goes on...');
  B.door(49,2,'c').door(53,2,'a').door(57,2,'b').fill(60,2,61,11,GROUND).door(64,2,'a');
  w16Lamp(B,47); w16Lamp(B,55);
  /* a crawl under a low roof, spikes in the floor; for Tumble, a crawlway above it full of coins */
  w16Roof(B,70,96,5); B.row(66,5,'HHH').clear(70,6,96,6).coins(72,6,22);
  B.spikes(76,76).spikes(81,82).spikes(88,88).enemy('grottoToddle',85);
  /* caps across the goo in the dark; the first drop over the middle one */
  B.row(104,2,'J').row(109,3,'J').row(114,2,'J').drop(109,8).coins(104,5,1).coins(114,5,1).enemy('batty',110,7.5,{rx:3,ry:0.4,sp:1});
  B.checkpoint(124);
  B.row(128,5,'?M?').enemy('grottoSporeling',134);
  /* Wisps to slip between */
  B.row(139,4,'===').row(146,6,'===').row(153,4,'===').enemy('wisp',143,5,{rx:1.4,sp:1.1}).enemy('wisp',150,5,{rx:1.4,sp:1.1,phase:3}).coins(146,7,3).enemy('grottoWorm',157,11);
  /* a cracked lid: pound through into a cell, where the second drop is, and a door out */
  B.ground(160,168,5).clear(162,2,167,3).cracked(164,4,165,4).drop(163,2).door(166,2,'e').door(171,2,'e').coins(162,3,2);
  /* for Pip, coins far over the last goo; a ferry and a falling ledge across it */
  B.plat(177,2,3,'x',6,1.0).fall(189,3,2).coins(176,10,18).enemy('wisp',186,8.5,{rx:1.3,sp:0.9});
  /* for Nutmeg: a Spikit on a shelf of coins */
  B.row(200,6,'H====H').coins(201,7,4).enemy('spikit',202,7).enemy('grottoToddle',206);
  B.stairs(213,4).fill(217,2,217,5,HARD);
  B.goal(224);
  /* the secret grotto behind the third door: a cap up to the third drop, and a life */
  B.door(248,2,'b').coinBox(251,3,253,4).row(256,2,'J').coinCol(256,5,3).row(258,8,'====').drop(260,9).coins(258,9,2).row(264,5,'?L?');
  return B.L;
}
/* 16-4: Drip Chimney. A climb up the blue chimney toward the first grey of dawn: a cap over the goo at the bottom
   and a big bounce for the second drop, a shelf, a lift, ledges that fall away going back the other way, the
   checkpoint on a slab of rock, a chimney to kick up between the wall and a pillar, then a run along the top gallery
   past spikes and a cracked cell, and a pipe down to a hidden cave, out into the dawn. */
function w16l4(){
  const B=LevelBuilder(150,'grotto',52);
  B.room(0,117).room(122,149,0,15,true);
  B.start(6).fill(0,2,3,51,GROUND).ground(0,23).ground(32,44).fill(45,0,117,39,GROUND);
  w16Roof(B,0,85,48).set('grottoOpen',86).set('dark',0.5).set('lightR',5);
  B.row(9,5,'?M?').coins(13,3,3).enemy('grottoToddle',20);
  /* up from the floor: a shelf, a cap over the goo, a shelf, a lift; the second drop is high over the cap */
  B.row(17,5,'=====').row(25,5,'J').drop(25,14).coins(25,8,1).row(29,9,'=====').coins(29,10,3).enemy('batty',33,15,{rx:2,ry:0.5});
  /* for Pip: coins out over the goo */
  B.coins(23,3,9);
  B.plat(36,10,3,'y',8,1.0).row(40,20,'HHHHH').drop(43,21).coins(40,21,2);
  /* ledges that fall away, back to the left */
  B.fall(35,23,3).fall(30,24,3).enemy('grottoWorm',33,34);
  /* the slab of rock, the checkpoint; for Pogo, a shelf too high to jump to */
  B.fill(4,24,26,26,GROUND).checkpoint(18,27).row(21,30,'?M?').row(11,33,'==').coins(11,34,2);
  /* a chimney between the wall and a pillar of rock that stops short of the floor: in under it, and kick up */
  B.sign(6,'Kick from wall to wall to climb the chimney.',27);
  B.fill(9,30,9,36,HARD).row(4,32,'==').coinCol(6,30,6).row(11,38,'=====').coins(11,39,3).enemy('grottoSporeling',14,39,{rx:1.5,lift:2});
  /* the top gallery */
  B.fill(20,36,44,39,GROUND).enemy('grottoToddle',26,40);
  B.sign(29,'Rocko walks on spikes. Everyone else, jump!',40).spikes(32,35,40).coins(32,41,4).enemy('grottoSporeling',40,40);
  B.enemy('grottoWorm',47,47).row(51,44,'B?B').enemy('grottoToddle',55,40);
  B.warp(60,2,'s',false,40).enemy('grottoSporeling',65,40).warp(70,3,'t',true,40).enemy('icicle',75,47);
  /* for Tumble: a cell with a cracked door */
  B.fill(79,40,83,42,HARD).clear(80,40,82,41).cracked(79,40,79,41).coinBox(80,40,82,41);
  B.goal(100,40);
  /* the hidden cave: a cap up to the shelf and the third drop, and a life */
  B.fill(118,0,149,51,GROUND).clear(123,2,148,11).ground(122,149);
  B.warp(125,2,'s',true).coinBox(129,3,131,4).row(134,2,'J').coinCol(134,5,3).row(136,8,'====').drop(138,9).coins(136,9,2).row(141,5,'?L?').warp(144,2,'t');
  return B.L;
}
/* 16-5: The Great Mouth. The green cavern of the giant mushrooms, and the way out at last, toward the sunrise:
   a long chain of caps over the goo with Battys about, a timed bridge to run for, ropes of silk over the widest
   lake, a cap that only a pound throws high enough for the second drop, Glow-worms and Sporelings all the way, and the cave mouth opening onto the morning. */
function w16l5(){
  const B=LevelBuilder(290,'grotto');
  B.room(0,261); w16Hut(B,266,289);
  B.ground(0,30).ground(59,84).ground(104,124).ground(151,183).ground(200,261);
  w16Roof(B,0,231).clear(187,12,193,14).set('grottoOpen',232).set('dark',0.4).set('lightR',5.5);
  B.sign(4,'The great cavern! The way out is near.');
  B.coins(7,3,3).row(11,5,'?M?').enemy('grottoToddle',18).enemy('grottoSporeling',25);
  /* a chain of caps over the goo, at all heights; the first drop over the fourth */
  B.row(34,2,'J').row(39,4,'J').row(44,3,'J').row(49,5,'J').row(54,3,'J').drop(49,10).enemy('batty',42,8.5,{rx:3,ry:0.5}).enemy('batty',53,9,{rx:2,ry:0.6,phase:2});
  /* for Pip: coins far out over the caps */
  B.coins(33,11,22);
  B.enemy('grottoWorm',63,11).row(66,5,'B?B');
  /* for Rocko: coins on a bed of spikes */
  B.spikes(70,74).coins(70,3,5).enemy('grottoToddle',78);
  /* a timed bridge over the goo */
  B.sign(80,'Step on the button, then run!');
  B.button(83,2,7).row(85,2,'UUUUUUUUUUUUUUUUUUU').coins(87,5,15);
  B.checkpoint(112);
  B.row(116,5,'?M?').enemy('grottoSporeling',121);
  /* ropes of silk over the widest lake */
  B.vine(129,11,7).vine(138,11,7,0.9,1.7,1.4).vine(146,11,7,0.9,1.7,2.6).coins(128,4,2).coins(137,4,2).coins(145,4,2);
  /* for Nutmeg: a Spikit on a shelf of coins; for Rocko and the big: a floor of bricks over coins */
  B.row(155,6,'H=====H').coins(156,7,5).enemy('spikit',158,7);
  B.ground(163,172,5).clear(166,2,172,3).coinBox(166,2,171,3).row(166,4,'BBBBBBB').enemy('grottoToddle',168,5).enemy('grottoWorm',176,11);
  /* a cap that only a pound throws high enough: the second drop is up in the crack of the roof */
  B.sign(181,'Pound a cap, and up you go, higher than any jump!');
  B.row(186,2,'J').row(190,2,'J').drop(190,13).coinCol(190,6,5).row(194,3,'J');
  /* Glow-worms, Sporelings and Toddlestools to the mouth */
  B.enemy('grottoSporeling',205).row(209,5,'?B?').enemy('grottoWorm',213,11);
  B.warp(217,2,'g').enemy('grottoToddle',222).warp(226,3,'h',true);
  B.stairs(232,5).fill(237,2,237,6,HARD);
  B.goal(244);
  /* a cellar under the mouth: caps up to the third drop, and a life */
  B.warp(268,2,'g',true).coinBox(271,3,273,4).row(276,2,'J').row(280,4,'J').coinCol(276,5,3).row(282,9,'===').drop(283,10).coins(282,10,1).row(285,5,'?L?').warp(286,2,'h');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:16,name:'Glowshroom Grotto',theme:'grotto',levels:[w16l1,w16l2,w16l3,w16l4,w16l5],
  map:{
    /* moss over purple rock, darker in the hollows */
    ground:(h,p)=>[h<=1?(p<0.4?['#2cb898','#27a88c']:['#35c9a8','#2fbf9e']):p>0.7?['#6c60b8','#6258ae']:['#35c9a8','#31c0a0'],['#5a4ea3','#4a3f8f']],
    pond:['#c8ff6a','#8fdc2a','#5aa81a'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(1.6)){ const col=w16Glows[(c.r2*4)|0], k=0.55; M.put(M.land,w16dStalk(8),c.x,c.y,c.z,k); M.put(M.glow,w16dCap(col),c.x,c.y+8*k*S8,c.z,k); }
      else if(r<0.22) { const col=w16Glows[(c.r2*4)|0]; M.put(M.land,w16dClumpStalks(),c.x,c.y,c.z,0.9); M.put(M.glow,w16dClumpCaps(col),c.x,c.y,c.z,0.9); }
      else if(r<0.3) M.put(M.glow,w16dCrystal(w16Glows[(c.r2*4)|0]),c.x,c.y,c.z,0.8);
      else if(r<0.38) M.put(M.land,w16dRock('#5a4ea3'),c.x,c.y,c.z,0.8);
      else if(r<0.46&&c.clear(1.2)) M.put(M.land,w16dStalag(c.R),c.x,c.y,c.z,0.8);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.6,z:c.z,col:w16Glows[(c.r2*4)|0],size:0.05,span:0.8,rate:0.3+c.r2*0.2}); },
    /* the cave mouth in a hump of purple rock, with a ring of giant glowshrooms round it, lit */
    landmark(M,x,y,z){ const S=S8, rk='#4a3f8f', rk2='#5a4ea3';
      const hump=[[-20,0,-14,40,10,18,rk],[-17,10,-12,34,7,15,rk2],[-13,17,-10,26,5,12,rk],[-8,22,-7,16,3,8,rk2],[-18,9.6,-13,36,0.8,16,'#35c9a8'],[-12,21.6,-9,24,0.8,10,'#35c9a8'],
        [-7,0,3.9,14,13,0.4,'#0a0614'],[-5.6,13,3.9,11.2,2,0.4,'#0a0614'],[-8.2,0,3.6,1.4,14,0.6,rk2],[6.8,0,3.6,1.4,14,0.6,rk2],[-8.2,13.4,3.6,16.4,1.8,0.6,rk2]];
      M.put(M.land,hump,x,y,z-0.6,1);
      for(let i=0;i<4;i++) M.put(M.land,w16dStalac(rng(5+i),3+i%2*2),x-0.6+i*0.4,y+13*S,z-0.15,1);
      for(let i=0;i<9;i++){ const a=i/9*6.283+0.35, px=x+Math.cos(a)*1.55, pz=z+0.2+Math.sin(a)*1.25; if(pz<z-0.7) continue; const col=w16Glows[i%4], k=0.9+((i*7)%4)*0.15;
        M.put(M.land,w16dStalk(10),px,y,pz,k); M.put(M.glow,w16dCap(col),px,y+10*k*S,pz,k); }
      M.put(M.glow,w16dCrystal('#39f0d0'),x-0.4,y,z+0.55,1); M.put(M.glow,w16dCrystal('#ff7ad9'),x+0.45,y,z+0.6,0.8);
      M.lamp(x,y+1.1,z+1.3,0xb6ff6a,1.3,6); M.lamp(x+1.2,y+1.6,z+0.6,0xff7ad9,0.9,4); }
  }});
