/* ================= World 21: Dumpling Dunes ================= */
/* The Scorchlands begin: a sea of sand under a bleached sky, its dunes heaped up round and pleated on top like
   steamed dumplings, with pyramids standing in the haze, palms round an oasis and a camel train going by on the
   skyline. The air shimmers with heat. Quicksand lies in the hollows (slow going, and the pale patches sink away),
   Prickles stand on every ledge lobbing seeds, the wind gets up into sandstorms that blow one way and then the other,
   and inside the great pyramid there are torches, keys, doors, timed slabs and boulders rolling down the passages.
   Zig has just been set free, and the flat sands are made for running. From a pale morning, through a noon sandstorm
   and an afternoon at the oasis, into the pyramid's dark, and out on its face at sunset. Its own creatures are the
   Scarab, who rolls balls of sand at the hero; the Mummy, whom a stomp only unwinds; and the Sand Snake, who rises
   out of the dunes. Its Grumblobs are dumplings. */

/* ---------- the tune ---------- */
/* @song */
/* D, with an E-flat and an F-sharp in its scale, the first game's desert tune: the same snaking line, now on a reedy
   pipe with a slow vibrato, over a plucked oud rolling the chords, a drone of stabs and a deep triangle bass, with a
   darbuka pattern on congas and ticks. After the theme and its answer, a middle section slows to long notes, like a
   caravan cresting a dune, and the tune comes round again. */
