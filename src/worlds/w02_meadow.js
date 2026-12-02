/* ================= World 2: Gumdrop Meadow ================= */
/* Where it all began: rolling candy-green grassland under a big blue sky, hills that smile, gumdrop hills in every
   colour of the jar, lollipop trees, cloud ledges to hop up on and springshrooms to be thrown at the sky. The big
   gumdrops are bouncy now, and the small ones lie about in the grass; some of those are only napping. A slow brook
   runs along the bottom of the meadow. It is the first world after the tutorial, and gentle: blocks and stomps,
   bouncy gumdrops, cloud ledges and falling clouds, Shellby bowling, a brook with pipes and a secret cellar, then
   kites, gumball bumpers and the long staircase home. The light goes from a bright morning, through a noon of puffy
   cloud decks, a pink-and-gold afternoon and a sun shower, to a peach sunset. Its own creatures are the Gumdropper,
   a gumdrop that wakes up and hops, and the Lollyspin, a lollipop on legs that spins itself spiky now and then. */

/* ---------- the tune ---------- */
/* @song */
/* C major, a skipping march: the first game's meadow tune, its leaping square-wave lead now a fat detuned pulse with a
   bell an octave over it, a bouncing triangle bass, a music-box arpeggio and off-beat chord stabs. A middle section
   wanders off through D minor and E minor like a walk across the hills, and the tune comes home on C. */
