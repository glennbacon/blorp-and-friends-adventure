/* ================= World 28: Pinball Palace ================= */
/* The inside of a giant pinball table, and the arcade round it: a polished playfield in jewel colours, chrome rails
   and wireform ramps, lamp inserts that glow in the floor, pop bumpers, slingshots and banks of drop targets, giant
   flippers, a backbox with its score reels and neon, and a starfield painted on the ceiling. Its subject is the
   bumper: fields of them over the drain to bounce from one to the next, bumper shafts that pinball the hero upward,
   bumpers beside narrow ledges, a bumper and a rope in turn. Launch pods are the plungers and kickers, boost pads are
   the ramps, carts run in the wireforms, drop targets are cracked blocks a pound, a dash or a storm bolt knocks down,
   flippers kick whoever lands on them, a multiball table lets steel balls loose down its lanes, and timed buttons
   light the jackpot bridges. Five tables, five colour schemes: space in 28-1, jungle, haunted, ocean, and the gold
   jackpot table in 28-5. Its own creatures are the Steelie, the Pop-up, the Magnet, the Tilt-bob and the flipper. */

/* ---------- the tune ---------- */
/* @song */
/* A minor, an arcade rock-out at a gallop: a buzzing square lead with a detuned twin carries the tune, a chime pings
   the chords like a ball off the bumpers, the bass drives eighths in octaves, stabs of organ push the off-beats, and
   the kit plays a disco beat with an open hat. The middle lifts to C major and fires staccato like a multiball, and
   the last time round it lands back on A for the jackpot. */