SONGS.dunes=(()=>{
  const a='D5 . F#5 G5 A5 . G5 F#5  Eb5 - D5 . D5 - . .  Eb5 . G5 A5 Bb5 . A5 G5  F#5 - Eb5 . D5 - . .  ';
  const a2='D5 . F#5 G5 A5 . Bb5 A5  G5 - F#5 . Eb5 - D5 .  Eb5 . G5 A5 Bb5 . C6 Bb5  A5 G5 F#5 Eb5 D5 - . .  ';
  const b='G5 . Bb5 . D6 . C6 Bb5  A5 - G5 . Bb5 - A5 .  G5 . Eb5 . Bb5 A5 G5 F#5  Eb5 D5 F#5 A5 D6 - . .  ';
  const c='A5 - - - Bb5 - A5 -  G5 - F#5 - G5 - - .  F#5 - - - G5 - F#5 -  Eb5 - D5 - Eb5 - - .  '+
          'C5 - Eb5 - G5 - Bb5 -  A5 - - - G5 - F#5 -  G5 - A5 - Bb5 - C6 -  D6 - - - A5 - F#5 -  ';
  const lead=a+a2+b+c+a+b;
  const ch='D Eb Eb D  D Gm Eb D  Gm Gm Eb D  D Gm D Cm Cm D Gm D  D Eb Eb D  Gm Gm Eb D';
  const d1='kb . c c k b c . ', d2='kb . c t k b cc t ', d3='kb t c c kb . c c ', fill='k c c c b b c p ';
  const four=last=>d1+d2+d1+(last?fill:d3);
  return song({key:'D phrygian dominant',bpm:138,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'sawtooth',v:0.06,lp:[4,2.4],vib:24,vr:6,a:0.012,s:0.7,g:0.9,e:1,r:0.3,pan:-0.1},lead],
    [{w:'triangle',v:0.1,g:0.4,lp:[8,1.4],r:0.2,pan:0.32},musArp(ch,8,'1 . 5 8 . 5 3 5','D4')],
    [{w:'square',v:0.02,det:10,a:0.02,s:0.6,g:0.5,lp:[3,1.5],r:0.3,pan:-0.3},musChord(ch,8,'x . . x . . x .','D4')],
    [{w:'triangle',v:0.25,g:0.7},musArp(ch,8,'8 . 8 5 8 . 5 .','A1')],
    [{dr:1,v:0.85},four(0)+four(1)+four(0)+four(0)+four(1)+four(0)+four(1)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w21Sand=['#f2c868','#ffd97f','#e3b452','#f7d98a'];
const w21Pots=['#c8643c','#d88a4a','#3f9aa6','#b8503a','#e0a85a'];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* A dumpling: a round dome in layers, wide at the foot, and a pinched topknot of pleats. `r` across from the middle,
   `h` tall; in whatever units the caller puts it in. */
function w21Dome(c,r,h,pleats){ const l=shade(c,1.1), d=shade(c,0.88), b=[], n=8; let y=0;
  for(let k=0;k<n;k++){ const u=(k+0.5)/n, w=r*Math.sqrt(Math.max(0.04,1-u*u*0.92)), hh=h/n; b.push([-w,y,-w*0.9,2*w,hh*1.02,1.8*w,k===0?d:k>=n-2?l:c]); y+=hh; }
  if(pleats){
    /* the pinched knot on top, twisted a little, and the pleats running down from it */
    b.push([-r*0.22,y-h*0.02,-r*0.2,r*0.44,h*0.1,r*0.4,l],[-r*0.12,y+h*0.08,-r*0.12,r*0.24,h*0.08,r*0.24,c],[-r*0.05,y+h*0.16,-r*0.06,r*0.1,h*0.06,r*0.12,l]);
    if(pleats!==2) for(let i=-2;i<=2;i++){ const k=n-1-Math.abs(i), u=(k-1.5)/n, w=r*Math.sqrt(Math.max(0.04,1-u*u*0.92));
      for(let j=0;j<3;j++){ const kk=n-1-j, uu=(kk+0.5)/n, ww=r*Math.sqrt(Math.max(0.04,1-uu*uu*0.92)), x=i*ww*0.38*(1+j*0.15);
        b.push([x-r*0.03,h*kk/n,ww*0.9-r*0.02,r*0.06,h/n,r*0.05,d]); } } }
  return b; }
/* a date palm: a ringed trunk with a lean, a crown of drooping fronds and a bunch of dates */
function w21dPalm(R){ const t='#a87a4a',t2='#8a5e34', g=pick(R,['#4fae3a','#5cbc44','#46a03a']), g2=shade(g,0.8), h=12+R()*5, lean=(R()<0.5?-1:1)*(0.12+R()*0.1), b=[];
  for(let i=0;i<h;i+=1.4){ const x=lean*i*i*0.06; b.push([x-0.9,i,-0.9,1.8,1.4,1.8,i%2.8<1.4?t:t2],[x-1.05,i+1.1,-1.05,2.1,0.3,2.1,t2]); }
  const tx=lean*h*h*0.06, ty=h;
  for(const q of [[1,0],[-1,0],[0.7,0.7],[-0.7,0.7],[0.7,-0.7],[-0.7,-0.7]]){ for(let k=0;k<4;k++){ const r=1.2+k*1.7, dy=k<2?k*0.5:1-(k-2)*1.3; b.push([tx+q[0]*r-1.1,ty+dy,q[1]*r-1.1,2.2,0.6,2.2,k%2?g2:g]); } }
  b.push([tx-1.3,ty-0.6,-1.3,2.6,1.4,2.6,g2],[tx+0.6,ty-2.2,0.6,1.2,1.6,1.2,'#c8502a'],[tx-1.6,ty-2,0.2,1.1,1.4,1.1,'#a83a22']);
  return b; }
/* a saguaro, sun-faded green, with a pink flower on top */
function w21dCactus(R){ const c=pick(R,['#5aa85a','#68b46a','#4f9a56']), d=shade(c,0.82), h=9+R()*5, b=[[-1.4,0,-1.4,2.8,h,2.8,c],[-1.1,h,-1.1,2.2,0.8,2.2,c],[-1.45,0,-0.2,0.2,h,0.4,d],[1.25,0,-0.2,0.2,h,0.4,d]];
  if(R()<0.8) b.push([-4.6,h*0.42,-0.9,3.2,1.5,1.8,c],[-4.6,h*0.42+1.5,-0.9,1.6,h*0.3,1.8,c]);
  if(R()<0.7) b.push([1.4,h*0.55,-0.9,3,1.5,1.8,c],[2.8,h*0.55+1.5,-0.9,1.6,h*0.22,1.8,c]);
  b.push([-0.8,h+0.8,-0.8,1.6,0.8,1.6,'#ff8fc7'],[-0.3,h+1.6,-0.3,0.6,0.4,0.6,'#ffe14d']);
  for(let y=1.5;y<h;y+=2.5) b.push([-1.55,y,1.2,0.25,0.25,0.3,'#fff1d0'],[1.3,y+1,1.2,0.25,0.25,0.3,'#fff1d0']);
  return b; }
/* a clay pot with a painted band */
function w21dPot(c){ const d=shade(c,0.78), l=shade(c,1.15); return [[-2,0,-2,4,0.6,4,d],[-2.6,0.6,-2.6,5.2,2.6,5.2,c],[-2.2,3.2,-2.2,4.4,0.8,4.4,c],[-1.3,4,-1.3,2.6,1.2,2.6,c],[-1.7,5.2,-1.7,3.4,0.5,3.4,l],
  [-2.65,1.6,-2.65,5.3,0.6,5.3,'#fff1d0'],[-2.66,1.75,-2.66,5.32,0.3,5.32,'#2c2447'],[-1,5.3,-1,2,0.45,2,'#3a2418']]; }
/* bleached bones: a long skull with horns, and a rib or two */
function w21dSkull(){ const w='#f4eedc',d='#cfc6ae'; return [[-2.4,0,-1.2,4.8,1.6,2.4,w],[1.6,0,-0.9,2.4,1.2,1.8,w],[-1.6,0.6,1.2,0.8,0.7,0.1,'#3a3040'],[0.2,0.6,1.2,0.8,0.7,0.1,'#3a3040'],
  [-4.4,1,-0.4,2.2,0.6,0.8,d],[-4.8,1.6,-0.4,0.6,1.2,0.8,d],[-6,0,-2.6,0.6,2.2,0.6,w],[-7.4,0,-2.6,0.6,1.8,0.6,w],[-6.8,2,-2.6,1.6,0.5,0.6,d]]; }
/* a broken obelisk, carved with a column of picture-writing */
function w21dObelisk(R){ const s='#e8c58a', d='#b08a52', h=10+R()*6, b=[[-2.4,0,-2.4,4.8,1.4,4.8,d],[-1.6,1.4,-1.6,3.2,h,3.2,s],[-1.2,h+1.4,-1.2,2.4,0.8,2.4,R()<0.5?s:'#ffd23e']];
  for(let y=3;y<h;y+=1.8) b.push([-0.7,y,1.62,1.4,0.9,0.1,pick(R,['#3f9aa6','#c8503a','#2c2447','#3f9aa6'])]);
  return b; }
/* a dry tuft, and a small dumpling of sand */
function w21dMound(c){ return w21Dome(c,3.2,3.2,true); }
/* a torch on a post: the flame is drawn separately so that it can glow */
function w21dTorch(){ const k='#6a4a2a'; return [[-0.5,0,-0.5,1,9,1,k],[-1.4,8.6,-1.4,2.8,0.8,2.8,'#3a2418'],[-1.2,9.4,-1.2,2.4,0.6,2.4,'#5a3a22']]; }
function w21dFlame(){ return [[-1,0,-1,2,1.6,2,'#ff9a2e'],[-0.6,1.4,-0.6,1.2,1.2,1.2,'#ffd23e'],[-0.3,2.4,-0.3,0.6,0.8,0.6,'#fff3a0']]; }

/* far away, in whole tiles: a palm, a camel */
function w21fPalm(R){ const h=2.4+R()*1.6, g=pick(R,['#4f9a3c','#5aa844','#44903a']), b=[[-0.12,0,-0.12,0.24,h,0.24,'#9a6e44']];
  for(const s of [-1,1]) b.push([s>0?0:-1.6,h-0.1,-0.15,1.6,0.25,0.3,g],[s>0?1.2:-1.8,h-0.5,-0.15,0.6,0.4,0.3,g]);
  b.push([-0.4,h,-0.4,0.8,0.35,0.8,shade(g,1.1)],[-0.15,h-0.4,-1.1,0.3,0.3,2.2,shade(g,0.85)]); return b; }
function w21fCamel(){ const c='#c8955a', d='#a87a44'; return [[-0.7,0.9,-0.25,1.4,0.55,0.5,c],[-0.35,1.4,-0.22,0.5,0.35,0.44,c],[0.25,1.35,-0.22,0.35,0.3,0.44,c],[0.65,1.2,-0.12,0.22,0.6,0.24,c],[0.6,1.7,-0.12,0.45,0.22,0.24,d],
  [-0.6,0,-0.2,0.14,0.95,0.14,d],[-0.4,0,0.1,0.14,0.95,0.14,d],[0.4,0,-0.2,0.14,0.95,0.14,d],[0.55,0,0.1,0.14,0.95,0.14,d],[-0.25,1.75,-0.3,0.5,0.12,0.6,'#d8503a'],[-0.8,1.1,-0.05,0.12,0.4,0.1,d]]; }
/* a far dumpling dune, in tiles, standing on the sand at y */
function w21Dune(list,x,y,z,r,col){ put(list,w21Dome(col,r,r*0.46,2),x,y,z); }
/* a pyramid of `n` courses with a gilded capstone that glows */
function w21Pyr(S,x,y,z,w,n,col){ const hh=w*0.55/n, sh=shade(col,0.84);
  for(let k=0;k<n-1;k++){ const ww=w*(1-k/n); S.far.push([x-ww/2,y+k*hh,z-ww/2,ww/2,hh,ww,k%2?col:shade(col,1.05)],[x,y+k*hh,z-ww/2,ww/2,hh,ww,k%2?sh:shade(sh,1.04)]); }
  const cw=w/n; S.glowFar.push([x-cw/2,y+(n-1)*hh,z-cw/2,cw,hh*1.1,cw,'#ffd23e'],[x-cw/4,y+n*hh,z-cw/4,cw/2,hh*0.3,cw/2,'#fff3a0']); }

/* ---------- the world's own creatures ---------- */
/* The Scarab, a beetle in an enamel-green shell with a ball of sand bigger than himself. He turns to face the hero,
   rears up and digs in his heels for a moment (that is the warning), and shoves the ball off at him. It rolls on
   until it meets a wall, and is safe to bounce on from above, as any roller is. Then he starts patting together the
   next one. Stomp him whenever you like. Head toward +x. */
function w21mScarab(){ const c='#2fae8a', l='#7fe8c8', d='#1a6a5a', k='#2c2447', b=[[-3.4,1,-2.6,6,3.4,5.2,c],[-3,4.4,-2.2,5.2,0.9,4.4,c],[-2.6,5.3,-1.6,4,0.4,3.2,l],[-3.45,2.6,-0.15,6.1,2.8,0.3,d],
  [2.4,1.4,-1.8,2.4,2.4,3.6,'#3a3050'],[4.6,1.8,-1.2,0.8,1,0.6,k],[4.6,1.8,0.6,0.8,1,0.6,k],[4.8,3.6,-1.4,0.4,1.8,0.4,k],[4.8,3.6,1,0.4,1.8,0.4,k]];
  b.push(...eye(3.2,2.4,1.8,1.4,1.4,0.7,0.7,0.6,0.3).map(q=>[q[0],q[1],q[2],q[3],q[4],q[5],q[6]]),...eye(3.2,2.4,-2.2,1.4,1.4,0.7,0.7,0.6,0.3).map(q=>[q[0],q[1],q[2]-0.6,q[3],q[4],q[5],q[6]]));
  for(const z of [2.6,-3.2]) for(const x of [-2.6,-0.4,1.6]) b.push([x,0,z,0.6,1.6,0.6,k],[x-0.6,0,z,1.2,0.4,0.6,k]);
  b.push([-1.6,3.2,2.62,1.6,1,0.1,l],[-1.6,3.2,-2.72,1.6,1,0.1,l]);
  return b; }
/* a ball of sand: what the Scarab rolls, and the boulders in the pyramid's chutes */
function w21mSandBall(){ const c='#e8b862', l='#ffd890', d='#b88a3e', b=[[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-2.4,-2.4,-3.8,4.8,4.8,7.6,c],[-3.8,-2.4,-2.4,7.6,4.8,4.8,c],[-2.4,-3.9,-2.4,4.8,7.8,4.8,c]];
  for(const q of [[-2,1.5],[1,2.4],[1.8,-1],[-1.2,-2.2],[0,0]]) b.push([q[0],q[1],3.4,0.8,0.8,0.5,l],[q[1],q[0],-3.9,0.8,0.8,0.5,d]);
  b.push([-3.9,0.5,-1,0.5,0.9,0.9,d],[3.4,-1.5,0.5,0.5,0.9,0.9,l]);
  return b; }
defEnemy('dunesScarab',{w:0.9,h:0.7,stomp:true,
  init(e){ e.dir=-1; e.ball=1; e.st=0; e.stT=0.6+Math.random()*0.6; e.roll=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w21Scarab',w21mScarab); u.ball=vmesh('w21Ball',w21mSandBall); u.ball.position.set(1.05,0.46,0); u.ball.scale.setScalar(0.9); g.add(u.body,u.ball); return g; },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt);
    if(e.st===0){ e.stT-=dt;
      if(e.ball<1){ e.ball=Math.min(1,e.ball+dt/2.8); if(!p.dead) e.dir=p.x<e.x?-1:1; return; }
      const d=Math.abs(p.x-e.x);
      if(e.stT<=0&&!p.dead&&!p.goal&&d<11&&d>2.6&&Math.abs(p.y-e.y)<2.5&&onScreen(e)){ e.dir=p.x<e.x?-1:1;
        /* only if there is room for the ball to go */
        if(!solidAt(Math.floor(e.x+e.dir*1.1),Math.floor(e.y+0.4))){ e.st=1; e.stT=0.75; if(onScreen(e)){ soundAt(e.x); sfx.dig(); } } else e.stT=0.5; } }
    else { e.stT-=dt;
      if(e.stT<=0){ const b=spawnEnemy({type:'roller',x:e.x+e.dir*1.05,y:e.y+0.02,dir:e.dir}); b.active=true; e.ball=0; e.st=0; e.stT=1.2; if(onScreen(e)){ soundAt(e.x); sfx.roll(); } } } },
  anim(e,m,dt,time){ const u=m.userData; m.scale.x=e.dir;
    u.ball.scale.setScalar(Math.max(0.001,0.9*e.ball)); u.ball.position.y=0.46*e.ball; u.ball.visible=e.ball>0.05; u.ball.rotation.z=-time*0.4;
    u.body.rotation.z=e.st===1?0.25+Math.sin(time*40)*0.06:Math.sin(time*3+e.x)*0.03; u.body.position.x=e.st===1?-0.12:0; }});

/* The Mummy: a bandaged shuffler who comes after the hero, slowly, arms out. A stomp does not squash him: it unwinds
   him, and for a few seconds he stands there in his spotted underthings, shivering, while the bandages lie about.
   Stomp him then, before he winds himself up again. Head toward +z. */
function w21mMummy(){ const w='#efe6cc', s='#d6c8a4', k='#2c2447', b=[[-2.6,0,-2.2,2.2,4,4.4,w],[0.4,0,-2.2,2.2,4,4.4,w],[-3,4,-2.6,6,4.6,5.2,w],[-2.4,8.6,-2.2,4.8,1,4.4,w],[-2.6,9.6,-2.4,5.2,3.8,4.8,w]];
  for(let y=0.6;y<13;y+=1.4) b.push([-3.05,y,-2.65,6.1,0.35,5.3,s]);
  b.push([-3.2,6.6,2.6,1.6,1.4,4.4,w],[1.6,6.6,2.6,1.6,1.4,4.4,w],[-3.2,6.9,6.9,1.6,0.3,0.2,s],[1.6,6.9,6.9,1.6,0.3,0.2,s]);
  b.push(...eye(0.4,10.6,2.4,1.6,1.4,0.8,0.8,0.4,0.3),[-1.9,11.4,2.45,1.8,0.5,0.1,s],[-1.6,10.8,2.42,1.2,0.5,0.1,k],[-2.6,7,2.65,1.6,1.4,0.6,s],[-0.8,4.6,2.62,1.6,3.6,0.4,s]);
  b.push([2.4,0.2,-0.4,1.4,0.4,0.6,s],[2.6,0,0.2,2.8,0.3,0.6,w]);
  return b; }
function w21mMummyBare(){ const c='#9a8ac8', d='#6a5aa0', p='#ff8fc7', b=[[-2.2,0,-1.8,4.4,1.4,3.6,d],[-2.2,1.4,-1.8,4.4,2.8,3.6,p],[-1.8,4.2,-1.6,3.6,3,3.2,c],[-1.6,7.2,-1.4,3.2,2.6,2.8,c],
  ...eye(-1.4,7.8,1.4,1.3,1.4,0.7,0.7,0.3,0.4),...eye(0.2,7.8,1.4,1.3,1.4,0.7,0.7,0.3,0.4),[-0.6,7.3,1.45,1.2,0.3,0.1,INK],[-3,4.6,-0.6,1.2,2.2,1.2,c],[1.8,4.6,-0.6,1.2,2.2,1.2,c]];
  for(const q of [[-1.6,2],[0.4,2.8],[1,1.6],[-0.6,3.2]]) b.push([q[0],q[1],1.82,0.6,0.6,0.1,'#ffffff']);
  /* the bandages, fallen in a heap round his feet */
  b.push([-4.4,0,-1,3,0.6,3.4,'#efe6cc'],[1.8,0,-2,3.2,0.5,3,'#e2d6b8'],[-1,0,2.2,4,0.4,1.6,'#efe6cc']);
  return b; }
defEnemy('dunesMummy',{w:0.85,h:1.6,stomp:true,
  init(e){ e.vx=-0.8; e.wrap=true; e.unT=0; },
  box:e=>e.wrap?[e.y,1.6]:[e.y,1.15],
  stomped(e){ if(e.wrap){ e.wrap=false; e.unT=3.4; e.vx=0; burst(e.x,e.y+1.2,'#efe6cc',10,4,0.14,0.5); if(onScreen(e)){ soundAt(e.x); sfx.boing(); } } else killEnemy(e,'squish'); },
  tick(e,dt){ const p=player;
    if(!e.wrap){ e.unT-=dt; e.vx=0; walk(e,dt); if(e.unT<=0){ e.wrap=true; e.vx=(p.x<e.x?-1:1)*0.8; puff(e.x,e.y+0.8,'#efe6cc',5,0.15,0.5); } return; }
    if(e.onGround&&!p.dead&&Math.abs(p.x-e.x)<8&&Math.abs(p.y-e.y)<2) { const want=p.x<e.x?-0.8:0.8; if(Math.sign(want)!==Math.sign(e.vx)&&Math.abs(p.x-e.x)>0.6) e.vx=want; }
    if(ledgeAhead(e)) e.vx=-e.vx;
    walk(e,dt); },
  anim(e,m,dt,time){ const u=m.userData; u.wrapped.visible=e.wrap; u.bare.visible=!e.wrap;
    if(e.wrap){ m.rotation.y=(e.vx>0?1:-1)*0.5; m.rotation.z=Math.sin(time*3+e.x)*0.08; m.position.y+=Math.abs(Math.sin(time*3+e.x))*0.05; }
    else { m.rotation.y=0; m.rotation.z=0; m.position.x+=Math.sin(time*40)*0.03*(e.unT<1?2:1); } },
  mesh(){ const g=new T.Group(), u=g.userData; u.wrapped=vmesh('w21Mummy',w21mMummy); u.bare=vmesh('w21MummyBare',w21mMummyBare); u.bare.visible=false; g.add(u.wrapped,u.bare); return g; }});

/* The Sand Snake: a striped snake that lives under a little heap of sand. When the hero comes near, the heap shivers
   and throws up sand; then the snake rears up out of it, sways for a moment, and sinks back. Up, it can be stomped; it
   cannot be touched while it is down. Head toward +z. */
function w21mSnake(){ const y='#f2c440', r='#d8503a', k='#2c2447', b=[];
  for(let i=0;i<6;i++){ const x=Math.sin(i*0.9)*0.6; b.push([x-1.4,i*1.6,-1.4,2.8,1.6,2.8,i%2?r:y],[x-1.45,i*1.6+1.2,-1.45,2.9,0.3,2.9,k]); }
  b.push([-2.6,9.6,-1.8,5.2,2.6,3.6,y],[-2,12.2,-1.4,4,0.6,2.8,y],[-2.62,10.2,-1.2,5.24,0.6,2.4,r],
    ...eye(-2.2,10.4,1.6,1.6,1.6,0.8,0.9,0.6,0.3),...eye(0.6,10.4,1.6,1.6,1.6,0.8,0.9,0.2,0.3),[-0.3,9.2,1.8,0.6,0.6,1.2,'#ff4f7b'],[-0.6,8.8,2.8,0.4,0.4,0.6,'#ff4f7b'],[0.2,8.8,2.8,0.4,0.4,0.6,'#ff4f7b']);
  return b; }
function w21mSnakeHeap(){ return w21Dome('#e8bc62',4.4,3.4,false).concat([[-1.6,3.1,-1.6,3.2,0.4,3.2,'#c99a48']]); }
defEnemy('dunesSnake',{w:0.8,h:1.6,stomp:true,solo:true,
  init(e){ e.st=0; e.stT=0.6+Math.random()*0.8; e.ext=0; },
  box:e=>e.ext<0.5?null:[e.y,e.h*e.ext],
  tick(e,dt){ const p=player, d=Math.abs(p.x-e.x); e.stT-=dt; e.vx=0; walk(e,dt);
    if(e.st===0){ e.ext=Math.max(0,e.ext-dt*4); if(e.stT<=0&&!p.dead&&!p.goal&&d<6&&d>1.5&&Math.abs(p.y-e.y)<4&&onScreen(e)){ e.st=1; e.stT=0.6; if(onScreen(e)){ soundAt(e.x); sfx.dig(); } } }
    else if(e.st===1){ if(Math.random()<dt*20) spawnPart(e.x+(Math.random()-0.5)*0.6,e.y+0.4,0,'#f2d08a',(Math.random()-0.5)*2,3+Math.random()*2,0,0.5,0.1,20); if(e.stT<=0){ e.st=2; e.stT=1.7; } }
    else { e.ext=Math.min(1,e.ext+dt*6); if(e.stT<=0){ e.st=0; e.stT=1.6; } } },
  anim(e,m,dt,time){ const u=m.userData; u.body.position.y=(-1.6+e.ext*1.6); u.body.visible=e.ext>0.05; u.body.rotation.z=Math.sin(time*5+e.x)*0.12*e.ext; u.body.rotation.y=(player.x<e.x?-1:1)*0.4;
    u.heap.position.x=e.st===1?Math.sin(time*60)*0.04:0; if(e.dead) u.heap.visible=false; },
  mesh(){ const g=new T.Group(), u=g.userData; u.heap=vmesh('w21SnakeHeap',w21mSnakeHeap); u.body=vmesh('w21Snake',w21mSnake); g.add(u.body,u.heap); return g; }});

/* A gust of the sandstorm: a pennant on a pole, and a stretch of desert, x0 to x1, over which the wind blows hard one
   way and then the other, `per` seconds for the round trip, with a lull between in which the pennant droops. The
   pennant always streams the way the wind is going, and the flying sand goes with it. It pushes whoever is in the
   stretch along at `pow` tiles a second squared (not while pounding). It is a pole, and cannot be touched. */
function w21mPole(){ const k='#7a5a3a'; return [[-0.4,0,-0.4,0.8,22,0.8,k],[-1.2,0,-1.2,2.4,0.8,2.4,'#5a3a22'],[-0.7,22,-0.7,1.4,1,1.4,'#ffd23e']]; }
function w21mPennant(){ return [[0,-1.6,-0.1,2.6,3.2,0.2,'#d8503a'],[2.6,-1.3,-0.1,2.4,2.6,0.2,'#fff1d0'],[5,-1,-0.1,2.2,2,0.2,'#d8503a'],[7.2,-0.6,-0.1,1.6,1.2,0.2,'#fff1d0']]; }
defEnemy('dunesGust',{w:0.4,h:2.8,fly:true,heavy:true,harmless:true,fireproof:true,noFreeze:true,solo:true,
  init(e,d){ e.x0=d.x0; e.x1=d.x1+1; e.y0=e.y-1; e.y1=e.y+(d.up||12); e.per=d.per||6; e.pow=d.pow||24; e.t=d.phase||0; e.wd=0; },
  box:()=>null,
  tick(e,dt){ const p=player, u=(e.t%e.per)/e.per, want=u<0.4?-1:u<0.5?0:u<0.9?1:0;
    e.wd+=(want-e.wd)*Math.min(1,dt*3);
    if(!p.dead&&!p.pound&&p.x>e.x0&&p.x<e.x1&&p.y>e.y0&&p.y<e.y1) p.vx+=e.wd*e.pow*dt;
    if(Math.abs(e.wd)>0.3&&Math.random()<dt*28){ const x=e.wd<0?Math.min(e.x1,camX+viewHalfW):Math.max(e.x0,camX-viewHalfW); if(x>=e.x0&&x<=e.x1) spawnPart(x,e.y0+1+Math.random()*7,0.3+Math.random()*1.2,'#f4d498',e.wd*14,-0.3,0,0.8,0.08,0); } },
  anim(e,m,dt,time){ const u=m.userData, w=e.wd; u.pen.rotation.y=w<0?Math.PI:0; u.pen.rotation.z=-1.2*(1-Math.abs(w))+Math.sin(time*14)*0.08*Math.abs(w); u.pen.scale.y=0.6+0.4*Math.abs(w); },
  mesh(){ const g=new T.Group(), u=g.userData; g.add(vmesh('w21Pole',w21mPole)); u.pen=vmesh('w21Pennant',w21mPennant); u.pen.position.set(0,21*S8,0); g.add(u.pen); return g; }});

/* The Grumblobs here are steamed dumplings, pleated on top and cross about it */
function w21mDumpling(){ const c='#fff4dc', l='#ffffff', d='#e8d6b0', b=w21Dome(c,3.8,6.6,true);
  b.push(...eye(-2.8,2.4,3.1,2.2,1.9,1,1,1.0,0.3),...eye(0.6,2.4,3.1,2.2,1.9,1,1,0.2,0.3),[-3,4.4,3.2,2.6,0.6,0.4,'#8a5a3a'],[0.4,4.4,3.2,2.6,0.6,0.4,'#8a5a3a'],
    [-1.4,1.2,3.3,2.8,0.6,0.2,'#8a5a3a'],[-3.6,1.6,2.9,1.2,0.8,0.2,'#ffb3c7'],[2.4,1.6,2.9,1.2,0.8,0.2,'#ffb3c7'],[-3.2,0,-1.5,2.4,0.8,3.6,'#c8643c'],[0.8,0,-1.5,2.4,0.8,3.6,'#c8643c'],[-3,0.3,-3,6,0.3,6,d]);
  return b; }

/* ---------- blocks ---------- */
/* the bouncy blocks are dumplings: a soft white bun, pleated on top, with a sleepy face */
BOUNCE_LOOKS.dunesDumpling=function(g,part,c){ PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[2],0,14,16,2); PX(g,c[2],15,0,1,16); PX(g,c[1],0,0,1,16);
  if(part===0){ for(let i=0;i<6;i++){ const a=i/6*6.283; PX(g,c[2],8+Math.round(Math.cos(a)*5),8+Math.round(Math.sin(a)*5),2,1); } PX(g,c[2],7,7,2,2); return; }
  for(let x=1;x<16;x+=3) PX(g,c[2],x,0,1,3);
  PX(g,INK,4,8,3,1); PX(g,INK,9,8,3,1); PX(g,INK,7,11,2,1); PX(g,'#ffb3c7',2,10,2,1); PX(g,'#ffb3c7',12,10,2,1); };

/* ---------- the theme ---------- */
THEMES.dunes={ music:'dunes', air:'wind',
  sky:['#7ab8e0','#d8ecf0','#fff2cc'], skyMid:0.5, glowCol:0xfff4d0, sunGlow:0.75, cloud:0.12, cloudCol:'#fffaf0', cloudShade:'#f0e0c0', cloudY:0.78, spokes:0.4,
  fog:0xf8e8c4, fogNear:22, fogFar:170,
  hemiSky:0xfff6e4, hemiGround:0xe0b068, hemiI:0.66, sunI:0.74, sunCol:0xfff0d0, sunDir:[-0.4,0.8,0.45],
  top:'#f2c868', topS:['#ffd97f','#e3b452','#f7d98a','#f8dc94'], dirt:'#d8a050', dirtS:['#c48a40','#e6b264','#b47a34'], cap:'#f2c868', capL:'#ffe39a', capD:'#b9812f',
  brick:['#e0703c','#a3441c','#ff9f6b'], hard:['#e8c58a','#fbe3b5','#b08a52'], pipe:['#2bb5a6','#8ff0e2','#1b8176','#0e4a44'],
  semi:'slab', semiCols:['#d8a860','#f4d08a','#9a6e34'], plat:['#ff7f6b','#c94f3f'], dust:'#ffe6b0', back:-6, fringe:['#e3b452','#ffd97f','#c9b24a','#f7d98a'],
  liquid:{kind:'quicksand',a:'#d99a3a',b:'#f7d27a',op:1,mask:0.7,mirror:0,glint:'#ffe8a8',flow:0.25}, pool:{kind:'water',a:'#2fb8c8',b:'#e0fff8',op:0.66},
  bounce:{kind:'dunesDumpling',cols:['#fff4dc','#ffffff','#e0c89a']}, bounceCol:'#fffaf0',
  sticky:['#d8a450','#f0c878','#a87a34'], stickyCol:'#e8c070', crack:['#e8c58a','#fbe3b5','#b08a52'],
  rope:['#c8a060','#8a6a34','#ffd23e'], bumper:['#3f9aa6','#fff1d0','#ffd23e'], door:['#8a5a2a','#c8843a','#ffd23e'],
  geyser:['#bff0ff','#ffffff'], heapCol:'#e8bc62', rollerCol:'#e8b862', kiteCols:['#d8503a','#3f9aa6','#ffd23e','#ff8fc7','#ffffff'],
  disc:['#ffe890','#fff0b0','#d89a30'], discX:0.4, bloom:0.9, hi:0.15, rays:0.3, sat:1.04, haze:0.0012, grade:{shadow:[1.0,0.97,1.02],high:[1.06,1.02,0.94]},
  skins:{blob:w21mDumpling, roller:w21mSandBall},
  looks:[null,
    /* 21-2: noon, and a sandstorm blowing in: an ochre sky, the far view lost in flying sand */
    {sky:['#c89048','#e8b870','#f4d498'],fog:0xe8c088,fogNear:6,fogFar:80,sunI:0.6,hemiI:0.7,sunCol:0xffe0b0,sunDir:[-0.2,0.9,0.4],cloud:0,spokes:0,rays:0.2,sunGlow:0.5,
      disc:['#fff0c0','#ffe0a0','#c89048'],haze:0.0019,storm:true,grade:{shadow:[1.02,0.96,0.9],high:[1.06,1.0,0.88]}},
    /* 21-3: afternoon at the oasis: a deeper blue, long warm light, palms round the water */
    {sky:['#3f8ee0','#a8d8f4','#ffe8b8'],fog:0xf4e4c0,sunCol:0xffe8c0,sunDir:[-0.6,0.62,0.5],cloud:0.3,cloudY:0.72,oasis:true,rays:0.4,
      grade:{shadow:[0.98,0.97,1.04],high:[1.06,1.02,0.95]}},
    /* 21-4: inside the great pyramid: sandstone halls by torchlight */
    {sky:['#2a1a10','#4a2e1a','#6a4a2a'],fog:0x3a2414,fogNear:4,fogFar:40,hemiSky:0xffd8a0,hemiGround:0x6a4428,hemiI:0.5,sunI:0.3,sunCol:0xffc890,sunDir:[-0.3,0.9,0.3],
      cloud:0,spokes:0,rays:0,sunGlow:0,inside:true,lit:true,air:'drips',haze:0.0004,darkAmb:0x4a3020,bloom:1.1,grade:{shadow:[1.0,0.92,0.86],high:[1.08,1.0,0.9]}},
    /* 21-5: sunset on the pyramid's face, the first stars coming out over the dunes */
    {sky:['#3a2a6e','#e0709a','#ffc070'],fog:0xe8a888,sunCol:0xffb890,hemiSky:0xffd8c8,hemiGround:0xb87858,hemiI:0.58,sunI:0.6,glowCol:0xff9a60,sunGlow:1.1,sunDir:[-0.75,0.38,0.5],
      disc:['#ff8a3a','#ffd08a','#c8501a'],discX:-0.5,stars:0.45,cloud:0.35,cloudCol:'#ffc8b0',cloudShade:'#b06888',rays:0.55,lit:true,air:'crickets',
      grade:{shadow:[1.0,0.92,1.06],high:[1.08,0.98,0.9]}}],

  /* The far view: the sand running back from the lane into rows of dumpling dunes, pale with distance; pyramids in
     the haze with gilded capstones; palms round pools of water; a camel train plodding along a crest. In the storm the
     sand flies sideways and the distance is lost; at the oasis the pools come close. Inside the pyramid it is all
     sandstone walls, painted columns and torches. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar;
    if(TH.inside){
      /* the hall: a back wall in courses of sandstone, painted columns, picture-writing and torches */
      for(let x=-30;x<W+30;x+=4){ for(let y=-2;y<24;y+=1.3) far.push([x,y,-4.6,4.02,1.32,0.6,((x/4+Math.round(y/1.3))%2)?'#a87a48':'#9a6e40']); }
      for(let x=4;x<W;x+=12){ far.push([x-0.9,-2,-4.2,1.8,26,1.2,'#c8964e'],[x-1.1,-2,-4.1,2.2,0.6,1.2,'#3f9aa6'],[x-1.1,9,-4.1,2.2,0.5,1.2,'#d8503a']);
        for(let y=1;y<8;y+=1.2) far.push([x-0.7,y,-3.05,1.4,0.5,0.1,pick(R,['#3f9aa6','#d8503a','#ffd23e','#2c2447'])]);
        gf.push([x+5.6,6.4,-3.9,0.5,0.8,0.5,'#ffb02e'],[x+5.7,7,-3.8,0.3,0.5,0.3,'#fff3a0']); far.push([x+5.5,5.6,-4,0.7,0.8,0.7,'#5a3a22']);
        lamps.push({x:x+5.85,y:6.8,z:-3.5,col:0xffb060,power:1.3,reach:7}); }
      /* friezes of picture-writing between the columns: eyes, birds, waves */
      for(let x=0;x<W;x+=12) for(let i=0;i<5;i++){ const px=x+1.6+i*1.6, y=3.5+R()*2; far.push([px,y,-4,0.9,0.9,0.1,pick(R,['#3f9aa6','#2c2447','#d8503a'])],[px+0.2,y+1.1,-4,0.5,0.2,0.1,'#ffd23e']); }
      S.addWeather('dust',{n:60,size:[0.07,0.07],vel:[0.05,-0.1,0],cols:['#ffd8a0','#ffe8c0'],op:0.6});
      return; }
    const storm=!!TH.storm, oasis=!!TH.oasis;
    /* sand from the lane back to the dunes */
    for(let x=-80;x<W+80;x+=16) far.push([x,-8,-60,16.05,9.8,53.6,x%32?'#f0c670':'#ecc068']);
    /* ripples in the sand */
    for(let x=-70;x<W+70;x+=2+R()*3) far.push([x,1.79,-8-R()*30,2+R()*3,0.04,0.25,'#d8a858']);
    /* the oasis pools and their palms */
    const poolGap=oasis?26:70;
    for(let x=-40+R()*30;x<W+40;x+=poolGap+R()*poolGap){ const z=oasis?-14-R()*6:-26-R()*16, w=6+R()*8, d=3+R()*3;
      far.push([x-w/2,1.76,z-d,w,0.08,d,'#2fb8c8'],[x-w/2-0.4,1.74,z-d-0.4,w+0.8,0.06,d+0.8,'#7ab84a']); S.soft.push([x-w/3,1.86,z-d/2,w*0.5,0.02,0.2,'#e0fff8']);
      for(let i=0;i<3+R()*4;i++) put(far,w21fPalm(R),x-w/2-1+R()*(w+2),1.8,z-d-0.6+R()*(d+1.2)); }
    /* dumpling dunes in rows, the near ones gold and the far ones pale */
    for(let x=-60;x<W+60;x+=14+R()*12) w21Dune(far,x,1.4,-22-R()*8,3.5+R()*3,pick(R,['#f4c46a','#eeb85e','#f6cc78']));
    for(let x=-80;x<W+80;x+=22+R()*16) w21Dune(far,x,1.2,-44-R()*10,7+R()*5,pick(R,['#f2cc84','#eec27a','#f4d490']));
    for(let x=-100;x<W+100;x+=36+R()*24) w21Dune(far,x,0.8,-90-R()*20,14+R()*8,pick(R,['#f2dcae','#eed6a6','#f4e0b8']));
    /* pyramids in the haze, a great one and its little sisters */
    for(let x=30+R()*20;x<W+40;x+=80+R()*60){ const z=-66-R()*10, w=34+R()*12; w21Pyr(S,x,1,z,w,12,'#e8a858');
      w21Pyr(S,x+w*0.75,1,z-8,w*0.5,8,'#dc9c50'); if(R()<0.6) w21Pyr(S,x-w*0.7,1,z-4,w*0.38,7,'#e0a454'); }
    /* a camel train on the crest of the dunes */
    for(let i=0;i<Math.max(1,Math.round(W/150));i++){ const z=-15-R()*3, x0=R()*W, sp=0.35+R()*0.2, n=3+((R()*3)|0), span=W+80, ms=[];
      for(let k=0;k<n;k++){ const m=new T.Mesh(geo('w21Camel',w21fCamel,1),MAT.vox); world.add(m); ms.push(m); }
      critters.push({tick(dt,time){ for(let k=0;k<ms.length;k++){ const x=((x0+time*sp-k*2.2)%span+span)%span-40; ms[k].position.set(x,1.8+Math.abs(Math.sin(time*3+k))*0.04,z); } }}); }
    if(!storm) for(let x=-50;x<W+50;x+=24+R()*30) S.addCloud(x,13+R()*6,-50-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.5),0.3+R()*0.3);
    skyDisc(TH.disc,null,15);
    if(storm){ S.addWeather('sand',{n:420,op:0.55});
      S.addWeather('sand',{n:60,z:6,size:[0.9,0.05],vel:[-16,-0.6,0],op:0.45,box:[46,18,4]});
      S.addWeather('dust',{n:120,size:[0.08,0.08],vel:[-6,-0.2,0],cols:['#f4d498','#e8b870'],op:0.7}); }
    else { S.addWeather('dust',{n:60,size:[0.07,0.07],vel:[-0.8,0.05,0],cols:['#fff4d8','#ffe6b0'],op:0.75});
      S.addWeather('sand',{n:40,op:0.3,vel:[-6,-0.3,0],box:[46,4,9]}); }
    if(TH.stars) S.addWeather('star',{n:60,box:[46,10,9],z:-30});
    for(let x=12;x<W;x+=18+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,TH.lit?'#ffc0a0':'#fff4d0',-0.4);
  },
  /* On the sand: palms, saguaros, clay pots, broken obelisks, bleached skulls, small dumplings of sand and dry
     tufts; at sunset and indoors, torches. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit, inside=!!TH.inside;
    if(lit&&r<0.06&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.6,2.6); put(S.near,w21dTorch(),x,y,z); put(S.glow,w21dFlame(),x,y+10,z);
      lamps.push({x:x/8,y:D.ty+1.5,z:z/8,col:0xffb060,power:1.4,reach:6.5}); }
    else if(!inside&&r<0.1&&D.free(7)&&D.open) put(S.flora,w21dPalm(R),D.jx(),y,D.zb(3.4,5.4),0.15);
    else if(!inside&&r<0.15&&D.free(4)&&D.open) put(S.near,w21dCactus(R),D.jx(),y,D.zb(2.4,4.8));
    else if(r<0.18&&D.free(3)&&D.open) put(S.near,w21dObelisk(R),D.jx(),y,D.zb(2.6,4.6));
    else if(r<0.26&&D.free(1)) put(S.near,w21dPot(pick(R,w21Pots)),D.jx(),y,D.zb(1.5,4));
    else if(r<0.3) put(S.near,w21dSkull(),D.jx(),y,D.zb(1.4,3.6));
    else if(!inside&&r<0.42) put(S.near,w21dMound(pick(R,w21Sand)),D.jx(),y,D.zb(1.6,4.8));
    else if(!inside&&r<0.56) put(S.flora,dTuft(pick(R,['#c9b24a','#b8a040','#d6bf52'])),D.jx(),y,D.zb(1.2,4.4),1.2);
    const f=R();
    if(f<0.14) put(S.near,dRock(pick(R,['#e0b068','#d8a858','#c8964e'])),D.jx(),y,D.zf());
    else if(!inside&&f<0.26) put(S.flora,dTuft('#d6bf52'),D.jx(),y,D.zf(),1.2);
    else if(f<0.3) put(S.near,scaled(w21dPot(pick(R,w21Pots)),0.6),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w21Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* quicksand: a strip one tile deep over the pit, sticky sand with pale patches that sink away when stood on */
