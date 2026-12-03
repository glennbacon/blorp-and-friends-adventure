/* ================= World 36: Snowcone Summit ================= */
/* The High Places begin on a sunny, sweet mountain: peaks heaped up like snowcones with cherry, blueberry and lemon
   syrup running down their snow, pines bowed under it, frozen falls on the cliffs, a ski village of log cabins with
   their windows lit, candy-striped piste poles, sleds and skis stood in the drifts, and snow coming down all the time.
   Underfoot the ground is often ice, which slides; icicles hang in rows from every ledge and drop on whoever passes
   under them; snowballs come rolling down the slopes; the ski lift's gondolas and chairs carry the hero over the
   chasms; the wind blows hard on the ridge; an avalanche comes down at sunset; and the frostberry's frost form walks on
   ice as on dry ground. From a pink morning in the village, by the noon wind on the ridge and the blue dark of the ice
   cave, to sunset in the avalanche and the summit under the stars. Its own creatures are the Snowpelter, a snowman
   who throws snowballs; the Tobogganeer, a penguin in a bobble hat who slides at the hero on his belly; and the Yeti
   cub, who jumps whenever the hero does. Its Grumblobs are snowcones in paper cups, its rollers are snowballs and its
   icicles are tipped with syrup. */

/* ---------- the tune ---------- */
/* @song */
/* F major, the first game's mountain tune: the same tumbling line down the chord and back up, now rung out on a music
   box over plucked strings, an accordion pad, a sleigh-bell shaker and a walking bass. After the tune and its answer
   it climbs to B flat, and a middle section in long notes goes up the mountain in the wind, through D minor, before
   the tune comes home. */