SONGS.meadow=(()=>{
  const a='E5 . G5 E5 C5 . E5 G5  A5 - G5 . E5 - . .  C5 . E5 C5 A4 . C5 E5  G5 - E5 . C5 - . .  '+
          'F5 . A5 F5 C5 . F5 A5  C6 - A5 . F5 . A5 .  G5 . B5 G5 D5 . G5 B5  ';
  const end1='D6 - B5 G5 D5 G5 B5 D6  ', end2='C6 - G5 E5 C5 - . .  ';
  const b='F5 - E5 D5 A4 - D5 F5  G5 - - B5 D6 - B5 G5  E5 - D5 E5 G5 - B5 .  A5 - - G5 E5 - C5 .  '+
          'F5 . A5 . C6 - A5 F5  G5 . B5 . D6 - B5 G5  E5 G5 C6 - - B5 A5 G5  F5 - E5 - D5 - G4 .  ';
  const lead=a+end1+b+a+end2;
  const ch='C C Am Am F F G G  Dm G Em Am F G C G7  C C Am Am F F G C';
  const bar='k h s h k h s h ', bar2='k h s h k k s p ', fill='k . s s k s s s ';
  const eight=last=>bar+bar2+bar+bar2+bar+bar2+bar+(last?fill:bar2);
  return song({key:'C major',bpm:150,spb:2,bpb:4,ec:0.5,fb:0.25},
    [{w:'square',v:0.06,det:8,g:0.8,a:0.006,s:0.5,lp:[5,2],r:0.25,pan:-0.1},lead],
    [{w:'sine',v:0.05,h:4,g:0.5,e:1,r:0.4,pan:0.25},lead.replace(/([A-G][#b]?)(\d)/g,(m,n,o)=>n+(+o+1))],
    [{w:'triangle',v:0.26,g:0.7},musArp(ch,8,'1 . 5 . 8 . 5 3','C2')],
    [{w:'sine',v:0.045,h:3,g:0.5,e:1,r:0.5,pan:0.4},musArp(ch,8,'1 3 5 8 5 3 5 3','C5')],
    [{w:'square',v:0.022,det:10,g:0.4,lp:[3,1.5],r:0.3,pan:-0.3},musChord(ch,8,'. x . x . x . x','E4')],
    [{dr:1,v:0.8},eight(0)+eight(1)+eight(1)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w02Candy=['#ff6fae','#ffa23a','#5fe0d0','#b58cff','#ffe14d','#ff4f6b','#7ad0ff'];
const w02Swirl=[['#ff4f6b','#ffffff'],['#ffb02e','#fff3a0'],['#b58cff','#ffffff'],['#5fe0d0','#ff8fc7'],['#ff6fae','#ffe14d']];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a gumdrop: a sugared dome, wide at the foot and round on top, `r` across from the middle and `h` tall */
function w02Dome(c,r,h){ const l=shade(c,1.2), d=shade(c,0.84), b=[], n=5, lay=[]; let y=0;
  for(let k=0;k<n;k++){ const u=k/(n-1), w=r*(1-0.5*u*u), hh=h/n*(k===n-1?0.8:1.05); b.push([-w,y,-w,2*w,hh,2*w,k===0?d:k===n-1?l:c]); lay.push([y,hh,w]); y+=hh; }
  b.push([-r*0.28,y,-r*0.28,r*0.56,h*0.07,r*0.56,l]);
  /* sugar on the skin, front and sides, each speck on the face of its own layer */
  [[-0.55,0,0.5],[0.35,1,0.3],[-0.15,2,0.6],[0.6,0,0.2],[0.05,1,0.8],[-0.4,3,0.3],[0.3,3,0.6]].forEach((q,i)=>{ const L=lay[q[1]], yy=L[0]+L[1]*q[2]-0.2, w=L[2];
    b.push([q[0]*w-0.25,yy,w-0.1,0.5,0.4,0.2,'#ffffff']); if(i%2) b.push([w-0.1,yy,q[0]*w-0.25,0.2,0.4,0.5,'#ffffff']); else b.push([-w-0.1,yy,q[0]*w-0.25,0.2,0.4,0.5,'#ffffff']); });
  return b; }
/* a small gumdrop lying in the grass, now and then with a sleepy face */
function w02dGum(c,face){ const b=w02Dome(c,2.1,3.4); if(face) b.push([-1.3,1.4,1.95,0.8,0.25,0.15,INK],[0.5,1.4,1.95,0.8,0.25,0.15,INK]); return b; }
/* a lollipop tree: a striped trunk and a round candy swirl for a crown; the crown is round, built of three slabs */
function w02dLolliTree(R){ const s=pick(R,w02Swirl), c=s[0], c2=s[1], h=13+R()*5, r=6+R()*1.5, b=[];
  b.push([-0.8,0,-0.8,1.6,h,1.6,'#fff8ee']);
  for(let y=1.5;y<h-1;y+=3) b.push([-0.85,y,-0.85,1.7,1,1.7,'#ff8fc7']);
  b.push([-r,h,-1.4,2*r,2*r*0.62,2.8,c],[-r*0.78,h-r*0.2,-1.4,r*1.56,2*r*0.62+r*0.4,2.8,c],[-r*0.45,h-r*0.38,-1.4,r*0.9,2*r*0.62+r*0.76,2.8,c]);
  const cy=h+r*0.62;
  /* the swirl: a spiral of the second colour wound out from the middle, on both faces */
  for(let t=0.5;t<11.5;t+=0.8/(1.1*Math.max(1,r*0.08*t))){ const rr=r*0.08*t, a=t*1.1; for(const z of [1.4,-1.5]) b.push([Math.cos(a)*rr-0.5,cy+Math.sin(a)*rr-0.5,z,1,1,0.12,c2]); }
  b.push([-2.6,h-0.6,-1.2,5.2,0.8,2.4,'#ffe14d'],[-r*0.5,cy+r*0.3,1.45,r*0.3,r*0.3,0.1,shade(c,1.3)]);
  return b; }
/* a springshroom by the wayside: a white stalk with a bouncing spotted cap */
function w02dShroom(c){ return [[-0.9,0,-0.9,1.8,2.6,1.8,'#fff4e6'],[-0.4,0.6,0.85,0.3,0.5,0.1,INK],[0.3,0.6,0.85,0.3,0.5,0.1,INK],[-2.6,2.6,-2.6,5.2,1.4,5.2,c],[-1.8,4,-1.8,3.6,0.8,3.6,c],
  [-1.6,3.2,2.62,1,0.8,0.1,'#ffffff'],[0.8,3.6,2.62,0.9,0.7,0.1,'#ffffff'],[-0.4,4.8,-0.4,0.9,0.1,0.9,'#ffffff']]; }
/* the old signpost, a little Blorp painted on its board: this is where he first set out */
function w02dSign(){ const w='#c98a52',d='#9a6234'; return [[-0.6,0,-0.6,1.2,9,1.2,d],[-4.5,6,-0.5,9,4,0.8,w],[-4.7,9.8,-0.6,9.4,0.5,1,d],[-4.7,5.8,-0.6,9.4,0.4,1,d],[4.5,6.8,-0.4,1.4,2.4,0.6,w],[5.9,7.4,-0.4,0.6,1.2,0.6,w],
  [-3.2,6.8,0.32,3.2,2.4,0.1,'#3ccfb0'],[-2.6,7.6,0.43,1.6,1.2,0.08,'#ffffff'],[-2,7.9,0.52,0.7,0.7,0.06,INK],[0.6,7.6,0.32,2.6,0.4,0.1,'#ff6fae'],[0.6,8.4,0.32,1.8,0.4,0.1,'#ff6fae']]; }
/* far away, in whole tiles: a lollipop tree */
function w02fLolly(R){ const s=pick(R,w02Swirl), r=0.9+R()*0.5, h=1.6+R()*1.2; return [[-0.1,0,-0.1,0.2,h,0.2,'#fff8ee'],[-r,h,-0.2,2*r,1.4*r,0.4,s[0]],[-r*0.7,h-0.2*r,-0.2,1.4*r,1.8*r,0.4,s[0]],[-r*0.5,h+0.2*r,0.21,r,0.14,0.05,s[1]],[-r*0.5,h+1.06*r,0.21,r,0.14,0.05,s[1]],[-r*0.5,h+0.2*r,0.21,0.14,r,0.05,s[1]],[r*0.36,h+0.4*r,0.21,0.14,0.8*r,0.05,s[1]],[-0.12,h+0.5*r,0.21,0.24,0.24,0.05,s[1]],[-0.12,h+0.62*r,0.21,r*0.3,0.14,0.05,s[1]]]; }
/* a gumdrop hill on the far side of the brook, in tiles, sugared, sometimes smiling */
function w02GumHill(list,x,z,r,col,face){ const h=r*1.25; put(list,w02Dome(col,r,h),x,1.7,z);
  if(face){ const d=shade(col,0.55); list.push([x-r*0.3,1.7+h*0.42,z+r*0.92,r*0.1,r*0.17,0.1,d],[x+r*0.2,1.7+h*0.42,z+r*0.92,r*0.1,r*0.17,0.1,d],[x-r*0.15,1.7+h*0.3,z+r*0.92,r*0.3,r*0.06,0.1,d]); } }

/* ---------- the world's own creatures ---------- */
/* The Gumdropper: a gumdrop in the grass with its eyes shut. When the hero comes close it opens them and hops after him
   in little bounds. A stomp squashes it, awake or asleep. Head toward +z. */
function w02mGumdropper(c,awake){ const b=w02Dome(c,3.6,6.2);
  if(awake) b.push(...eye(-2.4,1.8,3.35,1.7,2,1,1.2,0.4,0.3),...eye(0.7,1.8,3.35,1.7,2,1,1.2,0.3,0.3),[-0.9,1,3.5,1.8,0.5,0.15,INK],[-2.8,4.1,3.0,1.6,0.4,0.2,shade(c,0.6)],[1.2,4.1,3.0,1.6,0.4,0.2,shade(c,0.6)]);
  else b.push([-2.4,2.4,3.35,1.7,0.35,0.15,INK],[0.7,2.4,3.35,1.7,0.35,0.15,INK],[-2.6,1.4,3.3,1,0.6,0.1,'#ffb3c7'],[1.6,1.4,3.3,1,0.6,0.1,'#ffb3c7']);
  return b; }
const w02GumCols=['#ff6fae','#ffa23a','#5fe0d0','#b58cff','#ff4f6b'];
defEnemy('meadowGumdrop',{w:0.9,h:0.8,stomp:true,solo:true,
  init(e,d){ e.st=0; e.wait=0; e.dir=-1; e.ci=Math.floor(d.x*7)%w02GumCols.length; },
  mesh(e){ const c=w02GumCols[e.ci], g=new T.Group(), u=g.userData; u.shut=vmesh('w02GumS'+c,()=>w02mGumdropper(c,false)); u.open=vmesh('w02GumO'+c,()=>w02mGumdropper(c,true)); u.open.visible=false; g.add(u.shut,u.open); return g; },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.vx=0; walk(e,dt); if(!p.dead&&Math.abs(p.x-e.x)<3.4&&Math.abs(p.y-e.y)<2.5){ e.st=1; e.wait=0.45; if(onScreen(e)){ soundAt(e.x); sfx.boing(); } } return; }
    if(e.onGround){ e.vx=0; e.wait-=dt; if(e.wait<=0){ e.dir=p.x<e.x?-1:1; e.vy=9.5; e.vx=e.dir*2.8; e.onGround=false; e.wait=0.65+Math.random()*0.3; } }
    const vx=e.vx; walk(e,dt); if(!e.onGround&&e.vx===-vx&&vx) e.vx=0; },
  anim(e,m,dt,time){ const u=m.userData; u.shut.visible=e.st===0; u.open.visible=e.st!==0;
    if(e.st===0){ const k=1+Math.sin(time*1.8+e.x)*0.03; m.scale.set(1/Math.sqrt(k),k,1/Math.sqrt(k)); m.rotation.y=0; return; }
    const k=e.onGround?1-Math.max(0,0.25-e.wait)*1.2:1+clamp(e.vy,-6,8)*0.03; m.scale.set(1/Math.sqrt(Math.max(0.5,k)),k,1/Math.sqrt(Math.max(0.5,k))); m.rotation.y=e.dir*0.5; }});

/* The Lollyspin: a lollipop on two little legs that minds its step along a ledge. Every few seconds it shivers and
   then spins its candy head so fast that nobody can stomp it; when it slows down again, it can be. Head toward +z. */
function w02mLollyBody(){ const k='#ffffff', s='#5a3a8a'; return [[-0.5,0,-0.5,1,6.8,1,k],[-0.52,1.5,-0.52,1.04,0.8,1.04,'#ff8fc7'],[-0.52,3.8,-0.52,1.04,0.8,1.04,'#ff8fc7'],
  [-2.4,0,-1.2,1.8,1.1,2.6,s],[0.6,0,-1.2,1.8,1.1,2.6,s],[-2.2,1.1,-0.4,0.6,1.6,0.6,k],[1.6,1.1,-0.4,0.6,1.6,0.6,k],[-2.2,2.4,-0.4,4.4,0.6,0.6,k]]; }
function w02mLollyHead(c,c2){ const b=[[-3.4,-2.2,-0.9,6.8,4.4,1.8,c],[-2.2,-3.4,-0.9,4.4,6.8,1.8,c],[-2.9,-2.9,-0.88,5.8,5.8,1.76,c]];
  for(const z of [0.9,-1.0]) b.push([-3.4,-0.35,z,6.8,0.7,0.1,c2],[-0.35,-3.4,z,0.7,6.8,0.1,c2],[-2.2,1.6,z,1.6,0.6,0.1,c2],[0.6,-2.2,z,1.6,0.6,0.1,c2],[1.6,0.6,z,0.6,1.6,0.1,c2],[-2.2,-2.2,z,0.6,1.6,0.1,c2]);
  b.push(...eye(-2.2,-0.2,1,1.5,1.7,0.8,1,0.4,0.3),...eye(0.7,-0.2,1,1.5,1.7,0.8,1,0.3,0.3),[-0.8,-1.6,1.05,1.6,0.4,0.1,INK]);
  return b; }
defEnemy('meadowLolly',{w:0.8,h:1.1,stomp:true,flip:true,
  init(e,d){ e.vx=-1.1; e.t=d.phase||0; e.spin=false; e.warn=false; e.ci=Math.floor(d.x)%w02Swirl.length; },
  mesh(e){ const s=w02Swirl[e.ci], g=G1('w02LollyB',w02mLollyBody), u=g.userData; u.head=vmesh('w02LollyH'+s[0],()=>w02mLollyHead(s[0],s[1])); u.head.position.set(0,10.2*S8,0); g.add(u.head); return g; },
  spiky:e=>e.spin,
  tick(e,dt){ const u=e.t%3.8, was=e.spin; e.spin=u>2.7; e.warn=u>2.0&&u<=2.7; if(e.spin&&!was&&onScreen(e)){ soundAt(e.x); sfx.whirl(); }
    const s=e.vx<0?-1:1; e.vx=s*(e.spin?2.1:1.1);
    if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=(e.vx>0?1:-1)*0.45;
    u.head.rotation.z=e.spin?-time*24:e.warn?Math.sin(time*38)*0.3:Math.sin(time*2.2+e.x)*0.18;
    m.position.y+=Math.abs(Math.sin(time*(e.spin?16:8)+e.x))*0.04; }});

/* ---------- blocks ---------- */
/* the big gumdrops are bouncy: a sugared jelly with a smile, in whatever colour the level's look gives */
BOUNCE_LOOKS.meadowGum=function(g,part,c){ const R=rng(17);
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[1],0,0,2,16); PX(g,c[2],0,14,16,2); PX(g,c[2],14,0,2,16);
  for(let i=0;i<18;i++) PX(g,i%3?'#ffffff':c[1],1+((R()*14)|0),1+((R()*14)|0),1,1);
  if(part===0){ PX(g,c[1],5,5,6,6); PX(g,WHITE,6,6,2,2); return; }
  PX(g,INK,5,6,1,2); PX(g,INK,10,6,1,2); PX(g,INK,6,10,4,1); PX(g,INK,5,9); PX(g,INK,10,9); PX(g,'#ffb3c7',3,9,2,1); PX(g,'#ffb3c7',11,9,2,1); };

/* ---------- the theme ---------- */
const w02Gum=(a,b,c)=>({kind:'meadowGum',cols:[a,b,c]});
THEMES.meadow={ music:'meadow', air:'birds',
  sky:['#3fb2ff','#96e0ff','#ffeebd'], skyMid:0.52, glowCol:0xfff4c8, sunGlow:0.85, cloud:0.45, cloudShade:'#d4ecff', cloudY:0.68, spokes:0.3,
  fog:0xd6f0ff, fogNear:20, fogFar:160,
  hemiSky:0xffffff, hemiGround:0xc4d8a8, hemiI:0.64, sunI:0.7, sunCol:0xfff6e0, sunDir:[-0.45,0.76,0.5],
  top:'#62d456', topS:['#7be36f','#4cc04a','#8ff07f','#55c94f'], dirt:'#b9773f', dirtS:['#a5642f','#c98a52','#96582a'], cap:'#62d456', capL:'#8ff07f', capD:'#3a9e3d',
  brick:['#f08a3c','#b9571c','#ffb469'], hard:['#e2b278','#f7d6a6','#b07f48'], pipe:['#3ecf5e','#8df59f','#249a41','#145c26'],
  semi:'cloud', plat:['#ffffff','#ff8fc7'], dust:'#ffffff', back:-6, fringe:['#7be36f','#ff8fc7','#8ff07f','#ffe14d','#55c94f','#ffffff'],
  liquid:{kind:'water',a:'#3fb4ff',b:'#d9f4ff',op:0.82}, pool:{kind:'water',a:'#4cc0ff',b:'#e6faff',op:0.6},
  bounce:w02Gum('#ff6fae','#ffc2de','#d0407e'), bounceCol:'#ffd6ea', crack:['#f2d6a6','#fff0d0','#c49a64'],
  kiteCols:['#ff6fae','#ffa23a','#5fe0d0','#b58cff','#ffe14d'], rope:['#e8404f','#a82838','#ffe14d'], bumper:['#ff4f7b','#ffffff','#ffe14d'],
  disc:['#ffe14d','#fff3a0','#e08a12'], bloom:0.9, hi:0.15, rays:0.3, sat:1.1, grade:{shadow:[0.97,0.97,1.05],high:[1.04,1.02,0.97]},
  looks:[null,
    /* 2-2: noon, the sun high and the clouds piled up in decks; the gumdrops are orange */
    {sky:['#2a8cf0','#7fd0ff','#dff7ff'],fog:0xd4ecff,cloud:0.9,cloudY:0.56,sunDir:[-0.2,0.9,0.45],spokes:0.15,sunI:0.76,bounce:w02Gum('#ffa23a','#ffd89a','#d0701a'),bounceCol:'#ffe0b0'},
    /* 2-3: a pink-and-gold afternoon; the gumdrops are grape */
    {sky:['#6a8ee8','#ffb8d8','#ffe08a'],fog:0xffd8e0,sunCol:0xffe0a0,hemiSky:0xfff0e0,hemiGround:0xe0c8a8,glowCol:0xffc080,sunGlow:1,sunDir:[-0.62,0.58,0.5],
      cloud:0.5,cloudCol:'#ffe6f0',cloudShade:'#ffb0c8',rays:0.45,bounce:w02Gum('#b58cff','#dcc8ff','#7a50c8'),bounceCol:'#e8dcff',
      liquid:{kind:'water',a:'#5aa8f0',b:'#ffe0f0',op:0.82},grade:{shadow:[1.0,0.95,1.04],high:[1.07,1.0,0.94]}},
    /* 2-4: a sun shower, light rain falling through sunshine; the gumdrops are mint */
    {sky:['#6f9ccc','#c4dcec','#fff4cc'],fog:0xd8e4ea,cloud:0.8,cloudCol:'#f4f8ff',cloudShade:'#a8bcd0',cloudY:0.62,sunI:0.62,hemiI:0.6,sunCol:0xfff0d0,sunDir:[-0.5,0.7,0.5],spokes:0,
      rays:0.55,air:'rain',shower:true,bounce:w02Gum('#5fe0d0','#b8fff2','#2aa898'),bounceCol:'#d0fff8',grade:{shadow:[0.95,0.98,1.06],high:[1.04,1.02,0.96]}},
    /* 2-5: a peach sunset; the gumdrops are cherry */
    {sky:['#6a5ab8','#ff9f8a','#ffd6a0'],fog:0xffc8a8,sunCol:0xffc890,hemiSky:0xffe0d0,hemiGround:0xc8a898,hemiI:0.58,sunI:0.6,glowCol:0xff9a60,sunGlow:1.1,sunDir:[-0.72,0.4,0.5],
      disc:['#ff9a4a','#ffd08a','#c8501a'],cloud:0.5,cloudCol:'#ffd0b8',cloudShade:'#d88aa0',rays:0.5,bounce:w02Gum('#ff4f6b','#ffb0bc','#c02840'),bounceCol:'#ffd0d8',
      liquid:{kind:'water',a:'#6a78d0',b:'#ffd0b0',op:0.84},grade:{shadow:[1.0,0.93,1.04],high:[1.08,1.0,0.9]}}],

  /* The far view: the meadow running back to the brook, then gumdrop hills of every colour on the far bank among
     lollipop trees, green hills with smiling faces behind them, pale hills further off, clouds going over, and the
     sun. Petals in the air; in the sun shower, light rain. */
  scenery(S,R){
    const W=S.W, far=S.far, soft=S.soft, shower=!!TH.shower;
    for(let x=-80;x<W+80;x+=16){ far.push([x,-8,-12.2,16.05,9.75,6.4,x%32?'#6ad85e':'#62d456'],[x,-8,-13.6,16.05,9.6,1.4,'#4cc04a'],[x,-8,-19.6,16.05,9.3,6,'#46b8f0'],[x,-8,-60,16.05,9.8,40.4,x%32?'#70d864':'#6ad85e']);
      for(let k=0;k<3;k++) soft.push([x+R()*14,1.31,-19.4+R()*5.4,1+R()*2,0.02,0.12,'#e6fbff']); }
    /* stepping stones in the brook */
    for(let x=-60;x<W+60;x+=9+R()*14) far.push([x,1.2,-17.5+R()*2,0.9,0.25,0.7,'#d8e0e8']);
    /* the far bank: gumdrops of every size, lollipop trees, flowers */
    for(let x=-70;x<W+70;x+=3+R()*5){ const z=-22-R()*14, k=R();
      if(k<0.35) w02GumHill(far,x,z,0.6+R()*1.6,pick(R,w02Candy),R()<0.25);
      else if(k<0.6) put(far,w02fLolly(R),x,1.8,z);
      else for(let i=0;i<4;i++) far.push([x+R()*3,1.8,z+R()*2,0.25,0.25,0.25,pick(R,['#ffffff','#ff8fc7','#ffe14d','#b58cff'])]); }
    /* green hills with faces, the first game's hills */
    for(let x=-60;x<W+60;x+=16+R()*14) hill(far,x,6+R()*5,-42-R()*10,20+R()*14,pick(R,['#5fcf62','#52c25a','#6ddb6a']),R,R()<0.6);
    /* the great gumdrop hills */
    for(let x=-40;x<W+40;x+=38+R()*30) w02GumHill(far,x,-58-R()*12,6+R()*4,pick(R,['#ff8fc7','#ffb86a','#b8a0ff','#7fe8da','#fff07a']),R()<0.5);
    /* pale far hills */
    for(let x=-90;x<W+90;x+=26+R()*22) hill(far,x,9+R()*7,-86-R()*20,30+R()*24,pick(R,['#a9e79a','#9fe090','#b4eba6']),R,false);
    for(let x=-50;x<W+50;x+=9+R()*10) S.addCloud(x,10+R()*8,-34-R()*44,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.4+R()*0.4);
    skyDisc(TH.disc,null,14.5);
    if(shower){ S.addWeather('rain',{n:220,op:0.42,vel:[-3,-18,0],cols:['#e8f4ff','#cfe6ff','#fff8e0']});
      S.addWeather('rain',{n:30,z:6,op:0.35,size:[0.05,1.1],vel:[-3,-20,0],box:[46,18,4]}); }
    else S.addWeather('petal',{n:50,cols:['#ffc2dc','#ffffff','#fff3a0','#d8c8ff']});
    for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,shower?'#fff8e0':TH.cloudCol?'#ffe0c0':'#fff4d0',-0.4);
  },
  /* On the grass: lollipop trees, gumdrops lying about, springshrooms, flowers in candy colours, tufts; and on the
     front lip, more flowers and the odd small gumdrop. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8;
    if(r<0.07&&D.free(7)&&D.open) put(S.flora,w02dLolliTree(R),D.jx(),y,D.zb(3.4,5.4),0.12);
    else if(r<0.2) put(S.near,w02dGum(pick(R,w02Candy),R()<0.25),D.jx(),y,D.zb(1.6,4.6));
    else if(r<0.24&&D.free(2)) put(S.flora,w02dShroom(pick(R,['#ff4f6b','#ff8fc7','#b58cff'])),D.jx(),y,D.zb(1.6,3.8),0.4);
    else if(r<0.5) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffffff','#ffe14d','#b58cff'])),D.jx(),y,D.zb(1.2,5),1);
    else if(r<0.68) put(S.flora,dTuft(pick(R,['#4cc04a','#7be36f'])),D.jx(),y,D.zb(1.2,4),1.3);
    const f=R();
    if(f<0.14) put(S.flora,dFlower(pick(R,['#ff8fc7','#ffffff','#ffe14d'])),D.jx(),y,D.zf(),1);
    else if(f<0.2) put(S.near,scaled(w02dGum(pick(R,w02Candy),false),0.6),D.jx(),y,D.zf());
    else if(f<0.34) put(S.flora,dTuft('#55c94f'),D.jx(),y,D.zf(),1.2);
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w02Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }

/* 2-1: Gumdrop Hills. A bright morning romp over the hills where it all began: blocks and stomps, a first
   Gumdropper, big gumdrops to bounce on up to the cloud ledges, a Shellby to bowl down a line of Grumblobs, a
   springshroom, clouds over the brook, and a pipe down to the gumdrop cellar. */
function w02l1(){
  const B=LevelBuilder(264,'meadow');
  B.room(0,228).room(233,263,0,15,true);
  B.ground(0,50).ground(55,92).ground(97,140).ground(151,228);
  B.sign(5,'Hold {run} to run. Hold {jump} longer to jump higher.');
  B.coins(9,3,3).row(13,5,'?M?B').enemy('blob',20);
  /* the first gumdrop hill, and a drop on its crown */
  B.ground(24,31,4).ground(26,29,5).arc(25,7,6).drop(27,8);
  B.sign(34,'Some gumdrops are only napping. Stomp them before they hop!');
  B.row(38,5,'B?B').enemy('meadowGumdrop',42).enemy('meadowGumdrop',47);
  B.arc(50,4,5);
  /* big gumdrops to bounce up to the cloud ledges; the second drop waits on the top cloud */
  B.sign(57,'A big gumdrop! Land on it to bounce. Hold {jump} as you land to bounce high.');
  B.row(61,2,'JJ').coinCol(61,5,3).coinCol(62,5,3).row(64,10,'=====').coins(64,11,3).drop(68,11).row(70,6,'===').coins(70,7,3);
  /* for Pogo: a cloud too high to jump to */
  B.row(78,8,'==').coins(78,9,2);
  /* a Shellby, and a line of Grumblobs to bowl over */
  B.sign(73,'Stomp a Shellby, then kick the shell. It bowls over all in its way!');
  B.enemy('shellby',81).enemy('blob',86).enemy('blob',88).enemy('blob',90);
  B.arc(92,4,5);
  B.row(99,5,'?B?B?').row(104,5,'I').enemy('puff',106,6,{rx:3});
  B.checkpoint(112);
  B.row(116,5,'?M?').enemy('meadowGumdrop',121);
  /* a springshroom up to the clouds; for Blorp, a lone post */
  B.spring(126).coinCol(126,5,3).row(128,9,'====').coins(128,10,4);
  B.row(133,5,'?H?').fill(134,6,134,13,HARD).coinCol(134,14,2);
  /* clouds over the brook; for Pip, coins far out */
  B.row(143,4,'===').row(147,5,'===').coins(142,10,8);
  B.enemy('boing',157).enemy('meadowGumdrop',162).enemy('meadowGumdrop',165);
  /* for Tumble: a sugar shed with a cracked door */
  B.fill(169,2,173,4,HARD).clear(170,2,172,3).cracked(169,2,169,3).coinBox(170,2,172,3);
  B.sign(176,'A pipe with arrows goes somewhere. Stand on it and press {down}.');
  B.warp(178,2,'in').enemy('blob',183).warp(187,3,'out',true);
  B.row(190,5,'B?B');
  B.stairs(196,6).fill(202,2,202,7,HARD);
  B.goal(209);
  /* the gumdrop cellar: bounce up to the cloud for the third drop */
  w02Hut(B,233,263,16);
  B.warp(235,2,'in',true).coinBox(239,3,242,4).row(245,2,'J').coinCol(245,5,3).row(247,10,'====').coins(247,11,2).drop(250,11).row(253,5,'?L?').warp(259,2,'out');
  return B.L;
}

/* 2-2: Cloud Ledge Hop. Noon, high over the brook: island to island by cloud ledges, a first candyfloss, springshrooms,
   clouds that sink away when stood on, a cloud that drifts, and a pipe to a room above the clouds. */
function w02l2(){
  const B=LevelBuilder(262,'meadow',18);
  B.room(0,226).room(231,261,0,17,true);
  B.ground(0,24).ground(33,48).ground(71,84).ground(100,122).ground(140,150).ground(168,226);
  B.sign(4,'Up on the cloud ledges! Jump up through them from below.');
  B.coins(8,3,3).row(12,5,'B?F?B').enemy('blob',20);
  /* the first hop, and the first drop on the way */
  B.row(27,3,'===').drop(28,6).coins(27,4,3);
  B.spring(38).coinCol(38,5,3).row(40,10,'====').coins(40,11,4).enemy('meadowGumdrop',45);
  /* falling clouds over the widest water; for Pip, coins far out */
  B.sign(46,'Pale clouds sink away once stood on. Keep moving!');
  B.row(51,4,'===').fall(56,6,3).row(61,5,'===').fall(66,5,3).coins(53,11,14);
  B.row(74,5,'?B?').enemy('boing',80);
  B.row(87,4,'==').row(91,6,'==').row(95,4,'==').coins(91,7,2);
  B.checkpoint(105);
  B.row(108,5,'?M?').enemy('shellby',118);
  /* a springshroom, two clouds up, and the second drop at the top */
  B.spring(113).row(115,9,'====').row(119,12,'==').drop(119,14).coins(115,10,3);
  /* a cloud that drifts across */
  B.sign(121,'This cloud drifts. Ride it across!');
  B.plat(124,4,3,'x',5,1.4).row(134,5,'===');
  B.enemy('meadowGumdrop',145).spring(147).coinCol(147,5,4);
  B.row(152,4,'===').row(157,6,'===').row(162,4,'===').enemy('puff',158,10,{rx:2});
  B.row(172,5,'B?B').enemy('blob',178);
  /* for Pogo: a high cloud; for Blorp: a lone post */
  B.row(181,8,'==').coins(181,9,2);
  B.row(185,5,'?H?').fill(186,6,186,12,HARD).coinCol(186,13,2);
  B.warp(189,2,'in').enemy('meadowGumdrop',193).warp(196,3,'out',true);
  B.stairs(200,5).fill(205,2,205,6,HARD);
  B.goal(208);
  /* above the clouds: a springshroom to the top, and the third drop */
  w02Hut(B,231,261,18);
  B.warp(233,2,'in',true).spring(238).coinCol(238,5,3).row(240,10,'====').coins(240,11,4).row(245,13,'===').drop(246,15).coinBox(250,3,253,4).row(250,7,'?L?').warp(257,2,'out');
  return B.L;
}

/* 2-3: Shellby Bowling. A pink-and-gold afternoon on the bowling green: Shellbies to kick down lanes of Grumblobs and
   Gumdroppers, the first Lollyspins, a rope over the brook, and the pins set up again and again. */
function w02l3(){
  const B=LevelBuilder(264,'meadow');
  B.room(0,230).room(235,263,0,15,true);
  B.ground(0,60).ground(64,118).ground(128,230);
  B.sign(4,'Bowling day on the meadow! Kick a shell down the lane.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('shellby',22);
  /* the first lane: a shell, and the pins; the first drop over them */
  B.enemy('blob',30).enemy('blob',31.5).enemy('blob',33).enemy('meadowGumdrop',36).row(28,5,'BB?BBB?B').coins(28,6,8);
  B.drop(32,8);
  B.sign(40,'A Lollyspin cannot be stomped while it spins. Wait for it to slow down!');
  B.fill(44,2,52,3,GROUND).enemy('meadowLolly',48,4);
  /* for Tumble: a low tunnel under the green */
  B.ground(54,59,5).clear(54,2,59,2).coins(55,2,4);
  B.arc(60,6,4);
  B.row(67,5,'B?B').enemy('shellby',72).enemy('blob',78).enemy('blob',80).enemy('blob',82).enemy('meadowLolly',86);
  /* for Pogo: a cloud too high to jump to */
  B.row(90,8,'==').coins(90,9,2);
  B.row(95,5,'?B?').row(96,9,'I');
  /* a lane up on a terrace, and the pins below it */
  B.stairs(101,3).fill(104,2,111,4,GROUND).enemy('shellby',108,5).stairs(112,3,-1).enemy('blob',116);
  /* the rope over the brook; for Pip, coins far out over it */
  B.sign(117,'Jump to the end of the rope to grab it. Press {jump} to let go.');
  B.vine(123,12,6).coins(120,12,7);
  B.checkpoint(132);
  B.row(135,5,'?M?').enemy('meadowLolly',141);
  /* the long lane: a shell and a whole row of pins, under a cloud with the second drop at its far end */
  B.enemy('shellby',146).enemy('blob',152).enemy('blob',153.5).enemy('blob',155).enemy('meadowGumdrop',157).enemy('blob',159).enemy('meadowGumdrop',161);
  B.row(149,6,'=============').coins(149,7,6).drop(160,8);
  /* for Nutmeg: a Spikit pacing a fenced ledge of coins */
  B.row(166,6,'H=====H').row(166,7,'H').row(172,7,'H').enemy('spikit',169,7).coins(167,8,5);
  B.enemy('meadowLolly',176).row(180,5,'B?B?B').enemy('puff',184,6,{rx:3});
  B.warp(187,2,'in').enemy('shellby',192).warp(195,3,'out',true);
  B.stairs(198,6).fill(204,2,204,7,HARD);
  B.goal(211);
  /* the back alley: one more lane of pins, and the third drop on the cloud past them */
  w02Hut(B,235,263,16);
  B.warp(237,2,'in',true).enemy('shellby',242).enemy('blob',247).enemy('blob',248.5).enemy('blob',250).coins(244,3,8).row(252,2,'J').coinCol(252,5,3).row(254,10,'===').drop(255,11).row(255,5,'?m?').warp(260,2,'out');
  return B.L;
}

/* 2-4: Sun Shower Brook. Light rain through sunshine, the brook up and running: pools to swim, pipes that go
   somewhere, the first gumball bumpers over safe grass, and a secret gumdrop cellar under the brook. */
function w02l4(){
  const B=LevelBuilder(266,'meadow');
  B.room(0,232).room(237,265,0,15,true);
  B.ground(0,69).ground(74,133).ground(138,232);
  B.sign(4,'A sun shower! The brook is up today.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('blob',18);
  /* the first pool, to swim across; the first drop is on the bottom. For Splosh, coins high over the water. */
  B.stairs(24,3).ground(27,44,5).clear(29,2,42,4).water(29,2,42,4).stairs(45,3,-1);
  B.sign(21,'Under water, tap {jump} to swim up. At the top, {jump} leaps out.');
  B.coins(31,3,3).drop(36,2).coins(39,3,3).row(34,11,'===').coins(34,12,3);
  /* pipes along the bank */
  B.pipe(51,2).enemy('meadowGumdrop',55).pipe(58,3,true).pipe(63,2).arc(68,4,7);
  /* gumball bumpers over safe grass; a held bounce reaches the cloud with the second drop */
  B.sign(78,'Gumball bumpers! Land on one to spring up. Hold {jump} to go higher.');
  B.bumper(83,4).bumper(88,4).row(84,8,'====').coins(84,9,4).row(89,11,'==').drop(90,13);
  B.enemy('boing',95).row(99,5,'B?B').enemy('puff',104,6,{rx:3});
  /* for Tumble: a sugar shed with a cracked door */
  B.fill(108,2,112,4,HARD).clear(109,2,111,3).cracked(112,2,112,3).coinBox(109,2,111,3);
  B.checkpoint(117);
  B.row(120,5,'?M?').enemy('meadowLolly',126);
  /* pipes in steps down to the brook; for Pip, coins far out */
  B.pipe(128,2).pipe(131,4).coins(134,9,5).pipe(138,3).enemy('meadowGumdrop',143);
  B.row(146,5,'B?B?B').row(148,9,'I').enemy('meadowLolly',152);
  /* the second pool, with a Grumblob on the far bank */
  B.stairs(156,2).ground(158,170,4).clear(160,2,168,3).water(160,2,168,3).coins(161,2,7).stairs(171,2,-1).enemy('blob',175);
  /* for Pogo: a cloud too high to jump to */
  B.row(178,8,'==').coins(178,9,2);
  B.sign(181,'This pipe goes down under the brook...');
  B.warp(184,2,'in').enemy('meadowGumdrop',189).warp(192,3,'out',true);
  B.stairs(197,5).fill(202,2,202,6,HARD);
  B.goal(208);
  /* the gumdrop cellar under the brook: a cool pool, the third drop at the bottom of it */
  w02Hut(B,237,265,16);
  B.warp(239,2,'in',true).fill(243,2,258,4,GROUND).clear(245,2,256,4).water(245,2,256,4).coins(246,3,10).drop(250,2).row(247,8,'J').row(253,8,'J').coins(247,9,1).coins(253,9,1).row(259,5,'L').warp(261,2,'out');
  return B.L;
}

/* 2-5: Sundown Kite Run. A peach sunset and the wind up: kites to bounce across the brook, balloons, a row of gumball
   bumpers, a last candyfloss, and the long staircase to the flag. */
function w02l5(){
  const B=LevelBuilder(272,'meadow');
  B.room(0,238).room(243,271,0,15,true);
  B.ground(0,61).ground(76,95).ground(106,129).ground(142,238);
  B.sign(4,'The sun is going down. Over the brook and home!');
  B.coins(8,3,3).row(11,5,'?F?').enemy('meadowGumdrop',18).enemy('blob',24);
  /* kites over the grass first, where a miss costs nothing; the first drop is on the cloud */
  B.sign(28,'Kites! Bounce on one to ride the breeze. Each is good for one bounce.');
  B.flock(32,56,4,2,-1,0.5).coins(35,9,3).row(40,8,'====').coins(40,9,4).drop(46,7);
  /* the brook, and kites to cross it on; for Pip, coins far out */
  B.flock(58,80,4,1.6,-1,0.5).coins(64,10,8);
  B.row(80,5,'B?B').enemy('meadowLolly',87);
  /* for Pogo: a cloud too high to jump to */
  B.row(90,8,'==').coins(90,9,2);
  /* balloons over the brook */
  B.sign(92,'Bounce from balloon to balloon!');
  B.enemy('balloon',98,4).enemy('balloon',102,4.5).coins(98,7,1).coins(102,7.5,1);
  B.enemy('meadowGumdrop',111).checkpoint(116);
  B.row(119,5,'?M?').enemy('meadowLolly',125);
  /* a row of gumball bumpers over the brook */
  B.sign(127,'Bounce from gumball to gumball. Hold {jump} for more!');
  B.bumper(132,3).bumper(135,3).bumper(138,3).coins(132,8,7);
  B.enemy('shellby',148).enemy('blob',154).enemy('blob',155.5).enemy('meadowLolly',160);
  /* for Blorp: a lone post */
  B.row(152,5,'?H?').fill(153,6,153,13,HARD).coinCol(153,14,2);
  /* kites at two heights: bounce from the low ones to the high ones, and on up to the cloud with the second drop */
  B.flock(164,188,4,2,-1,0.4).flock(166,190,8,2,-1,0.4,1).row(172,12,'====').drop(174,13).coins(172,13,2);
  /* for Tumble: a sugar shed with a cracked door */
  B.fill(192,2,196,4,HARD).clear(193,2,195,3).cracked(192,2,192,3).coinBox(193,2,195,3);
  B.warp(199,2,'in').enemy('meadowGumdrop',203).warp(206,3,'out',true);
  /* the long staircase to the flag */
  B.sign(208,'Nearly home. Up the stairs!');
  B.stairs(210,8).fill(218,2,218,9,HARD).coins(213,12,4);
  B.goal(226);
  /* the kite shed: a springshroom up to the rafters, and the third drop */
  w02Hut(B,243,271,16);
  B.warp(245,2,'in',true).coinBox(249,3,252,4).spring(255).coinCol(255,5,3).row(257,9,'====').drop(259,10).coins(257,10,2).row(262,5,'?L?').warp(267,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:2,name:'Gumdrop Meadow',theme:'meadow',levels:[w02l1,w02l2,w02l3,w02l4,w02l5],
  map:{
    /* candy-green grass, a little paler in patches */
    ground:(h,p)=>[p<0.3?['#7be36f','#6fd863']:p>0.8?['#8ff07f','#84e874']:['#62d456','#58ca4c'],['#b9773f','#a5642f']],
    pond:['#9fe0ff','#3fb4ff','#2a84d0'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(2.2)) M.put(M.flora,w02dLolliTree(c.R),c.x,c.y,c.z,0.4,0.1);
      else if(r<0.26) M.put(M.land,w02dGum(w02Candy[(c.r2*w02Candy.length)|0],c.r2<0.2),c.x,c.y,c.z,0.9);
      else if(r<0.3) M.put(M.flora,w02dShroom(c.r2<0.5?'#ff4f6b':'#b58cff'),c.x,c.y,c.z,0.8,0.3);
      else if(r<0.5) M.put(M.flora,dFlower(['#ff8fc7','#ffffff','#ffe14d','#b58cff'][(c.r2*4)|0]),c.x,c.y,c.z,0.8,1);
      else if(r<0.62) M.put(M.flora,dTuft('#4cc04a'),c.x,c.y,c.z,0.8,1); },
    /* a giant gumdrop hill, smiling, with a lollipop tree on its crown and the old signpost at its foot */
    landmark(M,x,y,z){ const k=3.4, h=6.2*k*S8;
      M.put(M.land,w02mGumdropper('#ff6fae',true),x,y,z,k);
      M.put(M.flora,w02dLolliTree(rng(7)),x+0.1,y+h*0.98,z-0.1,0.5,0.1);
      M.put(M.land,w02dSign(),x+1.25,y,z+1.1,0.9);
      for(let i=0;i<7;i++){ const a=i/7*6.283+0.4, px=x+Math.cos(a)*1.5, pz=z+Math.sin(a)*1.3; if(pz<z-0.5) continue;
        M.put(M.land,w02dGum(w02Candy[i%w02Candy.length],i%3===0),px,y,pz,1.1); }
      M.lamp(x,y+1.4,z+1.4,0xfff0c8,1,6); }
  }});