function w21Quick(B,x0,x1,pat){ for(let x=x0;x<=x1;x++){ const c=pat?pat[(x-x0)%pat.length]:'Y'; B.row(x,1,c==='K'?'K':'Y'); } return B; }

/* 21-1: Dumpling Dunes. A pale morning over the dunes: round dumpling hills to run over, the first Scarab and his ball
   of sand, a Prickle up on a ledge, the first quicksand (slow, and the pale patches sink), dumplings to bounce on, a
   Sand Snake in the way, and a long flat stretch made for Zig, with boost pads over a pit of sand and a high road whose
   gap only the quickest can clear. A pipe leads down into a little tomb. */
function w21l1(){
  const B=LevelBuilder(276,'dunes');
  B.room(0,240).room(245,275,0,15,true);
  B.ground(0,59).ground(72,145).ground(154,165).ground(175,240);
  B.sign(4,'The Dumpling Dunes! Prickles lob seeds from the ledges: keep moving.');
  B.coins(8,3,3).row(12,5,'?M?B').enemy('blob',20);
  /* the first dune, and the first drop on its crown */
  B.ground(24,35,3).ground(26,33,4).ground(28,31,5).arc(26,7,6).drop(29,8);
  B.sign(38,'A Scarab rolls sand at you. Jump it, or bounce on the ball!');
  B.enemy('dunesScarab',46);
  /* for Nutmeg: a Prickle on a ledge of coins */
  B.row(51,5,'HHHHH').enemy('prickle',51,6).coins(53,6,3);
  /* the first quicksand */
  B.sign(56,'Quicksand! Slow going, and pale patches sink away. Keep moving.');
  w21Quick(B,60,71,'YYYKYYYYKYYY');
  B.coins(62,4,8).enemy('dunesSnake',79);
  B.row(83,5,'B?B');
  /* dumplings to bounce on, up to a ledge; for Pogo, a ledge too high to jump to */
  B.sign(86,'A dumpling! Land on it to bounce. Hold {jump} to bounce high.');
  B.row(89,2,'J').coinCol(89,5,3).row(91,9,'====').coins(91,10,4).row(99,8,'==').coins(99,9,2);
  B.enemy('blob',96);
  /* the second dune, with a Grumblob on it */
  B.ground(103,114,3).ground(105,112,4).ground(107,110,5).enemy('blob',108,5).arc(104,8,8);
  /* for Tumble: a sandstone hut with a cracked door */
  B.fill(118,2,122,4,HARD).clear(119,2,121,3).cracked(118,2,118,3).coinBox(119,2,121,3);
  B.checkpoint(128);
  B.row(131,5,'?M?').enemy('dunesSnake',137);
  /* a dumpling to bounce high off: the second drop is up on the slab */
  B.row(141,2,'J').row(143,11,'===').drop(144,12).coins(141,6,1);
  /* more quicksand, with a Scarab waiting on the far side */
  w21Quick(B,146,153,'YYKYYKYY');
  B.enemy('dunesScarab',163);
  /* the long flat sands: boost pads to fly the sand pit; for Zig and Pip, a high road with a gap too wide to jump */
  B.sign(156,'Zig is free! Hold {run} and Zig runs like the wind.');
  B.boost(158,162,1).arc(166,6,9);
  B.row(178,2,'J').row(180,9,'==========').coins(181,10,8).row(199,9,'===').coins(199,10,3).row(200,13,'L');
  B.enemy('blob',186).enemy('prickle',194).enemy('dunesSnake',202);
  B.warp(206,2,'in').warp(211,3,'out',true);
  B.stairs(214,5).fill(219,2,219,6,HARD);
  B.goal(222);
  /* the tomb: pound the cracked lid of the crypt for the third drop */
  w21Hut(B,245,275,16);
  B.warp(247,2,'in',true).fill(251,2,266,4,GROUND).clear(253,2,262,3).clear(263,2,264,4).cracked(256,4,257,4).coins(253,5,3);
  B.drop(254,2).coins(258,2,4).row(259,8,'I').warp(270,2,'out');
  return B.L;
}
/* 21-2: Sandstorm Pass. Noon, and the sand gets up: gusts that blow one way and then the other (the pennants tell which),
   pits to jump with the wind at your back, the first Mummies, a rope over a sea of quicksand, crumbling sandstone ledges,
   and stepping stones over the widest pit. A pipe leads down to a sheltered tomb. */