SONGS.snow=(()=>{
  const a ='C6 . A5 . F5 . A5 C6  D6 - C6 . A5 - . .  A5 . F5 . D5 . F5 A5  C6 - A5 . F5 - . .  ';
  const a2='C6 . A5 . F5 . A5 C6  D6 - C6 . A5 - G5 .  A5 . F5 . D5 . F5 A5  G5 - E5 . C5 - . .  ';
  const b ='D6 . Bb5 . F5 . Bb5 D6  F6 - D6 . Bb5 . D6 .  E6 . C6 . G5 . C6 E6  G6 - E6 C6 G5 C6 E6 G6  ';
  const b2='D6 . Bb5 . F5 . Bb5 D6  F6 - D6 . Bb5 . D6 .  E6 . C6 . G5 . C6 E6  F6 - - . . . . .  ';
  const c ='A5 - - - G5 - F5 -  E5 - - - D5 - - -  F5 - - - D5 - Bb4 -  C5 - - - A4 - - -  '+
           'Bb4 - D5 - F5 - Bb5 -  A5 - - - G5 - F5 -  G5 - A5 - Bb5 - C6 -  C6 - - - - - . .  ';
  const lead=a+a2+b+b2+c+a+b2;
  const ch='F F Dm Dm  F F Dm C  Bb Bb C C  Bb Bb C F  Dm Am Bb F Bb F Gm C  F F Dm Dm  Bb Bb C F';
  const d1='k r h r s r h r ', d2='k r h k s r ho r ', d3='k r h r s r hr rt ', fill='k r s s s s x . ';
  const four=last=>d1+d2+d3+(last?fill:d2);
  return song({key:'F major',bpm:132,spb:2,bpb:4,ec:0.75,fb:0.3},
    [{w:'sine',v:0.14,h:4,a:0.004,g:0.95,e:1,r:0.35,pan:-0.1},lead],
    [{w:'triangle',v:0.09,g:0.35,lp:[8,1.6],r:0.2,pan:0.32},musArp(ch,8,'1 5 8 5 3^ 5 8 5','F4')],
    [{w:'sawtooth',v:0.02,det:8,a:0.06,s:0.7,g:0.9,lp:[2,2.6],r:0.35,pan:-0.3},musChord(ch,8,'x - - - x - - -','F3')],
    [{w:'triangle',v:0.25,g:0.7},musArp(ch,8,'1 . 5 . 8 . 5 .','F2')],
    [{dr:1,v:0.8},four(0)+four(1)+four(0)+four(1)+four(0)+four(0)+four(1)+four(0)]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w36Syrups=['#ff4f7b','#3fa8ff','#ffd23e','#b06cff','#5fd07a','#ff8a3a'];
const w36Snow=['#ffffff','#f4f9ff','#e8f1fd'];

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a fir bowed under snow: five tiers, each with a cap of snow and a drip down its front */
function w36dPine(R){ const g=pick(R,['#2f8a6a','#2a7f63','#36966f']), d=shade(g,0.78), s='#ffffff', s2='#e2edfb', k=0.9+R()*0.3, b=[[-1.1,0,-1.1,2.2,4.5,2.2,'#7a4e34']];
  for(const q of [[7,4],[5.8,9],[4.5,14],[3.2,19],[1.8,23.5]]){ const r=q[0], y=q[1]*k;
    b.push([-r,y,-r*0.8,2*r,4.2*k,r*1.6,g],[-r+0.5,y,r*0.8-0.2,2*r-1,1.2,0.3,d],[-r-0.2,y+3.3*k,-r*0.8-0.2,2*r+0.4,1.1,r*1.6+0.4,s],[r*0.2-0.4,y+1.8*k,r*0.8,1.4,1.6,0.3,s2],[-r*0.6,y+2.3*k,r*0.8,1,1,0.3,s2]); }
  b.push([-0.7,27.8*k,-0.7,1.4,1.4,1.4,s]); return b; }
/* a log cabin: courses of logs with their ends showing, a gable, a red roof under a thick quilt of snow, a chimney, a
   door with a heart cut in it, and icicles along the eaves. Its windows are a piece of their own that glows. */
function w36dCabin(){ const w='#b06a3e', w2='#94542e', e='#d89868', r='#c8463a', s='#ffffff', s2='#e2edfb', k='#5a3420', b=[[-12,0,-8,24,1.2,16,'#8a6a5a']];
  for(let i=0;i<7;i++){ const y=1.2+i*1.6; b.push([-12,y,-8,24,1.6,16,i%2?w:w2],[-12.8,y+0.2,6.8,1,1.2,1.2,e],[11.8,y+0.2,6.8,1,1.2,1.2,e],[-12.8,y+0.2,-8,1,1.2,1.2,e],[11.8,y+0.2,-8,1,1.2,1.2,e]); }
  for(let i=0;i<6;i++){ const ww=22-i*3.8; b.push([-ww/2,12.4+i*1.6,-7,ww,1.6,14,i%2?w:w2]); }
  for(let i=0;i<7;i++){ const ww=29-i*4; b.push([-ww/2,11.6+i*1.75,-9,ww,0.9,18,r],[-ww/2-0.3,12.5+i*1.75,-9.3,ww+0.6,0.85,18.6,i%2?s:s2]); }
  b.push([-14.6,11,8.4,29.2,0.8,0.4,s],[4.5,17,-3,3,9,3,'#8a8aa0'],[4.2,26,-3.3,3.6,1,3.6,s]);
  /* the door, its heart, the windows' frames and shutters */
  b.push([-2.4,1.2,8,4.8,7.2,0.4,'#7a3a24'],[-2.8,8.4,8,5.6,0.8,0.5,k],[-0.9,5.4,8.3,0.8,0.7,0.2,'#ff8fb0'],[0.1,5.4,8.3,0.8,0.7,0.2,'#ff8fb0'],[-0.5,4.8,8.3,1,0.6,0.2,'#ff8fb0'],[1.2,4,8.4,0.6,0.6,0.3,'#ffd23e']);
  for(const x of [-9.4,5.4]) b.push([x-0.4,3.6,8,4.8,0.6,0.5,k],[x-0.4,8,8,4.8,0.6,0.5,k],[x-0.4,3.6,8,0.6,5,0.5,k],[x+3.8,3.6,8,0.6,5,0.5,k],[x-1.8,3.6,8,1.2,5,0.3,'#3f7ad0'],[x+4.6,3.6,8,1.2,5,0.3,'#3f7ad0'],[x-0.6,3,8.1,5.2,0.6,1.6,s]);
  for(const x of [-13,-9,-4,3.6,8,12.6]) b.push([x,9.8,8.6,0.8,1.4,0.6,'#cfeeff'],[x+0.2,9,8.7,0.4,0.8,0.4,'#eaf8ff']);
  return b; }
function w36dCabinGlow(){ return [[-9.2,4.2,8.1,4.4,3.8,0.12,'#ffd27a'],[5.6,4.2,8.1,4.4,3.8,0.12,'#ffd27a'],[-1.4,15,7.1,2.8,2.6,0.12,'#ffc060'],[-7,0.3,8.3,14,0.5,2,'#ffe0a0']]; }
/* a snowman with a carrot nose, coal buttons, a knitted hat and a scarf */
function w36dSnowman(c){ const s='#ffffff', s2='#e2edfb', b=[[-3,0,-3,6,4.6,6,s],[-3.4,0.6,-2.6,6.8,3.4,5.2,s2],[-2.2,4.6,-2.2,4.4,3.6,4.4,s],[-1.6,8.2,-1.6,3.2,3,3.2,s]];
  b.push([-0.4,1.6,2.6,0.8,0.8,0.3,INK],[-0.4,3.2,2.6,0.8,0.8,0.3,INK],[-0.4,5.8,2.2,0.8,0.8,0.3,INK],[-1.1,9.6,1.6,0.7,0.7,0.2,INK],[0.5,9.6,1.6,0.7,0.7,0.2,INK],[-0.3,8.8,1.6,0.6,0.6,2,'#ff8f3c']);
  b.push([-2.4,7.6,-2.4,4.8,1,4.8,c],[1,4.8,1.8,1.4,3,0.8,c],[-1.7,10.9,-1.7,3.4,1.2,3.4,c],[-1.2,12.1,-1.2,2.4,0.8,2.4,shade(c,0.85)],[-0.6,12.9,-0.6,1.2,1.2,1.2,'#ffffff']);
  b.push([2.2,6,-0.3,4,0.5,0.5,'#6a4a2e'],[5.6,6.4,-0.3,0.5,1.4,0.5,'#6a4a2e'],[-6.2,6.6,-0.3,4,0.5,0.5,'#6a4a2e'],[-6.2,7,-0.3,0.5,1.2,0.5,'#6a4a2e']);
  return b; }
/* a pair of skis stood in the snow, crossed, with poles */
function w36dSkis(c){ const b=[[-2.6,0,-0.4,1.4,12,0.5,c],[1.2,0,-0.4,1.4,12,0.5,c],[-2.6,11.6,-0.4,1.4,0.6,1.2,c],[1.2,11.6,-0.4,1.4,0.6,1.2,c],[-2.5,4,0.1,1.2,1.4,0.5,'#2c2447'],[1.3,4,0.1,1.2,1.4,0.5,'#2c2447']];
  b.push([-0.3,0,-1.2,0.4,9,0.4,'#c9d2e2'],[0.9,0,-1.2,0.4,9,0.4,'#c9d2e2'],[-0.9,1.4,-1.8,1.6,0.3,1.6,'#2c2447'],[0.3,1.4,-1.8,1.6,0.3,1.6,'#2c2447'],[-3.6,0,-2,7.6,1,4,'#ffffff']); return b; }
/* a red sled with curled runners */
function w36dSled(){ const r='#d8403a', l='#ff7060', k='#c9a060'; return [[-5,0,-2.4,10,0.4,0.5,k],[-5,0,1.9,10,0.4,0.5,k],[4.8,0.4,-2.4,0.6,1.6,0.5,k],[4.8,0.4,1.9,0.6,1.6,0.5,k],[-4.6,0.4,-2.4,0.6,1,0.5,k],[-4.6,0.4,1.9,0.6,1,0.5,k],
  [-4.4,1.4,-2.6,9,0.8,5.4,r],[-4.4,2.2,-2.6,9,0.2,5.4,l],[3.6,2.2,-2.6,1,1.6,5.4,r],[-4,2.4,-2.6,0.2,0.2,0.2,r]]; }
/* a snowcone in a striped paper cup, its shaved ice soaked in syrup */
function w36dCone(c){ const s='#ffffff', b=[];
  for(let i=0;i<5;i++){ const r=1.6+i*0.3; b.push([-r,i*1,-r,2*r,1,2*r,i%2?'#ff6b8a':s]); }
  b.push([-3.2,5,-3.2,6.4,1.6,6.4,s],[-2.8,6.6,-2.8,5.6,1.4,5.6,c],[-2,8,-2,4,1,4,c],[-1,9,-1,2,0.8,2,shade(c,1.15)],[-3.3,5.6,-1,6.6,1.2,2,c],[-1,5.2,3.25,2,2.2,0.2,c],[1.4,7,0,0.6,4,0.6,'#ffd23e']);
  return b; }
/* a candy-striped piste pole */
function w36dPole(){ const b=[[-1.6,0,-1.6,3.2,0.8,3.2,'#ffffff']]; for(let i=0;i<7;i++) b.push([-0.5,i*1.8,-0.5,1,1.8,1,i%2?'#ffffff':'#e83a4a']); b.push([-0.7,12.6,-0.7,1.4,0.8,1.4,'#e83a4a']); return b; }
/* a lantern on a post, for the dusk and the dark: the light itself is drawn apart so it can glow */
function w36dLamp(){ const k='#3a3a5a'; return [[-0.5,0,-0.5,1,12,1,k],[-1.6,0,-1.6,3.2,1,3.2,'#ffffff'],[-1.4,11.6,-1.4,2.8,0.6,2.8,k],[-1.4,15,-1.4,2.8,0.8,2.8,k],[-0.6,15.8,-0.6,1.2,0.8,1.2,k],[-0.2,12.2,-1.4,0.4,2.8,0.4,k],[-0.2,12.2,1,0.4,2.8,0.4,k],[-1.6,15.6,-1.6,3.2,0.6,3.2,'#ffffff']]; }
function w36dLampGlow(){ return [[-1,12.2,-1,2,2.8,2,'#ffd27a']]; }
/* a lump of snow, and a blue crystal of ice */
function w36dDrift(R){ const w=3+R()*3; return [[-w,0,-w*0.7,2*w,1.4,w*1.4,'#ffffff'],[-w*0.7,1.4,-w*0.5,w*1.4,1,w,'#f4f9ff'],[-w*0.3,2.4,-w*0.3,w*0.6,0.6,w*0.6,'#ffffff']]; }
function w36dCrystal(c){ const l=shade(c,1.3); return [[-1,0,-1,2,6,2,c],[-0.6,6,-0.6,1.2,1.4,1.2,l],[1,0,-0.6,1.4,3.6,1.2,shade(c,0.9)],[1.2,3.6,-0.3,0.8,0.8,0.6,l],[-2.4,0,0,1.4,2.6,1.2,shade(c,1.1)],[-0.5,1,1,0.4,4,0.1,'#ffffff']]; }

/* far away, in whole tiles: a pine, a cabin, a ski-lift pylon */
function w36fPine(R){ const g=pick(R,['#2f7a62','#2a7060','#357f68']), h=1.6+R()*1.4, b=[[-0.1,0,-0.1,0.2,0.5,0.2,'#6a4430']];
  for(let i=0;i<3;i++){ const r=0.8-i*0.22, y=0.4+i*h*0.3; b.push([-r,y,-r,2*r,h*0.34,2*r,g],[-r-0.03,y+h*0.3,-r-0.03,2*r+0.06,0.1,2*r+0.06,'#ffffff']); }
  return b; }
function w36fCabin(c){ return [[-1.2,0,-0.8,2.4,1.2,1.6,'#a8643a'],[-1.45,1.2,-1,2.9,0.18,2,c],[-1.25,1.38,-0.9,2.5,0.3,1.8,'#ffffff'],[-0.9,1.68,-0.7,1.8,0.3,1.4,'#ffffff'],[-0.5,1.98,-0.5,1,0.25,1,'#ffffff'],[0.5,1.5,-0.3,0.3,0.7,0.3,'#8a8aa0']]; }
function w36fCabinGlow(){ return [[-0.9,0.4,0.81,0.5,0.45,0.04,'#ffd27a'],[0.4,0.4,0.81,0.5,0.45,0.04,'#ffd27a']]; }
function w36fPylon(h){ return [[-0.14,0,-0.14,0.28,h,0.28,'#8a94ab'],[-1.1,h,-0.12,2.2,0.18,0.24,'#6a7490'],[-1.1,h-0.25,-0.1,0.2,0.3,0.2,'#3a3a5a'],[0.9,h-0.25,-0.1,0.2,0.3,0.2,'#3a3a5a']]; }
function w36fChair(c){ return [[-0.04,-1.1,-0.04,0.08,1.1,0.08,'#3a3a5a'],[-0.4,-1.3,-0.3,0.8,0.12,0.6,c],[-0.4,-1.3,-0.32,0.8,0.5,0.1,c],[-0.42,-1.18,-0.3,0.06,0.3,0.6,'#3a3a5a'],[0.36,-1.18,-0.3,0.06,0.3,0.6,'#3a3a5a']]; }
/* A snowcone mountain, in tiles, from its foot at (x,y,z): stacked courses narrowing to a point, rock below the snow
   line and snow above, and syrup poured over the top running down the front in two or three bright stripes. */
function w36Peak(S,x,y,z,w,h,R,glow){ const far=S.far, n=10, rock=pick(R,['#9aa8d8','#a2a6dc','#94a4d0']), cols=[];
  for(let i=0;i<n;i++){ const k=1-i/n, ww=w*k, y0=y+i*h/n, snow=i>=n*0.45, c=snow?(i%2?'#ffffff':'#f2f7ff'):(i%2?rock:shade(rock,0.93)); far.push([x-ww/2,y0,z-ww/2,ww,h/n+0.02,ww,c]); }
  far.push([x-w*0.05,y+h,z-w*0.05,w*0.1,h*0.06,w*0.1,'#ffffff']);
  const ns=2+((R()*2)|0); for(let s=0;s<ns;s++) cols.push(pick(R,w36Syrups));
  cols.forEach((c,s)=>{ const u=(s-(ns-1)/2)*0.16+(R()-0.5)*0.06, len=n*(0.35+R()*0.25);
    for(let i=n-1;i>=n-len;i--){ const k=1-i/n, ww=w*k, y0=y+i*h/n; far.push([x+u*ww*1.4-w*0.04,y0-0.02,z+ww/2-0.05,w*0.08+(i===n-1?w*0.05:0),h/n+0.04,0.12,c]); }
    const ib=Math.max(0,Math.ceil(n-len)), kb=1-ib/n; far.push([x+u*w*kb*1.4-w*0.03,y+ib*h/n-h*0.04,z+w*kb/2-0.05,w*0.06,h*0.05,0.16,shade(c,0.85)]); });
  if(glow) for(let i=0;i<3;i++){ const yy=y+h*(0.15+R()*0.25), kk=1-(yy-y)/h; S.glowFar.push([x+(R()-0.5)*w*kk*0.6,yy,z+w*kk/2+0.02,0.4,0.3,0.05,'#ffd27a']); } }

/* ---------- the world's own creatures ---------- */
/* The Snowpelter: a snowman in a bobble hat who stands his ground and throws snowballs. When the hero comes within
   ten tiles he winds his twig arm back over his head (that is the warning), then lobs a snowball in a high arc at
   where the hero is. Stomp him and he falls to pieces. Face toward +z, the arm a piece of its own. */
function w36mPelter(){ const s='#ffffff', s2='#e2edfb', c='#ff4f7b', b=[[-3.6,0,-3.4,7.2,5,6.8,s],[-4,0.8,-3,8,3.4,6,s2],[-2.8,5,-2.6,5.6,4.2,5.2,s],[-2.2,9.2,-2.2,4.4,4,4.4,s]];
  b.push([-0.4,1.8,3.4,0.8,0.8,0.3,INK],[-0.4,3.4,3.4,0.8,0.8,0.3,INK],[-0.4,6.6,2.6,0.8,0.8,0.3,INK],[-0.4,8,2.6,0.8,0.8,0.3,INK]);
  b.push(...eye(-1.9,10.9,2.2,1.6,1.6,0.8,0.9,0.5,0.3),...eye(0.3,10.9,2.2,1.6,1.6,0.8,0.9,0.3,0.3),[-1.6,12.7,2.25,1.4,0.35,0.2,INK],[0.4,12.7,2.25,1.4,0.35,0.2,INK],[-0.4,9.8,2.2,0.8,0.8,2.4,'#ff8f3c'],[-0.9,9.4,2.3,1.8,0.3,0.2,INK]);
  b.push([-3,8.6,-2.8,6,1.2,5.6,c],[1.6,5.6,2.2,1.6,3.4,0.9,c],[1.6,5.4,2.3,1.6,0.4,1,'#ffffff'],[-2.4,13.2,-2.4,4.8,1.4,4.8,c],[-2.45,13.4,-2.45,4.9,0.4,4.9,'#ffffff'],[-1.6,14.6,-1.6,3.2,0.8,3.2,shade(c,0.85)],[-0.8,15.4,-0.8,1.6,1.4,1.6,'#ffffff']);
  b.push([-6.4,6.6,-0.3,3.8,0.5,0.6,'#6a4a2e'],[-6.4,7,-0.3,0.5,1.2,0.6,'#6a4a2e'],[-5.2,6.2,-0.3,0.5,0.6,0.6,'#6a4a2e']);
  return b; }
function w36mPelterArm(){ const k='#6a4a2e'; return [[0,-0.3,-0.3,4.2,0.6,0.6,k],[3.6,-0.3,-0.3,0.5,1.4,0.6,k],[2.4,-0.8,-0.3,0.5,0.6,0.6,k],[3.4,0.2,-1,1.8,1.8,1.8,'#ffffff']]; }
defEnemy('snowPelter',{w:0.9,h:1.8,stomp:true,
  init(e){ e.st=0; e.stT=1+Math.random()*1.2; e.wind=0; },
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt); e.stT-=dt;
    if(e.st===0){ e.wind=Math.max(0,e.wind-dt*4);
      if(e.stT<=0){ if(!p.dead&&!p.goal&&Math.abs(p.x-e.x)<10&&Math.abs(p.x-e.x)>1.2&&onScreen(e)){ e.st=1; e.stT=0.6; } else e.stT=0.4; } }
    else { e.wind=Math.min(1,e.wind+dt*2.2);
      if(e.stT<=0){ e.st=0; e.stT=2.4; e.wind=0; throwAt(e.x+0.3,e.y+e.h+0.3,clamp((p.x-e.x)*0.9,-7,7),10,mSnowball,'snowball',{r:0.32,col:'#ffffff',scale:0.9}); if(onScreen(e,1)){ soundAt(e.x); sfx.spit(); } } } },
  anim(e,m,dt,time){ const u=m.userData; u.arm.rotation.z=0.3+e.wind*2.2+(e.st===1?Math.sin(time*30)*0.06:0); u.body.rotation.y=(player.x>e.x?1:-1)*0.35; u.body.rotation.z=Math.sin(time*2+e.x)*0.03; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=new T.Group(); u.body.add(vmesh('w36Pelter',w36mPelter)); u.arm=vmesh('w36PelterArm',w36mPelterArm); u.arm.position.set(2.6*S8,7*S8,0); u.body.add(u.arm); g.add(u.body); return g; }});

/* The Tobogganeer: a penguin in a bobble hat. He waddles his beat, turning before an edge, until he sees the hero
   ahead of him on his own level; then he crouches and flaps (the warning), flops onto his belly and toboggans at him,
   fast, for a couple of seconds (further on ice), and gets up again. Lying down he is low: jump him, or stomp him.
   Face toward +z; lying, the model is turned on its front. */
function w36mPenguin(){ const k='#2c3a5c', w='#ffffff', o='#ff9a2e', c='#3fa8ff', b=[[-2.8,0.8,-2.6,5.6,6.4,5.2,k],[-2.2,7.2,-2.2,4.4,2.4,4.4,k],[-2,1.2,2.4,4,5.4,0.4,w],[-1.4,6.6,2.4,2.8,1.4,0.4,w]];
  b.push(...eye(-1.6,7.6,2.2,1.4,1.4,0.7,0.8,0.5,0.3),...eye(0.2,7.6,2.2,1.4,1.4,0.7,0.8,0.2,0.3),[-0.6,6.8,2.4,1.2,0.7,1.4,o],[-2.4,0,-0.6,2,0.8,3,o],[0.4,0,-0.6,2,0.8,3,o],[-1.8,6,2.5,0.8,0.6,0.2,'#ffb3c7'],[1,6,2.5,0.8,0.6,0.2,'#ffb3c7']);
  b.push([-3.6,2.4,-1.2,0.9,4,2.4,k],[2.7,2.4,-1.2,0.9,4,2.4,k],[-2.4,9.4,-2.4,4.8,1.2,4.8,c],[-2.45,9.6,-2.45,4.9,0.4,4.9,'#ffffff'],[-1.6,10.6,-1.6,3.2,0.8,3.2,shade(c,0.85)],[-0.8,11.4,-0.8,1.6,1.4,1.6,'#ffffff'],[-2.9,5.6,-2.7,5.8,0.9,5.4,'#ff4f7b'],[1.8,3.4,2.4,1.2,2.4,0.8,'#ff4f7b']);
  return b; }
defEnemy('snowTobog',{w:0.85,h:1.15,stomp:true,
  init(e){ e.dir=-1; e.vx=-0.9; e.st=0; e.stT=0.8; e.lie=0; },
  box:e=>e.st===2?[e.y,0.6]:[e.y,1.15],
  tick(e,dt){ const p=player; e.stT-=dt;
    if(e.st===0){ e.lie=Math.max(0,e.lie-dt*4); e.vx=e.dir*0.9; if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
      if(walk(e,dt)) e.dir=-e.dir;
      const ahead=(p.x-e.x)*e.dir; if(e.stT<=0&&e.onGround&&!p.dead&&!p.goal&&ahead>1.2&&ahead<9&&Math.abs(p.y-e.y)<1.2&&onScreen(e)){ e.st=1; e.stT=0.5; e.vx=0; if(onScreen(e)){ soundAt(e.x); sfx.boing(0,e.x|0); } } }
    else if(e.st===1){ e.vx=0; walk(e,dt); if(e.stT<=0){ const ice=tileAt(Math.floor(e.x),Math.floor(e.y-0.5))===ICE; e.st=2; e.stT=ice?3:2; e.vx=e.dir*6.5; } }
    else if(e.st===2){ e.lie=Math.min(1,e.lie+dt*8); if(Math.random()<dt*20) spawnPart(e.x-e.dir*0.4,e.y+0.1,0.3,'#ffffff',-e.dir*2,1.5,0,0.4,0.08,10);
      if(walk(e,dt)){ e.dir=-e.dir; e.stT=Math.min(e.stT,0.2); }
      if(e.stT<=0){ e.st=3; e.stT=0.6; e.vx=0; } }
    else { e.vx*=Math.max(0,1-dt*8); walk(e,dt); if(e.stT<=0){ e.st=0; e.stT=1.4; } } },
  anim(e,m,dt,time){ const u=m.userData; m.rotation.y=e.dir>0?0.5:-0.5;
    u.body.rotation.z=-e.dir*e.lie*1.5708; u.body.position.y=e.lie*0.3; u.body.position.x=-e.dir*e.lie*0.1;
    if(e.st===0){ u.body.rotation.z+=Math.sin(time*7+e.x)*0.08; } else if(e.st===1){ u.body.scale.y=0.85+Math.sin(time*30)*0.05; } else u.body.scale.y=1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=new T.Group(); u.body.add(vmesh('w36Penguin',w36mPenguin)); g.add(u.body); return g; }});

/* The Yeti cub: a round bundle of white fur with a lilac face and two little horns. He wanders his beat, and whenever
   the hero jumps he jumps too, as high as he can, drifting toward the hero in the air. Catch him on the ground. */
function w36mCub(){ const f='#f6f8ff', f2='#dfe6f6', p='#b8a0e8', k='#6a5a9a', b=[];
  b.push([-3.4,1,-3,6.8,6,6,f],[-3.8,2,-2.6,7.6,4,5.2,f2],[-2.8,7,-2.6,5.6,1.2,5.2,f],[-2,8.2,-2,4,0.6,4,f]);
  b.push([-2.2,3.2,2.9,4.4,3.4,0.4,p],...eye(-2,4.4,3.2,1.6,1.6,0.8,0.9,0.5,0.3),...eye(0.4,4.4,3.2,1.6,1.6,0.8,0.9,0.3,0.3),[-0.6,3.8,3.3,1.2,0.6,0.4,k],[-1,3.4,3.3,2,0.3,0.2,INK],[-0.8,3.1,3.35,0.6,0.4,0.2,'#ffffff'],[0.2,3.1,3.35,0.6,0.4,0.2,'#ffffff']);
  b.push([-2.6,8.2,-0.6,1,1.6,1.2,'#e8d8b0'],[1.6,8.2,-0.6,1,1.6,1.2,'#e8d8b0'],[-2.8,9.6,-0.5,0.8,0.8,1,'#e8d8b0'],[1.9,9.6,-0.5,0.8,0.8,1,'#e8d8b0']);
  b.push([-4.6,2.4,-1,1.4,3.6,2.2,f],[3.2,2.4,-1,1.4,3.6,2.2,f],[-4.6,2,-0.8,1.4,0.6,1.8,p],[3.2,2,-0.8,1.4,0.6,1.8,p],[-2.8,0,-1.4,2.2,1.2,3,f2],[0.6,0,-1.4,2.2,1.2,3,f2],[-2.8,0,1.2,2.2,0.5,0.6,p],[0.6,0,1.2,2.2,0.5,0.6,p]);
  return b; }
defEnemy('snowCub',{w:0.9,h:1.1,stomp:true,
  init(e){ e.vx=-1.2; e.pj=false; },
  tick(e,dt){ const p=player, j=p.jumping&&p.vy>8&&!p.onGround;
    if(j&&!e.pj&&e.onGround&&Math.abs(p.x-e.x)<11){ e.vy=15; e.onGround=false; e.vx=clamp(p.x-e.x,-2.4,2.4); if(onScreen(e)){ soundAt(e.x); sfx.boing(0,e.x|0); } }
    e.pj=j;
    if(e.onGround){ if(Math.abs(e.vx)>1.2||e.vx===0) e.vx=(e.vx<0?-1:1)*1.2; if(ledgeAhead(e)) e.vx=-e.vx; }
    const was=e.onGround; walk(e,dt); if(e.onGround&&!was){ puff(e.x,e.y,'#ffffff',4,0.12,0.4); } },
  anim(e,m,dt,time){ const k=e.onGround?1+Math.sin(time*8+e.x)*0.04:1+clamp(e.vy,-6,8)*0.03, q=1/Math.sqrt(k); m.scale.set(q,k,q); m.rotation.y=(player.x>e.x?1:-1)*0.5; },
  mesh:()=>G1('w36Cub',w36mCub)});

/* new bodies for shared monsters: the Grumblob is a snowcone, the roller a snowball, the icicle tipped with syrup */
function w36mCone(){ const s='#ffffff', c='#ff4f7b', b=[];
  for(let i=0;i<4;i++){ const r=2.2+i*0.35; b.push([-r,i*0.9,-r,2*r,0.9,2*r,i%2?'#3fa8ff':s]); }
  b.push([-3.8,3.6,-3.6,7.6,1.4,7.2,s],[-3.4,5,-3.2,6.8,1.6,6.4,c],[-2.6,6.6,-2.4,5.2,1,4.8,c],[-1.4,7.6,-1.2,2.8,0.6,2.4,shade(c,1.15)],[-3.9,4.4,1.5,7.8,1,2.2,c]);
  b.push(...eye(-2.6,2.2,2.9,2.2,1.9,1,1,1,0.3),...eye(0.4,2.2,2.9,2.2,1.9,1,1,0.2,0.3),[-0.9,1.1,3.2,1.8,0.5,0.2,INK],[-3.4,1.2,2.95,1,0.6,0.2,'#ffb3c7'],[2.4,1.2,2.95,1,0.6,0.2,'#ffb3c7'],[1.6,6,1,0.6,3.4,0.6,'#ffd23e']);
  return b; }
function w36mBigSnowball(){ const s='#ffffff', l='#f4f9ff', d='#dbe8fa', b=[[-3,-3.6,-3.4,6,7.2,6.8,s],[-3.6,-3,-3.4,7.2,6,6.8,l],[-2.4,-2.4,-3.8,4.8,4.8,7.6,s],[-3.8,-2.4,-2.4,7.6,4.8,4.8,l],[-2.4,-3.9,-2.4,4.8,7.8,4.8,s]];
  for(const q of [[-2,1.5],[1,2.4],[1.8,-1],[-1.2,-2.2]]) b.push([q[0],q[1],3.4,1,0.8,0.5,d]);
  b.push([-1.4,0.2,3.85,0.9,1,0.15,INK],[0.6,0.2,3.85,0.9,1,0.15,INK],[-1,-1.4,3.85,2,0.4,0.15,INK],[1.4,1.6,3.6,1.4,0.6,0.4,'#7a5a3a']);
  return b; }
function w36mIcicle(){ const c='#c6ecff', d='#8ccaf0', p='#ff6b9a'; return [[-2.6,5.4,-2.6,5.2,2.6,5.2,'#ffffff'],[-2.2,5.2,-2.2,4.4,0.6,4.4,p],[-1.8,3,-1.8,3.6,2.4,3.6,c],[-1.1,1,-1.1,2.2,2,2.2,'#e3f6ff'],[-0.5,0,-0.5,1,1,1,'#ffffff'],
  [-1.3,6.2,2.65,0.8,0.9,0.15,INK],[0.5,6.2,2.65,0.8,0.9,0.15,INK],[-0.6,5.6,2.65,1.2,0.3,0.15,INK],[-1.4,3.2,1.85,0.5,1.6,0.1,p],[0.9,2.6,1.85,0.4,2.2,0.1,p],[1.8,3.4,-1,0.1,1.2,1,d]]; }

/* ---------- blocks ---------- */
/* the one-way ledges are wooden shelves under a cushion of snow */
SEMI_LOOKS.snowShelf=function(g,part,R){
  if(part===0){ speck(g,'#ffffff',['#eef5ff','#f6faff'],30,R); return; }
  PX(g,'#ffffff',0,0,16,4); for(let x=0;x<16;x++){ const d=(R()*2)|0; PX(g,'#ffffff',x,4,1,d); }
  PX(g,'#b06a3e',0,5,16,3); PX(g,'#d89868',0,5,16,1); PX(g,'#7a4428',0,7,16,1); PX(g,'#7a4428',4,5,1,3); PX(g,'#7a4428',11,5,1,3);
  if(part===2){ PX(g,INK,5,1,1,2); PX(g,INK,10,1,1,2); PX(g,INK,6,3,4,1); PX(g,'#ffb3c7',3,2,2,1); PX(g,'#ffb3c7',11,2,2,1); } };
SEMI_UNDER.snowShelf='#7a4428';
/* the bouncy blocks are marshmallows, toasted round the edges */
BOUNCE_LOOKS.snowMallow=function(g,part,c){ PX(g,c[0],0,0,16,16); PX(g,c[1],1,1,14,2); PX(g,c[2],0,0,16,1); PX(g,c[2],0,15,16,1); PX(g,c[2],0,0,1,16); PX(g,c[2],15,0,1,16);
  if(part===0){ PX(g,c[1],4,5,3,2); PX(g,c[1],9,9,4,2); return; }
  PX(g,INK,5,7,1,2); PX(g,INK,10,7,1,2); PX(g,INK,7,10,2,1); PX(g,'#ffb3c7',3,9,2,1); PX(g,'#ffb3c7',11,9,2,1); };

/* ---------- the theme ---------- */
THEMES.snow={ music:'snow', air:'bells',
  sky:['#5aa0ee','#bfe0ff','#ffe8f2'], skyMid:0.55, glowCol:0xfff4e0, sunGlow:0.6, cloud:0.4, cloudCol:'#ffffff', cloudShade:'#d8e0f6', cloudY:0.7, spokes:0.3,
  fog:0xf2eefa, fogNear:20, fogFar:150,
  hemiSky:0xffffff, hemiGround:0xc8d4f0, hemiI:0.66, sunI:0.62, sunCol:0xfff2e6, sunDir:[-0.45,0.76,0.5],
  top:'#f8fbff', topS:['#ffffff','#eef5ff','#f4f8ff','#e6effc'], dirt:'#86a6e0', dirtS:['#7898d6','#94b2ea','#7090cc','#a2bcef'], cap:'#ffffff', capL:'#ffffff', capD:'#c2d4f2',
  brick:['#ff7fa8','#c8457a','#ffc0d8'], hard:['#a8c4ec','#e2efff','#6a88c0'], pipe:['#ff6b6b','#ffd0d0','#c93d3d','#7a1f1f'],
  semi:'snowShelf', plat:['#ff9ec4','#d05a8a'], dust:'#ffffff', back:-6, fringe:['#ffffff','#eef5ff','#ffffff','#e2edfb'],
  liquid:{kind:'slush',a:'#5a9ae0',b:'#e8f6ff',op:0.92,mirror:0.35,glint:'#ffffff',flow:0.4}, pool:{kind:'water',a:'#4aa0e0',b:'#e8f8ff',op:0.66},
  bounce:{kind:'snowMallow',cols:['#fff6fa','#ffffff','#e8c8a8']}, bounceCol:'#ffffff', crack:['#cfe4fa','#f0f8ff','#8fb2dc'],
  rope:['#e8e8f0','#a8a8c0','#ff4f7b'], bumper:['#ff4f7b','#ffffff','#ffd23e'], door:['#94542e','#c87a48','#ffd23e'],
  cart:['#ff4f7b','#ffffff','#3a3a5a'], rail:['#6a7490','#3a3a5a'], scale:['#c87a48','#7a4428'],
  geyser:['#dff4ff','#ffffff'], heapCol:'#ffffff', rollerCol:'#ffffff', kiteCols:['#ff4f7b','#3fa8ff','#ffd23e','#b06cff','#5fd07a'],
  disc:['#fff6c8','#ffffff','#e8c05a'], discX:0.6, bloom:0.8, hi:0.1, rays:0.3, sat:1.1, con:1.06, grade:{shadow:[0.96,0.97,1.06],high:[1.05,1.02,0.98]},
  skins:{blob:w36mCone, roller:w36mBigSnowball, icicle:w36mIcicle},
  looks:[null,
    /* 36-2: noon on the ridge, a hard blue sky and the wind blowing the snow sideways */
    {sky:['#2f7ae0','#8fc8ff','#eaf6ff'],fog:0xe2eefa,fogFar:170,sunI:0.7,sunDir:[-0.25,0.85,0.45],cloud:0.25,cloudY:0.76,spokes:0.15,air:'wind',windy:true,
      grade:{shadow:[0.95,0.97,1.07],high:[1.04,1.03,1.0]}},
    /* 36-3: the ice cave: blue walls, glowing crystals, drips */
    {sky:['#0e1838','#1c3060','#2c4a80'],fog:0x1c3060,fogNear:4,fogFar:44,hemiSky:0xb8d8ff,hemiGround:0x3a4a80,hemiI:0.55,sunI:0.3,sunCol:0xc8e0ff,sunDir:[-0.3,0.9,0.3],
      cloud:0,spokes:0,rays:0,sunGlow:0,inside:true,lit:true,air:'drips',darkAmb:0x34406a,bloom:1.15,liquid:{kind:'slush',a:'#1a3a7a',b:'#8ac8ff',op:0.95,mirror:0.4,glint:'#bfe8ff',flow:0.3},
      grade:{shadow:[0.9,0.96,1.12],high:[1.0,1.04,1.08]}},
    /* 36-4: sunset, and the avalanche coming down the pink snow */
    {sky:['#5a6ad0','#ffaa9a','#ffe0b0'],skyMid:0.48,fog:0xffd8c8,sunCol:0xffc8a0,hemiSky:0xffe4d8,hemiGround:0xd8b0c0,glowCol:0xffa070,sunGlow:1.05,sunDir:[-0.72,0.4,0.5],
      disc:['#ffa04a','#ffe08a','#c8601a'],discX:-0.4,cloud:0.45,cloudCol:'#ffe0d0',cloudShade:'#e89aa8',rays:0.55,liquid:{kind:'slush',a:'#7a7ad0',b:'#ffd8e8',op:0.92,mirror:0.4,glint:'#ffe8c8',flow:0.4},
      grade:{shadow:[1.0,0.94,1.04],high:[1.08,1.0,0.94]}},
    /* 36-5: night at the summit: stars, a big moon, every cabin lit below */
    {sky:['#101848','#2a3a8a','#6a7ac8'],fog:0x3a4a8a,fogNear:18,fogFar:140,hemiSky:0xc8d8ff,hemiGround:0x6a78b0,hemiI:0.55,sunI:0.42,sunCol:0xd0dcff,sunDir:[-0.5,0.7,0.5],
      glowCol:0xc8d8ff,sunGlow:0.6,stars:0.9,shoot:1,disc:['#f4f6ff','#ffffff','#a8b8e0'],discX:0.6,cloud:0.2,cloudCol:'#8a9ad8',cloudShade:'#4a5aa0',rays:0.2,lit:true,air:'wind',
      liquid:{kind:'void'},grade:{shadow:[0.92,0.95,1.12],high:[1.04,1.02,1.04]}}],

  /* The far view: snow running back from the lane to a frozen lake, a ski village of log cabins with lit windows among
     the pines, a chairlift going by on its cable, cliffs with frozen falls, and behind them the snowcone peaks with
     syrup running down. On the ridge the snow blows sideways; in the cave it is blue walls, ice columns and glowing
     crystals; at night every window shines. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, lit=!!TH.lit, Lv=S.L;
    if(TH.inside){
      /* the cave: a back wall of blue ice in rough blocks, columns, glowing crystals, and drips */
      for(let x=-30;x<W+30;x+=3) for(let y=-2;y<26;y+=2.2) far.push([x,y,-4.6-R()*0.6,3.02,2.22,0.8,pick(R,['#2a4a8a','#2c4e90','#26447e','#30569a'])]);
      for(let x=6;x<W;x+=14+R()*8){ far.push([x-0.8,-2,-3.8,1.6,28,1.2,'#5a8ad0'],[x-0.5,-2,-3.3,0.4,28,0.3,'#9ac8ff']); }
      for(let x=0;x<W;x+=5+R()*6){ const y=1.8+R()*10, c=pick(R,['#7fe0ff','#b8a0ff','#ff9ad0','#9ff0e0']), s=0.4+R()*0.6; gf.push([x,y,-3.9,s*0.6,s*1.6,0.4,c],[x+s*0.5,y,-3.9,s*0.4,s,0.4,shade(c,1.2)]);
        if(R()<0.35) lamps.push({x:x+0.3,y:y+0.6,z:-3.4,col:new T.Color(c).getHex(),power:0.9,reach:5}); }
      S.addWeather('dust',{n:70,size:[0.06,0.06],vel:[0,-0.25,0],cols:['#bfe8ff','#ffffff'],op:0.7,glow:1});
      return; }
    const windy=!!TH.windy, night=!!TH.stars;
    /* snow from the lane back to the lake, the lake, and the far shore */
    for(let x=-80;x<W+80;x+=16) far.push([x,-8,-14,16.05,9.8,7.6,x%32?'#eef4fe':'#e8f0fc'],[x,-8,-22,16.05,9.7,8,'#a8d0f4'],[x,-8,-70,16.05,9.8,48.2,x%32?'#e4ecfa':'#dee8f8']);
    for(let x=-70;x<W+70;x+=3+R()*5) S.soft.push([x,1.72,-21.6+R()*7,1.5+R()*3,0.02,0.12,'#ffffff']);
    /* the ski village on the far shore: cabins among pines, with lit windows */
    for(let x=-60+R()*20;x<W+60;x+=9+R()*14){ const z=-24-R()*10;
      if(R()<0.45){ put(far,w36fCabin(pick(R,['#c8463a','#3f7ad0','#5a9a5a'])),x,1.8,z); put(gf,w36fCabinGlow(),x,1.8,z); if(lit) lamps.push({x,y:2.6,z:z+1,col:0xffc870,power:1,reach:5}); }
      for(let i=0;i<2+R()*3;i++) put(far,w36fPine(R),x-3+R()*6,1.8,z-1-R()*4); }
    /* a chairlift going up the slope behind the village: pylons, a cable, and chairs going by */
    { const z=-34-R()*4, y0=2, hp=4.5, chairs=[];
      for(let x=-40;x<W+40;x+=24) put(far,w36fPylon(hp),x,y0,z);
      far.push([-40,y0+hp-0.05,z-0.02,W+80,0.05,0.05,'#3a3a5a']);
      for(let i=0;i<Math.ceil((W+80)/9);i++){ const c=pick(R,['#ff4f7b','#3fa8ff','#ffd23e']), m=new T.Mesh(geo('w36Chair'+c,()=>w36fChair(c),1),MAT.vox); world.add(m); chairs.push(m); }
      critters.push({tick(dt,time){ const span=W+80; for(let i=0;i<chairs.length;i++){ const x=((i*9+time*0.9)%span+span)%span-40; chairs[i].position.set(x,y0+hp,z); chairs[i].rotation.z=Math.sin(time*1.3+i)*0.05; } }}); }
    /* cliffs with frozen falls */
    for(let x=-60+R()*30;x<W+60;x+=40+R()*40){ const z=-46-R()*8, w=10+R()*8, h=8+R()*6;
      for(let i=0;i<4;i++) far.push([x-w/2+i*0.6,1.6,z-i*1.2,w-i*1.2,h-i*1.6,2,i%2?'#8a9ad0':'#96a6d8']);
      far.push([x-w/2,1.6+h-0.2,z,w,0.6,2.2,'#ffffff']);
      const fx=x-w/4+R()*w/2; far.push([fx-0.9,1.6,z+2,1.8,h,0.3,'#d8f0ff'],[fx-0.5,1.6,z+2.3,0.5,h,0.2,'#ffffff'],[fx+0.4,1.6,z+2.3,0.3,h*0.8,0.2,'#aee0ff'],[fx-1.6,1.6,z+2,3.2,0.8,1.2,'#e8f6ff']); }
    /* snowcone peaks, the near ones big and bright, the far ones pale */
    for(let x=-60+R()*20;x<W+60;x+=36+R()*30){ const w=26+R()*14; w36Peak(S,x,1.4,-84-R()*14,w,w*(0.6+R()*0.25),R,lit); }
    for(let x=-90;x<W+90;x+=44+R()*30){ const w=48+R()*20; w36Peak(S,x,0.6,-132-R()*20,w,w*(0.5+R()*0.2),R,false); }
    if(!windy) for(let x=-50;x<W+50;x+=16+R()*16) S.addCloud(x,14+R()*6,-46-R()*40,R,TH.cloudCol&&mixc(TH.cloudCol,'#ffffff',0.4),0.4+R()*0.3);
    skyDisc(TH.disc,null,15);
    if(windy){ S.addWeather('snow',{n:500,vel:[-9,-1.2,0],sway:[0.6,0.4,1.2],op:0.9});
      S.addWeather('snow',{n:40,z:6,size:[0.22,0.22],vel:[-12,-1,0],box:[46,18,4],op:0.85}); }
    else { S.addWeather('snow',{n:night?260:200,vel:[-0.4,-1.1,0],op:0.95});
      S.addWeather('snow',{n:18,z:6,size:[0.2,0.2],vel:[-0.5,-1.2,0],box:[46,18,4],op:0.85}); }
    if(night) S.addWeather('star',{n:60,box:[46,10,9],z:-30});
    for(let x=12;x<W;x+=18+R()*16) S.addShaft(x,5+R()*3,-4-R()*2,2+R()*2,9,lit?'#c8d8ff':'#fff4e8',-0.4);
    /* the ski lift in the lane: a grip and a hanger above every gondola and chair, and the cable they run on */
    w36Lift(S,Lv);
  },
  /* On the snow: pines, log cabins with lit windows, snowmen, skis and sleds, piste poles, snowcones the size of a
     bucket, drifts and ice crystals; at dusk and in the dark, lanterns. In the cave, crystals and lumps of ice. */
  decor(S,D,R){
    if(D.wet||[3,4,5,6].some(k=>tileAt(D.x,D.ty+k)===GROUND)) return;
    const r=R(), y=D.ty*8, lit=!!TH.lit, inside=!!TH.inside;
    if(inside){
      if(r<0.18){ const x=D.jx(), z=D.zb(1.4,3.6), c=pick(R,['#7fe0ff','#b8a0ff','#9ff0e0','#ff9ad0']); put(S.glow,w36dCrystal(c),x,y,z); if(r<0.08) lamps.push({x:x/8,y:D.ty+0.8,z:z/8,col:new T.Color(c).getHex(),power:1,reach:5}); }
      else if(r<0.34) put(S.near,dRock(pick(R,['#5a7ac0','#4a68b0','#6a8ad0'])),D.jx(),y,D.zb(1.4,4));
      else if(r<0.42) put(S.near,w36dDrift(R),D.jx(),y,D.zb(1.6,4));
      const f=R(); if(f<0.12) put(S.glow,scaled(w36dCrystal(pick(R,['#7fe0ff','#b8a0ff'])),0.6),D.jx(),y,D.zf());
      return; }
    if(lit&&r<0.05&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.6,2.6); put(S.near,w36dLamp(),x,y,z); put(S.glow,w36dLampGlow(),x,y,z); lamps.push({x:x/8,y:D.ty+1.7,z:z/8,col:0xffc870,power:1.3,reach:6.5}); }
    else if(r<0.1&&D.free(7)&&D.open) put(S.flora,w36dPine(R),D.jx(),y,D.zb(3.6,5.4),0.12);
    else if(r<0.125&&D.free(5)&&D.open&&D.x%3===0){ const x=D.jx(), z=D.zb(4.6,5.4); put(S.near,w36dCabin(),x,y,z); put(S.glow,w36dCabinGlow(),x,y,z); if(lit) lamps.push({x:x/8,y:D.ty+0.8,z:z/8+1.4,col:0xffc870,power:1.2,reach:6}); }
    else if(r<0.15&&D.free(2)&&D.open) put(S.near,w36dSnowman(pick(R,w36Syrups)),D.jx(),y,D.zb(1.8,3.6));
    else if(r<0.18&&D.free(2)&&D.open) put(S.near,w36dSkis(pick(R,w36Syrups)),D.jx(),y,D.zb(1.6,3.4));
    else if(r<0.2) put(S.near,w36dSled(),D.jx(),y,D.zb(1.5,3.4));
    else if(r<0.24&&D.free(2)&&D.open) put(S.near,w36dPole(),D.jx(),y,D.zb(1.4,2.4));
    else if(r<0.28) put(S.near,w36dCone(pick(R,w36Syrups)),D.jx(),y,D.zb(1.4,3.6));
    else if(r<0.4) put(S.near,w36dDrift(R),D.jx(),y,D.zb(1.5,4.6));
    else if(r<0.44) put(S.glow,w36dCrystal('#bfe8ff'),D.jx(),y,D.zb(1.4,3));
    const f=R();
    if(f<0.14) put(S.near,scaled(w36dDrift(R),0.6),D.jx(),y,D.zf());
    else if(f<0.18) put(S.near,scaled(w36dCone(pick(R,w36Syrups)),0.6),D.jx(),y,D.zf());
  }
};

