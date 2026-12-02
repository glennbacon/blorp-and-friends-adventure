/* ================= World 3: Blossom Bluffs ================= */
/* A garden on the chalk bluffs in spring: cherry trees shedding petals, red gates, stone lanterns, bamboo, a tea house
   and a river far below. Once it was where the moves were taught; now it is the garden's moving parts: swings and
   hanging baskets that sway over the drops, fountains that throw the hero up (the first geysers), petal updrafts,
   strings of Petalpuffs to bounce along, Buzzby bees and dewdrop Gloops, and the sunbloom with its dash, which breaks
   the cracked old garden walls. Its own creature is Old Trundle, a snail who waters the garden and does not look where
   he sprinkles. The day goes from a spring morning, through the noon of the hedge maze and the gold afternoon of the
   fountain court, into the glasshouse, and ends at dusk in a storm of blossom. A fall lands in the river. */

/* ---------- the tune ---------- */
/* @song */
/* G major, on five notes, in no hurry: a plucked koto carries the tune in the middle of its range over a second koto's
   ripples, a flute holds long notes a little above, and two drums and a wood block keep time. */
SONGS.bluffs=(()=>{
  const h='D4 . E4 G4 A4 - G4 E4  D4 - B3 . D4 - . .  E4 . G4 A4 B4 - A4 G4  A4 - E4 . G4 - . . ';
  const a=h+'B4 . A4 G4 E4 - G4 A4  B4 - D5 . B4 - . .  A4 . G4 E4 D4 - E4 G4  A4 - - . D4 E4 G4 A4 ';
  const a2=h+'B4 . D5 E5 D5 - B4 A4  G4 - A4 . B4 - . .  A4 . G4 E4 D4 . E4 .  G4 - - . . D4 E4 G4 ';
  const b='E5 - - D5 B4 - A4 .  G4 - A4 - B4 - - .  D5 - - B4 A4 - G4 .  E4 - G4 - A4 - - .  E5 - - D5 B4 - D5 .  E5 - G5 - E5 - - .  D5 . B4 . A4 . G4 .  A4 - - - D4 E4 G4 A4 ';
  const ch='G G Em Em C C D D  G G Em Em C D G G  C C G G Am Am D D7  G G Em Em C D G G';
  return song({key:'G major',bpm:122,ec:0.75,fb:0.3},
    [{w:'triangle',v:0.13,h:3,g:0.85,lp:[7,1.6],e:1,r:0.3,pan:-0.15},a+a2+b+a2],
    [{w:'triangle',v:0.055,h:2,g:0.5,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','G3')],
    [{w:'sine',v:0.045,vib:14,s:0.9,a:0.1,g:1,r:0.6,pan:0.2},musArp(ch,8,'3 - - - 5 - - -','D4')],
    [{w:'triangle',v:0.24,g:0.8},musArp(ch,8,'1 . . 5 1 . 5 .','E2')],
    [{dr:1,v:0.8},'l . r . m . r r  l . r w m . m . '.repeat(15)+'l . r . m . r r  l l m m l m w w']);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a cherry tree in bloom, leaning a little */
function w03dSakura(R){ const t='#7a4a3a',t2='#5f372b', p=['#ffb7d5','#ff9cc4','#ffd0e4','#ffe6f0'], b=[]; let x=0; const n=5+((R()*2)|0), lean=(R()-0.5)*1.4;
  for(let i=0;i<n;i++){ b.push([x-1.3,i*3,-1.2,2.6,3,2.4,i%2?t:t2]); x+=lean*(i>1?0.7:0.2); }
  const top=n*3;
  b.push([x-1,top,-1,2,2,2,t],[x+0.5,top-2,-0.6,4,1.2,1.2,t2],[x-4.5,top-3.5,-0.6,4,1.2,1.2,t2]);
  for(let i=0;i<9;i++){ const a=i/9*6.283+R(), r=3+R()*4.5, s=4+R()*3; b.push([x+Math.cos(a)*r-s/2,top-2+R()*5,Math.sin(a)*r*0.7-s/2,s,s*0.7,s,pick(R,p)]); }
  b.push([x-4.5,top+1,-4,9,4.5,8,p[0]],[x-3,top+5.5,-3,6,2.5,6,p[2]]);
  return b; }
function w03dTorii(){ const r='#e8473f',d='#a82c30',k='#2c2447'; return [[-7,0,-1,2,16,2,r],[5,0,-1,2,16,2,r],[-7.4,0,-1.4,2.8,1.6,2.8,k],[4.6,0,-1.4,2.8,1.6,2.8,k],[-9,12,-1,18,1.6,2,r],[-10.5,15.6,-1.4,21,2,2.8,d],[-11.5,17.6,-1.6,2,1,3.2,d],[9.5,17.6,-1.6,2,1,3.2,d],[-1,13.6,-0.8,2,2,1.6,r]]; }
function w03dStoneLantern(){ const s='#c4bfd0',d='#948fa6'; return [[-2,0,-2,4,1,4,d],[-0.8,1,-0.8,1.6,4,1.6,s],[-1.8,5,-1.8,3.6,0.8,3.6,d],[-1.4,5.8,-1.4,2.8,2.4,2.8,s],[-2.4,8.2,-2.4,4.8,0.8,4.8,d],[-1.4,9,-1.4,2.8,0.8,2.8,s],[-0.5,9.8,-0.5,1,0.8,1,d]]; }
function w03dBamboo(R){ const g='#6fc45a',d='#4a9a48',l='#a8ec8a', b=[]; for(let i=0;i<3+((R()*2)|0);i++){ const x=(i-1.5)*1.6+R(), z=R()*2-1, h=10+R()*9;
    for(let y=0;y<h;y+=3) b.push([x,y,z,0.9,2.8,0.9,(y/3|0)%2?g:d]); b.push([x-1.6,h-1,z-0.4,2,0.5,1.4,l],[x+0.6,h-2.4,z-0.4,2,0.5,1.4,l],[x-0.4,h,z-0.6,1.6,0.5,1.8,l]); } return b; }
function w03dAzalea(c){ const g='#4fae5a',l='#62c26a'; return [[-2.5,0,-2,5,2.6,4,g],[-1.8,2.6,-1.4,3.6,1.2,2.8,l],[-2.2,1.4,2,1,1,0.2,c],[0.6,1.8,2,1,1,0.2,c],[-0.8,3.2,1.4,1,1,0.2,c],[1.8,0.8,2,0.8,0.8,0.2,shade(c,1.15)],[-2.6,2.2,-0.4,0.2,1,1,c],[2.4,1.6,0.4,0.2,1,1,c]]; }
function w03dTeaHouse(){ const w='#f4e9dc',r='#c93d3d',d='#8a2630',k='#5f372b'; return [[-9,0,-6,18,1.4,12,k],[-8,1.4,-5,16,9,10,w],[-8,1.4,5,2,9,0.3,k],[6,1.4,5,2,9,0.3,k],[-2.5,1.4,5,5,7,0.3,'#e8c58a'],[-0.2,1.4,5.2,0.4,7,0.15,k],[-2.5,4.6,5.2,5,0.4,0.15,k],
  [-11,10.4,-8,22,1.2,16,r],[-9.5,11.6,-6.5,19,1.2,13,d],[-7,12.8,-4.5,14,1.2,9,r],[-4,14,-2.5,8,1,5,d],[-12,10,-8.6,2,0.8,2,d],[10,10,-8.6,2,0.8,2,d],[-12,10,6.6,2,0.8,2,d],[10,10,6.6,2,0.8,2,d]]; }
function w03dPetalPile(){ return [[-2,0,-1.5,4,0.5,3,'#ffc2dc'],[-1,0.5,-0.8,2.2,0.4,1.8,'#ffe3ef']]; }
/* a trellis arch of white laths with roses climbing it */
function w03dTrellis(R){ const w='#f6f0e8',g='#4fae5a', b=[[-6,0,-0.6,1,13,1.2,w],[5,0,-0.6,1,13,1.2,w],[-6,13,-0.6,12,1,1.2,w]];
  for(let y=2;y<13;y+=3) b.push([-6.2,y,-0.7,1.4,0.4,1.4,w],[4.8,y,-0.7,1.4,0.4,1.4,w]);
  for(let i=0;i<12;i++){ const s=R()<0.5, x=s?-6.6+R()*2:4.6+R()*2, y=R()*13; b.push([x,y,-0.9,1.6,1.4,1.6,g]); if(R()<0.6) b.push([x+0.3,y+0.4,0.7,1,1,0.3,pick(R,['#ff5f7a','#ffb3c7','#ffffff'])]); }
  for(let i=0;i<6;i++){ const x=-6+R()*12; b.push([x,12.6+R()*1.4,-0.9,1.8,1.2,1.6,g],[x+0.4,13.2,0.7,1,1,0.3,pick(R,['#ff5f7a','#ffb3c7'])]); }
  return b; }
/* a stone fountain: a round basin and a spout; the water is drawn apart, so that it can glow a little */
function w03dFountain(){ const s='#d9d0c4',d='#a89c8e'; return [[-6,0,-6,12,2.4,12,d],[-5.4,2.4,-5.4,10.8,0.6,10.8,s],[-1,2.4,-1,2,5,2,s],[-2.6,7.4,-2.6,5.2,0.8,5.2,d],[-0.6,8.2,-0.6,1.2,1.6,1.2,s]]; }
function w03dFountainWater(){ return [[-4.8,2.5,-4.8,9.6,0.3,9.6,'#9fdcff'],[-2.2,8.2,-2.2,4.4,0.3,4.4,'#c8f0ff'],[-0.3,9.8,-0.3,0.6,2.2,0.6,'#e6fbff'],[-2.4,5,2.2,0.4,3,0.3,'#c8f0ff'],[2,5,-2.4,0.4,3,0.3,'#c8f0ff']]; }
/* a potted plant on a slatted bench, for the glasshouse */
function w03dBench(R){ const w='#c9a27a',d='#8a6a4a', b=[[-6,0,-1.6,0.8,4,0.8,d],[5.2,0,-1.6,0.8,4,0.8,d],[-6,0,1,0.8,4,0.8,d],[5.2,0,1,0.8,4,0.8,d],[-6.4,4,-2,12.8,0.6,4,w]];
  for(let i=0;i<3;i++){ const x=-4.6+i*4.2+R()*0.6, c=pick(R,['#d8743a','#c4602e','#e8905a']); b.push([x-1.2,4.6,-1.2,2.4,2,2.4,c],[x-1.4,6.4,-1.4,2.8,0.5,2.8,shade(c,1.15)]);
    const f=pick(R,['#ff5f7a','#ffe14d','#b58cff','#ffffff','#ff9a3d']); b.push([x-0.3,6.9,-0.3,0.6,1.6,0.6,'#3fae49'],[x-1.2,8.2,-1.2,2.4,1.6,2.4,'#4fae5a'],[x-0.7,9.4,-0.7,1.4,1.2,1.4,f]); }
  return b; }
/* a tall potted palm, for the glasshouse */
function w03dPalm(R){ const k='#9a7a52',p='#c4602e', g='#3fae49',l='#6fd06a', h=14+R()*6, b=[[-2.4,0,-2.4,4.8,4,4.8,p],[-2.8,4,-2.8,5.6,0.8,5.6,shade(p,1.15)]];
  for(let y=4.8;y<h;y+=2) b.push([-0.8,y,-0.8,1.6,1.8,1.6,(y|0)%4?k:shade(k,0.85)]);
  for(let i=0;i<6;i++){ const a=i/6*6.283; for(let j=1;j<5;j++) b.push([Math.cos(a)*j*1.6-0.8,h-j*j*0.35,Math.sin(a)*j*1.2-0.8,1.6,0.6,1.6,j%2?g:l]); }
  return b; }
/* a butterfly: two wings hinged on a body, for the scenery to flap */
function w03mFlutter(c,sx){ return sx>0?[[0,-1.5,-0.1,3,3,0.2,c],[0.5,-0.8,0.1,1.4,1.4,0.1,shade(c,1.3)]]:[[-3,-1.5,-0.1,3,3,0.2,c],[-1.9,-0.8,0.1,1.4,1.4,0.1,shade(c,1.3)]]; }
/* the koi that leap from the river (Snappers in this world) */
function w03mKoi(){ return mSnapper('#ff8a3d','#fff2e0'); }
/* the dewdrop Gloop: a wobbling bead of morning dew */
function w03mDew(){ return mGloop('#8fd8ff','#4fa8d8','#e6fbff'); }

/* ---------- the world's own creature ---------- */
/* Old Trundle, the snail gardener: a snail in a straw hat with a watering can on his shell. He creeps along minding his
   step, and every few seconds he turns to face the hero, lifts his can (it shakes and drips: the warning) and tips it,
   and three drops of water arc out in front of him; they hurt. A stomp squashes him. His model faces +x. */
function w03mSnail(){ const f='#c9e0a0',fd='#a4c47a', s='#e89a5a',sd='#b8663a',sl='#ffc890', hat='#f0d070',hd='#c8a040';
  const b=[[-4.6,0,-1.6,9.4,1.3,3.2,f],[-4.6,0,-1.7,9.4,0.4,3.4,fd],[2.6,1.3,-1.3,2.4,3,2.6,f],[2.8,4.1,-1.5,3,2.6,3,f],
    /* the face, toward the camera and forward */
    ...eye(4.1,4.7,1.5,1.2,1.4,0.6,0.7,0.4,0.3),[5.8,4.4,-0.6,0.15,0.4,1.2,INK],[3.2,4.4,1.5,0.6,0.4,0.1,'#ff9cc4'],
    /* the stalks, through the hat */
    [3.4,6.4,-0.9,0.5,2.6,0.5,f],[4.4,6.4,0.4,0.5,2.6,0.5,f],[3.2,8.8,-1.1,0.9,0.9,0.9,'#ffffff'],[4.2,8.8,0.2,0.9,0.9,0.9,'#ffffff'],[3.5,9,-0.3,0.4,0.5,0.2,INK],[4.6,9,1.1,0.4,0.5,0.2,INK],
    [2.2,6.6,-2,4.4,0.4,4,hat],[2.9,7,-1.3,3,1.2,2.6,hat],[2.9,7.1,-1.35,3,0.4,2.7,'#e8473f'],[2.2,6.5,-2,4.4,0.15,4,hd],
    /* the shell, a coil seen from the side */
    [-4.4,1.3,-1.8,6.6,5,3.6,s],[-3.8,6.3,-1.7,5.4,1,3.4,s],[-5,2,-1.7,0.6,3.6,3.4,s],[2.2,2,-1.7,0.5,3.6,3.4,s],[-2.6,7.3,-1.4,1.8,0.4,2.8,s]];
  for(const z of [1.82,-1.92]) b.push([-3.2,2.4,z,4.2,0.6,0.1,sd],[-3.2,2.4,z,0.6,3.8,0.1,sd],[-3.2,5.6,z,3.6,0.6,0.1,sd],[0,3.4,z,0.6,2.8,0.1,sd],[-2,3.4,z,2.6,0.6,0.1,sd],[-2,3.4,z,0.6,1.4,0.1,sd],[-1.4,4.2,z,1,0.6,0.1,sl]);
  return b; }
function w03mCan(){ const c='#5fa8e0',d='#3f7ab8',l='#a8dcff'; return [[-1.4,0,-1,2.8,2.2,2,c],[-1.4,2.2,-1,2.8,0.3,2,d],[-1,2.5,-0.2,2,0.4,0.4,d],[-1.4,0.6,-0.2,-0.4,1.2,0.4,d],[1.4,0.6,-0.3,1.6,0.5,0.6,c],[2.8,0.9,-0.3,1,0.5,0.6,c],[3.6,0.6,-0.6,0.5,1.2,1.2,l],[-1.2,0.4,1,2.4,0.4,0.05,l]]; }
function w03mDrip(){ return [[-1,-1,-1,2,2,2,'#8fd8ff'],[-0.6,1,-0.6,1.2,1,1.2,'#c8f0ff'],[-0.5,-0.3,1,0.7,0.7,0.1,'#ffffff']]; }
defEnemy('bluffsSnail',{w:1.0,h:0.95,stomp:true,
  init(e,d){ e.dir=-1; e.vx=-0.75; e.st=0; e.stT=1.5+(d.phase||0); },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w03Snail',()=>scaled(w03mSnail(),0.9)); u.can=vmesh('w03Can',()=>scaled(w03mCan(),0.9)); u.can.position.set(-0.9*S8,7.3*S8,0); u.body.add(u.can); g.add(u.body); return g; },
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.vx=e.dir*0.75; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; } if(walk(e,dt)) e.dir=sgn(e.vx);
      if(e.stT<=0){ if(!p.dead&&onScreen(e)&&Math.abs(p.x-e.x)<7.5&&Math.abs(p.y-e.y)<4){ e.st=1; e.stT=0.75; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.bump(); } else e.stT=0.5; } }
    else if(e.st===1){ e.vx=0; walk(e,dt);
      if(e.stT<=0){ e.st=2; e.stT=0.55; soundAt(e.x); sfx.splat();
        for(const q of [[2.2,6.5],[3.6,7.2],[5,6.4]]) throwAt(e.x+e.dir*0.9,e.y+1.0,e.dir*q[0],q[1],w03mDrip,'w03Drip',{r:0.22,col:'#8fd8ff',scale:0.9}); } }
    else { e.vx=0; walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=2.6+Math.random()*0.8; } } },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=e.dir>0?-0.35:Math.PI+0.35;
    u.can.rotation.z=e.st===1?0.25+Math.sin(time*40)*0.12:e.st===2?-0.9:Math.sin(time*2+e.x)*0.06;
    const k=e.st===0?1+Math.sin(time*5+e.x)*0.04:1; u.body.scale.set(k,1/k,1); }});