function w21l2(){
  const B=LevelBuilder(290,'dunes');
  B.room(0,258).room(263,289,0,15,true);
  B.ground(0,62).ground(68,75).ground(81,106).ground(119,140).ground(157,183).ground(207,258);
  B.sign(4,'A sandstorm is blowing up. Mind the gusts!');
  B.coins(8,3,3).row(12,5,'B?M?B').enemy('blob',20);
  /* the first gusts, over safe sand */
  B.sign(26,'The pennant streams the way the wind blows. Go with it!');
  B.enemy('dunesGust',38,2,{x0:28,x1:48,per:6,pow:22}).coins(30,3,4).coins(43,3,4);
  /* the first Mummy */
  B.sign(50,'A stomp only unwinds a Mummy. Stomp again, quick!');
  B.enemy('dunesMummy',56);
  /* pits in the wind; the first drop hangs over the first one */
  B.enemy('dunesGust',72,2,{x0:60,x1:84,per:6,pow:22,phase:3}).arc(63,5,5).drop(65,7).arc(76,5,5);
  B.row(88,5,'?B?').enemy('dunesSnake',94);
  /* for Nutmeg: a Prickle on a ledge of coins */
  B.row(98,6,'HHHH').enemy('prickle',98,7).coins(99,7,3);
  /* a rope over the quicksand; for Pip, coins far out */
  B.vine(111,12,6).coins(108,13,9);
  B.checkpoint(124);
  B.row(128,5,'?M?').enemy('dunesMummy',135);
  /* crumbling sandstone over a pit, with the wind getting up */
  B.enemy('dunesGust',139,2,{x0:139,x1:158,per:7,pow:18});
  B.row(143,4,'KKK').row(149,5,'KKK').coins(143,5,3).coins(149,6,3);
  /* a dumpling, held, up to the second drop; for Pogo, a ledge too high to jump to */
  B.row(162,2,'J').row(164,11,'===').drop(165,12).row(172,8,'==').coins(172,9,2);
  B.enemy('dunesScarab',178);
  /* stepping stones over the widest pit, in the gusts */
  B.enemy('dunesGust',182,2,{x0:182,x1:208,per:6,pow:20,phase:1});
  B.row(188,4,'===').row(194,5,'===').row(200,4,'===').coins(188,5,3).coins(194,6,3).coins(200,5,3);
  B.enemy('dunesSnake',212).enemy('blob',217);
  /* for Tumble: a sandstone hut with a cracked door */
  B.fill(221,2,225,4,HARD).clear(222,2,224,3).cracked(225,2,225,3).coinBox(222,2,224,3);
  B.warp(227,2,'in').warp(231,3,'out',true);
  B.stairs(233,4).fill(237,2,237,5,HARD);
  B.goal(240);
  /* the sheltered tomb: a Mummy on guard, and a dumpling up to the shelf with the third drop */
  w21Hut(B,263,289,16);
  B.warp(265,2,'in',true).enemy('dunesMummy',271).row(275,2,'J').row(277,10,'====').drop(279,11).coins(277,11,2).row(282,5,'?L?').warp(285,2,'out');
  return B.L;
}
/* 21-3: Oasis Springs. An afternoon at the oasis: a deep pool to swim with Puffers in it, springs spouting out of a
   quicksand marsh to ride from one to the next, palms and Prickles along the bank, a great lake to swim across with
   something up high for a strong swimmer, and a spring in a hidden grotto. */