/* The ski lift in the lane, from the level's own ledges: over every chair (a ledge that slides along x) a hanger up to
   a cable stretched over its run, and over every gondola (a rail cart) a hanger up to a cable that follows its track.
   Only in a level that asks for it with set('lift',1). */
function w36Lift(S,Lv){
  if(!Lv.lift) return;
  const up=3.4, cab='#3a3a5a', hang=[];
  const cable=(x0,y0,x1,y1)=>{ const len=Math.hypot(x1-x0,y1-y0), m=new T.Mesh(geo('w36Cable'+len.toFixed(2),()=>[[0,-0.6,-0.6,len*8,1.2,1.2,cab]],S8),MAT.vox); m.position.set(x0,y0,-0.3); m.rotation.z=Math.atan2(y1-y0,x1-x0); world.add(m); };
  for(const d of Lv.plats){
    if(d.axis==='x'){ cable(d.x+d.w/2-1,d.y+up,d.x+d.range+d.w/2+1,d.y+up); hang.push({d}); }
    else if(d.axis==='r'){ let x=d.x+d.w/2, y=d.y; for(const leg of d.path){ cable(x,y+up,x+leg[0],y+leg[1]+up); x+=leg[0]; y+=leg[1]; } hang.push({d}); } }
  for(const h of hang){ const m=new T.Mesh(geo('w36Hanger',()=>[[-0.4,0,-0.4,0.8,up*8-1,0.8,'#6a7490'],[-1.6,up*8-1.6,-1.2,3.2,2.4,2.4,cab],[-0.8,up*8-1.2,-1.6,1.6,1.6,0.4,'#ffd23e']],S8),MAT.vox); m.position.set(h.d.x+h.d.w/2,h.d.y,-0.3); world.add(m); h.m=m; }
  critters.push({tick(){ if(typeof plats==='undefined') return; for(const h of hang){ if(!h.pl){ for(const pl of plats) if(pl.ox===h.d.x&&pl.oy===h.d.y&&pl.w===h.d.w) h.pl=pl; if(!h.pl) continue; } h.m.position.set(h.pl.x+h.pl.w/2,h.pl.y,-0.3); } }});
}