/* ---------- the theme ---------- */
THEMES.bluffs={ music:'bluffs', air:'birds',
  sky:['#4f9ff0','#b9e0ff','#ffe6ef'], skyMid:0.5, glowCol:0xfff1c8, sunGlow:0.9, cloud:0.5, cloudShade:'#f6cfe0', cloudY:0.68, spokes:0.5,
  fog:0xf2deee, fogNear:18, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xe2c8d6, hemiI:0.62, sunI:0.7, sunCol:0xfff1dc, sunDir:[-0.45,0.76,0.5],
  top:'#7fd66a', topS:['#93e07c','#6cc45a','#88da72','#a2e88a'], dirt:'#e8e0d0', dirtS:['#dcd2c0','#f2ece0','#cfc4b0'], cap:'#7fd66a', capL:'#b0f090', capD:'#4a9a48',
  brick:['#e8786a','#b04a44','#ffb0a0'], hard:['#d9d0c4','#f6f0e8','#9a8f84'], pipe:['#6fc45a','#c2f0a0','#3f8a3a','#1f4a22'],
  semi:'bamboo', plat:['#e8504a','#a82c30'], dust:'#ffe3ef', back:-6, fringe:['#8fe07a','#6cc45a','#ffc2dc','#a2e88a'],
  liquid:{kind:'water',a:'#3a9fd6',b:'#eafcff',op:0.8,far:70}, pool:{kind:'water',a:'#48b4e0',b:'#eafcff',op:0.58},
  bounce:{kind:'drum',cols:['#e8504a','#ffd9a0','#8a2630']}, bounceCol:'#ffe3ef', geyser:['#9fdcff','#f0fdff'],
  crack:['#e8e0d0','#fffaf0','#b8ab98'], rope:['#4a9a48','#2f7a3a','#ff9cc4'], bumper:['#ff8fc7','#ffffff','#ffe14d'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.14, rays:0.3, grade:{shadow:[0.97,0.95,1.05],high:[1.04,1.01,0.97]},
  skins:{snapper:w03mKoi,gloop:w03mDew},
  looks:[null,
    /* 3-2: the hedge maze at noon, the sun high; hard blocks are clipped hedge */
    {sky:['#3f98f0','#a8dcff','#fff4e6'],fog:0xeee8f0,cloud:0.62,sunDir:[-0.25,0.88,0.45],spokes:0.3,sunI:0.74,hard:['#4fae5a','#7fd66a','#2f7a3a']},
    /* 3-3: the fountain court in the gold of the afternoon */
    {sky:['#3f8fe8','#a6d4fa','#ffeccc'],fog:0xf0e2d8,sunCol:0xffecc8,sunDir:[-0.55,0.66,0.5],cloud:0.4,rays:0.45,grade:{shadow:[0.97,0.97,1.04],high:[1.05,1.02,0.95]}},
    /* 3-4: inside the glasshouse, late in the day, warm and green */
    {sky:['#e8907a','#ffc8a0','#ffecc0'],fog:0xe8ead0,fogNear:12,fogFar:110,sunCol:0xffdcb0,hemiSky:0xf0ffe6,hemiGround:0xb8d0a0,glowCol:0xffb070,sunDir:[-0.62,0.5,0.5],disc:['#ff9a3d','#ffd27a','#b3520f'],
      cloudCol:'#ffe3c9',cloudShade:'#f09a8a',rays:0.6,glass:true,air:'drips',
      liquid:{kind:'water',a:'#3a9f9a',b:'#e0ffe8',op:0.82,far:70},grade:{shadow:[0.96,1.0,1.0],high:[1.06,1.02,0.92]}},
    /* 3-5: dusk, the lanterns lit, and the wind full of blossom */
    {sky:['#2b2a78','#8a5aa8','#ffa98a'],fog:0xc898c0,sunCol:0xd6b8ff,hemiSky:0xe6d6ff,hemiGround:0x9a88b8,hemiI:0.52,sunI:0.5,glowCol:0xffc0e0,sunDir:[-0.6,0.5,0.5],stars:0.5,shoot:1,sunGlow:0.45,disc:['#fff6e0','#fffdf2','#c9b8e0'],cloud:0.55,cloudCol:'#c9a8e0',cloudShade:'#7a5aa0',rays:0.18,
      liquid:{kind:'water',a:'#3a4fa8',b:'#ffc2e6',op:0.82,far:70},lit:true,storm:true,air:'wind',grade:{shadow:[0.92,0.94,1.12],high:[1.06,1.0,1.0]}}],
  /* The far view: hills of cherry trees, a snow-capped mountain, a pagoda on a rise, gates and big trees in the middle
     distance, butterflies, and petals on the wind near and far. In the glasshouse, a frame of white iron and glass
     stands between the lane and all that; in the blossom storm the petals fly thick and fast. */
  scenery(S,R){
    const W=S.W, far=S.far, lit=!!TH.lit, glass=!!TH.glass, storm=!!TH.storm;
    /* the mountain, once, a long way back */
    { const x=W*0.35+R()*W*0.3, z=-96, w=70, h=30, n=10; for(let k=0;k<n;k++){ const ww=w*Math.pow(1-k/n,1.25); far.push([x-ww/2,k*h/n-2,z-3,ww,h/n,6,k>=n-3?'#ffffff':k%2?'#9aa9e0':'#8d9cd6']); } }
    /* the white chalk cliffs of the far bluffs */
    for(let x=-60;x<W+60;x+=30+R()*30){ const z=-58-R()*12, w=26+R()*20, h=10+R()*8; far.push([x,-2,z,w,h,8,'#f2ece0'],[x+2,h-2,z+1,w-4,1.4,6,'#7fd66a'],[x+w*0.3,-2,z+8.05,0.8,h*0.7,0.1,'#d8cfbe']); }
    for(let x=-60;x<W+60;x+=22+R()*24){ const z=-40-R()*14, w=16+R()*18, top=4+R()*7;
      hill(far,x,top,z,w,pick(R,['#6fcf7a','#62c26f','#7ed98a']),R,false);
      for(let k=0;k<4;k++){ const px=x+(R()-0.5)*w*0.5, s=2.4+R()*2; far.push([px-0.25,top-1,z,0.5,2,0.5,'#7a4a3a'],[px-s/2,top+0.6,z-s/2,s,s*0.7,s,pick(R,['#ffb7d5','#ff9cc4','#ffd0e4'])]); } }
    /* pagodas on their own rises */
    for(let i=0;i<Math.max(1,Math.round(W/150));i++){ const x=W*(0.2+0.6*R()), z=-34-R()*10, y=5+R()*3; hill(far,x,y,z,14,'#62c26f',R,false);
      for(let k=0;k<4;k++){ const s=5-k*0.9; far.push([x-s/2,y+k*2.6,z-s/2,s,1.9,s,'#f4e9dc'],[x-s/2-0.9,y+k*2.6+1.9,z-s/2-0.9,s+1.8,0.5,s+1.8,'#c93d3d'],[x-s/2-0.4,y+k*2.6+2.4,z-s/2-0.4,s+0.8,0.3,s+0.8,'#8a2630']); }
      far.push([x-0.2,y+10.4,z-0.2,0.4,2.4,0.4,'#ffc928']); S.glowFar.push([x-0.5,y+0.5,z+2.55,1,1.1,0.1,'#ffe9a0']); if(lit) for(let k=1;k<4;k++) S.glowFar.push([x-0.4,y+k*2.6+0.5,z+(5-k*0.9)/2+0.05,0.8,0.9,0.1,'#ffd27a']); }
    /* big cherry trees and gates on the far bank of the river, where the water can show them twice */
    for(let x=-20;x<W+20;x+=11+R()*13){ const z=-9-R()*7;
      if(R()<0.3) put(S.near,scaled(w03dTorii(),1.3),x*8,(L.liquidY+0.2)*8,z*8);
      else put(S.flora,scaled(w03dSakura(R),1.5),x*8,(L.liquidY+0.2)*8,z*8,0.25);
      far.push([x-5,L.liquidY-1.5,z-3,10,1.8,6,'#7fd66a']); }
    for(let x=-50;x<W+50;x+=12+R()*12) S.addCloud(x,9+R()*8,-34-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5));
    skyDisc(TH.disc,null,14.5);
    /* the glasshouse: white iron posts and glazing bars behind the lane, and the ridge of the roof overhead */
    if(glass){ const z=-6.5, top=17;
      for(let x=-20;x<W+20;x+=6){ far.push([x-0.15,-1,z,0.3,top+1,0.3,'#f6f2ea']); far.push([x+2.85,-1,z,0.1,top+1,0.1,'#e8e2d8']);
        for(let y=3;y<top;y+=3.5) far.push([x,y,z,6,0.12,0.1,'#e8e2d8']);
        far.push([x,top,z,6.05,0.4,0.4,'#f6f2ea'],[x-0.1,top,z,0.2,0.2,7.5,'#f6f2ea'],[x+2.9,top+0.2,z,0.15,0.15,7.5,'#e8e2d8']);
        S.soft.push([x+0.2,top+0.1,z+0.3,5.6,0.05,7,'#e6fff0']); }
      far.push([-20,top+0.6,z,W+40,0.5,7.5,'#f6f2ea']);
      for(let x=0;x<W;x+=14+R()*10) S.glowFar.push([x,top-0.6,z+0.35,0.6,0.6,0.1,'#fff3c0']); }
    /* petals on the wind: thick and fast in the storm, and in the glasshouse, pollen */
    if(storm){ S.addWeather('petal',{n:140,vel:[-6,-1.2,0],sway:[1.2,0.6,2.4]}); S.addWeather('petal',{n:30,z:6,size:[0.26,0.18],vel:[-7,-1,0],box:[46,18,4]}); }
    else if(glass) S.addMotes('#fff3a0',40,0.08,0.05,true);
    else { S.addWeather('petal'); S.addWeather('petal',{n:12,z:6,size:[0.26,0.18],box:[46,18,4]}); }
    for(let x=10;x<W;x+=13+R()*14) S.addShaft(x,5+R()*3,-3.5-R()*2,2.2+R()*2,9,lit?'#d6b8ff':glass?'#ffe8c0':'#fff1c8',-0.42);
    /* butterflies about the lane */
    for(let i=0;i<Math.ceil(W/26);i++){ const c=pick(R,['#ffe14d','#ff8fc7','#7fdcff','#ffffff','#ff9a3d']), g=new T.Group(), wl=new T.Mesh(geo('w03flutL'+c,()=>w03mFlutter(c,-1)),MAT.vox), wr=new T.Mesh(geo('w03flutR'+c,()=>w03mFlutter(c,1)),MAT.vox);
      g.add(wl,wr); const x0=R()*W, y0=3.5+R()*4, z=-1.6-R()*2.6, ph=R()*9, sp=0.5+R()*0.5; g.position.set(x0,y0,z); g.scale.setScalar(0.5); world.add(g);
      critters.push({tick(dt,time){ g.position.x=x0+Math.sin(time*sp+ph)*3; g.position.y=y0+Math.sin(time*sp*2.3+ph)*0.6; g.rotation.y=Math.cos(time*sp+ph)>0?0.5:-0.5; const f=Math.sin(time*16+ph)*1.1; wl.rotation.y=f; wr.rotation.y=-f; }}); }
  },
  /* On the grass: cherry trees, bamboo, trellis arches, fountains, lanterns that light up at dusk, a tea house now and
     then, azaleas and petals. In the glasshouse: palms in pots and benches of potted flowers. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit;
    if(D.wet) return;
    if(TH.glass){
      if(r<0.08&&D.free(6)&&D.open) put(S.flora,w03dPalm(R),D.jx(),y,D.zb(2.6,5),0.3);
      else if(r<0.2&&D.free(3)) put(S.near,w03dBench(R),D.jx(),y,D.zb(1.6,4.4));
      else if(r<0.34) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffe14d','#ffffff','#ff5f7a'])),D.jx(),y,D.zb(1.2,5.4),1.2);
      else if(r<0.44) put(S.near,w03dAzalea(pick(R,['#ff5f7a','#ffe14d','#ffffff'])),D.jx(),y,D.zb(1.3,5));
      if(R()<0.14) put(S.flora,dTuft('#4fae5a'),D.jx(),y,D.zf(),1);
      return; }
    if(r<0.075&&D.free(7)&&D.open) put(S.flora,w03dSakura(R),D.jx(),y,D.zb(2.8,5),0.3);
    else if(r<0.115&&D.free(5)&&D.open) put(S.flora,w03dBamboo(R),D.jx(),y,D.zb(2.4,5.2),0.7);
    else if(r<0.15&&D.free(3)){ const x=D.jx(), z=D.zb(1.6,4.4); put(S.near,w03dStoneLantern(),x,y,z); S.glow.push([x-0.9,y+6.2,z+1.4,1.8,1.6,0.15,lit?'#ffe9a0':'#fff6d9']); if(lit) lamps.push({x:x/8,y:D.ty+0.9,z:z/8+0.4,col:0xffd27a,power:1.3,reach:7}); }
    else if(r<0.165&&D.free(6)&&D.open) put(S.near,w03dTorii(),D.jx(),y,D.zb(3.4,4.6));
    else if(r<0.18&&D.free(5)&&D.open){ const x=D.jx(), z=D.zb(4,4.8); put(S.near,w03dTeaHouse(),x,y,z); if(lit){ S.glow.push([x-2.5,y+1.4,z+5.1,5,7,0.1,'#ffd27a']); lamps.push({x:x/8,y:D.ty+0.8,z:z/8+1.2,col:0xffc060,power:1.5,reach:8}); } }
    else if(r<0.195&&D.free(5)&&D.open) put(S.near,w03dTrellis(R),D.jx(),y,D.zb(2.6,4.4));
    else if(r<0.205&&D.free(3)&&D.open){ const x=D.jx(), z=D.zb(3.4,4.6); put(S.near,w03dFountain(),x,y,z); put(S.glow,w03dFountainWater(),x,y,z); }
    else if(r<0.3) put(S.near,w03dAzalea(pick(R,['#ff8fc7','#ff5fa2','#ffffff','#ffb347'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.42) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffe14d','#ffffff','#b58cff'])),D.jx(),y,D.zb(1.2,5.4),1.2);
    else if(r<0.5) put(S.near,dRock(pick(R,['#c4bfd0','#aaa5ba'])),D.jx(),y,D.zb(1.2,5));
    else if(r<0.6) put(S.near,w03dPetalPile(),D.jx(),y,D.zb(1.2,5.4));
    const f=R();
    if(f<0.14) put(S.near,w03dPetalPile(),D.jx(),y,D.zf());
    else if(f<0.24) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffffff','#ffe14d'])),D.jx(),y,D.zf(),1);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w03Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 3-1: Bluff-Top Swings. A spring morning along the top of the bluffs: the first garden swing over the river, Old
   Trundle at his watering, a string of Petalpuffs to bounce up to a high ledge, two swings in a row with a post to
   wait on between them, and a pipe down to the drum shed. */
function w03l1(){
  const B=LevelBuilder(256,'bluffs');
  B.room(0,222).room(227,255,0,15,true);
  B.ground(0,38).ground(53,80).ground(85,122).ground(136,137,3).ground(149,222);
  B.sign(4,'Spring on the bluffs! The garden swings are out.');
  B.coins(8,3,3).row(12,5,'?M?B').enemy('blob',19);
  /* a rise in the lawn with the first drop on it */
  B.ground(23,28,3).arc(22,4,8).drop(25,6);
  /* the first swing; for Pip, coins far out over the river */
  B.sign(34,'Hop on a swing, ride it over, and hop off at the far end.');
  B.plat(44,3,3,'s',6,1.2).coins(41,11,10);
  B.row(57,5,'B?B').enemy('bluffsSnail',62).enemy('buzz',66,7);
  /* Petalpuffs up to a ledge high over the lawn: the second drop */
  B.sign(68,'Bounce off the Petalpuffs to climb.');
  B.enemy('puff',71,5,{rx:0.5}).enemy('puff',74,8.5,{rx:0.5}).row(75,12,'====').drop(77,13).coins(75,13,2);
  B.arc(80,4,6).enemy('snapper',82.5,2,{rise:3.5});
  /* for Pogo: a ledge too high to jump to */
  B.row(89,9,'==').coins(89,10,2);
  B.row(94,5,'?B?B?').row(96,9,'I').enemy('gloop',101).enemy('bluffsSnail',106);
  B.checkpoint(111);
  B.row(115,5,'?M?').enemy('blob',119);
  /* two swings, with a post in the river to wait on between them */
  B.plat(127,3,3,'s',6,1.2).plat(142,3,3,'s',6,1.2,1.4).coins(136,4,2);
  B.row(153,5,'B?B').enemy('buzz',158,7).enemy('bluffsSnail',162);
  /* for Blorp: a lone post; for Tumble: a potting shed with a cracked door */
  B.row(166,5,'?H?').fill(167,6,167,12,HARD).coinCol(167,13,2);
  B.fill(172,2,176,4,HARD).clear(173,2,175,3).cracked(172,2,172,3).coinBox(173,2,175,3);
  B.warp(180,2,'in').enemy('gloop',185).warp(189,3,'out',true);
  B.stairs(192,6).fill(198,2,198,7,HARD);
  B.goal(203);
  /* the drum shed: bounce up to the rafter for the third drop */
  w03Hut(B,227,255,16);
  B.warp(229,2,'in',true).coinBox(232,3,234,4).row(237,2,'J').coinCol(237,5,3).row(239,10,'====').drop(241,11).coins(239,11,2).row(246,5,'?L?').warp(251,2,'out');
  return B.L;
}

/* 3-2: The Hedge Maze. Noon in the walled garden, where the hedges grow to the sky and pipes run under them. The first
   sunbloom and its dash, with a hedge cell behind a cracked door to try it on; two pipes side by side, one straight on
   and one up into a garden room on top of the hedge; a hanging basket over a pond; and the last hedge to the flag. */
function w03l2(){
  const B=LevelBuilder(220,'bluffs');
  B.ground(0,127).ground(139,219);
  B.sign(4,'The hedge maze! Pipes lead under the hedges.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('blob',18);
  /* the sunbloom, and Grumblobs to dash through */
  B.row(24,5,'B?O?B').sign(21,'A sunbloom! In sun form, press {run} to dash. A dash breaks cracked walls.');
  B.enemy('blob',30).enemy('blob',32);
  B.warp(35,2,'a').fill(40,2,41,15,HARD).warp(44,3,'a',true);
  /* a low hedge with the first drop on top */
  B.fill(48,2,49,4,HARD).drop(48,6).enemy('bluffsSnail',53);
  /* the hedge cell: a cracked door, the second drop inside, and a pipe out */
  B.warp(56,2,'b');
  B.fill(64,2,70,15,HARD).clear(65,2,69,5).cracked(64,2,64,3).drop(66,2,'sun').coins(65,4,2).warp(68,2,'c');
  B.warp(73,3,'b',true).warp(77,2,'c',true);
  B.row(81,5,'B?B').enemy('gloop',85);
  /* two pipes: one goes on under the great hedge, one comes up in a garden room on top of it */
  B.sign(87,'Two pipes. Where does each one go?');
  B.warp(90,2,'d').warp(95,3,'f');
  B.fill(100,2,108,15,HARD).clear(101,10,107,14).warp(101,10,'d',true).warp(106,10,'e').drop(104,11).row(103,14,'?L?');
  B.warp(111,3,'f',true).warp(115,2,'e',true);
  /* for Pogo: a ledge too high to jump to */
  B.row(118,9,'==').coins(118,10,2);
  B.checkpoint(120);
  B.row(123,5,'?M?');
  /* a hanging basket over the lily pond; for Pip, coins far out */
  B.sign(124,'Ride the basket over the pond.');
  B.plat(132,3,3,'s',6,1.2).coins(129,11,9);
  B.enemy('buzz',145,7).row(143,5,'?B?');
  /* for Blorp: a lone post; for Tumble: a tool shed with a cracked door */
  B.row(149,5,'?H?').fill(150,6,150,12,HARD).coinCol(150,13,2);
  B.fill(154,2,158,4,HARD).clear(155,2,157,3).cracked(158,2,158,3).coinBox(155,2,157,3);
  B.enemy('gloop',163).enemy('bluffsSnail',168);
  B.warp(173,2,'g').fill(177,2,178,15,HARD).warp(181,3,'g',true);
  B.enemy('blob',186);
  B.stairs(188,5).fill(193,2,193,6,HARD);
  B.goal(198);
  return B.L;
}
/* 3-3: The Fountain Court. A gold afternoon among the fountains: the first one carries the hero up onto a terrace,
   a column of petals on an updraft floats him to a high ledge, a fountain stair climbs two terraces, and fountains on
   posts in the river, out of step with one another, are the way over it. A pipe leads to the well house. */
function w03l3(){
  const B=LevelBuilder(248,'bluffs');
  B.room(0,214).room(219,247,0,15,true);
  B.ground(0,50).ground(53,54).ground(57,135).ground(139,140).ground(144,145).ground(150,214);
  B.sign(4,'The fountain court. Mind the koi!');
  B.coins(8,3,3).row(11,5,'?M?').enemy('blob',17);
  /* the first fountain, up onto a terrace with the first drop */
  B.sign(20,'A fountain will not hurt you. Ride it up and jump off the top.');
  B.geyser(25,2,7,4.5).coinCol(25,4,4).ground(27,35,8).drop(31,9).coins(29,9,2).coins(33,9,2);
  B.enemy('bluffsSnail',43);
  /* a fountain on a post in the river */
  B.geyser(53,2,5,4,1).coinCol(53,5,3).enemy('snapper',55.5,2,{rise:3.5});
  /* a petal updraft to a ledge high over the lawn: the second drop */
  B.sign(60,'Petals on the updraft! Jump in and float up.');
  B.wind(64,2,65,12,0,125).row(67,11,'====').drop(69,12).coins(67,12,2);
  B.row(76,5,'B?B').enemy('buzz',80,7).enemy('gloop',85);
  /* for Pogo: a ledge too high to jump to */
  B.row(90,9,'==').coins(90,10,2);
  B.enemy('blob',94).checkpoint(99);
  B.row(103,5,'?M?');
  /* the fountain stair: a fountain to the first terrace, another from it to the second */
  B.geyser(109,2,6,4.5).ground(111,119,6).enemy('bluffsSnail',115,6).geyser(118,6,6,4.5,1.6).ground(120,130,10).row(123,13,'?L?').enemy('ribbit',128,10);
  B.coinCol(109,4,4).coinCol(118,8,4);
  /* fountains on posts in the river; for Pip, coins far out over it */
  B.geyser(139,2,6,4,0).geyser(144,2,6,4,2).row(141,10,'===').coins(141,11,3).enemy('snapper',142,2,{rise:3.5,phase:0.6}).coins(136,13,13);
  B.row(154,5,'B?B').enemy('buzz',157,7);
  /* for Blorp: a lone post on a block; for Tumble: a shed with a cracked door */
  B.row(160,5,'?H?').fill(161,6,161,12,HARD).coinCol(161,13,2);
  B.fill(165,2,169,4,HARD).clear(166,2,168,3).cracked(165,2,165,3).coinBox(166,2,168,3);
  B.warp(172,2,'in').enemy('gloop',176).warp(180,3,'out',true);
  B.stairs(186,6).fill(192,2,192,7,HARD);
  B.goal(195);
  /* the well house: a tall fountain up to the third drop */
  w03Hut(B,219,247,16);
  B.warp(221,2,'in',true).coinBox(224,3,225,4).geyser(228,2,10,4.5).coinCol(228,4,6).row(230,12,'===').drop(231,13).row(236,5,'?m?').warp(243,2,'out');
  return B.L;
}
/* 3-4: The Glasshouse. Late in the day under glass, among palms and benches of potted flowers: creepers to swing on
   over the lily ponds, a sprinkler on a post that throws the hero up to a high shelf, a potting cupboard with a cracked
   door that only a dash will open, hanging baskets that sway, and sprinklers in the floor up to the high bench. */
function w03l4(){
  const B=LevelBuilder(228,'bluffs');
  B.ground(0,40).ground(51,71).ground(80,81).ground(93,140).ground(153,227);
  B.sign(4,'Into the glasshouse. Warm in here!');
  B.coins(8,3,3).row(11,5,'?M?').enemy('gloop',17);
  /* a potting bench with the first drop on it */
  B.row(22,5,'=====').coins(22,6,2).drop(25,6).enemy('ribbit',31);
  /* a creeper over the first lily pond */
  B.sign(36,'Grab the creeper and swing. Press {jump} to let go.');
  B.vine(45,9,6).coins(44,3,3);
  /* the sunbloom, and the potting cupboard: dash through its cracked door for the third drop */
  B.row(55,5,'?O?').enemy('bluffsSnail',60);
  B.row(61,4,'==').fill(64,2,69,5,HARD).clear(65,2,68,4).cracked(64,2,64,4).drop(67,2,'sun').coins(65,2,2);
  /* the big pond: a creeper, a post with a sprinkler up to the second drop, and another creeper */
  B.vine(76,9,6).geyser(80,2,8,4.5).row(82,11,'===').drop(83,12).vine(87,9,6,0.9,1.7,1.2).coins(76,3,2).coins(87,3,2);
  /* for Pip, coins far out over the pond */
  B.coins(72,13,8);
  B.row(97,5,'B?B').enemy('buzz',101,7).enemy('gloop',105);
  /* for Pogo: a shelf too high to jump to */
  B.row(109,9,'==').coins(109,10,2);
  B.checkpoint(114);
  B.row(118,5,'?M?').enemy('bluffsSnail',124).row(128,5,'B?B?B').row(130,9,'I');
  /* hanging baskets over the last pond */
  B.sign(136,'Hanging baskets sway too. Ride one over.');
  B.plat(144,3,3,'s',6,1.2).coins(145,6,2);
  /* sprinklers in the floor up to the high bench */
  B.geyser(158,2,6,4.5).geyser(166,2,6,4.5,2.2).row(160,9,'=====').coins(160,10,5).enemy('buzz',163,6);
  /* for Blorp: a lone post on a block; for Tumble: a cracked crate of coins */
  B.row(171,5,'?H?').fill(172,6,172,12,HARD).coinCol(172,13,2);
  B.fill(176,2,180,4,HARD).clear(177,2,179,3).cracked(176,2,176,3).coinBox(177,2,179,3);
  B.enemy('ribbit',184).enemy('gloop',188);
  B.stairs(192,6).fill(198,2,198,7,HARD);
  B.goal(206);
  return B.L;
}
/* 3-5: The Blossom Storm. Dusk, the lanterns lit, and the wind tearing the blossom off every tree: a last walk along
   the bluffs with all the garden's moving parts one after another. A swing over the river, Petalpuffs up to a ledge,
   fountains on posts, an updraft to the high garden, a creeper, a summerhouse with a cracked wall for the sun form's
   dash, a fountain stair to the lookout, and a pipe down to the lantern room. */
function w03l5(){
  const B=LevelBuilder(270,'bluffs');
  B.room(0,240).room(245,269,0,15,true);
  B.ground(0,36).ground(51,90).ground(95,96).ground(100,101).ground(105,140).ground(152,240);
  B.sign(4,'Dusk, and the wind is full of blossom!');
  B.coins(8,3,3).row(11,5,'?M?').enemy('blob',17).enemy('bluffsSnail',27);
  /* the swing over the river; for Pip, coins far out */
  B.plat(42,3,3,'s',6,1.2).coins(39,11,11);
  /* a knoll with the first drop on top, and Petalpuffs up to a ledge of coins */
  B.ground(57,63,4).arc(57,6,7).drop(60,7).enemy('buzz',67,7);
  B.enemy('puff',72,5,{rx:0.5}).enemy('puff',75,8.5,{rx:0.5}).row(76,12,'====').coins(76,13,4).row(80,5,'B?B').enemy('gloop',85);
  /* fountains on posts in the river, out of step */
  B.geyser(95,2,5,4,0).geyser(100,2,5,4,1.8).coinCol(95,5,3).coinCol(100,5,3).enemy('snapper',98,2,{rise:3.5});
  B.row(108,5,'?B?').enemy('blob',110).checkpoint(114);
  B.row(117,5,'?M?');
  /* the updraft to the high garden: the second drop */
  B.wind(123,2,124,13,0,125).row(125,12,'=====').drop(128,13).coins(125,13,2);
  B.enemy('bluffsSnail',133);
  /* for Pogo: a ledge too high to jump to */
  B.row(136,9,'==').coins(136,10,2);
  /* a creeper over the river */
  B.vine(146,9,6).coins(145,3,3);
  /* the sunbloom and the summerhouse: a cracked wall, coins and a life inside */
  B.row(157,5,'?O?').enemy('buzz',162,7);
  B.fill(166,2,172,6,HARD).clear(167,2,171,4).cracked(166,2,166,4).coinBox(167,2,170,3).row(169,5,'H').row(171,2,'L');
  B.enemy('gloop',176);
  /* the fountain stair to the lookout */
  B.geyser(180,2,7,4.5).coinCol(180,4,4).ground(182,194,8).enemy('bluffsSnail',187,8).row(189,11,'?B?');
  /* for Blorp: a lone post on a block */
  B.row(199,5,'?H?').fill(200,6,200,12,HARD).coinCol(200,13,2);
  B.warp(203,2,'in').enemy('blob',206).warp(209,3,'out',true);
  B.stairs(212,5).fill(217,2,217,6,HARD);
  B.goal(222);
  /* the lantern room: a bumper up to the third drop */
  w03Hut(B,245,269,16);
  B.warp(247,2,'in',true).coinBox(250,3,251,4).bumper(254,3).row(256,9,'====').drop(258,10).coins(256,10,2).row(262,5,'?L?').warp(265,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
function w03mpPagoda(){ const w='#f4e9dc',r='#c93d3d',d='#8a2630',k='#5f372b', b=[[-9,0,-9,18,1.2,18,'#c4bfd0']];
  for(let i=0;i<4;i++){ const s=14-i*2.6, y=1.2+i*6.2; b.push([-s/2,y,-s/2,s,4.2,s,w],[-s/2-2,y+4.2,-s/2-2,s+4,1,s+4,r],[-s/2-1,y+5.2,-s/2-1,s+2,1,s+2,d],[-1,y+0.6,s/2,2,2.6,0.2,k]); }
  b.push([-0.4,26,-0.4,0.8,5,0.8,'#ffc928'],[-1,28,-1,2,0.6,2,'#ffc928']); return b; }
function w03mpPagodaGlow(){ const b=[]; for(let i=0;i<4;i++){ const s=14-i*2.6, y=1.2+i*6.2; b.push([-s/2+1,y+1.2,s/2+0.05,1.6,2,0.15,'#ffe9a0'],[s/2-2.6,y+1.2,s/2+0.05,1.6,2,0.15,'#ffe9a0']); } return b; }
defWorld({n:3,name:'Blossom Bluffs',theme:'bluffs',levels:[w03l1,w03l2,w03l3,w03l4,w03l5],
  map:{
    /* lawn, with drifts of fallen petals on the terrace */
    ground:(h,p)=>[h>=4&&p<0.4?['#ffc7df','#ffb8d6']:p<0.25?['#a2e88a','#98de80']:['#7fd66a','#74cc60'],['#b9845a','#a97650']],
    pond:['#58c4ea','#2f95d6','#1f66b0'],
    scatter(M,c){ const r=c.r;
      if(r<0.11&&c.clear(2.4)) M.put(M.flora,w03dSakura(c.R),c.x,c.y,c.z,0.62+c.r2*0.25,0.2);
      else if(r<0.16&&c.clear(1.8)) M.put(M.flora,w03dBamboo(c.R),c.x,c.y,c.z,0.7,0.5);
      else if(r<0.2){ M.put(M.land,w03dStoneLantern(),c.x,c.y,c.z,0.7); M.glow.push([c.x-0.08,c.y+0.54,c.z+0.12,0.16,0.14,0.02,'#ffe9a0']); if(c.r2<0.5) M.lamp(c.x,c.y+0.7,c.z+0.3,0xffd27a,1.1,5); }
      else if(r<0.23&&c.clear(1.6)) M.put(M.land,w03dTorii(),c.x,c.y,c.z,0.6);
      else if(r<0.4) M.put(M.flora,dFlower(pick(c.R,['#ff8fc7','#ffe14d','#ffffff','#b58cff'])),c.x,c.y,c.z,0.75,1);
      else if(r<0.48) M.put(M.land,w03dAzalea(pick(c.R,['#ff8fc7','#ff5fa2','#ffffff'])),c.x,c.y,c.z,0.6);
      else if(r<0.54) M.put(M.land,w03dPetalPile(),c.x,c.y,c.z,0.9);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:'#ffc2dc',size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    /* the pagoda, with a lamp in every window */
    landmark(M,x,y,z){ M.put(M.land,w03mpPagoda(),x,y,z,1); M.put(M.glow,w03mpPagodaGlow(),x,y,z,1); M.lamp(x,y+1.2,z+1.6,0xffd27a,1.5,7); }
  }});
