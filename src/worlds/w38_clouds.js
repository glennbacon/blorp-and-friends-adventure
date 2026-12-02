/* ================= World 38: Cloud Nine ================= */
/* Islands in the sky, far above the sea. There is nothing underneath: the pits are open air, and a fall is the end.
   Little islands of grass and cream-coloured cloud hang in a sea of cumulus, with pinwheels and windmills on them,
   shrines with pink roofs, balloons drifting past and waterfalls spilling off the far islands into nothing. It is the
   world of candyfloss, which gives a second jump and a glide, and of the winds: updrafts that lift anyone, gentle ones
   that lift only a glider, and gusts that carry a jump. Its own creatures are the Fleecy, a sheep made of cloud whose
   fleece floats off when it is stomped and hangs there to be bounced on, and the Thunderhead, a black cloud that
   crackles and then strikes straight down. Zappys drop their bolts, kites fly in flocks (swallows, here), balloons and
   Petalpuffs hang over the void to bounce along, and the bumpers are puffs of cloud.
   The day travels: a clear blue morning in 38-1, a pink and pastel noon with rainbows for the updrafts, a gold sunset
   over the rainbow bridge, the grey storm front where the thunderhead is climbed, and a violet dusk with the storm
   breaking over Lord Zappa's palace of cloud. */

/* ---------- the tune ---------- */
/* @song */
/* A major and airy, at a skip: the old Cloud Nine tune, its long floating lead line on a soft detuned square that
   echoes, a rippling arpeggio under it, a pad that holds each chord, music-box chimes up high, and a bass that bounces.
   The middle eight climbs to F#m and Bm and comes back down; the drums lift to a shaker there. */