/* ---------- the levels ---------- */
/* a secret room past the hut: walled in to the top, a pipe in at the left and a pipe out at the right */
function w36Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* a row of icicles hanging under a ledge of hard block from x0 to x1 at row y: one on every other tile */
function w36Icicles(B,x0,x1,y,step){ B.fill(x0,y,x1,y,HARD); for(let x=x0;x<=x1;x+=step||2) B.enemy('icicle',x,y-1); return B; }

/* 36-1: Ski Village. A pink morning among the cabins: the first ice, with pits at the end of it to be jumped before
   the slide carries you in; a Tobogganeer coming down the ice on his belly; a row of syrup icicles that drop as you
   pass; Snowpelters lobbing snowballs from the drifts; a Yeti cub who jumps when you do; a marshmallow up to a high
   shelf; and a pipe down into the ski hut's cellar. */
function w36l1(){
  const B=LevelBuilder(268,'snow');
  B.room(0,236).room(241,267,0,15,true);
  B.ground(0,44).ground(49,72).ground(78,100).ground(105,140).ground(146,170).ground(176,236);
  B.sign(4,'Snowcone Summit! Ice slides: start your jumps early.');
  B.coins(8,3,3).row(12,5,'?M?B').enemy('blob',19);
  /* the first ice, a Tobogganeer on it, and the first pit at its end; the first drop hangs over the pit */
  B.ice(26,44).coins(28,3,4).enemy('snowTobog',40);
  B.arc(43,5,7).drop(46,7);
  /* a row of icicles over the ice */
  B.sign(51,'Icicles drop as you pass under. Keep moving!');
  B.ice(53,66); w36Icicles(B,55,63,6); B.coins(55,7,9);
  B.enemy('snowPelter',69);
  B.coins(74,7,3);
  /* for Blorp: a candy post on a block, with coins on top */
  B.row(80,5,'?H?').fill(81,6,81,12,HARD).coinCol(81,13,2).enemy('snowCub',88);
  B.ice(93,100).enemy('blob',97);
  /* for Tumble: a woodshed with a cracked door */
  B.fill(108,2,112,4,HARD).clear(109,2,111,3).cracked(108,2,108,3).coinBox(109,2,111,3);
  B.checkpoint(118);
  B.row(121,5,'?M?').enemy('snowTobog',127);
  B.ground(129,138,4).enemy('snowPelter',136,4).coins(130,5,4);
  /* for Pip: coins far out over the next pit */
  B.coins(141,10,9);
  /* a marshmallow, held, up to the shelf with the second drop; for Pogo, a shelf too high to jump to */
  B.sign(147,'A marshmallow! Land on it to bounce. Hold {jump} to bounce high.');
  B.row(150,2,'J').coinCol(150,5,3).row(152,10,'=====').coins(152,11,2).drop(155,11);
  B.row(163,8,'==').coins(163,9,2);
  B.ice(158,170).enemy('snowTobog',168).enemy('snowCub',180);
  /* for Rocko: coins on a bed of spikes */
  B.row(184,5,'HHHHH').spikes(185,187,6).coins(185,7,3);
  B.ice(190,200); w36Icicles(B,191,199,6); B.coins(191,3,9);
  B.warp(202,2,'in').enemy('snowPelter',205).warp(208,3,'out',true);
  B.stairs(211,4).fill(215,2,215,5,HARD);
  B.goal(218);
  /* the ski hut's cellar: a marshmallow up to the third drop, and a life */
  w36Hut(B,241,267,16);
  B.warp(243,2,'in',true).coinBox(247,3,250,4).row(253,2,'J').row(255,10,'====').drop(257,11).coins(255,11,2).row(260,5,'?L?').warp(263,2,'out');
  return B.L;
}
/* 36-2: Chairlift Ridge. Noon, and the wind is up: a chair to ride over the first chasm, then the gondolas, one
   after another, to hop between as they climb to the ridge; along the ridge a headwind that pushes you back, pits to
   jump against it and a chair over the widest gap; a gondola down the far side; two chairs in a row over the last
   chasm; and a pipe into the lift hut. */