function w21l3(){
  const B=LevelBuilder(266,'dunes');
  B.room(0,234).room(239,265,0,15,true);
  B.ground(0,65).ground(86,234);
  B.sign(4,'The oasis! Cool water at last.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('blob',18);
  /* the first pool, up on the dune: the first drop on the bottom, and for Splosh, coins all along it */
  B.stairs(22,4).ground(26,58,6).clear(29,2,55,5).water(29,2,55,5).stairs(59,4,-1);
  B.sign(25,'Under water, tap {jump} to swim up. At the top, {jump} leaps out.',6);
  B.coins(31,2,6).drop(42,3).coins(46,2,7).enemy('puffer',36,4,{rx:2.5}).enemy('puffer',50,3,{rx:2});
  /* springs in the quicksand marsh: ride one up, jump to the next. The second drop is high over the middle one. */
  B.sign(64,'Springs! Ride one up and jump from the top.');
  B.fill(70,0,70,3,HARD).fill(76,0,76,3,HARD).fill(82,0,82,3,HARD);
  B.geyser(70,4,6,4,0).geyser(76,4,6,4,1.4).geyser(82,4,6,4,2.8).drop(76,14).coins(73,12,1).coins(79,12,1);
  B.enemy('dunesSnake',92).row(96,5,'?B?');
  B.checkpoint(104);
  B.row(108,5,'?M?').enemy('dunesScarab',113);
  /* the great lake: swim it. For Splosh, a ledge high over the water; Puffers about. */
  B.stairs(116,4).ground(120,156,6).clear(122,2,153,5).water(122,2,153,5).stairs(157,4,-1);
  B.coins(124,2,8).coins(140,3,8).enemy('puffer',131,4,{rx:3}).enemy('puffer',145,3,{rx:3}).enemy('jelly',138,4,{ry:1});
  B.row(129,12,'==').coins(129,13,2);
  B.enemy('dunesMummy',166).row(170,5,'B?B');
  /* for Nutmeg: a Prickle on a ledge of coins; for Rocko: coins on a bed of cactus spines */
  B.row(176,6,'HHHH').enemy('prickle',176,7).coins(177,7,3);
  B.row(184,5,'HHHHH').spikes(185,187,6).coins(185,7,3);
  B.enemy('dunesScarab',194);
  B.warp(197,2,'in').enemy('dunesSnake',201).warp(204,3,'out',true);
  B.stairs(207,4).fill(211,2,211,5,HARD);
  B.goal(216);
  /* the hidden grotto: a spring up to the shelf with the third drop */
  w21Hut(B,239,265,16);
  B.warp(241,2,'in',true).coinBox(245,3,247,4).geyser(250,2,9,4).row(252,11,'===').drop(253,12).coins(252,12,1).row(257,5,'?L?').warp(261,2,'out');
  return B.L;
}
/* 21-4: The Pyramid's Heart. Inside, by torchlight: a hall of Mummies, a stair with boulders bouncing down it and a
   door at the top, a key carried to a locked gate, slabs that sink the red stones or raise a blue bridge for a few
   seconds, a gallery up through a door, a low passage for Tumble, a last boulder run, and a vault down a pipe whose
   treasure is locked away. */
function w21l4(){
  const B=LevelBuilder(270,'dunes');
  B.room(0,236).room(241,269,0,15,true).set('dark',0.5).set('lightR',6);
  B.fill(0,12,204,15,HARD).ground(0,139).ground(153,236);
  B.sign(3,'Into the great pyramid. Stay near the torches!');
  B.coins(7,3,3).row(10,5,'?M?');
  B.row(15,5,'B?B').drop(16,7).enemy('dunesMummy',22).enemy('batty',27,7,{rx:3,ry:1});
  /* the boulder stair: climb against the boulders to the door at the top */
  B.row(30,2,'H');
  B.sign(33,'Boulders! Hop over them, or bounce on top.');
  B.stairs(36,6).ground(42,70,8).fill(67,8,70,11,HARD).chute(67,8,3.2,-1).coins(48,9,8);
  B.door(63,8,'a').door(74,2,'a');
  /* the key and the gate */
  B.sign(78,'A key opens lock blocks. Carry it to the gate!');
  B.coins(76,3,3).row(84,6,'HHH').key(85,7).enemy('batty',88,9,{rx:2,ry:0.5}).enemy('dunesMummy',92);
  B.locks(100,2,100,11);
  /* the first slab: the red stones sink for eight seconds */
  B.sign(104,'Step on the slab and the red stones sink a while. Run!');
  B.button(107,2,8).fill(116,2,116,11,RED);
  B.checkpoint(121);
  B.row(124,5,'?M?').enemy('dunesMummy',131);
  /* the second slab raises a blue bridge over the quicksand */
  B.sign(134,'The blue stones stand only while a slab ticks.');
  B.button(137,2,6).row(140,2,'UUUUUUUUUUUUU').coins(141,5,11).enemy('batty',146,7,{rx:3,ry:0.6});
  /* a gallery up through a door, with the second drop; below, a low passage for Tumble */
  B.fill(156,9,184,11,HARD).clear(156,12,184,14).door(158,2,'g').door(160,12,'g');
  B.coins(163,12,10).drop(178,12).row(182,14,'I');
  B.enemy('dunesMummy',165).fill(170,2,176,4,HARD).clear(170,2,176,2).coins(171,2,5);
  /* the last boulders, dropping off a ledge */
  B.row(190,5,'HHHHHH').chute(195,6,3.6,-1).enemy('dunesMummy',199);
  B.warp(202,2,'in').warp(207,3,'out',true);
  B.stairs(210,4).fill(214,2,214,5,HARD);
  B.goal(218);
  /* the vault: a dumpling up to the key, and the third drop locked away */
  w21Hut(B,241,269,16);
  B.warp(243,2,'in',true).enemy('dunesMummy',249).row(252,2,'J').row(253,9,'===').key(254,10).coins(253,10,1);
  B.fill(257,2,263,6,HARD).clear(258,2,262,4).locks(257,2,257,4).drop(260,2).coins(258,3,5).coins(258,4,5).warp(265,2,'out');
  return B.L;
}
/* 21-5: Sunset on the Pyramid. The finale, a climb: up the great pyramid's face step by step at sunset, against boulders
   let loose from hatches in the steps, past Prickles on their balconies and a Mummy on the stair, to a thunderplum
   whose bolt opens a shrine on the summit. Then down the sheer far side on sandstone ledges that fall away, over
   quicksand, and a last run across the sands in the dusk. */
function w21l5(){
  const B=LevelBuilder(250,'dunes',34);
  B.ground(0,35);
  /* the face: twelve steps of five, two up each, to the summit at 26 */
  for(let i=0;i<12;i++) B.ground(36+5*i,128,4+2*i);
  B.sign(4,'The great pyramid! Up to the top, and down to the oasis.');
  B.coins(8,3,3).row(11,5,'?M?').enemy('dunesScarab',24).enemy('dunesSnake',30);
  /* a thunderplum on the second step, and the first drop above the third */
  B.row(42,9,'?T?').drop(48,11);
  B.sign(47,'Boulders from the hatches! Hop them, or bounce on top.',8);
  B.chute(56,10,4,-1).chute(71,16,4.4,-1,1.5).chute(86,22,4,-1,3);
  B.coins(52,11,3).coins(67,17,3).coins(82,23,3);
  /* for Nutmeg: a Prickle on a balcony of coins; a Mummy on the stair */
  B.row(61,19,'HHHH').enemy('prickle',61,20).coins(62,20,3).enemy('dunesMummy',69,16);
  /* a dumpling, held, up to a ledge with the second drop; for Pogo, a ledge too high to jump to */
  B.row(77,20,'J').row(79,29,'===').drop(80,30).row(73,23,'==').coins(73,24,2);
  /* the summit */
  B.checkpoint(96,26);
  B.row(101,29,'?M?').enemy('dunesMummy',108,26).enemy('prickle',121,26);
  /* the shrine on the summit: its door is cracked, and only a bolt (or a dash) will open it */
  B.sign(110,'A shrine! Its door is cracked stone. A bolt would break it.',26);
  B.fill(113,26,117,28,HARD).clear(114,26,116,27).cracked(113,26,113,27).drop(115,26,'storm').coins(116,26,1);
  /* down the sheer far side on ledges that fall away; for Pip, coins far out */
  B.fall(131,22,3).fall(136,18,3).fall(141,14,3).fall(146,10,3).fall(151,6,3).coins(134,27,8);
  B.ground(157,249);
  B.enemy('dunesSnake',164).row(168,5,'B?B').row(170,9,'I').enemy('dunesScarab',176);
  /* for Rocko: coins on a bed of cactus spines; for Tumble, a sandstone hut with a cracked door */
  B.row(182,5,'HHHHH').spikes(183,185,6).coins(183,7,3);
  B.fill(190,2,194,4,HARD).clear(191,2,193,3).cracked(190,2,190,3).coinBox(191,2,193,3);
  B.enemy('dunesMummy',200).enemy('blob',206).enemy('dunesSnake',212);
  B.stairs(215,5).fill(220,2,220,6,HARD);
  B.goal(226);
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:21,name:'Dumpling Dunes',theme:'dunes',levels:[w21l1,w21l2,w21l3,w21l4,w21l5],
  map:{
    /* golden sand, paler on the crests, with a darker ripple here and there */
    ground:(h,p)=>[h>=3&&p>0.6?['#f8dc94','#f4d48a']:p<0.3?['#eebc62','#e8b45a']:['#f2c868','#ecc060'],['#d8a050','#c48a40']],
    pond:['#8ff0e2','#2fb8c8','#1b8176'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(2.2)) M.put(M.flora,w21dPalm(c.R),c.x,c.y,c.z,0.5,0.15);
      else if(r<0.16&&c.clear(1.6)) M.put(M.land,w21dCactus(c.R),c.x,c.y,c.z,0.6);
      else if(r<0.3) M.put(M.land,w21dMound(w21Sand[(c.r2*w21Sand.length)|0]),c.x,c.y,c.z,0.9);
      else if(r<0.36) M.put(M.land,w21dPot(w21Pots[(c.r2*w21Pots.length)|0]),c.x,c.y,c.z,0.7);
      else if(r<0.4) M.put(M.land,w21dSkull(),c.x,c.y,c.z,0.7);
      else if(r<0.52) M.put(M.flora,dTuft('#c9b24a'),c.x,c.y,c.z,0.8,1); },
    /* the great pyramid, its gold capstone glinting, with palms round a pool at its foot */
    landmark(M,x,y,z){ const w=2.6, n=7, hh=w*0.55/n;
      for(let k=0;k<n-1;k++){ const ww=w*(1-k/n); M.land.push([x-ww/2,y+k*hh,z-0.3-ww/2,ww,hh,ww,k%2?'#e2ad5c':'#ecba68']); }
      const cw=w/n; M.part([[-cw*4,0,-cw*4,cw*8,hh*8.8,cw*8,'#ffd23e']],x,y+(n-1)*hh,z-0.3,1,MAT.glow);
      M.mote({kind:2,x,y:y+n*hh+0.05,z:z-0.3+cw/2,col:'#fff3a0',size:0.09,span:0.3,rate:0.6});
      M.land.push([x+0.7,y+0.01,z+0.75,0.8,0.04,0.5,'#2fb8c8'],[x+0.62,y,z+0.68,0.96,0.03,0.64,'#7ab84a']);
      for(const q of [[0.55,0.7],[1.55,0.85],[1.2,1.25]]) M.put(M.flora,w21dPalm(rng(q[0]*100|0)),x+q[0],y,z+q[1],0.35,0.15);
      M.lamp(x,y+1.2,z+0.6,0xffe0a0,0.9,5); }
  }});