SONGS.pinball=(()=>{
  const A='A4 - C5 E5 A5 - G5 E5  F5 - E5 D5 E5 - - .  C5 - D5 E5 G5 - E5 C5  D5 - - B4 G4 - . .  '+
          'A4 - C5 E5 A5 - B5 C6  B5 - A5 G5 A5 - E5 .  F5 - E5 D5 C5 - B4 C5  B4 - - - . . E5 G#5  ';
  const Bm='C6 . C6 . B5 . G5 .  A5 - G5 E5 G5 - - .  F5 . F5 . E5 . D5 .  E5 - C5 D5 E5 - - .  '+
           'D5 . D5 . E5 . F5 .  G5 - A5 B5 C6 - - .  B5 - A5 G5 F5 - E5 D5  ';
  const lead=A+Bm+'E5 - - - G#5 - B5 -  '+A+Bm+'A5 - - - . . . .  ';
  const chA='Am F C G Am Em Dm E', chB='C Am F C G C G7';
  const ch=[chA,chB,'E',chA,chB,'Am'].join(' ');
  /* drums: kick on the beat, snare on two and four, hats between; every eighth bar a fill */
  const bar='k h sh h k kh sh h ', bar2='k h sh h k kh sh o ', fill='k s s s ks s sp sp ';
  let dr=''; for(let i=0;i<4;i++) dr+=bar+bar2+bar+bar2+bar+bar2+bar+fill;
  return song({key:'A minor',bpm:136,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'square',v:0.06,det:8,a:0.005,s:0.6,g:0.85,lp:[6,2],e:1,r:0.2,pan:-0.1},lead],
    [{w:'sine',v:0.07,h:3,g:0.4,e:1,r:0.35,pan:0.3},musArp(ch,8,'1 5 8 5 3^ 5 8 5','A4')],
    [{w:'square',v:0.022,det:10,a:0.01,s:0.6,g:0.5,lp:[3,2],r:0.3,pan:-0.3},musChord(ch,8,'. x . x . x . x','A3')],
    [{w:'sawtooth',v:0.07,lp:[4,1.2],g:0.7,pan:0.05},musArp(ch,8,'1 8 1 8 1 8 1 8','A1')],
    [{dr:1,v:0.85},dr]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w28Jewel=['#ff3b7b','#ffd23e','#3fe0ff','#7dff6a','#b56cff','#ff8a2e'];
const w28Chrome='#c8d0e0', w28ChromeL='#ffffff', w28ChromeD='#6a7290';
const w28Rubber='#f4f4f0', w28Ink='#14122a';

/* ---------- a little pixel font, for the neon and the score reels ---------- */
const w28Font={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001',
  '5':'111100111001111','6':'111100111101111','7':'111001001010010','8':'111101111101111','9':'111101111001111',
  A:'010101111101101',B:'110101110101110',C:'011100100100011',E:'111100110100111',I:'111010010010111',J:'001001001101010',
  K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',
  R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',X:'101101010101101','!':'010010010000010'};
/* writes `s` in boxes `px` tiles to the dot, from its lower left corner at (x,y,z), into `list`; returns its width */
function w28Text(list,s,x,y,z,px,col){ let cx=0;
  for(const ch of s){ const g=w28Font[ch]; if(g) for(let r=0;r<5;r++) for(let c=0;c<3;c++) if(g[r*3+c]==='1') list.push([x+(cx+c)*px,y+(4-r)*px,z,px*0.86,px*0.86,0.06,col]); cx+=4; }
  return cx*px; }
/* a picture drawn as rows of letters, each letter a colour from `pal` (anything not in it is left empty) */
function w28Sprite(list,rows,x,y,z,px,pal){ rows.forEach((row,r)=>{ for(let c=0;c<row.length;c++){ const col=pal[row[c]]; if(col) list.push([x+c*px,y+(rows.length-1-r)*px,z,px*0.9,px*0.9,0.06,col]); } }); }
/* the backglass pictures, one for each table */
const w28Art={
  space:{rows:['....yyyy......','..yyyyyyyy....','.yyoyyyyyyy...','wwwwwwwwwwwwww','.yyyyyyoyyy...','..yyyyyyyy....','....yyyy......','..........r...','.........rrr..','.........rwr..','.........rrr..','........r.f.r.'],pal:{y:'#ffd23e',o:'#ff8a2e',w:'#ffffff',r:'#ff3b7b',f:'#ffb02e'}},
  jungle:{rows:['..gg....gg....','.gggg..gggg...','gg..gggg..gg..','.....bb.......','....brrb......','...brryrb.....','...brrrrb.....','....brrb......','.....yy.......','.....bb.......','....b..b......'],pal:{g:'#7dff6a',b:'#3a2a1a',r:'#ff3b3b',y:'#ffd23e'}},
  haunted:{rows:['......yyy.....','.....yyyy.....','......yyy.....','..wwww........','.wwwwww.......','.wkwwkw.......','.wwwwww.......','.wwkkww.......','.wwwwww.......','.w.ww.w.......'],pal:{w:'#dcd0ff',k:'#2a1a4a',y:'#c8ff6a'}},
  ocean:{rows:['...........b..','..oooo....b...','.ooooooo.o....','oowooooooo....','oooooooooo....','.ooooooo.o....','..oooo........','..............','b.b.b.b.b.b.b.','.b.b.b.b.b.b.b'],pal:{o:'#ff8a2e',w:'#ffffff',b:'#3fe0ff'}},
  jackpot:{rows:['......y.......','.....yyy......','yyyyyyyyyyyyy.','.yyyyyyyyyyy..','..yyyyyyyyy...','...yyyyyyy....','..yyyy.yyyy...','.yyy.....yyy..','yy.........yy.'],pal:{y:'#ffd23e'}}};

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a chrome post with a white rubber ring and a coloured cap */
function w28dPost(c){ return [[-1.2,0,-1.2,2.4,0.6,2.4,w28ChromeD],[-0.6,0.6,-0.6,1.2,4.6,1.2,w28Chrome],[-1.4,2.2,-1.4,2.8,1.1,2.8,w28Rubber],[-1,5.2,-1,2,0.9,2,c],[-0.5,6.1,-0.5,1,0.4,1,shade(c,1.25)]]; }
/* a bank of drop targets: three or four coloured plates standing in a chrome frame */
function w28dBank(R){ const c=pick(R,w28Jewel), n=3+((R()*2)|0), b=[[-n*2-0.6,0,-1.2,n*4+1.2,0.8,2.4,w28ChromeD]];
  for(let i=0;i<n;i++){ const x=-n*2+i*4; b.push([x+0.3,0.8,-0.5,3.4,5,1,i%2?c:shade(c,0.85)],[x+0.6,4.4,0.5,2.8,0.6,0.15,w28Rubber],[x+1.4,1.6,0.5,1.2,1.2,0.15,w28Rubber]); }
  b.push([-n*2-0.6,0.8,-1.2,0.6,4,2.4,w28Chrome],[n*2,0.8,-1.2,0.6,4,2.4,w28Chrome]); return b; }
/* a pop bumper: a black base, a chrome skirt, a coloured body and a white cap; the star on top glows (a separate piece) */
function w28dPop(c){ const d=shade(c,0.75); return [[-4,0,-4,8,1,8,w28Ink],[-4.4,1,-4.4,8.8,0.7,8.8,w28Chrome],[-3.4,1.7,-3.4,6.8,3.2,6.8,c],[-3.6,2.6,-3.6,7.2,0.7,7.2,d],[-3.8,4.9,-3.8,7.6,1.2,7.6,w28Rubber],[-3,6.1,-3,6,0.5,6,'#e8e8f0']]; }
function w28dPopGlow(){ return [[-1.6,6.6,-0.4,3.2,0.3,0.8,'#ffffff'],[-0.4,6.6,-1.6,0.8,0.3,3.2,'#ffffff'],[-1,6.6,-1,2,0.35,2,'#ffffff']]; }
/* a slingshot: a stepped wedge with a rubber edge along its slope and a lamp in its face */
function w28dSling(c,dir){ const b=[[-5,0,-2,10,1.2,4,w28Ink]]; for(let i=0;i<6;i++){ const w=10-i*1.6, x=dir>0?-5:5-w; b.push([x,1.2+i*1.3,-1.6,w,1.3,3.2,i%2?c:shade(c,0.85)]); b.push([dir>0?x+w-0.6:x-0.2,1.2+i*1.3,-1.8,0.8,1.3,3.6,w28Rubber]); }
  return b; }
/* a spinner: two chrome uprights and a bar across; the flag that spins is its own piece */
function w28dSpinFrame(){ return [[-4,0,-0.6,1,10,1.2,w28Chrome],[3,0,-0.6,1,10,1.2,w28Chrome],[-4,9.4,-0.6,8,0.8,1.2,w28Chrome],[-4.4,0,-1,1.8,0.8,2,w28ChromeD],[2.6,0,-1,1.8,0.8,2,w28ChromeD]]; }
function w28dSpinFlag(c){ return [[-3,-2.4,-0.2,6,4.8,0.4,c],[-2.6,-2,0.2,5.2,0.6,0.1,'#ffffff'],[-2.6,1.4,0.2,5.2,0.6,0.1,'#ffffff'],[-0.4,-0.4,-0.3,0.8,0.8,0.6,w28ChromeD]]; }
/* rollover lane guides: two short chrome rails with a lamp insert between (the insert glows: separate) */
function w28dLanes(){ return [[-6,0,-1,1,2.4,6,w28Chrome],[5,0,-1,1,2.4,6,w28Chrome],[-6.2,2.2,-1.2,1.4,0.6,6.4,w28ChromeL],[4.8,2.2,-1.2,1.4,0.6,6.4,w28ChromeL]]; }
/* a lamp insert: an arrow or a disc laid in the floor */
function w28Insert(list,x,y,z,c,kind,k){ k=k||1; const q=(a,b,w,d)=>list.push([x+a*k,y,z+b*k,w*k,0.12*k,d*k,c]);
  if(kind){ q(-1.6,-0.6,3.2,1.2); q(-1,0.6,2,0.8); q(-0.4,1.4,0.8,0.6); } else { q(-1.2,-1.2,2.4,2.4); q(-0.8,-1.6,1.6,3.2); q(-1.6,-0.8,3.2,1.6); } }

/* far away, in whole tiles. A wireform ramp: two chrome rails on posts, rising from x0 to the top and down again */
function w28Wireform(far,x0,len,y0,top,z){ const n=Math.ceil(len/0.8);
  for(let i=0;i<n;i++){ const u=i/n, y=y0+Math.sin(u*Math.PI)*top; far.push([x0+i*0.8,y,z-0.5,0.82,0.1,0.1,w28ChromeL],[x0+i*0.8,y,z+0.4,0.82,0.1,0.1,w28ChromeL],[x0+i*0.8,y-0.4,z-0.05,0.82,0.08,0.1,w28Chrome]);
    if(i%4===0) far.push([x0+i*0.8,y0-0.25,z-0.05,0.12,y-y0+0.2,0.12,w28ChromeD]); } }
/* a giant pop bumper out on the playfield */
function w28BigPop(S,x,y,z,r,c){ const far=S.far; far.push([x-r,y,z-r,2*r,0.4*r,2*r,w28Ink],[x-r*1.05,y+0.4*r,z-r*1.05,2.1*r,0.25*r,2.1*r,w28Chrome],[x-r*0.85,y+0.65*r,z-r*0.85,1.7*r,0.9*r,1.7*r,c],
  [x-r*0.95,y+1.55*r,z-r*0.95,1.9*r,0.35*r,1.9*r,w28Rubber]); S.glowFar.push([x-r*0.7,y+1.9*r,z-r*0.7,1.4*r,0.12*r,1.4*r,mixc(c,'#ffffff',0.5)]); }
/* a giant flipper lying on the playfield, its pivot a chrome post */
function w28BigFlipper(far,x,y,z,len,dir,c){ for(let i=0;i<6;i++){ const u=i/6, w=len/6, h=0.9-u*0.45; far.push([dir>0?x+i*w:x-(i+1)*w,y-i*w*0.25,z-0.6,w+0.05,h,1.2,i===0?c:w28Rubber]); }
  far.push([x-0.5,y-0.2,z-0.5,1,1.3,1,w28Chrome],[x-0.6,y+1.05,z-0.6,1.2,0.2,1.2,c]); }
/* the score reels: seven digits in a dark window, lit */
function w28Score(S,x,y,z,px,R){ let s=''; for(let i=0;i<7;i++) s+=(i<2?'0':String((R()*10)|0)); S.far.push([x-px,y-px,z-0.1,(s.length*4+1)*px,7*px,0.1,'#0a0814']); w28Text(S.glowFar,s,x,y,z,px,'#ff9a3a'); }

/* the pinball machine for the map: a cabinet on four legs, the playfield sloping up to the backbox, and its glass;
   the lamps and the ball are separate pieces */
function w28mpMachine(){ const c='#2a2a6a', d='#1a1a44', g='#ffd23e', b=[];
  for(const q of [[-10,-6],[8,-6],[-10,5],[8,5]]) b.push([q[0],0,q[1],2,8,1.4,w28Chrome],[q[0]-0.4,0,q[1]-0.4,2.8,0.8,2.2,w28ChromeD]);
  b.push([-11,8,-7,22,5,14,c],[-11.2,12.6,-7.2,22.4,0.6,14.4,w28Chrome],[-10,13.2,-6,20,0.6,12,'#3a50c8']);
  for(let i=0;i<5;i++) b.push([-9+i*4,13.8,-5+((i*7)%9),2,0.6,2,w28Jewel[i]],[-8.6+i*4,14.4,-4.6+((i*7)%9),1.2,0.4,1.2,'#ffffff']);
  b.push([-6,13.8,3.6,5,0.8,1.2,w28Rubber],[1,13.8,3.6,5,0.8,1.2,w28Rubber],[-10,13.8,-6,0.6,1.6,12,w28Chrome],[9.4,13.8,-6,0.6,1.6,12,w28Chrome]);
  /* the backbox, standing at the back */
  b.push([-11,13,-9,22,16,3,d],[-11.4,29,-9.4,22.8,1,3.8,w28Chrome],[-10,15,-6.1,20,12,0.2,'#0a0814'],[-11,13,-9,1,16,3.2,w28Chrome],[10,13,-9,1,16,3.2,w28Chrome]);
  b.push([-6,30,-8,12,3,1,g],[-5,30.6,-7.1,10,1.8,0.3,'#ff3b7b']);
  b.push([-9,8.5,7.05,3,2,0.3,g],[6,8.5,7.05,3,2,0.3,g],[-1.5,9,7.05,3,1.2,0.3,'#ff3b7b']);
  return b; }
function w28mpLamps(){ const b=[]; for(let i=0;i<6;i++) b.push([-8.5+i*3.2,24,-5.9,2,2,0.3,w28Jewel[i]]); b.push([-7,17,-5.9,14,3,0.3,'#3fe0ff'],[-5,31,-7,10,1.4,0.3,'#ffd23e']); return b; }
function w28mpLamps2(){ const b=[]; for(let i=0;i<6;i++) b.push([-8.5+i*3.2,21,-5.9,2,2,0.3,w28Jewel[5-i]]); return b; }
function w28mpBall(){ return [[3.6,14.4,-1.6,3.2,3.2,3.2,'#e8eef8'],[4.2,15.2,-1.8,2,2,3.6,'#ffffff'],[3.4,15,-1,3.6,2,2,'#c8d0e0']]; }

/* ---------- the world's own creatures ---------- */
/* The Steelie: a steel ball with a temper. It rolls along its beat, turns at ledges, rebounds off walls with a hop, and
   bounces off bumpers as a ball should. Nothing so hard can be stomped: jump it. A ground pound's shock, a fireball or
   an acorn bowls it over. The ball turns; its face stays put. */
function w28mSteelBall(){ return [[-3,-3.6,-3.4,6,7.2,6.8,'#c8d0e0'],[-3.6,-3,-3.4,7.2,6,6.8,'#c8d0e0'],[-3.4,-3.4,-3.6,6.8,6.8,7.2,'#b0b8cc'],[-1.6,1.2,3.4,2.4,1.4,0.3,'#ffffff'],[-2.6,-2.6,-3.7,1.4,1.4,0.2,'#8890a8'],[1.6,-1,-3.7,1.2,1.2,0.2,'#8890a8']]; }
function w28mSteelFace(){ return [...eye(-2.6,0.2,3.6,2.2,2,1,1.4,0.6,0.2),...eye(0.4,0.2,3.6,2.2,2,1,1.4,0.6,0.2),[-2.8,2.2,3.9,2.4,0.6,0.2,w28Ink],[0.4,2.2,3.9,2.4,0.6,0.2,w28Ink],[-1.4,-2,3.7,2.8,0.6,0.2,w28Ink]]; }
defEnemy('pinSteelie',{w:0.85,h:0.85,flip:true,solo:true,
  init(e,d){ e.dir=d.dir||-1; e.sp=d.sp||3.4; e.vx=e.dir*e.sp; e.rot=0; e.bc=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.ball=vmesh('w28Steel',w28mSteelBall,MAT.shiny); u.face=vmesh('w28SteelF',w28mSteelFace); u.ball.position.y=u.face.position.y=3.6*S8; g.add(u.ball,u.face); return g; },
  tick(e,dt){ e.bc-=dt;
    /* off a bumper it flies away from the bumper's middle, as the hero does */
    if(e.bc<=0) for(const b of bumpers){ const dx=e.x-b.x, dy=e.y+0.42-b.y; if(Math.abs(dx)<1.15&&Math.abs(dy)<1.15){ e.dir=dx<0?-1:1; if(dy>-0.3) e.vy=Math.max(e.vy,dy>0.5?10:6); e.bc=0.3; b.t=0.3; if(onScreen(e)){ soundAt(e.x); sfx.bumper(); } break; } }
    e.vx=e.dir*e.sp; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
    if(walk(e,dt)){ e.dir=-e.dir; if(e.onGround) e.vy=4; if(onScreen(e)){ soundAt(e.x); sfx.clonk(); } }
    e.rot-=e.vx*dt/0.45; },
  anim(e,m){ const u=m.userData; u.ball.rotation.z=e.rot; u.face.rotation.y=e.dir*0.35; }});

/* The Pop-up: a drop target with a face, lying flat in its slot in the floor. When the hero comes near the slot's lamp
   flashes and it rattles, and half a second later up it pops, a block tall; a little later it drops again. Up, it can
   be stomped; down, there is nothing to touch. Head toward +z. */
function w28mTarget(c){ const d=shade(c,0.78); return [[-3.4,0,-1.2,6.8,9,2.4,c],[-3.6,8.4,-1.4,7.2,0.8,2.8,d],[-3,0.6,1.2,6,0.6,0.2,'#ffffff'],[-3,7.4,1.2,6,0.6,0.2,'#ffffff'],
  ...eye(-2.6,4,1.2,2.2,2.2,1,1.4,0.6,0.3),...eye(0.4,4,1.2,2.2,2.2,1,1.4,0.6,0.3),[-1.4,2,1.3,2.8,0.7,0.2,w28Ink],[-2.6,6.6,1.3,2,0.5,0.2,w28Ink],[0.6,6.6,1.3,2,0.5,0.2,w28Ink]]; }
function w28mSlot(){ return [[-4.2,-0.2,-1.8,8.4,0.4,3.6,w28Chrome],[-3.6,-0.1,-1.2,7.2,0.4,2.4,w28Ink]]; }
function w28mSlotLamp(){ return [[-1,0.1,1.4,2,0.3,1,'#ffffff']]; }
defEnemy('pinTarget',{w:0.85,h:1.1,stomp:true,solo:true,
  init(e,d){ e.st=0; e.stT=0; e.up=0; e.ci=Math.floor(d.x*7)%w28Jewel.length; },
  mesh(e){ const c=w28Jewel[e.ci], g=new T.Group(), u=g.userData; u.t=vmesh('w28Tgt'+c,()=>w28mTarget(c)); u.s=vmesh('w28Slot',w28mSlot); u.l=vmesh('w28SlotL',w28mSlotLamp,MAT.glow); g.add(u.t,u.s,u.l); return g; },
  box:e=>e.up>0.6?[e.y,1.1*e.up]:null,
  onKill(e){ burst(e.x,e.y+0.5,w28Jewel[e.ci],8,4,0.12,0.4); },
  tick(e,dt){ const p=player; e.stT-=dt; e.vx=0; walk(e,dt);
    if(e.st===0){ e.up=Math.max(0,e.up-dt*5); if(e.stT<=0&&!p.dead&&Math.abs(p.x-e.x)<4&&Math.abs(p.y-e.y)<3){ e.st=1; e.stT=0.5; if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } } }
    else if(e.st===1){ if(e.stT<=0){ e.st=2; e.stT=2.2; if(onScreen(e)){ soundAt(e.x); sfx.spring(); } } }
    else { e.up=Math.min(1,e.up+dt*9); if(e.stT<=0){ e.st=0; e.stT=1.2; } } },
  anim(e,m,dt,time){ const u=m.userData; u.t.position.y=(e.up-1)*1.15; u.t.visible=e.up>0.02; u.l.visible=e.st===1?Math.sin(time*40)>0:e.st===2;
    u.t.rotation.y=(player.x>e.x?1:-1)*0.3; if(e.st===1) u.s.position.x=Math.sin(time*50)*0.03; }});

/* The Magnet: a red horseshoe magnet that hangs in the air and tugs at whoever comes within six tiles of it, as a wind
   would, harder the nearer. Its field shows while it pulls. Stomp it on its bend; its legs are best not touched. */
function w28mMagnet(){ const r='#e8303a', d='#a81a28', s='#e8eef8', b=[[-4,4,-1.5,8,2.6,3,r],[-4,0,-1.5,2.6,4.5,3,r],[1.4,0,-1.5,2.6,4.5,3,r],[-4,-2,-1.5,2.6,2,3,s],[1.4,-2,-1.5,2.6,2,3,s],[-4,6.2,-1.6,8,0.4,3.2,d],
  ...eye(-2.6,4.3,1.5,2,1.8,1,1.2,0.6,0.2),...eye(0.6,4.3,1.5,2,1.8,1,1.2,0.4,0.2),[-3,6,1.6,2.4,0.5,0.2,w28Ink],[0.6,6,1.6,2.4,0.5,0.2,w28Ink]]; return b; }
function w28mField(){ const b=[]; for(let i=0;i<3;i++){ const r=3+i*2.2; b.push([-r-1,-2-i*1.4,-0.2,0.4,1.2+i*0.8,0.4,'#9fd8ff'],[r+0.6,-2-i*1.4,-0.2,0.4,1.2+i*0.8,0.4,'#9fd8ff'],[-r-0.6,-3-i*1.8,-0.2,2*r+1.2,0.35,0.4,'#9fd8ff']); } return b; }
defEnemy('pinMagnet',{w:1,h:1,fly:true,stomp:true,noFreeze:true,
  init(e,d){ e.oy=d.y; e.pull=d.pull||16; e.on=0; e.tt=Math.random()*6; },
  mesh(){ const g=new T.Group(), u=g.userData; u.m=vmesh('w28Mag',w28mMagnet); u.m.position.y=2*S8; u.f=vmesh('w28MagF',w28mField,MAT.glow); u.f.position.y=2*S8; g.add(u.m,u.f); return g; },
  tick(e,dt){ const p=player; e.tt+=dt; e.y=e.oy+Math.sin(e.tt*1.8)*0.2;
    const dx=e.x-p.x, dy=e.y+0.5-(p.y+p.h*0.5), d=Math.hypot(dx,dy); e.on=0;
    if(!p.dead&&!p.pod&&!p.vine&&d<6&&d>0.4){ const k=e.pull*(1.2-d/6); p.vx+=dx/d*k*dt; if(!p.onGround) p.vy+=dy/d*k*0.5*dt; e.on=1; } },
  anim(e,m,dt,time){ const u=m.userData; u.f.visible=e.on>0&&Math.sin(time*18)>-0.3; const k=1+Math.sin(time*6)*0.08; u.f.scale.set(k,k,1); m.rotation.z=Math.sin(time*2+e.x)*0.08; }});

/* The Tilt-bob: the brass weight of the tilt mechanism, grown huge, swinging for ever on its chrome rod from a hook.
   It cannot be stomped, frozen or knocked down; time the dash under it. (x,y) is where it hangs from. */
function w28mBob(){ const c='#d8a838', d='#a8781a', b=[[-3.4,0.4,-3.4,6.8,6,6.8,c],[-4,1.6,-4,8,3.4,8,c],[-2.6,6.4,-2.6,5.2,1.2,5.2,d],[-1.8,0,-1.8,3.6,0.6,3.6,d],
  ...eye(-3,2.6,4,2.6,2.4,1.2,1.4,0.4,0.2),...eye(0.4,2.6,4,2.6,2.4,1.2,1.4,1,0.2),[-3.2,5.2,4.1,2.8,0.6,0.2,w28Ink],[0.4,5.2,4.1,2.8,0.6,0.2,w28Ink],[-1.6,1.4,4.05,3.2,0.6,0.2,w28Ink]]; return b; }
function w28mRod(){ return [[-0.4,0,-0.4,0.8,8,0.8,w28Chrome]]; }
function w28mHook(){ return [[-1.2,-0.6,-1.2,2.4,1.2,2.4,w28ChromeD],[-0.5,-1,-0.5,1,0.6,1,w28Chrome]]; }
defEnemy('pinTilt',{w:0.9,h:0.9,fly:true,heavy:true,fireproof:true,noFreeze:true,solo:true,
  init(e,d){ e.hx=d.x; e.hy=d.y; e.len=d.len||4; e.amp=d.amp||1; e.sp=d.sp||1.8; e.ph=d.phase||0; e.tt=0; e.a=0; w28TiltPos(e); },
  mesh(e){ const g=new T.Group(), u=g.userData; u.b=vmesh('w28Bob',w28mBob,MAT.shiny); u.r=vmesh('w28Rod',w28mRod,MAT.shiny); u.r.scale.y=e.len; u.r.position.y=0.45; u.h=vmesh('w28Hook',w28mHook); g.add(u.b,u.r,u.h); return g; },
  tick(e,dt){ e.tt+=dt; w28TiltPos(e); },
  anim(e,m){ const u=m.userData; u.r.rotation.z=e.a; u.h.position.set(e.hx-e.x,e.hy-e.y,0); u.b.position.y=0; u.b.rotation.z=e.a*0.4; }});
function w28TiltPos(e){ e.a=Math.sin(e.tt*e.sp+e.ph)*e.amp; e.x=e.hx+Math.sin(e.a)*e.len; e.y=e.hy-Math.cos(e.a)*e.len-0.45; }

/* The flipper: a giant flipper bat lying on the floor or on a ledge. It flips by itself now and then; land on it and
   it kicks you high and along the way it points. It never hurts. */
function w28mFlipper(c){ const b=[[-1.4,0,-1.6,2.8,4,3.2,w28Chrome],[-1.8,3.4,-1.8,3.6,0.8,3.6,c]];
  for(let i=0;i<6;i++){ const w=2.8, h=3.4-i*0.32; b.push([i*w,0.3+i*0.16,-1.4,w+0.05,h,2.8,'#ffffff'],[i*w,0.3+i*0.16+h*0.35,1.45,w+0.05,h*0.3,0.1,c]); }
  return b; }
defEnemy('pinFlipper',{w:2.2,h:0.5,fly:true,heavy:true,fireproof:true,bouncy:true,harmless:true,noFreeze:true,
  init(e,d){ e.dir=d.dir||1; e.kick=0; e.fl=0; e.tt=Math.random()*3; e.oy=d.y; e.x=d.x+0.5; },
  mesh(e){ const g=new T.Group(), u=g.userData; u.f=vmesh('w28Flip',()=>w28mFlipper('#ff3b7b'),MAT.shiny); u.f.position.x=-1.05*e.dir; u.f.scale.x=e.dir; g.add(u.f); return g; },
  bounced(e){ const p=player; p.vy=17; p.vx=e.dir*7.5; p.airMax=Math.max(RUN_MAX,7.5); p.springHold=true; e.fl=0.3; soundAt(e.x); sfx.spring(); },
  tick(e,dt){ e.tt+=dt; e.fl=Math.max(0,e.fl-dt); if(e.tt>3){ e.tt=0; e.fl=Math.max(e.fl,0.2); } e.y=e.oy; },
  anim(e,m){ const u=m.userData; u.f.rotation.z=e.dir*Math.sin(Math.min(1,e.fl/0.3)*Math.PI)*0.45; }});

/* a skin for the Grumblob: a walking token, an arcade coin with legs */
function w28mToken(){ const c='#ffc928', d='#c98a00', l='#fff0a0', b=[[-3,1.4,-1.4,6,6,2.8,c],[-2.4,0.8,-1.4,4.8,7.2,2.8,c],[-3.2,2,-1.5,6.4,4.8,3,c],[-2.2,2,1.45,4.4,4.8,0.2,d],[-1.8,2.4,1.6,3.6,4,0.2,l],
  ...eye(-2,3.6,1.7,1.6,1.8,0.8,1.1,0.4,0.2),...eye(0.4,3.6,1.7,1.6,1.8,0.8,1.1,0.4,0.2),[-0.8,2.8,1.8,1.6,0.4,0.15,w28Ink],
  [-2,0,-0.6,1.2,1.4,1.2,w28Ink],[0.8,0,-0.6,1.2,1.4,1.2,w28Ink],[-2.4,0,0.2,1.8,0.6,1.4,'#ff3b7b'],[0.6,0,0.2,1.8,0.6,1.4,'#ff3b7b']]; return b; }
/* and the rollers that a chute lets out are steel balls */
function w28mRoller(){ return w28mSteelBall().concat([[-1,-1,3.5,2,2,0.2,'#e8eef8']]); }

/* ---------- blocks ---------- */
/* one-way ledges are wireform rails: two chrome tubes on a dark ladder of rungs */
SEMI_LOOKS.pinRail=function(g,part){
  PX(g,'#1a1838',0,0,16,16);
  if(part===0){ for(let x=1;x<16;x+=4) PX(g,'#6a7290',x,0,2,16); PX(g,'#ffffff',0,2,16,2); PX(g,'#c8d0e0',0,12,16,2); return; }
  PX(g,'#ffffff',0,0,16,2); PX(g,'#c8d0e0',0,2,16,1); PX(g,'#6a7290',0,3,16,1); for(let x=2;x<16;x+=5) PX(g,'#6a7290',x,4,1,8); PX(g,'#c8d0e0',0,11,16,2); PX(g,'#ffffff',0,11,16,1);
  if(part===2){ PX(g,'#ffd23e',6,6,1,2); PX(g,'#ffd23e',9,6,1,2); } };
SEMI_UNDER.pinRail='#1a1838';
/* bouncy blocks are slingshot rubber: a white band round a lit insert */
BOUNCE_LOOKS.pinRubber=function(g,part,c){
  PX(g,'#f4f4f0',0,0,16,16); PX(g,'#d0d0d8',0,14,16,2); PX(g,c[0],2,2,12,11); PX(g,c[1],4,4,8,3); PX(g,c[2],2,11,12,2);
  if(part===1){ PX(g,'#ffffff',6,5,4,2); PX(g,w28Ink,5,8,1,2); PX(g,w28Ink,10,8,1,2); } else { PX(g,'#ffffff',6,6,4,4); } };

/* ---------- the theme ---------- */
const w28Rub=(a,b,c)=>({kind:'pinRubber',cols:[a,b,c]});
THEMES.pinball={ music:'pinball', air:'hum',
  /* 28-1: the space table: a midnight-blue playfield, planets on the backglass, the starfield overhead */
  sky:['#070a26','#1a1a5a','#4a2a7a'], skyMid:0.55, stars:1, shoot:1, neb:['#4a2aa0','#2a6ad0'], nebI:0.6, glowCol:0xa0a0ff, sunGlow:0.2, cloud:0,
  fog:0x2a2060, fogNear:22, fogFar:150,
  hemiSky:0xc8d0ff, hemiGround:0x4a3a8a, hemiI:0.62, sunI:0.62, sunCol:0xf0f0ff, sunDir:[-0.4,0.8,0.5],
  top:'#2a40b0', topS:['#3048c0','#2438a0','#2c44b8','#3a54d0'], dirt:'#1a1a44', dirtS:['#161640','#20204e','#1a1a48'], cap:'#c8d0e0', capL:'#ffffff', capD:'#6a7290', lip:false,
  brick:['#ff3b7b','#a81a4a','#ff9ab8'], hard:['#c8d0e0','#ffffff','#6a7290'], pipe:['#ff3b7b','#ff9ab8','#a81a4a','#5a0a28'],
  semi:'pinRail', plat:['#ffd23e','#c98a00'], dust:'#c8d0ff', back:-5,
  cart:['#c8d0e0','#ff3b7b','#2a2a4a'], rail:['#e8eef8','#4a4a6a'], door:['#c8d0e0','#2a40b0','#ffd23e'], rope:['#c8d0e0','#8890a8','#ffd23e'],
  bumper:['#ff3b7b','#ffffff','#ffd23e'], laser:'#ff3b7b', crack:['#ffcc33','#fff0a0','#b07a10'], scale:['#c8d0e0','#6a7290'],
  liquid:{kind:'drain',a:'#0a0820',b:'#5a4aff',op:1,glint:'#9ad0ff',flow:0.5}, pool:{kind:'water',a:'#3ab0ff',b:'#e0fbff',op:0.6},
  bounce:w28Rub('#ff3b7b','#ffb0c8','#a81a4a'), bounceCol:'#ffffff', kiteCols:['#ff3b7b','#ffd23e','#3fe0ff','#7dff6a','#b56cff'], rollerCol:'#c8d0e0',
  bloom:1.0, hi:0.26, rays:0, sat:1.12, con:1.05, vig:0.5, dof:0.45, grade:{shadow:[0.94,0.94,1.1],high:[1.04,1.0,1.02]},
  skins:{blob:w28mToken, roller:w28mRoller},
  field:'#2a40b0', fieldL:'#3a54d0', cab:'#1a1a44', neon:['#ff3b7b','#3fe0ff','#ffd23e'], art:'space', words:['BONUS','2X','TILT'],
  looks:[null,
    /* 28-2: the jungle table: an emerald playfield, orange rubbers, a parrot on the backglass */
    {sky:['#06140e','#0e3a2a','#2a5a3a'],neb:['#1a6a3a','#3a8a2a'],fog:0x1a3a2a,hemiSky:0xd0ffd8,hemiGround:0x2a5a3a,sunCol:0xfff4d0,
      top:'#1a8a4a',topS:['#20985a','#167a40','#1c904e','#28a860'],dirt:'#14301e',dirtS:['#102a1a','#1a3a24','#143020'],
      bumper:['#ff8a2e','#ffffff','#7dff6a'],bounce:w28Rub('#ff8a2e','#ffd0a0','#a84a10'),plat:['#ff8a2e','#a84a10'],brick:['#ff8a2e','#a84a10','#ffc890'],pipe:['#ff8a2e','#ffc890','#a84a10','#4a2008'],
      field:'#1a8a4a',fieldL:'#28a860',cab:'#14301e',neon:['#7dff6a','#ff8a2e','#ffd23e'],art:'jungle',words:['RAMP','SKILL','LOCK'],air:'birds',
      grade:{shadow:[0.94,1.02,0.98],high:[1.05,1.02,0.94]}},
    /* 28-3: the haunted table: a violet playfield, green ghost-light, the moon on the backglass */
    {sky:['#08041a','#2a0e4a','#4a1a5a'],neb:['#6a1a8a','#1a8a5a'],nebI:0.7,fog:0x2a1440,fogNear:16,fogFar:120,hemiSky:0xd0b0ff,hemiGround:0x3a1a5a,hemiI:0.5,sunI:0.5,sunCol:0xd8ffd0,
      top:'#5a20a0',topS:['#6428b0','#4c1890','#5a22a8','#6e30c0'],dirt:'#1a0a2e',dirtS:['#160828','#200e36','#1a0a30'],
      bumper:['#7dff6a','#ffffff','#b56cff'],bounce:w28Rub('#7dff6a','#d8ffc8','#2a8a2a'),plat:['#7dff6a','#2a8a2a'],brick:['#b56cff','#6a2aa0','#e0c0ff'],pipe:['#7dff6a','#d8ffc8','#2a8a2a','#0a3a0a'],
      field:'#5a20a0',fieldL:'#6e30c0',cab:'#1a0a2e',neon:['#7dff6a','#b56cff','#dcd0ff'],art:'haunted',words:['BOO','MULTI','BALL'],air:'wind',haunt:true,
      vig:0.6,grade:{shadow:[0.96,0.92,1.14],high:[1.0,1.06,1.0]}},
    /* 28-4: the ocean table: a turquoise playfield, coral rubbers, a fish on the backglass, bubbles in the air */
    {sky:['#020c26','#0a2a5a','#1a5a8a'],neb:['#1a4aa0','#1aa0a0'],fog:0x0a2a4a,hemiSky:0xc0f0ff,hemiGround:0x1a4a6a,sunCol:0xe0fcff,
      top:'#0a9aa8',topS:['#10a8b8','#088a98','#0c9cac','#18b4c4'],dirt:'#082a3a',dirtS:['#06243a','#0c3044','#082838'],
      bumper:['#ff8a7a','#ffffff','#3fe0ff'],bounce:w28Rub('#ff8a7a','#ffd8d0','#b04a3a'),plat:['#ff8a7a','#b04a3a'],brick:['#ff8a7a','#b04a3a','#ffd0c8'],pipe:['#3fe0ff','#c0f8ff','#1a8aa8','#0a3a4a'],
      field:'#0a9aa8',fieldL:'#18b4c4',cab:'#082a3a',neon:['#3fe0ff','#ff8a7a','#ffffff'],art:'ocean',words:['SURF','WAVE','2X'],air:'bubbles',sea:true,
      grade:{shadow:[0.92,0.98,1.1],high:[1.02,1.04,1.02]}},
    /* 28-5: the jackpot table: a ruby playfield, gold everywhere, the jackpot star on the backglass and confetti */
    {sky:['#1a0410','#4a0a2a','#8a2a3a'],neb:['#a02a4a','#c08a2a'],fog:0x4a1428,hemiSky:0xffe0c8,hemiGround:0x6a2a2a,hemiI:0.66,sunI:0.66,sunCol:0xfff0c8,
      top:'#b01a3a',topS:['#c02242','#9a1432','#b81c3e','#d02a4a'],dirt:'#2a0812',dirtS:['#24060e','#320a16','#2a0812'],cap:'#ffd23e',capL:'#fff4a0',capD:'#a87a10',
      hard:['#ffd23e','#fff4a0','#a87a10'],bumper:['#ffd23e','#ffffff','#ff3b7b'],bounce:w28Rub('#ffd23e','#fff4a0','#a87a10'),plat:['#ffd23e','#a87a10'],brick:['#ffd23e','#a87a10','#fff4a0'],pipe:['#ffd23e','#fff4a0','#a87a10','#4a3008'],
      field:'#b01a3a',fieldL:'#d02a4a',cab:'#2a0812',neon:['#ffd23e','#ff3b7b','#ffffff'],art:'jackpot',words:['JACKPOT','BONUS','EXTRA'],air:'crowd',gold:true,
      grade:{shadow:[1.0,0.94,1.0],high:[1.08,1.02,0.92]}}],

  /* The far view. Behind the lane the playfield runs on back, set with lamp inserts and chrome lane guides; wireform
     ramps loop over it, giant pop bumpers and flippers stand on it, and at its far end rises the backbox with its
     neon words, the backglass picture and the score reels. Beyond the table, the arcade: a row of other machines,
     their screens lit, under a ceiling painted with stars. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, f=TH.field, fl=TH.fieldL, cab=TH.cab, neon=TH.neon;
    /* the playfield behind the lane, its lamp inserts and lane guides */
    for(let x=-80;x<W+80;x+=8){ far.push([x,-8,-12.2,8.05,9.75,6.4,(x/8)%2?f:shade(f,0.94)],[x,-8,-46,8.05,9.8,33.9,shade(f,0.9)]);
      far.push([x,1.75,-12.4,8.05,0.18,0.25,w28Chrome]);
      for(let k=0;k<2;k++){ const ix=x+R()*7, iz=-13-R()*26, c=pick(R,neon); w28Insert(gf,ix,1.77,iz,mixc(c,f,0.45),R()<0.5,0.22); } }
    for(let x=-60;x<W+60;x+=10+R()*8){ const z=-14-R()*10; far.push([x,1.75,z,0.25,0.5,4,w28Chrome],[x+2.2,1.75,z,0.25,0.5,4,w28Chrome]); gf.push([x+0.9,1.78,z+1.5,0.6,0.05,0.6,pick(R,neon)]); }
    /* wireform ramps, pop bumpers and flippers out on the table */
    for(let x=-40+R()*20;x<W+40;x+=30+R()*30) w28Wireform(far,x,14+R()*10,2.2,3+R()*3,-16-R()*8);
    for(let x=-30+R()*20;x<W+40;x+=40+R()*30){ const z=-22-R()*6, c=pick(R,w28Jewel); w28BigPop(S,x,1.75,z,1.6,c); w28BigPop(S,x+4.5,1.75,z-1.5,1.6,pick(R,w28Jewel)); w28BigPop(S,x+2.2,1.75,z-5,1.6,c); }
    for(let x=-20+R()*30;x<W+40;x+=55+R()*35){ const z=-30-R()*4, c=pick(R,neon); w28BigFlipper(far,x,2.4,z,6,1,c); w28BigFlipper(far,x+15,2.4,z,6,-1,c); }
    /* the backboxes: tall cabinets with chrome trim, each with its neon word, its backglass and its score reels */
    const bz=-64;
    for(let x=-90+R()*20;x<W+90;x+=58+R()*16){ far.push([x,1.75,bz,36,17,4,cab],[x-0.3,18.75,bz-0.4,36.6,0.8,4.8,w28Chrome],[x,1.75,bz+4,36,0.8,0.6,w28Chrome],[x-0.3,1.75,bz-0.2,0.6,17,4.4,w28Chrome],[x+35.7,1.75,bz-0.2,0.6,17,4.4,w28Chrome]);
      far.push([x+2,5,bz+4,32,12,0.1,'#06040e']);
      const a=w28Art[TH.art]||w28Art.space; w28Sprite(gf,a.rows,x+3.5,6,bz+4.1,0.7,a.pal);
      w28Score(S,x+17,13.5,bz+4.1,0.4,R);
      const w=pick(R,TH.words); w28Text(gf,w,x+17,7,bz+4.1,0.6,pick(R,neon));
      for(let i=0;i<11;i++) gf.push([x+2.5+i*3,17.4,bz+4.1,1,0.5,0.1,neon[i%neon.length]]); }
    /* neon tubes along the ceiling's rim */
    for(let x=-90;x<W+90;x+=18) gf.push([x,34,bz-30,12,0.3,0.3,pick(R,neon)]);
    /* chase lights along the back rail: one lamp runs along each string */
    for(let x=4;x<W;x+=24+R()*16){ const n=8, c=pick(R,neon), z=-12.6, base=[]; for(let i=0;i<n;i++) base.push([i*0.9*8,0,0,0.5*8,0.25*8,0.4*8,shade(c,0.45)]);
      const m0=new T.Mesh(geo('w28Chase'+c,()=>base),MAT.vox); m0.scale.setScalar(S8); m0.position.set(x,2.05,z); world.add(m0);
      const m=new T.Mesh(geo('w28ChaseL'+c,()=>[[0,0,0,0.5*8,0.25*8,0.42*8,c]]),MAT.glow); m.scale.setScalar(S8); world.add(m); const ph=R()*9;
      critters.push({tick(dt,time){ const i=Math.floor(time*9+ph)%n; m.position.set(x+i*0.9,2.05,z-0.01); }}); }
    if(TH.haunt) S.addWeather('spore',{n:50,cols:['#c8ff6a','#b56cff'],glow:1,op:0.8});
    else if(TH.sea) S.addWeather('bubble',{n:50});
    else if(TH.gold) S.addWeather('confetti',{n:70,cols:['#ffd23e','#ff3b7b','#ffffff','#3fe0ff']});
    else S.addWeather('star',{n:40,cols:['#ffffff','#ffd23e','#9fd8ff'],glow:1});
    for(let x=10;x<W;x+=22+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,1.5+R()*1.5,10,pick(R,neon),-0.2);
  },
  /* On the playfield beside the lane: chrome posts with rubber rings, banks of drop targets, pop bumpers with glowing
     caps, slingshots, rollover lanes, spinners that turn, and lamp inserts in the floor; along the front lip, little
     inserts and screws. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, c=mixc(pick(R,TH.neon||w28Jewel),TH.field||'#2a40b0',0.4);
    if(r<0.06&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(2.6,4); put(S.near,w28dPop(pick(R,w28Jewel)),x,y,z); put(S.glow,w28dPopGlow(),x,y,z); }
    else if(r<0.11&&D.free(2)&&D.open) put(S.near,w28dBank(R),D.x*8+4,y,D.zb(2.4,3.6));
    else if(r<0.14&&D.free(2)&&D.open) put(S.near,w28dSling(pick(R,w28Jewel),R()<0.5?1:-1),D.jx(),y,D.zb(2.6,3.8));
    else if(r<0.17&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(2,3.2); put(S.near,w28dSpinFrame(),x,y,z);
      const m=new T.Mesh(geo('w28SpinF'+c,()=>w28dSpinFlag(c)),MAT.shiny); m.scale.setScalar(S8); m.position.set(x/8,(y+6)/8,z/8); world.add(m); const ph=R()*9, sp=2+R()*6;
      critters.push({tick(dt,time){ m.rotation.x=time*sp+ph; }}); }
    else if(r<0.2&&D.open){ const x=D.jx(), z=D.zb(1.6,2.6); put(S.near,w28dLanes(),x,y,z); w28Insert(S.glow,x,y+0.15,z+1,c,1); }
    else if(r<0.32) put(S.near,w28dPost(pick(R,w28Jewel)),D.jx(),y,D.zb(1.4,3.6));
    else if(r<0.5) w28Insert(S.glow,D.jx(),y+0.13,D.zb(1.6,4),mixc(c,'#ffffff',0.15),R()<0.5);
    const f=R();
    if(f<0.22) w28Insert(S.glow,D.jx(),y+0.13,D.zf(),c,R()<0.5);
    else if(f<0.3) S.near.push([D.jx()-0.4,y,D.zf()-0.4,0.8,0.3,0.8,w28Chrome]);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w28Vault(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 28-1: Plunger Lane. The space table, and the first ball in play: a field of bumpers over the drain to bounce from one
   to the next, a Steelie on the playfield, Pop-ups in their slots, a cage of drop targets to pound through, the
   plunger that shoots the hero up onto the top lane, a rope out over the drain, and a pipe down to the bonus vault. */
function w28l1(){
  const B=LevelBuilder(262,'pinball');
  B.room(0,227).room(232,261,0,15,true);
  B.ground(0,30).ground(48,140).ground(154,159,6).ground(175,227);
  B.coins(5,3,3).row(9,5,'?M?').enemy('blob',17);
  /* the bumper field over the drain; the first drop over the second bumper */
  B.sign(21,'Bumpers! Land on one to bounce. Hold {jump} to bounce higher.');
  B.bumper(33,3).bumper(37,4).bumper(41,3).bumper(45,4).drop(37,8).coins(33,6,1).coins(41,6,1).coins(45,7,1);
  /* the first Steelie, rolling to and fro over the open playfield */
  B.sign(51,'A Steelie! Too hard to stomp. Jump over it.').enemy('pinSteelie',64).row(58,5,'B?B');
  B.sign(70,'Pop-ups! Stomp them when they stand up.').enemy('pinTarget',76).enemy('pinTarget',81);
  /* the cage of drop targets: pound through the top for the second drop; the thunderplum above it */
  B.sign(83,'Drop targets! Pound them from above: {down} in the air.');
  B.fill(85,2,85,3,HARD).fill(87,2,93,6,HARD).clear(88,2,92,5).cracked(89,6,91,6).drop(90,2).coins(88,2,2).coins(91,2,2).row(90,10,'T');
  /* for Tumble, or a storm bolt: a bank of targets with coins behind it */
  B.fill(97,2,101,5,HARD).clear(98,2,100,4).cracked(97,2,97,4).coinBox(98,2,100,4);
  B.checkpoint(106).row(109,5,'?M?');
  /* the plunger, and the top lane over the wall; underneath it, a hidden life */
  B.sign(114,'The plunger! Step in and hold on tight.').pod(119,2,6,24);
  B.fill(122,2,124,11,HARD).fill(122,10,136,11,HARD).coins(126,12,8).coinBox(128,3,134,3).row(131,6,'I');
  /* a rope out over the drain to a post, then bumpers on to the far side; for Pip, coins far out above */
  B.vine(143,15,6).coins(146,14,8);
  B.bumper(163,4).bumper(167,5).bumper(171,4).coins(167,9,1);
  B.enemy('pinSteelie',188).enemy('blob',184);
  /* for Pogo: a rail too high to jump to */
  B.row(180,9,'==').coins(180,10,2);
  /* for Blorp: a chrome post on a block */
  B.row(192,5,'?H?').fill(193,6,193,13,HARD).coinCol(193,14,2);
  B.warp(197,2,'in').warp(201,3,'out',true);
  /* for Rocko: coins over a pair of spikes */
  B.spikes(204,205).coins(204,3,2);
  B.goal(208);
  /* the bonus vault: a bumper up to a wireform rail and the third drop */
  w28Vault(B,232,261,16);
  B.warp(234,2,'in',true).coinBox(238,3,240,5).bumper(244,3).row(246,10,'====').drop(248,11).coins(246,11,1).coins(249,11,1).row(252,5,'?L?').warp(256,2,'out');
  return B.L;
}
/* 28-2: Jungle Ramps. The jungle table is all ramps and kickers: flippers that kick whoever lands on them, boost
   pads up a ramp and a long leap over the drain, the first Magnet, a cart in a wireform loop, swinging ledges, a
   chain of kickers across the widest drain, and a cellar under the target lane to pound into. */
function w28l2(){
  const B=LevelBuilder(250,'pinball');
  B.ground(0,34).ground(38,50).ground(62,80).ground(111,124).ground(151,168).ground(189,249);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',15);
  /* the first flipper: it kicks you up onto the rail over the wall */
  B.sign(17,'A flipper! Land on it and it kicks you on.').enemy('pinFlipper',21,2,{dir:1});
  B.fill(27,2,28,5,HARD).row(25,10,'=====').coins(25,11,5);
  /* a ramp of boost pads and a long leap over the drain; the first drop over the middle of it */
  B.sign(39,'A ramp! Run up the pads and jump at the end.').boost(44,50,1).drop(56,7).arc(52,6,8);
  B.sign(64,'A Magnet! It tugs you toward it. Stomp it.').enemy('pinMagnet',72,6).enemy('blob',76);
  /* the wireform: a cart loops up and over the drain */
  B.cart(81,2,3,[[6,0],[6,4],[6,0],[6,-4],[3,0]],4.5).coins(88,6,3).coins(94,10,6).coins(104,6,2);
  B.checkpoint(114).row(117,5,'?M?');
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(120,6,'HHHH').coins(120,7,2).enemy('spikit',122,7);
  /* swinging ledges over the drain; for Pip, coins far up between them */
  B.plat(130,4,3,'s',6,1.2).plat(141,4,3,'s',6,1.2,1.4).coins(133,13,10);
  B.enemy('pinMagnet',158,7).enemy('pinSteelie',163);
  /* for Pogo: a rail too high to jump to */
  B.row(154,9,'==').coins(154,10,2);
  /* the kickers: a chain of launch pods across the widest drain */
  B.sign(166,'Kickers! Jump in.').pod(172,3,40,22).pod(180,7,45,20).coins(175,9,3).coins(183,12,3);
  /* a second flipper by the wall, kicking up to the rail and the second drop */
  B.enemy('pinFlipper',191,2,{dir:1}).row(196,8,'====').drop(198,9).coins(196,9,1).coins(199,9,1);
  /* the target lane, with a cellar under it: a hatch of drop targets to pound through, the third drop below, and a
     hole at the far end to climb out by */
  B.stairs(201,4).ground(205,219,6).clear(208,2,217,4).cracked(209,5,210,5).coinBox(208,2,210,3).drop(215,2).clear(216,5,217,5).fill(218,2,218,3,HARD);
  B.enemy('pinTarget',212,6).stairs(220,4,-1);
  /* for Tumble: a low tunnel through a bank of targets, coins inside */
  B.fill(226,3,231,4,HARD).coins(226,2,6);
  B.goal(234);
  return B.L;
}
/* 28-3: Multiball Manor. The haunted table lets the steel balls loose: hatches at the tops of the lanes send them
   rolling down the steps at you, to be hopped on or jumped. Under the top rail the Tilt-bobs swing, and a kicker
   shoots the bold up onto the rail itself; up the tiers of the multiball lane against the flow of balls, over the
   drain, and through a door into the crypt. */
function w28l3(){
  const B=LevelBuilder(262,'pinball');
  B.room(0,227).room(232,261,0,15,true);
  B.ground(0,108).ground(109,120,5).ground(121,132,8).ground(133,146,11).ground(157,227);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14);
  /* the first hatch, at the top of a flight of steps */
  B.sign(17,'Multiball! Hop on the balls, or jump them.');
  B.stairs(24,6).fill(30,2,41,7,HARD).chute(41,8,3.2,-1).coins(32,9,6);
  /* the Tilt-bobs under the top rail; a kicker up to the rail itself, and the second drop along it */
  B.sign(52,'Tilt-bobs! Wait for the swing, then run under.');
  B.fill(60,12,86,12,HARD).enemy('pinTilt',67,11.5,{len:8.5,amp:1,sp:1.6}).enemy('pinTilt',79,11.5,{len:8.5,amp:1,sp:1.6,phase:1.8});
  B.pod(57,6,12,22).coins(57,9,1).coins(62,13,4).drop(76,13).coins(80,13,4);
  B.checkpoint(92).row(95,5,'?M?');
  /* for Tumble: a bank of targets with coins behind it */
  B.fill(101,2,105,4,HARD).clear(102,2,104,3).cracked(101,2,101,3).coinBox(102,2,104,3);
  /* the multiball lane: three tiers, a hatch at the top of each, and the first drop over the lowest */
  B.chute(132,8,3.4,-1).chute(146,11,3.4,-1,1.7).drop(115,8).coins(112,7,2).coins(117,7,2);
  /* for Pogo: a rail too high to jump to */
  B.row(125,14,'==').coins(125,15,2);
  /* over the drain from the top tier; for Pip, coins far out */
  B.arc(148,12,8).coins(149,15,8);
  B.enemy('pinSteelie',166).enemy('pinMagnet',172,7).enemy('pinTarget',180);
  /* for Blorp: a chrome post on a block */
  B.row(184,5,'?H?').fill(185,6,185,13,HARD).coinCol(185,14,2);
  /* for Rocko: coins over a pair of spikes */
  B.spikes(189,190).coins(189,3,2);
  B.sign(193,'A door. What is behind it?').door(196,2,'a').door(201,2,'b',true);
  B.goal(208);
  /* the crypt: a Tilt-bob over the floor, a bumper up to the rail and the third drop, and a life */
  w28Vault(B,232,261,16);
  B.door(234,2,'a',true).coinBox(237,3,239,4).fill(232,12,261,12,HARD).enemy('pinTilt',243,11.5,{len:7.6,amp:0.9,sp:1.5});
  B.bumper(249,3).row(251,8,'===').drop(252,9).row(254,5,'?L?').door(258,2,'b');
  return B.L;
}
/* 28-4: Bumper Reef. The ocean table, all bumpers: a stack of them to pinball up and over a wall, narrow ledges over
   the drain with a bumper on the far edge of each to jump clear of, a pool to swim across, a rope out over the drain
   with a bumper to catch you between it and the next, and a pipe down to the bumper chimney. */
function w28l4(){
  const B=LevelBuilder(262,'pinball');
  B.room(0,227).room(232,261,0,15,true);
  B.ground(0,45).ground(72,140).ground(152,156,5).ground(172,227);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14);
  /* bumpers and ledges by turns, up and over the wall; the first drop over the top ledge */
  B.sign(17,'Bounce up the bumpers and over the wall!');
  B.bumper(22,3).row(25,6,'HH').bumper(28,6).row(31,9,'HH').fill(34,2,35,11,HARD).drop(31,13).coins(25,8,2).coins(28,10,1);
  B.enemy('pinMagnet',40,7).enemy('pinTarget',42);
  /* narrow ledges over the drain, each with a bumper on its far edge: jump clear of them */
  B.sign(43,'Jump clear of the bumpers!');
  B.row(48,4,'HH').bumper(50,5).row(55,5,'HH').bumper(57,6).row(62,4,'HH').bumper(64,5).row(68,5,'HH').bumper(70,6).coins(52,9,2).coins(59,10,2).coins(66,9,2);
  B.checkpoint(78).row(82,5,'?M?').enemy('pinSteelie',92);
  /* the pool: swim across; the second drop on the bottom, under a Puffer; for Splosh, coins in the deep corner */
  B.fill(97,2,97,3,HARD).fill(99,2,99,6,HARD).fill(119,2,119,6,HARD).water(100,2,118,6).enemy('puffer',109,4,{rx:5}).drop(110,2).coins(101,2,2).coins(116,2,2);
  /* for Tumble: a bank of targets with coins behind it */
  B.fill(125,2,129,4,HARD).clear(126,2,128,3).cracked(125,2,125,3).coinBox(126,2,128,3);
  /* a rope over the drain to a post, then off the post onto a bumper that throws you up to the next rope; for Pip,
     coins far out above */
  B.sign(133,'Rope, bumper, rope!');
  B.vine(145,9,6).bumper(159,3).vine(164,12,6,0.9,1.7,1.2).coins(148,14,16);
  B.enemy('pinMagnet',180,7).enemy('blob',184);
  /* for Pogo: a rail too high to jump to */
  B.row(176,9,'==').coins(176,10,2);
  /* for Blorp: a chrome post on a block */
  B.row(188,5,'?H?').fill(189,6,189,13,HARD).coinCol(189,14,2);
  B.warp(194,2,'in').enemy('pinTarget',199).warp(201,3,'out',true);
  /* for Rocko: coins over a pair of spikes */
  B.spikes(204,205).coins(204,3,2);
  B.goal(208);
  /* the bumper chimney: walls to the top, bumpers and ledges up it by turns, and the third drop at the top */
  w28Vault(B,232,261,16);
  B.warp(234,2,'in',true).fill(239,6,239,15,HARD).fill(247,6,247,15,HARD).bumper(241,3).row(244,6,'HH').bumper(241,7).row(244,10,'HH').drop(242,14).coins(244,7,2).coins(244,11,2);
  B.row(250,5,'?L?').coins(250,3,3).warp(256,2,'out');
  return B.L;
}
/* 28-5: Jackpot! The gold table, and everything the palace has taught: a button that lights the jackpot bridge over
   the drain, a Steelie and a Magnet, the thunderplum and a vault of drop targets to bolt open, a flipper to kick you
   over the drain, a field of bumpers under a Tilt-bob, the ramp up to the top rail, and last the jackpot run: two
   buttons on islands in the drain, two bridges, and a Magnet tugging overhead. */