function w36l2(){
  const B=LevelBuilder(272,'snow');
  B.room(0,240).room(245,271,0,15,true).set('lift',1);
  B.ground(0,31).ground(48,60).ground(96,150,10).ground(166,176).ground(200,240);
  B.sign(4,'The ski lift! Chairs and gondolas carry you over the chasms.');
  B.coins(8,3,3).row(12,5,'?M?').enemy('blob',18).enemy('snowPelter',25);
  /* the first chair, and the first drop above its run */
  B.sign(28,'Hop on a chair, and hop off at the far side.');
  B.plat(33,4,3,'x',11,0.9).coins(36,7,3).drop(41,8);
  B.enemy('snowCub',55);
  /* the gondolas: ride one to the end of its line and hop to the next, up to the ridge */
  B.sign(57,'A gondola goes when you step on. Hop to the next at the top!');
  B.cart(61,2,3,[[6,0],[8,4]]).cart(80,6,3,[[8,4],[4,0]]);
  B.coins(66,5,3).coins(84,10,3);
  /* the ridge, in a headwind */
  B.sign(99,'The wind on the ridge pushes you back. Lean into it!',10);
  B.wind(96,10,150,15,-12,0);
  B.checkpoint(104,10);
  B.row(108,13,'?M?');
  B.clear(113,0,116,9).coins(113,12,4).enemy('snowTobog',122,10);
  /* the widest gap on the ridge, with a chair across; the second drop is high over its run */
  B.clear(127,0,140,9).plat(128,12,3,'x',9,1).drop(134,14);
  B.enemy('snowPelter',146,10);
  /* for Pip: coins far out over the valley */
  B.coins(152,14,10);
  /* the gondola down the far side */
  B.cart(151,10,3,[[3,0],[8,-8]]);
  B.enemy('blob',172);
  /* for Pogo: a shelf too high to jump to */
  B.row(169,9,'==').coins(169,10,2);
  /* two chairs in a row over the last chasm */
  B.plat(178,4,3,'x',7,1.1).plat(190,6,3,'x',6,1.1,Math.PI).coins(194,9,3);
  B.enemy('snowTobog',210);
  /* for Tumble: a lift hut with a cracked door */
  B.fill(204,2,208,4,HARD).clear(205,2,207,3).cracked(204,2,204,3).coinBox(205,2,207,3);
  B.warp(213,2,'in').enemy('snowCub',216).warp(219,3,'out',true);
  B.goal(222);
  /* the lift hut: a chair going round to the third drop */
  w36Hut(B,245,271,16);
  B.warp(247,2,'in',true).coinBox(250,3,252,4).plat(254,4,3,'x',5,1).row(258,10,'===').drop(259,11).row(264,5,'?L?').warp(267,2,'out');
  return B.L;
}
/* 36-3: The Ice Cave. Into the mountain, in the blue dark among glowing crystals: a frostberry at the door, then
   pillars of slippery ice over the slush that the frost form walks as if they were dry, icicles hanging in rows from
   the roof, a Batty to freeze into a step, an underground lake to swim, a stair of narrow ice ledges under a roof of
   icicles, and out at the cave mouth. */