SONGS.clouds=(()=>{
  const h='E5 - A5 - C#6 - - B5  B5 - - G#5 E5 - - .  F#5 - A5 - C#6 - - D6  D6 - - A5 F#5 - - . ';
  const k='D6 - - B5 F#5 - B5 -  E6 - - D6 B5 - G#5 -  ';
  const a=h+'E5 - A5 - C#6 - E6 -  E6 - - D6 B5 - G#5 -  A5 - - F#5 D6 - - C#6  B5 - - - . E5 G#5 B5 ';
  const a2=h+k+'A5 - - - - - E5 A5  C#6 - - - A5 - E6 - ';
  const b='F#6 - - - D6 - A5 -  F#6 - E6 - D6 - - .  E6 - - - C#6 - A5 -  E6 - D6 - C#6 - - .  D6 - - - B5 - F#5 -  D6 - C#6 - B5 - - .  B5 - - G#5 B5 - E6 -  D6 - - B5 G#5 - E5 - ';
  const a3=h+k+'A5 - - - - - . .  B5 - G#5 - E5 - . . ';
  const ch='A E F#m D A E D E  A E F#m D Bm E A A  D D A A Bm Bm E E7  A E F#m D Bm E A E';
  const d='k . h h s . h o ', f='k . h h s . s s ', r='k r h r s r h r ', rf='k r h r s s s s ';
  return song({key:'A major',bpm:140,ec:0.75,fb:0.3},
    [{w:'square',v:0.042,det:8,vib:12,s:0.6,a:0.015,e:1,r:0.3,pan:-0.1},a+a2+b+a3],
    [{w:'triangle',v:0.08,g:0.6,e:1,pan:0.3},musArp(ch,8,'1 3 5 8 3^ 8 5 3','A3')],
    [{w:'sine',v:0.045,s:0.9,a:0.12,g:1,r:0.5,pan:-0.35},musArp(ch,8,'5 - - - - - - -','A3')],
    [{w:'sine',v:0.028,h:4,g:0.3,e:1,r:0.4,pan:0.45},musArp(ch,8,'8 . . 5^ . 3^ . .','A5')],
    [{w:'triangle',v:0.24,g:0.85},musArp(ch,8,'1 - . 1 5 - 8 .','E2')],
    [{dr:1,v:0.8},(d.repeat(7)+f).repeat(2)+r.repeat(7)+rf+d.repeat(7)+'k . h h s s s s ']);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
function w38Pinwheel(c){ return [[-0.3,0,-0.3,0.6,7,0.6,'#f4ead0'],[-2.4,6.4,0,2.4,0.9,0.3,c],[0,7,0,2.4,0.9,0.3,WHITE],[-0.45,7,0,0.9,2.4,0.3,c],[-0.45,4.6,0,0.9,2.4,0.3,WHITE],[-0.5,6.4,0.3,1,1,0.3,'#ffd23e']]; }
function w38Grass(){ const g='#7fe06a',d='#55c94f'; return [[-1.8,0,0,0.7,3.4,0.7,d],[-0.6,0,0.3,0.7,5,0.7,g],[0.6,0,-0.2,0.7,4,0.7,d],[1.7,0,0.2,0.6,2.6,0.6,g]]; }
function w38Bush(c){ const g='#55c94f',l='#8ff07f'; return [[-3,0,-2,6,3,4,g],[-2,3,-1.4,4,1.4,2.8,l],[-2.2,1.4,2,1,1,0.4,c],[0.8,2,2,1,1,0.4,c],[-0.4,0.6,2,1,1,0.4,c],[2.2,2.6,-0.4,0.9,0.9,0.9,c]]; }
/* a little shrine of white pillars under a pink roof, with a golden bell */
function w38Shrine(){ const s='#e6f0ff',d='#a9c0e6'; return [[-3,0,-2.5,6,1,5,d],[-2.4,1,-2,0.9,5,0.9,s],[1.5,1,-2,0.9,5,0.9,s],[-2.4,1,1.1,0.9,5,0.9,s],[1.5,1,1.1,0.9,5,0.9,s],[-3.2,6,-2.7,6.4,1,5.4,'#ff8fc7'],[-2.2,7,-1.8,4.4,0.9,3.6,'#ff8fc7'],[-1.2,7.9,-0.8,2.4,0.7,1.6,'#ffb3d9']]; }
function w38Bell(){ return [[-0.6,3.6,-0.6,1.2,1.6,1.2,'#ffd23e'],[-0.2,5.2,-0.2,0.4,0.8,0.4,'#c98a00']]; }
/* a white windmill with a coloured cap and four sails */
function w38Mill(c){ const w='#fff6e6', b=[[-2.5,0,-2.5,5,9,5,w],[-2,9,-2,4,3,4,w],[-3,12,-3,6,1.2,6,c],[-2,13.2,-2,4,1.2,4,c],[-0.8,3,2.5,1.6,3,0.2,'#8a5a3c'],[-0.5,9.5,2,1,1,1.4,'#8a5a3c']];
  for(const q of [[1,0],[-1,0],[0,1],[0,-1]]) b.push([q[0]*4-(q[0]?2.5:0.5),10+q[1]*4-(q[1]?2.5:0.5),3.4,q[0]?5:1,q[1]?5:1,0.3,'#ffe9c2']); return b; }
function w38Vane(){ return [[-0.3,0,-0.3,0.6,9,0.6,'#a9c0e6'],[-3,7.6,-0.2,6,0.5,0.4,'#e6f0ff'],[2,7,-0.2,1.6,1.7,0.4,'#ff4f7b'],[-0.7,9,-0.7,1.4,1.4,1.4,'#ffd23e']]; }
/* a puff of cloud that has settled on the grass, with a sleepy face */
function w38Puff(){ return [[-3,0,-2,6,1.6,4,WHITE],[-1.8,1.6,-1.4,3.6,1.2,2.8,WHITE],[-1.2,0.5,2,0.6,0.7,0.12,INK],[0.6,0.5,2,0.6,0.7,0.12,INK]]; }
/* a balloon tied to a stake, for the ground; and the same balloon loose, for the far sky (in tiles) */
function w38Tethered(c){ return [[-0.3,0,-0.3,0.6,1.4,0.6,'#b07f48'],[-0.08,1.4,-0.08,0.16,5,0.16,'#fff6e6'],[-1.6,6.2,-1.4,3.2,3.4,2.8,c],[-1.2,9.6,-1,2.4,0.7,2,c],[-1.2,5.6,-1,2.4,0.7,2,c],[-0.9,8,1.4,0.7,0.9,0.12,WHITE],[-0.3,5.2,-0.3,0.6,0.5,0.6,shade(c,0.8)]]; }
function w38FarBalloon(c,c2){ return [[-1.5,2,-1.5,3,3,3,c],[-1.2,5,-1.2,2.4,0.8,2.4,c],[-1.2,1.2,-1.2,2.4,0.8,2.4,c],[-1.55,3,-0.5,3.1,1,1,c2],[-0.5,3,-1.55,1,1,3.1,c2],[-0.5,-0.4,-0.5,1,0.8,1,'#b07f48'],[-0.45,0.4,-0.05,0.1,0.9,0.1,INK],[0.35,0.4,-0.05,0.1,0.9,0.1,INK]]; }
/* a swallow, for a flock (the kite's rules) */
function w38Swallow(c){ const k='#2c3a66',w='#fff6e6';
  return [[-1.8,-0.8,-1,3.6,1.8,2,k],[1.6,-0.4,-0.6,1.4,1.4,1.2,k],[2.9,-0.1,-0.3,0.8,0.5,0.6,'#ffb347'],[1.9,0.3,0.6,0.5,0.5,0.1,WHITE],[-1.4,-1,-0.8,2.6,0.6,1.6,w],[0.6,-0.6,0.6,1.1,0.6,0.1,c],
    [-3.8,-0.4,-0.4,2,0.5,0.8,k],[-4.8,-1.2,-0.3,1.4,0.5,0.6,k],[-4.8,0.2,-0.3,1.4,0.5,0.6,k],
    [-1.2,0.8,-0.5,2.6,0.5,4.2,k],[-0.6,0.8,3.6,1.6,0.4,1.4,k],[-0.6,0.8,-1.8,1.6,0.4,1.4,k]]; }
/* far birds, flapping, in tiles */
function w38FarBird(){ return [[-0.8,-0.5,-1.8,1.6,1.1,3.6,'#3a4a6a'],[-0.4,-0.2,1.8,0.8,0.5,0.8,'#ffb347']]; }
/* the palace of cloud: a plinth of cloud, a white hall, towers with lilac cones, and a golden dome on the tallest tower
   with a lightning rod on top. The windows and the rod's spark are separate (they glow). */
function w38Palace(){ const w='#f4f8ff',s='#cfdcf2',g='#ffc928',p='#b58cff',pd='#8a64d8',c='#ffffff',cs='#e2ecfa', b=[
    [-16,0,-11,32,3,22,c],[-13,-2.4,-9,26,2.4,18,cs],[-9,-4.4,-6,18,2,12,cs],[-18,1,-6,4,2.2,10,c],[14,0.6,-6,5,2.4,10,c],
    [-9,3,-6,18,9,12,w],[-9.6,12,-6.6,19.2,1,13.2,s],[-5,13,-4,10,6,8,w],[-5.4,19,-4.4,10.8,1,8.8,s],
    [-2.5,20,-2,5,8,4,w],[-3,28,-2.5,6,1,5,g],[-2.2,29,-1.8,4.4,1.6,3.6,g],[-1.2,30.6,-1,2.4,1.2,2,g],
    [-0.3,31.8,-0.3,0.6,7.6,0.6,'#c9a85a'],[-0.7,39.4,-0.7,1.4,1,1.4,'#ffe14d'],
    [-2.2,3,6,4.4,5.4,0.3,'#7a8ac0'],[-2.6,8.4,6,5.2,0.7,0.4,s],[-1.6,9.1,6,3.2,0.6,0.4,s]];
  for(const [x,z,h] of [[-12,-5,14],[9,-5,14],[-12,3,10],[9,3,10]]){ b.push([x,3,z,3,h,3,w],[x-0.4,3+h,z-0.4,3.8,0.8,3.8,s],[x-0.2,3.8+h,z-0.2,3.4,1.6,3.4,p],[x+0.4,5.4+h,z+0.4,2.2,1.6,2.2,pd],[x+0.9,7+h,z+0.9,1.2,1.4,1.2,p],[x+1.3,8.4+h,z+1.3,0.4,1.4,0.4,g]); }
  return b; }
function w38PalaceGlow(){ const y='#ffe38a', b=[[-1.8,3.2,6.32,3.6,5,0.1,'#ffd76a']];
  for(const x of [-7.6,-4.6,2.6,5.6]) b.push([x,6,6.02,1.6,2.6,0.1,y]); for(const x of [-3.4,1.4]) b.push([x,14.6,4.02,1.8,2.4,0.1,y]); b.push([-0.8,22.4,2.02,1.6,2.6,0.1,y]);
  for(const [x,z,h] of [[-12,3,10],[9,3,10]]) b.push([x+0.9,3+h*0.55,z+3.02,1.2,1.8,0.1,y]); return b; }
/* the spark that plays round the lightning rod */
function w38RodSpark(){ const a='#fff3a0',b='#ffe14d'; return [[-0.4,40.4,-0.4,0.8,1.6,0.8,a],[0.2,41.8,-0.3,1.6,0.6,0.6,b],[1.4,42.2,-0.3,0.6,1.6,0.6,a],[-1.8,41.2,-0.3,1.6,0.6,0.6,b],[-2.2,41.6,-0.3,0.6,1.8,0.6,a],[-0.2,42,-0.3,0.5,2,0.5,'#ffffff']]; }
/* a far island hanging in the air, in tiles: grass on top, cream cloud-rock tapering underneath, now and then a tree */
function w38Isle(far,x,y,z,w,R,C){ const g=pick(R,C.isle), c=pick(R,['#f0e2c4','#e6d6b4']);
  far.push([x-w/2,y,z-w*0.3,w,0.8,w*0.6,g],[x-w*0.42,y-1.6,z-w*0.25,w*0.84,1.6,w*0.5,c],[x-w*0.3,y-3.4,z-w*0.2,w*0.6,1.8,w*0.4,shade(c,0.9)],[x-w*0.15,y-5,z-w*0.12,w*0.3,1.6,w*0.24,shade(c,0.8)]);
  if(R()<0.6) far.push([x-0.3,y+0.8,z,0.6,2.4,0.6,'#a5642f'],[x-1.6,y+3,z-1.2,3.2,2,2.4,pick(R,['#ff8fc7','#ffd23e','#5fe0d0'])]);
  return [x+w*0.3,y]; }
/* a long bank of cloud at one depth, in tiles */
function w38Bank(list,x0,x1,y,z,d,R,c){ for(let x=x0;x<x1;){ const w=5+R()*7, h=1.2+R()*1.6; list.push([x,y-6,z-d,w,6+h,d,c]); if(R()<0.6) list.push([x+w*0.2,y+h,z-d*0.8,w*0.5,0.7+R()*0.8,d*0.6,c]); x+=w*0.82; } }
function w38Rainbow(list,cx,cy,z,r){ const cols=['#ff5a5f','#ffa23e','#ffe14d','#6fe06a','#4db8ff','#9b6de5'];
  cols.forEach((c,k)=>{ const rr=r-k*0.9; for(let i=0;i<=26;i++){ const a=Math.PI*i/26; list.push([cx+Math.cos(a)*rr-0.9,cy+Math.sin(a)*rr-0.45,z,1.8,0.9,0.4,c]); } }); }
/* a bolt of lightning across the far sky, in tiles, for the storm to flash */
function w38FarBolt(){ const a='#fff8c8', b=[]; let x=0,y=0; for(let i=0;i<7;i++){ const dx=(i%2?1:-1)*(0.8+(i*37%5)*0.2); b.push([Math.min(x,x+dx)-0.15,y-1.6,0,Math.abs(dx)+0.3,0.3,0.2,a],[x+dx-0.15,y-1.6,0,0.3,1.6,0.2,a]); x+=dx; y-=1.6; } return b; }

/* ---------- the Fleecy ---------- */
/* A sheep made of cloud, trotting its island. Stomped, the fleece floats off it (the sheep runs away shorn, too fast to
   see) and hangs in the air for a few seconds a little higher up, as a puff to bounce on: then it melts away. A star, a
   dash or a roll just bowls it over. It turns back at the edge of anything. */
function w38mFleece(){ const w='#ffffff',l='#f6f9ff',s='#dbe6f6'; return [[-3.6,1.8,-2.8,7.2,4,5.6,w],[-2.8,5.8,-2.2,5.6,1.2,4.4,l],[-4.4,2.6,-2,1.2,2.6,4,s],[2.8,2.6,-2,1.4,2.6,4,s],[-2.4,1.2,-2.4,4.8,0.8,4.8,s],[-1.4,6.8,-1.2,2.8,0.8,2.4,w],[-3.2,4,1.6,1.4,1.4,1.6,l],[1.6,4.6,1.8,1.6,1.2,1.4,l]]; }
function w38mFleecySheep(){ const k='#4a4a6e',d='#33334f',p='#ff9ec4';
  return [[-1.6,2.6,2.4,3.2,3,2.2,k],[-2.6,4.4,2.6,1.2,0.7,1,d],[1.4,4.4,2.6,1.2,0.7,1,d],[-1.1,3.8,4.62,0.9,0.9,0.1,WHITE],[0.3,3.8,4.62,0.9,0.9,0.1,WHITE],[-0.8,3.9,4.7,0.45,0.6,0.1,INK],[0.6,3.9,4.7,0.45,0.6,0.1,INK],[-0.5,2.9,4.62,1,0.4,0.1,p],
    [-1.4,5.4,2.6,2.8,0.8,1.6,WHITE],[-2.6,0,-1.8,1,1.8,1,k],[1.6,0,-1.8,1,1.8,1,k],[-2.6,0,1,1,1.8,1,k],[1.6,0,1,1,1.8,1,k]]; }
defEnemy('cloudFleecy',{w:0.9,h:0.85,stomp:true,
  init(e){ e.vx=-1.1; e.fl=0; e.oy=0; e.wob=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.fleece=vmesh('w38Fleece',w38mFleece); u.sheep=vmesh('w38FleecySheep',w38mFleecySheep); g.add(u.fleece,u.sheep); return g; },
  box:e=>e.fl>0?[e.y+0.15,e.h-0.15]:[e.y,e.h],
  tick(e,dt){ e.wob=Math.max(0,e.wob-dt*3);
    if(e.fl>0){ e.fl-=dt; e.vx=0; e.y+=(e.oy-e.y)*Math.min(1,dt*3); if(e.fl<=0){ e.dead=true; e.flip=false; e.deadT=0.05; puff(e.x,e.y+0.4,WHITE,6,0.2,0.4); } return; }
    if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  touch(e){ const p=player, top=e.y+e.h, above=p.vy<0&&p.y>e.y+e.h*0.4&&!p.swim;
    if(e.fl>0){ if(above){ stompBounce(top); soundAt(e.x); sfx.bump(); e.wob=1; } return; }
    if(p.star>0||p.dash>0||p.roll){ killEnemy(e,'flip',sgn(e.x-p.x)); comboScore(e.x,top); return; }
    if(above){ e.fl=4.5; e.oy=e.y+1.2; e.vx=0; e.h=0.7; stompBounce(top); soundAt(e.x); sfx.stomp(p.combo); comboScore(e.x,top); puff(e.x,e.y+0.5,WHITE,8,0.22,1); G.hitstop=0.04; return; }
    hurtPlayer(); },
  anim(e,m,dt,time){ const u=m.userData;
    if(e.fl>0){ u.sheep.visible=false; const k=1+e.wob*0.25*Math.sin(time*30); u.fleece.scale.set(k,1/k,k); u.fleece.position.y=-0.15+Math.sin(time*2.5+e.x)*0.05; m.rotation.y=0; m.rotation.z=0; m.visible=e.fl>1||((time*10|0)%2===0); return; }
    u.sheep.visible=true; m.rotation.y=(e.vx<0?-1:1)*0.6; m.rotation.z=Math.sin(time*7+e.x)*0.06; m.position.y=e.y+Math.abs(Math.sin(time*7+e.x))*0.07; }});

/* ---------- the Thunderhead ---------- */
/* A black cloud with a scowl that hangs in the air (drifting `rx` tiles either way, if it is told to). Every `period`
   seconds (default 3.4) it crackles for most of a second, sparks falling under it, and then lightning strikes straight
   down from it to whatever is below: do not be under it then. Crackling or striking it cannot be stomped; quiet, it
   can. The storm form's bolt shoots it down. Options: rx, sp, period, phase. */
function w38mThunder(){ const c='#4a4f72',l='#62688e',d='#353a58',y='#ffe14d';
  return [[-8,1,-3.4,16,5,6.8,c],[-6,6,-2.8,8,2.4,5.6,l],[0.6,6,-2.6,5.4,1.8,5.2,c],[-10,1.8,-2.6,2.4,3.4,5.2,c],[7.6,1.6,-2.6,2.4,3.2,5.2,c],[-7,0,-3,14,1.2,6,d],[-3.4,8.2,-1.8,4.2,1,3.6,l],
    [-4.4,3.6,3.42,3,1.6,0.2,WHITE],[1.4,3.6,3.42,3,1.6,0.2,WHITE],[-3.2,3.6,3.6,1.2,1.2,0.12,INK],[2.6,3.6,3.6,1.2,1.2,0.12,INK],[-5,5.2,3.42,3.6,0.7,0.4,d],[1.4,5.2,3.42,3.6,0.7,0.4,d],[-2.4,1.8,3.42,4.8,0.6,0.3,d],
    [-6.8,-1.6,-0.4,0.8,1.6,0.8,y],[5.8,-2,-0.4,0.8,2,0.8,y],[-0.4,-1.2,-0.4,0.8,1.2,0.8,y]]; }
/* one tile of the strike, stretched to the ground */
function w38mStrike(){ return [[-1.6,0,-0.6,3.2,8,1.2,'#fff3a0'],[-0.6,0,-0.3,1.2,8,0.9,'#ffffff'],[-3,2,-0.3,1.6,0.8,0.6,'#ffe14d'],[1.6,5,-0.3,1.6,0.8,0.6,'#ffe14d']]; }
defEnemy('cloudThunder',{w:2,h:1.1,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx||0; e.sp=d.sp||0.5; e.per=d.period||3.4; e.c=d.phase||0; e.dc=0; e.st=0; e.gy=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w38Thunder',w38mThunder); u.body.position.y=-0.15; u.bolt=vmesh('w38Strike',w38mStrike,MAT.glow); u.bolt.castShadow=false; u.bolt.visible=false; g.add(u.body,u.bolt); return g; },
  spiky:e=>e.st>0,
  tick(e,dt){ const p=player; e.c+=dt; const u=e.c%e.per, was=e.st;
    e.st=u<e.per-1.25?0:u<e.per-0.4?1:2;
    if(e.st===0){ e.dc+=dt; e.x=e.ox+Math.sin(e.dc*e.sp)*e.rx; }
    e.y=e.oy+Math.sin(e.c*1.7)*0.12;
    if(e.st!==was&&e.st>0){ let gy=-3; for(let y=Math.floor(e.y)-1;y>=0;y--) if(solidAt(Math.floor(e.x),y)){ gy=y+1; break; } e.gy=gy;
      if(onScreen(e,2)){ soundAt(e.x); if(e.st===1) sfx.crackle(); else { sfx.zap(); flash(0.06); burst(e.x,Math.max(e.gy,0)+0.2,'#ffe14d',8,5,0.12,0.4,true); } } }
    if(e.st===1&&onScreen(e,2)){ if(Math.random()<dt*14) spawnPart(e.x+(Math.random()-0.5)*1.6,e.y-0.1,0.1,'#ffe14d',0,-3-Math.random()*3,0,0.4,0.1,6,true);
      if(e.gy>0&&Math.random()<dt*10) spawnPart(e.x+(Math.random()-0.5)*0.8,e.gy+0.1,0.3,'#fff3a0',0,1.5+Math.random()*1.5,0,0.3,0.1,0,true); }
    if(e.st===2&&!p.dead&&Math.abs(p.x-e.x)<0.4+p.w/2&&p.y<e.y&&p.y+p.h>e.gy) hurtPlayer(); },
  anim(e,m,dt,time){ const u=m.userData, k=e.st===1?1+Math.sin(time*50)*0.05:1; u.body.scale.set(k,k,k); u.body.rotation.y=Math.sin(time*0.9+e.ox)*0.2; u.body.rotation.z=e.st===1?Math.sin(time*40)*0.04:0;
    u.bolt.visible=e.st===2; if(e.st===2){ const len=Math.max(0.5,e.y-e.gy); u.bolt.position.y=-len; u.bolt.scale.set(1+Math.sin(time*60)*0.25,len,1); glowAt(e.x,e.y-len*0.5,0.5,0xfff3a0,1.8,7); }
    else if(e.st===1) glowAt(e.x,e.y,0.8,0xffe14d,0.9,5); }});

/* ---------- Lord Zappa, the world's boss ---------- */
/* the thunder king: a great storm cloud with a gold crown, a white moustache, a cape of rain-cloud and a lightning rod
   for a sceptre */
function w38bZappa(){ const b=mZappy(), g='#ffc928',gd='#c98a00',m='#f4f8ff',c='#3a3f66';
  b.push([-2,7,-1.2,4,0.8,2.4,g],[-2,7.8,-1.2,0.8,1,0.8,g],[-0.4,7.8,-1.2,0.8,1.4,0.8,g],[1.2,7.8,-1.2,0.8,1,0.8,g],[-2,7.8,0.4,0.8,1,0.8,g],[1.2,7.8,0.4,0.8,1,0.8,g],[-0.3,7.2,1.2,0.6,0.5,0.12,'#ff4f7b'],[-1.6,7.2,1.2,0.5,0.5,0.12,'#5fd0ff'],[1.1,7.2,1.2,0.5,0.5,0.12,'#5fd0ff'],
    [-2.4,0.6,2.6,2.2,0.7,0.3,m],[0.2,0.6,2.6,2.2,0.7,0.3,m],[-3,0.9,2.6,0.8,0.6,0.3,m],[2.2,0.9,2.6,0.8,0.6,0.3,m],[-3.2,3.9,2.55,2.6,0.6,0.4,'#2c3054'],[0.6,3.9,2.55,2.6,0.6,0.4,'#2c3054'],
    [-5.6,-0.6,-3,11.2,4,1,c],[-6,-1.6,-2.6,1.6,2,1,c],[-2.6,-1.8,-2.6,1.4,2,1,c],[1.2,-1.8,-2.6,1.4,2,1,c],[4.4,-1.6,-2.6,1.6,2,1,c],
    [5.4,-2.4,0.2,0.6,8.6,0.6,gd],[5,6.2,-0.2,1.4,1.4,1.4,'#ffe14d'],[5.2,7.6,0,0.6,0.8,0.6,'#fff3a0'],
    [-1.6,-1.2,-0.4,1,1.6,0.8,'#ffe14d'],[0.8,-1.6,-0.4,1,2,0.8,'#ffe14d']); return b; }
/* He rides high over the courtyard, out of reach, following the hero. Then he raises his sceptre and crackles (the
   tell): sparks dance on the floor where his bolts will fall, three of them (five once he is cross), a moment before
   they come down. After a volley or two he swoops down beside the hero, a few tiles away, and lands (once he is
   cross his landing sends ripples along the floor both ways: jump them) and stands there laughing at his own
   thunder for two seconds, crown askew, open to a stomp. Then he is off up again. High or swooping, he crackles too
   much to be touched. */
defBoss('zappa','Lord Zappa','Lord Zappa fizzles out like a damp sparkler and drifts away over the sea to sulk. The storm breaks up, and far off to the east the first balloons of the Fiesta are rising into a clear sky!',{
  init(e,d){ bossInit(e,d); e.w=2.6; e.h=2; e.st='hover'; e.stT=2; e.y=8.6; e.spiky=true; e.vol=0; e.nc=0; e.ca=0; e.cb=0; e.cc=0; e.cd=0; e.ce=0; e.tx=e.x; },
  mesh:bossMesh('w38Zappa',w38bZappa,2.6),
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, mid=(e.x0+e.x1)/2; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.vx=0;
    e.spiky=e.st!=='gloat';
    if(e.st==='walk'){ e.st='hover'; e.stT=1.6; }
    if(e.st==='hover'){ e.x+=clamp(p.x-e.x,-1,1)*Math.min(Math.abs(p.x-e.x),(3+rage*2)*dt); e.y+=(8.6-e.y)*Math.min(1,dt*3);
      if(e.stT<=0){ e.st='charge'; e.stT=1.05-rage*0.2; const c=k=>clamp(p.x+k,e.x0-1,e.x1+1);
        e.ca=c(0); e.cb=c(-3); e.cc=c(3); e.cd=c(-6); e.ce=c(6); e.nc=rage>0.45?5:3; soundAt(e.x); sfx.crackle(); } }
    else if(e.st==='charge'){ e.y+=(9.2-e.y)*Math.min(1,dt*3);
      const cols=[e.ca,e.cb,e.cc,e.cd,e.ce]; for(let i=0;i<e.nc;i++) if(Math.random()<dt*26) spawnPart(cols[i]+(Math.random()-0.5)*0.6,2.1,0.2,'#ffe14d',0,2+Math.random()*2,0,0.3,0.1,0,true);
      if(e.stT<=0){ for(let i=0;i<e.nc;i++) throwAt(cols[i],12,0,-19,mBolt,'bolt',{g:0,r:0.36,glow:true,col:'#ffe14d',scale:1.5}); soundAt(e.x); sfx.zap(); flash(0.25); shake(0.15);
        e.vol++; if(e.vol>=(rage>0.25?2:1)){ e.st='swoop'; e.vol=0; e.tx=clamp(p.x+(p.x<mid?5:-5),e.x0+1,e.x1-1); } else { e.st='hover'; e.stT=1.1; } } }
    else if(e.st==='swoop'){ e.x+=clamp(e.tx-e.x,-1,1)*Math.min(Math.abs(e.tx-e.x),7*dt); e.y+=(2-e.y)*Math.min(1,dt*3.2);
      if(e.y<2.15){ e.y=2; e.st='gloat'; e.stT=Math.max(1.9,2.4-rage*0.5); soundAt(e.x); sfx.thud(); shake(0.25); dust(e.x-1,e.y,3,-1); dust(e.x+1,e.y,3,1); if(rage>0.3) shockwave(e.x,2); } }
    else if(e.st==='gloat'){ e.y=2; if(Math.random()<dt*6) spawnPart(e.x+(Math.random()-0.5)*2,e.y+2.6,0.4,'#ffe14d',(Math.random()-0.5)*2,2,0,0.4,0.1,-2,true);
      if(e.stT<=0){ e.st='rise'; soundAt(e.x); sfx.crackle(); } }
    else if(e.st==='rise'){ e.y+=(8.6-e.y)*Math.min(1,dt*3.5); if(e.y>8.2){ e.st='hover'; e.stT=1.5-rage*0.5; } }
    e.x=clamp(e.x,e.x0,e.x1); },
  hurt(e){ e.st='rise'; e.vol=0; soundAt(e.x); sfx.zap(); },
  anim(e,m,dt,time){ const q=m.children[0], face=player.x>e.x?1:-1;
    q.rotation.y=face*0.45; q.rotation.z=e.st==='gloat'?Math.sin(time*14)*0.1:e.st==='swoop'?clamp(e.tx-e.x,-1,1)*-0.2:0;
    const k=e.st==='charge'?1+Math.sin(time*50)*0.05:e.st==='gloat'?1+Math.abs(Math.sin(time*12))*0.06:1; q.scale.set(2.6*k,2.6/k,2.6*k);
    m.position.y=e.y+(e.st==='gloat'?0.35:Math.sin(time*2.5)*0.12);
    if(e.st==='charge') glowAt(e.x,e.y+1,1,0xffe14d,1.6,9); else glowAt(e.x,e.y+1,1,0xc8d0ff,0.5,5);
    if(e.st==='gloat') bossStars(e,time); bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.clouds={ music:'clouds', air:'wind',
  sky:['#2f86f0','#8fd0ff','#fff3e0'], skyMid:0.48, glowCol:0xfff3c0, sunGlow:0.9,
  disc:['#ffe14d','#fff3a0','#e08a12'], discX:-0.6, cloud:0.55, cloudCol:'#ffffff', cloudShade:'#cfe2f8', cloudY:0.7, rays:0.5,
  fog:0x9fd0fa, fogNear:22, fogFar:170,
  hemiSky:0xffffff, hemiGround:0xc9d9f0, hemiI:0.66, sunI:0.62, sunCol:0xfff6e0, sunDir:[-0.42,0.78,0.5],
  top:'#7fe06a', topS:['#8ff07f','#6fd65e','#9af58a','#74dc64'], dirt:'#f0e2c4', dirtS:['#e6d6b4','#f7ecd4','#dccaa4'], cap:'#7fe06a', capL:'#b4f59a', capD:'#4aa84a',
  brick:['#ff9ec4','#d05a8a','#ffd0e4'], hard:['#e6f0ff','#ffffff','#a9c0e6'], pipe:['#ffc928','#fff0a8','#c98a00','#6b4a00'],
  semi:'cloud', plat:['#ffd166','#d98f24'], dust:'#ffffff', back:-4, fringe:['#7fe06a','#55c94f','#b4f59a'],
  liquid:{kind:'void'}, bloom:0.85, hi:0.1, sat:1.08, vig:0.3, dof:0.45, grade:{shadow:[0.96,0.98,1.06],high:[1.04,1.02,0.98]},
  /* puffs of cloud for bumpers, cloud jelly to bounce on, kite strings for ropes, sunbeam ledges, cracked marble */
  bumper:['#ffffff','#ffc2e0','#ffe14d'], bounce:{kind:'jelly',cols:['#f4faff','#ffffff','#bcd3f0']}, bounceCol:'#ffffff',
  rope:['#fff6e6','#e6d6b4','#ff4f7b'], crack:['#e6f0ff','#ffffff','#a9c0e6'], door:['#e6f0ff','#ff9ec4','#ffc928'],
  kiteCols:['#ff4f7b','#ffd23e','#5fd0ff','#b58cff','#7fe06a'], stackCols:['#ffffff','#e6f0ff','#ffd0e4'], wispCol:0xfff3a0,
  skins:{kite:w38Swallow},
  w38:{bank:'#f4faff',deep:'#5fa8ea',cloud:'#ffffff',isle:['#7fe06a','#6fd65e','#8fe87a'],rainbows:1,mote:'#ffffff',bird:'#3a4a6a'},
  looks:[null,
    /* 38-2: a pink and pastel noon, rainbows everywhere */
    {sky:['#5a9cf5','#c2e4ff','#ffe9f4'],fog:0xb8d8ff,cloudCol:'#fff4fb',cloudShade:'#f0d0e4',discX:0.7,
      w38:{bank:'#fff4fb',deep:'#7fb0f0',cloud:'#ffffff',isle:['#8ff07f','#7fe06a','#b4f59a'],rainbows:3,mote:'#ffe4f4',bird:'#4a5a8a'}},
    /* 38-3: sunset gold over the rainbow bridge */
    {sky:['#f08a5c','#ffc890','#fff0c2'],fog:0xffe0bc,sunCol:0xffc890,hemiSky:0xffe6d0,hemiGround:0xe0b8a0,glowCol:0xffa060,sunDir:[-0.66,0.45,0.5],sunI:0.7,
      disc:['#ff9a3d','#ffd27a','#b3520f'],discX:0.4,cloudCol:'#ffd9c0',cloudShade:'#e8a08a',rays:0.7,grade:{shadow:[1,0.94,1.04],high:[1.08,1,0.9]},
      w38:{bank:'#ffe2c8',deep:'#e08a6a',cloud:'#ffd9c0',isle:['#a8d860','#98cc58','#bfe070'],rainbows:1,mote:'#ffe0a0',bird:'#5a3a4a'}},
    /* 38-4: the storm front, grey and wet, lightning in the clouds */
    {sky:['#2a3350','#55607f','#8a94aa'],fog:0x6a7490,fogNear:16,fogFar:110,hemiSky:0xc9d4f0,hemiGround:0x6a7490,hemiI:0.6,sunI:0.5,sunCol:0xd0dcff,sunGlow:0.2,disc:null,cloud:0.8,cloudCol:'#7a84a2',cloudShade:'#4a5272',air:'rain',
      top:'#6fae74', topS:['#78b87c','#64a26a','#82c086','#6aa870'], cap:'#6fae74', capL:'#98d09a', capD:'#3e7a48', dirt:'#c8c4c8', dirtS:['#bcb8c0','#d2ced4','#b0acb8'], fringe:['#6fae74','#4e8a58','#98d09a'],
      grade:{shadow:[0.94,0.96,1.08],high:[1,1,1.02]},sat:0.95,
      w38:{bank:'#8a94b0',deep:'#3a4460',cloud:'#7a84a2',isle:['#6fae74','#5e9a66'],rainbows:0,mote:'#c8d0e8',bird:'#2a3048',storm:1,lamps:1}},
    /* 38-5: a violet dusk, the storm breaking over the palace of cloud */
    {sky:['#241a4a','#5a3a7a','#c96a6a'],fog:0x6a4a80,fogNear:16,fogFar:120,hemiSky:0xe0c8ff,hemiGround:0x6a4a80,hemiI:0.58,sunI:0.56,sunCol:0xffc0a0,glowCol:0xff7a5a,sunDir:[-0.6,0.5,0.5],
      disc:['#ff7a4d','#ffb37a','#a8320f'],discX:0.8,cloud:0.7,cloudCol:'#8a6aa0',cloudShade:'#4a3270',stars:0.4,air:'rain',
      top:'#7aa880', topS:['#84b288','#6e9c76','#8ebe92','#749e7a'], cap:'#7aa880', capL:'#a0d0a0', capD:'#4a7050', fringe:['#7aa880','#5a8a62','#a0d0a0'],
      grade:{shadow:[0.96,0.92,1.1],high:[1.06,1,0.98]},
      w38:{bank:'#9a7ab0',deep:'#3a2a5a',cloud:'#8a6aa0',isle:['#7aa880','#6a9670'],rainbows:0,mote:'#ffd0f0',bird:'#2a1a3a',storm:1,lamps:1,palace:1}}],
  /* The far view: a sea of cloud from the lane's feet to the horizon, far islands with waterfalls spilling into
     nothing, towers of cumulus, rainbows, voxel clouds drifting, balloons and birds crossing the sky. In the storm the
     clouds go grey, rain falls, and lightning flashes in the far clouds; at dusk Lord Zappa's palace stands on its
     plinth of cloud, the spark playing on its lightning rod. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, soft=S.soft, C=TH.w38, Lv=S.L, bank=C.bank, deep=C.deep;
    /* the sea of cloud: one bank in front of the lane's feet, one close behind, and others out to the horizon */
    w38Bank(far,-30,W+30,-0.1,2.6,0.9,R,bank); w38Bank(far,-30,W+30,0.3,-4.3,2.5,R,mixc(bank,deep,0.1));
    [[-9,0.7],[-16,1],[-26,1.3],[-40,1.6],[-60,2]].forEach((q,k)=>w38Bank(far,-60,W+60,q[1],q[0],5,R,mixc(bank,deep,0.16+k*0.08)));
    far.push([-80,-9,-90,W+160,9.6,86,mixc(bank,deep,0.4)]);
    /* the palace of cloud, far off, on the highest bank */
    const px=Lv.w38palace===undefined?W*0.6+R()*20:Lv.w38palace;
    if(C.palace){ put(far,scaled(w38Palace(),0.45),px,6,-62); put(S.glowFar,scaled(w38PalaceGlow(),0.45),px,6,-62);
      const sp=new T.Mesh(tmpGeo(voxGeo(scaled(w38RodSpark(),0.45),1)),MAT.glow); sp.position.set(px,6,-62); world.add(sp);
      critters.push({t:0,tick(dt,time){ const tz=time%3.1; sp.visible=tz<0.09||(tz>0.2&&tz<0.32)||(tz>1.7&&tz<1.78); }});
      lamps.push({x:px,y:8,z:-56,col:0xffd76a,power:1.2,reach:12}); }
    /* far islands, each now and then with a waterfall that spills into nothing; towers of cumulus; rainbows */
    for(let x=-30;x<W+30;x+=22+R()*26){ if(C.palace&&Math.abs(x-px)<14) continue; const z=-18-R()*34, y=4+R()*9, e=w38Isle(far,x,y,z,6+R()*8,R,C); if(R()<0.5) S.glowFar.push([e[0],y-7,z+1.5,0.7,7.4,0.3,C.storm?'#a8b8d8':'#bfeaff']); }
    for(let x=-50;x<W+50;x+=30+R()*30){ if(C.palace&&Math.abs(x-px)<16) continue; const z=-64-R()*16; let w=16+R()*12, y=2; for(let k=0;k<5;k++){ far.push([x-w/2,y,z,w,3.4,6,C.cloud]); y+=3.4; w*=0.74; } }
    for(let i=0;i<C.rainbows;i++) w38Rainbow(soft,W*(i+0.5)/C.rainbows+(R()-0.5)*20,1,-58,20+R()*8);
    const tint=C.cloud==='#ffffff'?undefined:C.cloud;
    for(let x=-50;x<W+50;x+=8+R()*9) S.addCloud(x,5+R()*(H-4),-10-R()*46,R,tint);
    for(let x=10;x<W;x+=40+R()*30) S.addCloud(x,3+R()*3,-5.6,R,tint,0.6);
    if(TH.disc) skyDisc(TH.disc,null,14.5);
    /* shafts of sunlight between the clouds, on a fine day */
    if(!C.storm) for(let x=12;x<W;x+=34+R()*30) S.addShaft(x,1,-6-R()*8,2.4+R()*1.6,14,TH.sunCol===0xffc890?'#ffd8a0':'#fff6d8',-0.35);
    /* balloons that drift and bob, and birds */
    for(let i=0;i<Math.ceil(W/50);i++){ const c=pick(R,['#ff4f7b','#ffd23e','#2fd6c3','#b58cff']), c2=pick(R,[WHITE,'#fff0a8']);
      const m=new T.Mesh(tmpGeo(voxGeo(w38FarBalloon(c,c2),1)),MAT.vox);
      const z=-12-R()*26, y0=7+R()*8, v=(R()<0.5?-1:1)*(0.25+R()*0.4), ph=R()*9; m.position.set(R()*W,y0,z); world.add(m);
      critters.push({tick(dt,time){ m.position.x+=v*dt; if(m.position.x>W+40) m.position.x=-40; else if(m.position.x<-40) m.position.x=W+40; m.position.y=y0+Math.sin(time*0.6+ph)*0.7; m.rotation.z=Math.sin(time*0.8+ph)*0.05; }}); }
    for(let i=0;i<Math.ceil(W/36);i++){ const k=C.bird, g=new T.Group(), wl=new T.Mesh(geo('w38bL'+k,()=>[[-4,0,-0.8,4,0.5,1.6,k]]),MAT.soft), wr=new T.Mesh(geo('w38bR'+k,()=>[[0,0,-0.8,4,0.5,1.6,k]]),MAT.soft);
      g.add(new T.Mesh(geo('w38b'+k,()=>w38FarBird().map(b=>b[6]==='#3a4a6a'?[...b.slice(0,6),k]:b)),MAT.soft),wl,wr);
      const z=-8-R()*14, y0=8+R()*(H-9), v=2+R()*1.6, ph=R()*9; g.position.set(R()*W,y0,z); g.rotation.y=Math.PI/2; world.add(g);
      critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; g.position.y=y0+Math.sin(time*0.7+ph)*0.8; const f=Math.sin(time*8+ph)*0.6; wl.rotation.z=-f; wr.rotation.z=f; }}); }
    if(C.storm){ S.addWeather('rain',{n:130,op:0.45,cols:['#c8d4f0']});
      /* lightning in the far clouds: a bolt shows for a moment, and the sky flashes */
      const bolt=new T.Mesh(geo('w38farBolt',w38FarBolt,1),MAT.glow); bolt.visible=false; world.add(bolt);
      critters.push({t:3,on:0,tick(dt){ this.t-=dt; if(this.on>0){ this.on-=dt; if(this.on<=0) bolt.visible=false; }
        if(this.t<=0){ this.t=4+Math.random()*5; this.on=0.14; bolt.visible=true; bolt.position.set(camX+(Math.random()-0.5)*40,14+Math.random()*4,-40-Math.random()*20); bolt.scale.setScalar(1.6+Math.random()); if(typeof flash==='function') flash(0.16); } }}); }
    S.addMotes(C.mote,C.storm?60:40,C.storm?0.08:0.08,0);
    if(!C.storm&&Lv.stage===1) S.addWeather('petal',{n:30,cols:['#ffc2e0','#ffffff','#ffe14d']});
  },
  /* On the islands: pinwheels that turn in the wind, windmills, weather vanes, shrines with bells, flowering bushes,
     tall grass, settled puffs of cloud, balloons tied to stakes, flowers along the lip. In the storm the shrines'
     bells glow as lamps. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, C=TH.w38;
    if(r<0.05&&D.free(3)&&D.open) put(S.flora,w38Mill(pick(R,['#ff4f7b','#5fd0ff','#ffd23e'])),D.jx(),y,D.zb(2.2,3.2),0.12);
    else if(r<0.09&&D.free(2)&&D.open) put(S.flora,w38Vane(),D.jx(),y,D.zb(1.5,3.4),0.3);
    else if(r<0.13&&D.free(2)){ const sx=D.jx(), sz=D.zb(2,3.2); put(S.near,w38Shrine(),sx,y,sz); if(C.lamps){ put(S.glow,w38Bell(),sx,y,sz); lamps.push({x:sx/8,y:D.ty+0.6,z:sz/8,col:0xffd76a,power:1.1,reach:5}); } else put(S.near,w38Bell(),sx,y,sz); }
    else if(r<0.16&&D.free(2)&&D.open) put(S.flora,w38Tethered(pick(R,['#ff4f7b','#ffd23e','#2fd6c3','#b58cff'])),D.jx(),y,D.zb(1.6,3.4),0.6);
    else if(r<0.26) put(S.flora,w38Pinwheel(pick(R,['#ff4f7b','#5fd0ff','#ffd23e','#b58cff'])),D.jx(),y,D.zb(1.3,3.6),2.4);
    else if(r<0.36) put(S.near,w38Bush(pick(R,['#ff8fc7','#b58cff','#ffd23e'])),D.jx(),y,D.zb(1.4,3.5));
    else if(r<0.54) put(S.flora,w38Grass(),D.jx(),y,D.zb(1.2,3.7),2.6);
    else if(r<0.62) put(S.near,dFlower(pick(R,['#ff8fc7','#ffffff','#ffe14d'])),D.jx(),y,D.zb(1.2,3.6));
    else if(r<0.67) put(S.near,w38Puff(),D.jx(),y,D.zb(1.5,3.5));
    const f=R(); if(f<0.14) put(S.near,dFlower(pick(R,['#ff8fc7','#ffffff'])),D.jx(),y,D.zf()); else if(f<0.2) put(S.near,dRock('#e6f0ff'),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 38-1: Candyfloss Causeway. A clear morning, hopping from island to island to meet the sky: the edge of the world
   (nothing below), Fleecies whose fleece floats up to be bounced on, the first candyfloss and a long gap where
   gliding is a joy (and ledges that drop away under the feet of those who walk it), a Thunderhead to time, and a
   rising wind that lifts everyone up to an island of cloud. A pipe leads to a cloud garden of springs. */
function w38l1(){
  const B=LevelBuilder(254,'clouds');
  B.room(0,221).room(226,253,0,15,true);
  B.ground(0,30).ground(36,58).ground(64,76).ground(104,134).ground(160,221);
  B.coins(6,3,3).row(10,5,'?M?');
  B.sign(15,'Nothing down there but sky. Mind the edge!');
  B.enemy('cloudFleecy',23);
  /* the first gap, and the first drop over it */
  B.arc(29,4,8).drop(33,6);
  B.sign(38,'A Fleecy! Stomp it, and bounce on the fleece that floats up.');
  B.row(42,5,'B?B').row(47,8,'===').coins(47,9,3).enemy('cloudFleecy',48).enemy('cloudFleecy',53);
  /* for Pogo: a ledge seven up */
  B.row(56,8,'==').coins(56,9,2);
  B.arc(58,4,7);
  /* the candyfloss, and a Zappy */
  B.sign(65,'Candyfloss! Jump again in the air, and hold {jump} to glide.').row(68,5,'?F?').enemy('zappy',73,9,{rx:4});
  /* the long gap: ledges that drop away underfoot, and a glide marked out in coins above them */
  B.fall(80,3,3).fall(86,4,3).fall(92,3,3).fall(98,4,3).coins(80,5,3).coins(86,6,3).coins(92,5,3).coins(98,6,3);
  for(let i=0;i<12;i++) B.coins(78+i*2,11-Math.round(i*0.4),1);
  /* high over the gap, for a second jump */
  B.drop(93,10,'fluff');
  B.checkpoint(108);
  B.row(112,5,'?M?').enemy('cloudFleecy',118);
  B.sign(120,'A Thunderhead crackles, then strikes straight down. Wait, then go!');
  B.enemy('cloudThunder',124,8,{period:3.2});
  /* for Blorp: a lone pillar */
  B.row(128,5,'?H?').fill(129,6,129,13,HARD).coinCol(129,14,2);
  /* a rising wind up to an island of cloud */
  B.sign(133,'A rising wind! Jump in, and let it carry you up.');
  B.wind(135,2,137,13,0,110).coinCol(136,5,6).fill(139,7,152,8,GROUND).enemy('cloudFleecy',146,9).coins(141,9,3);
  /* for Pip: a ledge across a gap too wide to jump */
  B.row(163,10,'===').coins(163,11,3);
  B.row(165,5,'B?B').enemy('zappy',170,9,{rx:5}).enemy('cloudFleecy',176);
  B.warp(180,2,'w38a').enemy('cloudThunder',186,9,{period:3.6,phase:1.5});
  /* for Rocko: coins on a bed of spikes */
  B.warp(192,3,'w38b',true).spikes(197,199).coins(197,3,3);
  B.goal(203);
  /* the cloud garden: springs, ledges, a life and the third drop at the top of the tallest bounce */
  B.fill(222,2,225,15,GROUND).ground(226,253).fill(226,2,226,15,HARD).fill(253,2,253,15,HARD);
  B.warp(228,2,'w38a',true).spring(234).row(232,9,'===').spring(241).row(239,10,'===').drop(240,14).coinCol(234,4,4).coinCol(241,4,5).coins(232,10,3).row(245,6,'?L?').warp(249,2,'w38b');
  return B.L;
}
/* 38-2: Rainbow Updrafts. A pink noon with rainbows standing in the air. Balloons hang over the void to bounce along,
   and the rising winds do the crossing: one carries everyone up to a high island, and from its far end a gentle one
   that only a glider can ride lifts to a drop hung over nothing. Then the rainbow steps, cloud ledges and puffs of
   cloud strung out over the gap, some of them falling away, and a pipe down to a balloon garden. */
function w38l2(){
  const B=LevelBuilder(268,'clouds');
  B.room(0,232).room(237,267,0,15,true);
  B.ground(0,28).ground(41,69).ground(92,130).ground(172,232);
  B.coins(5,3,3).row(10,5,'?F?').enemy('cloudFleecy',18);
  /* balloons over the first gap */
  B.sign(23,'Balloons! Each is good for one bounce: hop along them.');
  B.enemy('balloon',32,4).enemy('balloon',36,4.5).coins(32,7,1).coins(36,7.5,1);
  B.row(45,5,'B?B').enemy('cloudFleecy',51).enemy('cloudThunder',58,8,{period:3.4});
  /* for Pogo: a ledge seven up */
  B.row(63,9,'==').coins(63,10,2);
  /* the rising wind, up to the high island */
  B.wind(68,2,69,13,0,110).coinCol(68,5,6).fill(72,9,84,10,GROUND).enemy('cloudFleecy',79,11).coins(74,11,3);
  /* a gentle updraft over the void that only a glider rises in, with a drop at its top */
  B.sign(83,'A gentle updraft: glide into it as candyfloss and it lifts you.',11);
  B.wind(87,3,89,13,0,60).drop(88,13,'fluff').coins(88,9,1).coins(88,11,1);
  B.checkpoint(98).row(102,5,'?M?').enemy('zappy',110,9,{rx:4}).enemy('cloudFleecy',114);
  /* for Blorp: a lone pillar */
  B.row(119,5,'?H?').fill(120,6,120,13,HARD).coinCol(120,14,2);
  B.enemy('cloudFleecy',126);
  /* the rainbow steps over the gap */
  B.row(134,4,'====').row(141,5,'===').enemy('puff',146,8,{rx:1}).row(149,6,'===').drop(150,10);
  B.fall(154,5,3).fall(159,4,3).row(164,5,'===').coins(154,7,3).coins(159,6,3);
  /* for Pip: coins far out over the gap, high up */
  B.coins(138,12,12);
  B.row(176,5,'B?B').enemy('cloudThunder',182,9,{period:3.2,phase:1}).enemy('cloudFleecy',188);
  /* for Tumble: a cracked wall with coins behind */
  B.fill(193,2,197,4,HARD).clear(194,2,196,3).cracked(193,2,193,3).coinBox(194,2,196,3);
  B.warp(200,2,'w38c').warp(206,3,'w38d',true);
  B.goal(212);
  /* the balloon garden: a balloon stair up to the third drop, and a life */
  B.fill(233,2,236,15,GROUND).ground(237,267).fill(237,2,237,15,HARD).fill(267,2,267,15,HARD);
  B.warp(239,2,'w38c',true).enemy('balloon',245,4).enemy('balloon',249,7).row(252,9,'===').drop(253,11).coins(252,10,3).row(257,5,'?L?').warp(262,2,'w38d');
  return B.L;
}
/* 38-3: The Rainbow Bridge. Sunset, gold and rose. Gusts that carry a jump across a gap, cloud ledges that drift to and
   fro and up and down, a flock of swallows to bounce on over a long gap of falling ledges, a little cloud house with
   a cracked roof to pound through, and a bridge of cloud-puff bumpers to the flag. */
function w38l3(){
  const B=LevelBuilder(250,'clouds');
  B.ground(0,26).ground(39,62).ground(91,122).ground(150,178).ground(201,249);
  B.coins(5,3,3).row(9,5,'?M?').enemy('cloudFleecy',18);
  /* a gust across the first gap */
  B.sign(21,'A gust blows across this gap: jump into it and it carries you.');
  B.wind(27,3,38,10,45,0); for(let x=28;x<=37;x+=3) B.coins(x,6,1);
  B.row(44,5,'?B?').enemy('cloudThunder',49,8,{period:3.4}).enemy('cloudThunder',56,8,{period:3.4,phase:1.7}).enemy('cloudFleecy',53);
  /* for Pogo: a ledge seven up */
  B.row(59,9,'==').coins(59,10,2);
  /* drifting cloud ledges */
  B.plat(65,3,3,'x',3,1.2).plat(73,5,3,'y',2,1).plat(81,3,3,'x',3,1.3,1.5).coins(73,9,3).drop(74,11);
  B.enemy('zappy',80,10,{rx:3});
  B.checkpoint(95).row(99,5,'?F?').enemy('cloudFleecy',106).enemy('cloudFleecy',112);
  /* for Blorp: a lone pillar */
  B.fill(117,6,117,13,HARD).coinCol(117,14,2);
  /* the long gap: falling ledges and a flock of swallows above them; the second drop rides high over it */
  B.sign(119,'Swallows! Bounce off them, one by one, high over the gap.');
  B.fall(125,3,3).fall(131,4,3).fall(137,3,3).fall(143,4,3).flock(122,150,6,2,-1,0.5).drop(136,11);
  /* for Pip: coins far out */
  B.coins(127,13,14);
  /* the cloud house: pound its cracked roof to get in */
  B.row(153,5,'B?B').enemy('cloudFleecy',158);
  B.sign(161,'A roof of cracked marble: pound it from above ({down} in the air).');
  B.fill(164,2,170,5,HARD).clear(165,2,169,4).cracked(166,5,168,5).drop(167,3).coins(165,2,2).coins(168,2,2);
  B.enemy('cloudThunder',174,9,{period:3.6});
  /* the bridge of cloud-puffs */
  B.bumper(182,2).bumper(187,2).bumper(192,2).bumper(197,2).coins(182,6,1).coins(187,6,1).coins(192,6,1).coins(197,6,1);
  /* for Rocko: coins on a bed of spikes */
  B.row(205,5,'?L?').spikes(211,214).coins(211,3,4).enemy('cloudFleecy',219);
  B.goal(228);
  return B.L;
}
/* 38-4: Up the Thunderhead. The storm front, grey and wet. A thunderplum at the start, and Zappys and Thunderheads
   to shoot down with its bolt; then the climb up the side of a towering thundercloud, ledge by ledge, past rising
   winds and springs, Thunderheads striking down the shaft; across its dark top over nothing, and a long ride down on
   the wind to the flag. */
function w38l4(){
  const B=LevelBuilder(220,'clouds',34);
  B.ground(0,40).ground(46,112).ground(150,219);
  B.coins(5,3,3).row(9,5,'?T?').enemy('cloudFleecy',17);
  B.sign(20,'Thunderplum! Press {run} to loose a bolt: it shoots Zappys and Thunderheads down.');
  B.enemy('zappy',28,9,{rx:3}).enemy('cloudThunder',36,8,{period:3.2}).arc(40,4,6).drop(43,8);
  /* for Pogo: a ledge seven up */
  B.row(31,8,'==').coins(31,9,2);
  B.row(50,5,'B?B').enemy('cloudFleecy',55).enemy('zappy',60,10,{rx:4});
  /* for Tumble: a cracked wall with coins behind */
  B.fill(64,2,68,4,HARD).clear(65,2,67,3).cracked(64,2,64,3).coinBox(65,2,67,3);
  /* the thundercloud: a wall of cloud on the right, ledges up its face */
  B.checkpoint(72).row(75,5,'?M?');
  B.fill(100,2,112,27,HARD);
  B.row(78,5,'====').row(84,8,'====').row(90,11,'=====').enemy('cloudFleecy',92,12);
  B.sign(93,'A rising wind up the face of the cloud!',12);
  B.wind(96,12,97,22,0,110).coinCol(96,15,5).row(91,22,'=====');
  B.row(84,25,'====').row(77,28,'===').drop(78,31).coins(84,26,4);
  B.row(90,28,'========').enemy('cloudThunder',93,32,{period:3.4}).coins(90,29,3);
  /* the top of the cloud, and across the void */
  B.row(104,32,'?L?').enemy('cloudFleecy',109,28);
  B.row(115,26,'===').row(121,25,'===').enemy('cloudThunder',128,31,{period:3,phase:1}).row(127,25,'===').fall(133,24,3).fall(139,23,3).row(144,22,'====');
  B.coins(115,27,3).coins(121,26,3).coins(127,26,3);
  /* for Pip: coins far out */
  B.coins(116,31,12);
  /* down on the wind */
  B.coins(150,18,1).coins(152,15,1).coins(154,12,1).coins(156,9,1);
  B.row(160,5,'B?B').enemy('cloudFleecy',166).enemy('cloudThunder',172,9,{period:3.4});
  /* the second drop, behind the shrine of the storm: a cracked floor to pound through */
  B.fill(178,2,186,7,HARD).clear(179,2,185,6).cracked(181,7,183,7).drop(182,3).coins(179,2,2).coins(184,2,2);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(189,191).coins(189,3,3);
  B.goal(197);
  return B.L;
}
/* 38-5: Zappa's Palace. Dusk, the storm breaking: the last crossing to the palace of cloud. Thunderheads over a run of
   drifting ledges, Zappys to shoot down, a wind up to the battlements, falling ledges over the moat of sky, a cracked
   palace wall, and the pipe down into the courtyard where Lord Zappa holds court. */
function w38l5(){
  const B=LevelBuilder(186,'clouds');
  B.room(0,150).room(155,185);
  B.ground(0,30).ground(42,74).ground(92,150);
  B.coins(5,3,3).row(9,5,'?T?').enemy('cloudFleecy',17).enemy('zappy',24,9,{rx:3});
  /* drifting ledges under Thunderheads */
  B.plat(32,3,3,'x',2,1.1).enemy('cloudThunder',36,9,{period:3.2}).coins(33,6,3);
  B.row(46,5,'B?B').enemy('cloudFleecy',52).enemy('cloudThunder',58,8,{period:3.2,phase:1.6});
  /* the first drop high over the gap */
  B.row(61,6,'HH').row(64,9,'===').drop(65,11).coins(64,10,1);
  /* for Pogo */
  B.row(70,9,'==').coins(70,10,2);
  B.plat(77,4,3,'y',2,1).plat(84,4,3,'x',2,1.2,1).enemy('zappy',82,11,{rx:4});
  B.checkpoint(96).row(99,5,'?M?').enemy('cloudFleecy',106);
  /* the wind up the palace wall, to the battlements and the second drop */
  B.fill(114,2,124,8,HARD).wind(112,2,113,12,0,110).coinCol(112,5,5).row(116,12,'?L?').drop(122,10).enemy('cloudFleecy',119,9);
  /* the palace storeroom, walled with cracked marble: the storm's bolt breaks in to the third drop */
  B.fill(127,2,132,5,HARD).clear(128,2,131,3).cracked(127,2,127,3).drop(130,2,'storm').coins(128,2,2);
  /* for Blorp: a lone tower */
  B.row(135,5,'?H?').fill(136,6,136,13,HARD).coinCol(136,14,2);
  B.sign(139,'Lord Zappa! Dodge his bolts. When he lands to laugh, stomp him!');
  B.row(140,5,'?M?');
  B.warp(147,2,'w38z');
  /* the courtyard */
  B.fill(151,2,154,15,GROUND).ground(155,185).fill(155,2,155,15,HARD).fill(184,2,185,15,HARD);
  B.warp(156,2,'w38z',true);
  B.boss(178,159,183,15,'zappa');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:38,name:'Cloud Nine',theme:'clouds',levels:[w38l1,w38l2,w38l3,w38l4,w38l5],
  map:{
    /* grass on top, white cloud showing through in patches, cream cloud-rock under it */
    ground:(h,p)=>[p<0.25?['#ffffff','#f0f6ff']:p<0.4?['#9af58a','#8ff07f']:['#7fe06a','#74dc64'],['#f0e2c4','#e6d6b4']],
    pond:['#ffffff','#cfe6ff','#9fc8f0'],
    under:['#f0e2c4','#e2ecfa','#c9dcf5'],
    scatter(M,c){ const r=c.r;
      if(r<0.1&&c.clear(1.6)){ M.put(M.land,w38Mill(pick(c.R,['#ff4f7b','#5fd0ff','#ffd23e'])),c.x,c.y,c.z,0.5); }
      else if(r<0.22) M.put(M.flora,w38Pinwheel(pick(c.R,['#ff4f7b','#5fd0ff','#ffd23e','#b58cff'])),c.x,c.y,c.z,0.8,1);
      else if(r<0.32) M.put(M.land,w38Puff(),c.x,c.y,c.z,0.7);
      else if(r<0.4) M.put(M.land,w38Bush(pick(c.R,['#ff8fc7','#b58cff','#ffd23e'])),c.x,c.y,c.z,0.7);
      else if(r<0.46&&c.clear(1.4)) M.bob(M.part(w38Tethered(pick(c.R,['#ff4f7b','#ffd23e','#2fd6c3','#b58cff'])),c.x,c.y,c.z,0.7),0.04,1.2+c.r2,0.08);
      else if(r<0.52){ M.put(M.land,w38Shrine(),c.x,c.y,c.z,0.6); M.put(M.land,w38Bell(),c.x,c.y,c.z,0.6); }
      else if(r<0.62) M.put(M.flora,w38Grass(),c.x,c.y,c.z,0.8,1);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#ffffff','#ffe4f4','#fff3a0']),size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    /* Lord Zappa's palace of cloud, the spark flickering on its lightning rod */
    landmark(M,x,y,z){ const k=0.62; M.put(M.land,w38Palace(),x,y,z,k); M.put(M.glow,w38PalaceGlow(),x,y,z,k); M.blink(M.part(w38RodSpark(),x,y,z,k,MAT.glow),1);
      M.lamp(x,y+42*k/8,z+0.3,0xfff3a0,1.4,6,true); M.lamp(x,y+1,z+1,0xffd76a,1,5); }
  }});