function w28l5(){
  const B=LevelBuilder(250,'pinball');
  B.ground(0,30).ground(45,104).ground(119,124).ground(146,170).ground(180,183,3).ground(193,249);
  B.coins(5,3,3).row(8,5,'?M?').enemy('blob',14);
  /* the first jackpot bridge, lit by a button; the first drop over it */
  B.sign(16,'Jackpot! Press the button and the bridge lights up. Run!').button(21,2,5).row(31,2,'UUUUUUUUUUUUUU').drop(38,5).coins(33,4,3).coins(41,4,3);
  B.enemy('pinSteelie',56).enemy('pinMagnet',62,7);
  /* the thunderplum, and a vault of drop targets: bolt the door open for the third drop */
  B.sign(65,'A vault of targets! Bolt the door open with the thunderplum.').row(67,5,'?T?');
  B.fill(76,2,82,5,HARD).clear(77,2,81,4).cracked(76,2,76,4).drop(80,2,'storm').coinBox(77,3,79,4);
  B.enemy('pinTarget',88).enemy('blob',92);
  B.checkpoint(96).row(99,5,'?M?');
  /* a flipper at the edge of the drain kicks you over it in one; two little posts out in the drain are the long way */
  B.sign(101,'Land on the flipper!').enemy('pinFlipper',103,2,{dir:1}).coins(110,9,5).row(109,4,'HH').row(114,5,'HH');
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(119,6,'HHH').coins(119,7,2).enemy('spikit',121,7);
  /* a field of bumpers over the drain, a Tilt-bob swinging over it; for Pip, coins far out */
  B.bumper(128,3).bumper(132,4).bumper(136,3).bumper(140,4).coins(132,7,1).coins(140,7,1).enemy('pinTilt',134,14,{len:5.5,amp:0.9,sp:1.4}).coins(126,13,16);
  /* the ramp up to the top rail and the second drop */
  B.sign(147,'Ramp!').boost(150,156,1).row(157,4,'HH').row(160,7,'=====').drop(162,8).coins(160,8,1).coins(164,8,1);
  /* the jackpot run: two buttons, two bridges, a Magnet over the first */
  B.sign(163,'The jackpot run! Press, run, press!').button(167,2,4).row(171,2,'UUUUUUUUU').button(181,3,4).row(184,2,'UUUUUUUUU');
  B.enemy('pinMagnet',175,9,{pull:12}).coins(172,4,7).coins(185,4,7);
  B.row(198,5,'?L?').enemy('pinSteelie',206);
  /* for Pogo: a rail too high to jump to */
  B.row(210,9,'==').coins(210,10,2);
  /* for Blorp: a chrome post on a block */
  B.row(214,5,'?H?').fill(215,6,215,13,HARD).coinCol(215,14,2);
  /* for Rocko: coins over a pair of spikes */
  B.spikes(220,221).coins(220,3,2);
  B.goal(228);
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:28,name:'Pinball Palace',theme:'pinball',levels:[w28l1,w28l2,w28l3,w28l4,w28l5],
  map:{
    /* a playfield in a chequer of jewel colours, the low ground the deep blue of the space table */
    ground:(h,p,x,z)=>{ const c=['#2a40b0','#5a20a0','#1a8a4a','#0a9aa8','#b01a3a'][((x>>1)+(z>>1)*3)%5]; return [h<=1?['#2a40b0','#2438a0']:[c,shade(c,0.9)],['#1a1a44','#161640']]; },
    pond:['#9a8aff','#4a3ac8','#1a1060'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(1.2)){ M.put(M.land,w28dPop(w28Jewel[(c.r2*6)|0]),c.x,c.y,c.z,0.9); M.put(M.glow,w28dPopGlow(),c.x,c.y,c.z,0.9); }
      else if(r<0.2) M.put(M.land,w28dPost(w28Jewel[(c.r2*6)|0]),c.x,c.y,c.z,1);
      else if(r<0.26) M.put(M.land,w28dBank(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.32) M.put(M.land,w28dSling(w28Jewel[(c.r2*6)|0],c.r2<0.5?1:-1),c.x,c.y,c.z,0.6);
      else if(r<0.5){ const l=[]; w28Insert(l,0,0.2,0,w28Jewel[(c.r2*6)|0],c.r2<0.5); M.put(M.glow,l,c.x,c.y,c.z,1); } },
    /* the great pinball machine: its lamps blink by turns, and a ball runs round its playfield */
    landmark(M,x,y,z){ const k=1.1;
      M.put(M.land,w28mpMachine(),x,y,z,k);
      M.blink(M.part(w28mpLamps(),x,y,z,k,MAT.glow),0);
      M.part(w28mpLamps2(),x,y,z,k,MAT.glow);
      M.spin(M.part(w28mpBall(),x,y,z,k,MAT.shiny),'y',1.6);
      M.lamp(x,y+2.6,z-0.4,0xff7ab0,1.4,7,true); M.lamp(x,y+2,z+0.6,0x9fd8ff,1,6); }
  }});