function w36l3(){
  const B=LevelBuilder(262,'snow');
  B.room(0,228).room(233,261,0,15,true).set('dark',0.45).set('lightR',6.5);
  B.fill(0,13,200,15,HARD);
  B.ground(0,25).ground(52,81).ground(87,118).ground(152,158).ground(194,228);
  B.sign(3,'The ice cave. Crystals light the way.');
  B.coins(7,3,3).row(11,5,'?N?').enemy('blob',20);
  B.sign(23,'The frost form walks on ice and never slides!');
  /* pillars of ice over the slush, icicles over two of them */
  for(const x of [28,34,40,46]) B.fill(x,0,x+2,3,ICE);
  B.coins(29,6,2).coins(35,6,2).coins(41,6,2).coins(47,6,2);
  B.enemy('icicle',35,12).enemy('icicle',47,12);
  B.ice(56,72).enemy('snowTobog',70).enemy('icicle',60,12).enemy('icicle',64,12).enemy('icicle',68,12);
  /* the first drop, on a shelf of ice over the slide */
  B.row(62,4,'###').drop(63,5);
  B.enemy('snowPelter',78);
  /* a pit with a Batty over it; frozen, it is a step up to the drop above */
  B.enemy('batty',84,6,{rx:1.2,ry:0.3}).drop(84,11,'frost');
  /* for Tumble: an ice wall with a store behind it */
  B.fill(92,2,96,4,HARD).clear(93,2,95,3).cracked(96,2,96,3).coinBox(93,2,95,3);
  B.enemy('snowCub',101);
  B.checkpoint(106);
  B.row(110,5,'?M?');
  /* the underground lake */
  B.stairs(115,4,1).ground(119,150,6).clear(122,2,147,5).water(122,2,147,5).stairs(151,4,-1);
  B.sign(118,'Under water, tap {jump} to swim up. At the top, {jump} leaps out.',6);
  B.coins(124,3,6).coins(138,2,8).enemy('puffer',130,3,{rx:3}).enemy('jelly',142,4,{ry:1});
  B.enemy('icicle',127,12).enemy('icicle',133,12).enemy('icicle',139,12);
  /* the stair of ice ledges over the slush, icicles above */
  B.row(161,4,'###').row(167,6,'###').row(173,4,'###').row(179,6,'###').row(185,4,'###');
  for(const x of [162,168,174,180,186]) B.enemy('icicle',x,12);
  B.coins(167,7,3).coins(179,7,3);
  /* for Pip: coins far out over the slush */
  B.coins(160,10,12);
  B.enemy('snowTobog',196).row(199,5,'B?B');
  B.warp(202,2,'in').warp(206,3,'out',true);
  B.goal(209);
  /* a grotto of ice: pound the cracked floor for the third drop */
  w36Hut(B,233,261,16);
  B.fill(233,13,261,15,HARD).warp(235,2,'in',true).fill(239,2,254,4,GROUND).clear(241,2,252,3).cracked(245,4,246,4).coins(241,5,3);
  B.drop(243,2).coins(247,2,4).row(249,8,'I').row(250,11,'?').warp(257,2,'out');
  return B.L;
}
/* 36-4: Avalanche Run. Sunset, and the mountain lets go: from the ski patrol's shelf the way runs downhill, terrace
   after terrace of ice, with snow cannons at the top of each slope sending snowballs bowling down after the hero.
   A bridge of crumbling snow over the first chasm, a row of icicles to run under, a stair of crumbling snow that
   must be climbed without a stop for the second drop, then up over the ridge and down a chasm of crumbling ledges
   with the snowballs bouncing down behind, and a last dash on the ice to the flag. The patrol hut's cellar is down
   a pipe at the bottom. */
function w36l4(){
  const B=LevelBuilder(268,'snow');
  B.room(0,236).room(241,267,0,15,true);
  /* the patrol shelf at the top: a power-up, and the first snow cannon at its edge */
  B.ground(0,33,10).start(3,10);
  B.sign(4,'Avalanche! Snowballs roll down after you. Keep moving!',10);
  B.coins(7,11,3).row(11,13,'?M?').enemy('blob',19,10).enemy('snowPelter',27,10);
  B.chute(33,10,4,1);
  /* down the first slope on ice, a Tobogganeer coming up it */
  B.ground(34,46,8).ice(34,46,7).ground(47,57,6).ice(47,57,5).coins(38,9,4).coins(49,7,4).enemy('snowTobog',55,6);
  /* a bridge of crumbling snow over the first chasm; the first drop over it */
  B.row(58,5,'KKKKK').drop(60,9);
  /* a terrace under a row of icicles, and the second cannon at its edge */
  B.ground(63,84,4); w36Icicles(B,67,77,9); B.coins(67,5,11).enemy('snowCub',81,4);
  B.chute(84,4,4.2,1);
  B.ground(90,128);
  B.enemy('snowPelter',97);
  /* for Tumble: the patrol's woodshed, a cracked door at the back */
  B.fill(102,2,106,4,HARD).clear(103,2,105,3).cracked(106,2,106,3).coinBox(103,2,105,3);
  B.enemy('blob',110);
  B.checkpoint(114);
  B.row(117,5,'?M?');
  /* a stair of crumbling snow: climb it without stopping for the second drop */
  B.row(121,4,'KK').row(124,7,'KK').row(127,10,'KK').drop(128,12);
  /* up over the ridge: a dip of spikes to hop (for Rocko, coins in it), and for Pogo a shelf too high to jump to */
  B.stairs(131,6).ground(137,152,8);
  B.clear(141,6,143,7).spikes(141,143,6).coins(141,7,3);
  B.row(147,14,'==').coins(147,15,2).enemy('snowCub',149,8);
  B.chute(152,8,3.6,1);
  /* the chasm of crumbling ledges, stepping down, with the snowballs bouncing down behind */
  B.row(155,6,'KKK').row(161,5,'KKK').row(167,4,'KKK').row(173,3,'KKK');
  /* for Pip: coins far out over the chasm */
  B.coins(156,11,18);
  /* the last dash on the ice to the flag, and a pipe down into the patrol hut's cellar */
  B.ground(178,236).ice(180,196).enemy('snowTobog',194).coins(183,3,8);
  B.warp(200,2,'in').enemy('snowPelter',203).warp(206,3,'out',true);
  B.goal(216);
  /* the patrol hut's cellar: a stair up to the third drop, and a life */
  w36Hut(B,241,267,16);
  B.warp(243,2,'in',true).coinBox(247,3,249,4).row(250,5,'?L?').stairs(253,5).drop(257,9).coins(255,9,2).warp(263,2,'out');
  return B.L;
}
/* 36-5: The Summit. Night on the last climb, every cabin lit far below: five ledges of the mountain's face walked
   right, left, right, left and right, each with its own way up. On the first, ice and pits under a row of icicles,
   and two lift chairs that rise and fall by turns; on the second, a bridge of crumbling snow and an updraft that blows
   up the cliff; on the third, a chair across a chasm and two marshmallows to bounce up (the second drop for whoever
   bounces high); on the fourth, snowballs bowling at you along the ridge, and a stair of crumbling snow; and on the
   top, a chair, a gale, and the flag on the very peak. The summit cabin is down a pipe at the top. */
function w36l5(){
  const B=LevelBuilder(110,'snow',64);
  B.room(0,79,0,63).room(84,109,0,15,true).set('lift',1);
  B.ground(0,109).fill(0,2,1,63,GROUND).fill(78,2,83,63,GROUND).fill(84,16,109,63,GROUND);
  /* the ledges: surfaces at 2, 14, 26, 38 and 50 */
  B.fill(2,12,65,13,GROUND).fill(14,24,77,25,GROUND).fill(2,36,65,37,GROUND).fill(14,48,77,49,GROUND);
  /* the foot of the face, rightward: ice and pits under icicles, a woodshed, and two lift chairs up */
  B.sign(4,'The summit! Climb all the way to the top.');
  B.coins(6,3,3).row(9,5,'?N?').enemy('blob',16);
  B.clear(26,0,29,1).clear(46,0,49,1).ice(18,25).ice(30,40);
  B.enemy('icicle',18,11).enemy('icicle',25,11).enemy('icicle',33,11).enemy('snowTobog',39);
  /* for Pip: coins high over the first pit */
  B.coins(26,8,4);
  B.enemy('snowCub',52);
  /* for Tumble: a woodshed with a cracked door */
  B.fill(57,2,61,4,HARD).clear(58,2,60,3).cracked(61,2,61,3).coinBox(58,2,60,3);
  B.plat(70,3,3,'y',6,0.9).plat(66,9,3,'y',6,0.9,Math.PI).coinCol(69,6,4);
  /* the second ledge, leftward: a Tobogganeer, a crumbling bridge with the first drop over it, a hidden life, and an
     updraft up the cliff */
  B.coins(58,15,4).enemy('snowTobog',50,14);
  B.clear(36,12,40,13).row(36,13,'KKKKK').drop(38,17);
  B.enemy('snowCub',28,14).clear(20,12,23,13).row(16,17,'I');
  B.sign(14,'The wind blows up the cliff here. Step in!',14);
  B.wind(11,14,12,27,0,110).coinCol(11,18,5);
  /* the third ledge, rightward: the checkpoint, a power-up, a chair across a chasm, icicles over the ice, and two
     marshmallows up; bounce high off the second for the second drop */
  B.checkpoint(16,26).row(20,29,'?M?');
  B.clear(32,24,43,25).plat(32,28,3,'x',9,1).coins(35,31,6);
  B.ice(48,64,25).enemy('snowCub',62,26).enemy('icicle',52,35).enemy('icicle',55,35).enemy('icicle',58,35);
  B.fill(68,25,69,25,BOUNCE).row(72,31,'JJJ').coins(72,33,3).drop(75,40);
  /* the fourth ledge, leftward: a gap, a snowdrift wall where the snowballs bowling along the ridge break, icicles,
     spikes (for Rocko, coins on them), and a stair of crumbling snow up */
  B.enemy('snowPelter',58,38).clear(48,36,51,37).fill(46,38,47,39,HARD);
  B.enemy('icicle',44,47).enemy('icicle',36,47).enemy('icicle',17,47);
  B.row(38,40,'HHHHH').spikes(39,41,41).coins(39,42,3);
  B.chute(2,38,5,1).enemy('blob',20,38);
  B.row(9,40,'KK').row(5,43,'KK').row(9,46,'KK');
  /* the top, rightward: a chair, the gale, a shelf for Pogo, the pipe to the summit cabin, and the flag */
  B.coins(16,51,4).clear(24,48,33,49).plat(24,51,3,'x',7,1).coins(26,54,6);
  B.warp(37,2,'in',false,50).warp(42,3,'out',true,50);
  B.enemy('snowPelter',46,50).wind(47,50,57,58,-12,0);
  B.row(49,56,'==').coins(49,57,2);
  B.goal(59,50);
  /* the summit cabin: a marshmallow up to the third drop on a stack of logs, and a life */
  w36Hut(B,84,109,16);
  B.warp(86,2,'in',true).coinBox(90,3,92,4).row(94,5,'?L?').row(97,2,'J').fill(100,2,101,6,HARD).drop(100,8).coins(101,8,1).warp(105,2,'out');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:36,name:'Snowcone Summit',theme:'snow',levels:[w36l1,w36l2,w36l3,w36l4,w36l5],
  map:{
    /* snow on the heights, bluer where it is lower, and a lick of syrup here and there */
    ground:(h,p)=>[h>=5?(p>0.85?['#ffd0e0','#ffc4d8']:['#ffffff','#f4f8ff']):h>=3?(p<0.3?['#eef4fe','#e6eefc']:['#f8fbff','#eef4fe']):['#dce8fa','#d0e0f6'],['#86a6e0','#7898d6']],
    pond:['#cfeaff','#8ac8f0','#4a8ad0'],
    scatter(M,c){ const r=c.r;
      if(r<0.14&&c.clear(2.2)) M.put(M.flora,w36dPine(c.R),c.x,c.y,c.z,0.42,0.1);
      else if(r<0.18&&c.clear(1.4)) M.put(M.land,w36dSnowman(w36Syrups[(c.r2*w36Syrups.length)|0]),c.x,c.y,c.z,0.8);
      else if(r<0.21&&c.clear(1.4)){ M.put(M.land,w36dCabin(),c.x,c.y,c.z,0.3); M.put(M.glow,w36dCabinGlow(),c.x,c.y,c.z,0.3); }
      else if(r<0.25) M.put(M.land,w36dPole(),c.x,c.y,c.z,0.7);
      else if(r<0.3) M.put(M.land,w36dCone(w36Syrups[(c.r2*w36Syrups.length)|0]),c.x,c.y,c.z,0.8);
      else if(r<0.42) M.put(M.land,w36dDrift(c.R),c.x,c.y,c.z,0.8);
      if(r>0.93) M.mote({kind:1,x:c.x,y:c.y+0.6+c.r2*0.6,z:c.z,col:'#ffffff',size:0.05,span:0.9,rate:0.2+c.r2*0.2}); },
    /* a giant snowcone: a striped paper cup heaped with a peak of snow, syrup running down it, a cabin on its
       shoulder and a gondola swinging on its cable up to the top */
    landmark(M,x,y,z){ const zc=z-0.3;
      for(let i=0;i<5;i++){ const r=0.62+i*0.08; M.land.push([x-r,y+i*0.16,zc-r,2*r,0.16,2*r,i%2?'#ff6b8a':'#ffffff']); }
      const n=9, w=2.2, h=2.4, y0=y+0.8;
      for(let i=0;i<n;i++){ const k=1-i/n, ww=w*k; M.land.push([x-ww/2,y0+i*h/n,zc-ww/2,ww,h/n+0.01,ww,i<2?'#f2f6ff':'#ffffff']); }
      [['#ff4f7b',-0.2],['#3fa8ff',0.12],['#ffd23e',0.36]].forEach(q=>{ for(let i=n-1;i>=2+((q[1]*10)&3);i--){ const k=1-i/n, ww=w*k; M.land.push([x+q[1]*ww-0.05,y0+i*h/n-0.01,zc+ww/2-0.02,0.1+(i===n-1?0.08:0),h/n+0.02,0.04,q[0]]); } });
      M.land.push([x-0.05,y0+h,zc-0.05,0.1,0.12,0.1,'#ffffff']);
      M.put(M.land,w36dCabin(),x+0.55,y0+h*0.33,zc+0.45,0.3); M.put(M.glow,w36dCabinGlow(),x+0.55,y0+h*0.33,zc+0.45,0.3);
      M.land.push([x-1.45,y,zc+0.9,0.06,1.2,0.06,'#8a94ab'],[x-1.6,y+1.2,zc+0.88,0.36,0.05,0.1,'#6a7490']);
      const lx0=x-1.45, ly0=y+1.18, lx1=x, ly1=y0+h+0.05, len=Math.hypot(lx1-lx0,ly1-ly0), a=Math.atan2(ly1-ly0,lx1-lx0);
      for(let i=0;i<16;i++){ const f=i/16; M.land.push([lx0+(lx1-lx0)*f,ly0+(ly1-ly0)*f,zc+0.92,len/16+0.01,0.025,0.025,'#3a3a5a']); }
      const g=M.part([[-1,-2.9,-0.8,2,1.8,1.6,'#ff4f7b'],[-0.8,-1.4,-0.7,1.6,0.3,1.4,'#ffffff'],[-0.1,-1.2,-0.1,0.2,1.2,0.2,'#3a3a5a']],lx0+(lx1-lx0)*0.45,ly0+(ly1-ly0)*0.45,zc+0.92,1);
      M.bob(g,0.02,1.2,0.15);
      M.mote({kind:1,x,y:y0+h+0.3,z:zc,col:'#ffffff',size:0.06,span:1.4,rate:0.5});
      M.lamp(x+0.6,y0+h*0.4,zc+0.9,0xffd27a,0.9,4); }
  }});
