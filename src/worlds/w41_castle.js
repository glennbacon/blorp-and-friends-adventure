/* ================= World 41: Castle Crumble ================= */
/* Rogues' Reach begins at King Grump's castle, the first of the four rogues' lairs: dark stone walls over a moat of
   lava, banners with the King's scowling face on every tower, torches in every bracket and a portcullis on every gate.
   Ember chains turn round their blocks in every way they can be hung, the bridges are rotten and crumble or fall away,
   cannons sit on the battlements and Clonks hang over the stairs. From the drawbridge at dusk, over the moat and along
   the battlements by moonlight, up the inside of the great tower with the lava rising behind, down through the
   dungeons by torchlight with keys and doors, to the throne room under a red moon, where the King himself waits.
   The first game's cast is back in armour: helmeted Grumblobs and Spikits, Shellbys in iron shells, Battys in visors,
   Bones in rusty helms. Its own creatures: the Sentry, a suit of armour that wakes when the hero comes near and
   clanks after him; and the Gargoyle, which crouches on the walls and spits embers, but whose stone head is safe to
   bounce on. */

/* ---------- the tune ---------- */
/* @song */
/* D minor at a march, the first game's castle tune: the same stubborn line of repeated notes climbing the triad, on a
   fat square lead, over a pumping saw bass, a harpsichord arpeggio, an organ holding the chords and brass stabs on the
   off-beats. After two rounds of it a middle eight turns to F major and strides up in long notes like a procession,
   then the march comes back. Snare rolls fill the end of every eight. */
SONGS.castle=(()=>{
  const A1='D5 D5 . D5 F5 . A5 .  G5 F5 E5 F5 D5 - . .  D5 D5 . D5 F5 . Bb5 .  A5 G5 F5 G5 A5 - . .  ';
  const A2='G5 G5 . G5 Bb5 . D6 .  C6 Bb5 A5 Bb5 G5 - . .  A5 . C#6 . E6 . C#6 .  A5 C#6 E6 C#6 A5 E5 A5 .  ';
  const A3='G5 G5 . G5 Bb5 . D6 .  C6 Bb5 A5 Bb5 G5 - . .  A5 . C#6 . E6 . C#6 .  D6 - A5 F5 D5 - . .  ';
  const C='A5 - - G5 F5 - E5 -  D5 - E5 F5 G5 - - .  C6 - - Bb5 A5 - G5 -  E5 - F5 G5 A5 - - .  D6 - - C6 Bb5 - A5 -  G5 - A5 Bb5 A5 - F5 .  E5 - F5 - G5 - A5 -  C#6 - E6 - A5 - - .  ';
  const chA='Dm Dm Bb F Gm Gm A A7 ', chE='Dm Dm Bb F Gm Gm A Dm ', chC='F Dm C C Bb Gm A A7 ';
  const ch=chA+chE+chC+chE, lead=A1+A2+A1+A3+C+A1+A3;
  /* a low counter-line under the middle eight only */
  const rest='. . . . . . . .  ', cl='F3 - - - A3 - - -  D3 - - - F3 - - -  E3 - - - G3 - - -  C3 - - - E3 - - -  D3 - - - F3 - - -  G3 - - - Bb3 - - -  A3 - - - C#4 - - -  E4 - - - C#4 - A3 - ';
  const M='kx h s h k h s h ', P='k h s h k h s h ', F='k h s h s s m l ', R='s s s s s s s s ';
  const drums=M+P.repeat(6)+F+M+P.repeat(6)+R+M+P.repeat(6)+F+M+P.repeat(6)+R;
  return song({key:'D minor',bpm:164,ec:0.5,fb:0.28},
    [{w:'square',v:0.05,det:9,g:0.75,e:1,pan:-0.1},lead],
    [{w:'triangle',v:0.05,g:0.35,pan:0.35},musArp(ch,8,'1 5 8 5 3 5 8 5','D4')],
    [{w:'sawtooth',v:0.06,g:0.6,lp:[2.6,1.2]},musArp(ch,8,'1 1 1 1 5 . 1 .','D2')],
    [{w:'sine',v:0.045,a:0.04,s:0.8,g:0.95,h:2,pan:0.15},musChord(ch,8,'x - - - x - - -','A3')],
    [{w:'square',v:0.02,det:12,g:0.3,r:0.2,pan:-0.3},musChord(ch,8,'. . x . . . x .','D4')],
    [{w:'triangle',v:0.16,vib:10,a:0.05,s:0.7,g:0.95,pan:0.2},rest.repeat(16)+cl+rest.repeat(8)],
    [{dr:1,v:1},drums]);
})();
/* @endsong */

/* ---------- small helpers ---------- */
const W41_STONE='#4a4660', W41_DARK='#2a2638', W41_LAVA='#ff6a14', W41_HOT='#ffc23e', W41_RED='#b8302c', W41_GOLD='#ffc928';
const w41Lamp=(x,y,z,power,col,reach)=>lamps.push({x,y,z,col:col||0xff9a3a,power:power||1.2,reach:reach||7});
const w41Put2=(S,m,x,y,z)=>{ put(S.near,m.near,x,y,z); put(S.glow,m.glow,x,y,z); };

/* ---------- props (units: 1/8 tile) ---------- */
/* a torch on an iron post */
function w41dTorch(){ return {near:[[-0.6,0,-0.6,1.2,10,1.2,'#4a4458'],[-1.4,0,-1.4,2.8,0.8,2.8,'#3a3648'],[-1.6,10,-1.6,3.2,1,3.2,'#5a5468'],[-1.6,11,-1.6,0.5,0.8,3.2,'#5a5468'],[1.1,11,-1.6,0.5,0.8,3.2,'#5a5468']],
  glow:[[-1.1,11,-1.1,2.2,1.8,2.2,'#ff8a1f'],[-0.7,12.8,-0.7,1.4,1.4,1.4,'#ffb02e'],[-0.3,14.2,-0.3,0.6,0.8,0.6,'#ffe14d']]}; }
function w41dBarrel(){ const w='#8a5a32',b='#3a3648'; return [[-2.2,0,-2.2,4.4,5.6,4.4,w],[-2.5,0.8,-2.5,5,0.6,5,b],[-2.5,4.1,-2.5,5,0.6,5,b],[-1.8,5.6,-1.8,3.6,0.2,3.6,'#a87a48'],[-2.25,2,2.2,4.5,1.4,0.1,shade(w,0.85)]]; }
/* a pyramid of cannonballs */
function w41dBalls(){ const k='#2e2a3a',l='#4a4458', b=[];
  for(const q of [[-3,0,-1],[0,0,-1],[-1.5,0,1.5],[-1.5,2.4,0]]) b.push([q[0]-1.2,q[1],q[2]-1.2,2.4,2.4,2.4,k],[q[0]-0.6,q[1]+2.4,q[2]-0.6,1.2,0.2,1.2,l]); return b; }
/* an empty suit of armour on a stand, with a halberd: this one does not wake */
function w41dArmour(){ return w41mArmour().concat([[-3,-0.6,-2.6,6,0.6,5.2,'#3a3648']]); }
/* a shield on a post */
function w41dShield(R){ const c=pick(R,[W41_RED,'#3a5aa8','#2e8a5a']), l=W41_GOLD; return [[-0.4,0,-0.4,0.8,7,0.8,'#5a4a3a'],[-2.4,4,0.4,4.8,5,0.6,c],[-1.8,3.2,0.4,3.6,0.8,0.6,c],[-0.8,2.6,0.4,1.6,0.6,0.6,c],[-0.3,4.4,1,0.6,4.2,0.2,l],[-1.8,6.8,1,3.6,0.6,0.2,l]]; }
/* a heap of fallen stones */
function w41dRubble(R){ const b=[]; for(let i=0;i<3+R()*3;i++){ const s=1.2+R()*2, x=(R()-0.5)*6, z=(R()-0.5)*3; b.push([x-s/2,0,z-s/2,s,s*0.8,s,pick(R,['#5a5670','#6a6680','#4a4660'])]); } return b; }
function w41dSkull(){ const c='#e8e0d0'; return [[-1.4,0,-1.4,2.8,2.4,2.8,c],[-1,0.9,1.4,0.8,0.8,0.1,INK],[0.3,0.9,1.4,0.8,0.8,0.1,INK],[-0.6,0,1.4,1.2,0.4,0.1,'#bfb49e']]; }
/* a little brazier of coals */
function w41dBrazier(){ return {near:[[-2,0,-0.4,0.6,3.6,0.8,'#3a3648'],[1.4,0,-0.4,0.6,3.6,0.8,'#3a3648'],[-0.3,0,-2,0.6,3.6,0.8,'#3a3648'],[-2.4,3.6,-2.4,4.8,1.2,4.8,'#4a4458']],
  glow:[[-2,4.8,-2,4,0.6,4,'#ff6a14'],[-1.2,5.4,-1.2,2.4,1,2.4,'#ffb02e'],[-0.5,6.4,-0.5,1,0.8,1,'#ffe14d']]}; }
/* a hanging chain with a shackle, for the dungeon */
function w41dChain(R){ const h=6+R()*10, b=[]; for(let y=0;y<h;y+=1.6) b.push([-0.4,-y-1.2,-0.4,0.8,1.2,0.8,y%3.2?'#5a5670':'#6a6680']); b.push([-1.2,-h-1.6,-0.3,2.4,0.5,0.6,'#6a6680'],[-1.2,-h-1.6,-0.3,0.5,1.4,0.6,'#6a6680'],[0.7,-h-1.6,-0.3,0.5,1.4,0.6,'#6a6680']); return b; }

/* ---------- pieces of the far view (units: tiles) ---------- */
/* a banner with King Grump's scowling face, hung flat on a wall at depth z */
function w41fBanner(list,glow,x,y,z,h){ const r=W41_RED, d='#7a1c1c', g=W41_GOLD, p='#7d3fd1';
  list.push([x,y-h,z,2.2,h,0.08,r],[x,y-h-0.5,z,0.7,0.5,0.08,r],[x+1.5,y-h-0.5,z,0.7,0.5,0.08,r],[x-0.2,y,z-0.05,2.6,0.25,0.2,'#5a4a3a'],[x,y-0.5,z+0.02,2.2,0.15,0.06,g],[x,y-h,z+0.02,2.2,0.12,0.06,g],
    [x+0.5,y-h*0.62,z+0.04,1.2,1.1,0.05,p],[x+0.6,y-h*0.62+1.1,z+0.04,1,0.2,0.05,p],[x+0.55,y-h*0.62+1.3,z+0.05,0.2,0.3,0.05,g],[x+1,y-h*0.62+1.3,z+0.05,0.2,0.4,0.05,g],[x+1.45,y-h*0.62+1.3,z+0.05,0.2,0.3,0.05,g],[x+0.55,y-h*0.62+1.2,z+0.05,1.1,0.12,0.05,g],
    [x+0.6,y-h*0.62+0.7,z+0.06,0.4,0.12,0.04,INK],[x+1.2,y-h*0.62+0.7,z+0.06,0.4,0.12,0.04,INK],[x+0.7,y-h*0.62+0.25,z+0.06,0.8,0.12,0.04,INK],[x+0.6,y-h*0.62+0.15,z+0.06,0.15,0.15,0.04,INK],[x+1.45,y-h*0.62+0.15,z+0.06,0.15,0.15,0.04,INK],[x+0.15,y-1.1,z+0.04,1.9,0.1,0.04,d]); }
/* a round tower: a stack of boxes, battlements, a pointed roof in steps, windows that glow, and a pennant */
function w41fTower(S,R,x,z,base,h,w,col,roof){ const far=S.far, gf=S.glowFar;
  far.push([x-w/2,base-20,z-w/2,w,20+h,w,col],[x-w/2-0.3,base-20,z-w/2+0.3,w+0.6,20+h,w-0.6,shade(col,0.92)],[x-w/2-0.4,base+h,z-w/2-0.4,w+0.8,0.6,w+0.8,shade(col,1.12)]);
  for(let i=0;i<4;i++) far.push([x-w/2-0.4+i*(w+0.8-0.7)/3,base+h+0.6,z+w/2-0.2,0.7,0.8,0.6,shade(col,1.12)]);
  if(roof){ const n=5; for(let k=0;k<n;k++){ const rw=(w+0.6)*(1-k/n); far.push([x-rw/2,base+h+0.6+k*0.9,z-rw/2,rw,0.9,rw,k%2?roof:shade(roof,1.12)]); }
    far.push([x-0.05,base+h+0.6+n*0.9,z,0.1,1.6,0.1,'#3a3648'],[x+0.05,base+h+1.4+n*0.9,z,1.4,0.6,0.05,W41_RED]); }
  for(let y=base+2;y<base+h-1;y+=2.6+R()*1.4) if(R()<0.7) gf.push([x-0.25+(R()-0.5)*w*0.4,y,z+w/2+0.02,0.5,0.9,0.05,pick(R,['#ffc86a','#ffb04a','#ffd88a'])]);
}
/* a line of curtain wall at depth z with merlons along its top */
function w41fWall(list,x0,x1,z,base,h,d,col,R){ for(let x=x0;x<x1;x+=4){ const c=shade(col,0.9+R()*0.18); list.push([x,base-10,z,4.02,10+h,d,c]); list.push([x+0.3,base+h,z,1.3,0.9,d,c],[x+2.3,base+h,z,1.3,0.9,d,c]); } }

/* ---------- the world's own creatures ---------- */
/* The Sentry: a suit of armour standing in the bailey like any other, until a hero comes within five tiles. Then its
   visor lights, it rattles for a moment, and it clanks after him, turning back at ledges, and round again whenever he
   gets behind it. A stomp knocks it to pieces. */
function w41mArmour(){ const s='#9aa0b8',l='#c8cee0',d='#5a5f78',k='#2a2838'; return [
  [-2.6,0,-1.6,2.2,1,3.6,d],[0.4,0,-1.6,2.2,1,3.6,d],[-2.2,1,-1.2,1.8,3,2.4,s],[0.4,1,-1.2,1.8,3,2.4,s],[-2.2,2.4,1.2,1.8,0.8,0.3,l],[0.4,2.4,1.2,1.8,0.8,0.3,l],
  [-2.8,4,-1.8,5.6,1,3.6,d],[-3,5,-2,6,4,4,s],[-2.6,5.4,2,5.2,3.2,0.3,l],[-0.3,5.4,2.3,0.6,3.2,0.2,d],
  [-4.4,7.6,-1.6,1.6,1.6,3.2,l],[2.8,7.6,-1.6,1.6,1.6,3.2,l],[-4.2,4,-1,1.2,3.6,2,s],[3,4,-1,1.2,3.6,2,s],[-4.3,3.3,-1.1,1.4,0.8,2.2,d],[2.9,3.3,-1.1,1.4,0.8,2.2,d],
  [-2,9,-1.8,4,3.6,3.6,s],[-2.2,12.4,-2,4.4,0.6,4,l],[-1.6,10.2,1.8,3.2,0.5,0.2,k],[-0.3,9.2,1.8,0.6,3.2,0.25,l],[-0.4,13,-1.6,0.8,1.6,3.2,W41_RED],[-0.4,14.6,-1,0.8,0.6,2,shade(W41_RED,1.2)],
  [3.6,0,-0.3,0.6,13,0.6,'#6a4a32'],[3.2,10.2,-0.4,2.2,2.4,0.8,l],[2.6,10.8,-0.4,0.6,1.2,0.8,s],[3.6,13,-0.4,0.6,1,0.8,l]]; }
function w41mArmourEyes(){ return [[-1.4,10.25,1.98,0.9,0.4,0.1,'#ffd23e'],[0.5,10.25,1.98,0.9,0.4,0.1,'#ffd23e']]; }
defEnemy('castleArmour',{w:0.9,h:1.6,stomp:true,fireproof:true,
  init(e){ e.st=0; e.stT=0; e.vx=0; e.dir=-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w41Armour',w41mArmour); u.eyes=vmesh('w41ArmourE',w41mArmourEyes,MAT.glow); u.eyes.visible=false; g.add(u.body,u.eyes); return g; },
  stomped(e){ burst(e.x,e.y+1,'#9aa0b8',12,5,0.16,0.6); if(onScreen(e)){ soundAt(e.x); sfx.rattle(); } killEnemy(e,'flip',sgn(e.x-player.x)||1); },
  tick(e,dt){ const p=player;
    if(e.st===0){ e.vx=0; walk(e,dt); if(!p.dead&&Math.abs(p.x-e.x)<5.5&&Math.abs(p.y-e.y)<3&&onScreen(e)){ e.st=1; e.stT=0.6; e.dir=p.x<e.x?-1:1; soundAt(e.x); sfx.rattle(); } return; }
    if(e.st===1){ e.vx=0; walk(e,dt); e.stT-=dt; if(e.stT<=0){ e.st=2; e.stT=1; e.vx=e.dir*2.3; } return; }
    e.stT-=dt; if(e.stT<=0&&Math.abs(p.x-e.x)>1.5&&sgn(p.x-e.x)!==sgn(e.vx)){ e.vx=-e.vx; e.stT=1.2; }
    if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); if(e.vx) e.dir=sgn(e.vx); },
  anim(e,m,dt,time){ const u=m.userData; u.eyes.visible=e.st>0; m.rotation.y=e.dir*(e.st?0.7:0.25);
    if(e.st===1){ m.position.x=e.x+Math.sin(time*60)*0.05; m.rotation.z=Math.sin(time*40)*0.05; }
    else if(e.st===2){ const s=Math.sin(time*9+e.x); m.rotation.z=s*0.07; m.position.y=e.y+Math.abs(s)*0.06; glowAt(e.x,e.y+1.3,0.4,0xffc23e,0.5,3); }
    else m.rotation.z=0; }});

/* The Gargoyle: a stone imp crouched on a block or a wall. When a hero is within nine tiles its eyes and mouth glow
   for most of a second, and it spits an ember at him, straight and quick, that breaks on the first wall. Its stone
   head is safe to bounce on, as high as a stomp; its claws are not to be walked into. */
function w41mGargoyle(){ const s='#7a7890',l='#9a98b0',d='#4a485e'; return [
  [-3.4,0,-3,6.8,1.2,6,d],[-2.6,1.2,-2.2,5.2,3.6,4.4,s],[-2,4.8,-1.6,4,1.6,3.6,s],[-2.4,5.4,0.6,4.8,3.6,3.6,s],[-2.2,8.6,0.8,4.4,0.6,3,l],
  [-2.4,9,0.8,0.9,1.6,0.9,l],[1.5,9,0.8,0.9,1.6,0.9,l],[-2.6,10.4,0.6,0.7,0.7,0.7,l],[1.9,10.4,0.6,0.7,0.7,0.7,l],
  [-4.4,3,-2.6,1.8,5.4,2.4,d],[2.6,3,-2.6,1.8,5.4,2.4,d],[-5,7.6,-2.4,1.2,1.6,1.6,d],[3.8,7.6,-2.4,1.2,1.6,1.6,d],[-5.4,8.8,-2.2,0.8,1,1.2,d],[4.6,8.8,-2.2,0.8,1,1.2,d],
  [-2.2,7.7,4.2,4.4,0.7,0.3,d],[-1.4,5.6,4.2,2.8,1.6,1.2,l],[-1.2,5.3,5.4,0.5,0.6,0.1,WHITE],[0.7,5.3,5.4,0.5,0.6,0.1,WHITE],
  [-2.4,1.2,2.2,1.6,0.8,1.4,d],[0.8,1.2,2.2,1.6,0.8,1.4,d],[-1,1,-3.6,2,0.8,1.6,d]]; }
function w41mGargGlow(){ return [[-1.7,6.8,4.22,1.2,0.6,0.1,'#ff8a1f'],[0.5,6.8,4.22,1.2,0.6,0.1,'#ff8a1f'],[-0.9,5.65,5.42,1.8,0.45,0.1,'#ffb02e']]; }
function w41mSpit(){ return [[-1.8,-1.8,-1.8,3.6,3.6,3.6,'#ff7a1f'],[-1.2,-2.2,-1.2,2.4,4.4,2.4,'#ffa02e'],[-0.6,-0.6,1.8,1.2,1.2,0.3,'#ffe14d']]; }
defEnemy('castleGargoyle',{w:0.9,h:1.15,fly:true,heavy:true,fireproof:true,bouncy:true,noFreeze:true,
  init(e,d){ e.st=0; e.stT=0; e.cool=(d.phase||0)+0.8; e.dir=-1; e.rng=d.range||9; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w41Garg',w41mGargoyle); u.eyes=vmesh('w41GargG',w41mGargGlow,MAT.glow); u.eyes.visible=false; g.add(u.body,u.eyes); return g; },
  bounced(e){ soundAt(e.x); sfx.bump(); puff(e.x,e.y+1.1,'#9a98b0',4,0.14,0.4); },
  tick(e,dt){ const p=player; e.cool-=dt; e.stT-=dt;
    if(e.st===0){ if(Math.abs(p.x-e.x)>0.3) e.dir=p.x<e.x?-1:1;
      if(e.cool<=0&&!p.dead&&!p.goal&&Math.abs(p.x-e.x)<e.rng&&Math.abs(p.x-e.x)>0.8&&Math.abs(p.y-e.y)<5&&onScreen(e)){ e.st=1; e.stT=0.7; soundAt(e.x); sfx.crackle(); } return; }
    if(e.stT<=0){ e.st=0; e.cool=2.4; const sx=e.x+e.dir*0.55, sy=e.y+0.72, sp=6.5, t=Math.max(0.4,Math.abs(p.x-sx)/sp);
      throwAt(sx,sy,e.dir*sp,clamp((p.y+0.45-sy)/t,-2.5,2.5),w41mSpit,'w41Spit',{g:0,r:0.28,life:1.6,flat:true,glow:true,col:'#ff8a1f'});
      if(onScreen(e)){ soundAt(e.x); sfx.spit(); } } },
  anim(e,m,dt,time){ const u=m.userData, hot=e.st===1; u.eyes.visible=hot||e.cool>2.2; m.rotation.y=e.dir*0.75;
    m.position.x=e.x+(hot?Math.sin(time*50)*0.03:0);
    if(hot){ glowAt(e.x+e.dir*0.4,e.y+0.8,0.4,0xff8a1f,1,4); if(Math.random()<dt*14) spawnPart(e.x+e.dir*0.5,e.y+0.75,0.3,'#ffb02e',e.dir*0.6,0.8,0,0.4,0.1,-0.3,true); } }});

/* the first game's cast, in armour: a Batty in a visor and a Shellby in an iron shell. They behave as ever. */
function w41mBat(){ const c='#4d96ff',d='#2b59c3',s='#9aa0b8',l='#c8cee0'; return [
  [-2.5,0.6,-2,5,4.6,4,c],[-2.7,3.4,-2.2,5.4,2.4,4.4,s],[-2.7,5.8,-2.2,5.4,0.4,4.4,l],[-2.5,5.8,-0.6,1.3,1.5,1.2,s],[1.2,5.8,-0.6,1.3,1.5,1.2,s],[-0.3,6.2,-0.3,0.6,1,0.6,W41_RED],
  [-2,4,2.2,4,0.5,0.2,'#2a2838'],[-1.4,4.05,2.35,0.8,0.4,0.1,'#ffd23e'],[0.6,4.05,2.35,0.8,0.4,0.1,'#ffd23e'],
  [-1.5,1.9,2,3,0.4,0.2,d],[-1.2,1.4,2,0.6,0.6,0.25,WHITE],[0.6,1.4,2,0.6,0.6,0.25,WHITE],[-1.6,0,-0.5,1,0.6,1.2,'#ffb347'],[0.6,0,-0.5,1,0.6,1.2,'#ffb347']]; }
function w41mBatWing(sx){ const d='#3a3a5a',l='#6a6a8a'; return sx>0?[[0,-0.5,-1.5,3.6,1,3,d],[3.6,-1,-1,1.6,1.4,2,d],[0.6,0.5,-1,2.6,0.14,2,l],[4.8,0.4,-0.4,0.6,0.8,0.8,'#c8cee0']]:[[-3.6,-0.5,-1.5,3.6,1,3,d],[-5.2,-1,-1,1.6,1.4,2,d],[-3.2,0.5,-1,2.6,0.14,2,l],[-5.4,0.4,-0.4,0.6,0.8,0.8,'#c8cee0']]; }
defEnemy('castleBat',Object.assign({},ETYPES.batty,{
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w41Bat',w41mBat); u.wl=vmesh('w41BatWL',()=>w41mBatWing(-1)); u.wr=vmesh('w41BatWR',()=>w41mBatWing(1)); u.wl.position.set(-2.5*S8,3.2*S8,0); u.wr.position.set(2.5*S8,3.2*S8,0); g.add(u.body,u.wl,u.wr); return g; }}));
function w41mSnail(){ const c='#ffe066',d='#c99a00'; return [[-2,0,-3.2,4,2,7,c],[-1.6,2,1,3.2,2.6,2.6,c],[-1.4,4.6,2,0.8,1.6,0.8,c],[0.6,4.6,2,0.8,1.6,0.8,c],
  [-1.8,6.2,1.6,1.6,1.6,1.6,WHITE],[0.2,6.2,1.6,1.6,1.6,1.6,WHITE],[-1.4,6.6,3.2,0.8,0.9,0.15,INK],[0.6,6.6,3.2,0.8,0.9,0.15,INK],[-1.6,7.2,3.2,1.2,0.4,0.2,d],[0.4,7.2,3.2,1.2,0.4,0.2,d],
  [-1,2.7,3.6,2,0.4,0.15,d],[-2,0,3.8,4,1,0.5,c]]; }
function w41mIronShell(){ const s='#8a8aa3',l='#babad0',d='#5a5a73',r='#c8cee0'; return [[-2.6,0.6,-2.6,5.2,4,5.2,s],[-2,4.6,-2,4,0.9,4,s],[-2.6,0,-2.6,5.2,0.6,5.2,d],
  [-2.8,1.2,-1.6,0.2,2.8,3.2,l],[2.6,1.2,-1.6,0.2,2.8,3.2,l],[-1.5,1.2,2.6,3,2.8,0.2,l],[-0.3,0.6,2.65,0.6,4,0.2,d],[-2.6,2.6,2.65,5.2,0.5,0.2,d],
  [-1.8,1.4,2.8,0.4,0.4,0.15,r],[1.4,1.4,2.8,0.4,0.4,0.15,r],[-1.8,3.6,2.8,0.4,0.4,0.15,r],[1.4,3.6,2.8,0.4,0.4,0.15,r],[-0.5,5.5,-0.5,1,1.4,1,l],[-0.2,6.9,-0.2,0.4,0.8,0.4,r]]; }
defEnemy('castleShell',Object.assign({},ETYPES.shellby,{
  mesh(){ const g=new T.Group(), u=g.userData; u.slug=vmesh('w41Snail',w41mSnail); u.shell=vmesh('w41IronShell',w41mIronShell); u.shell.position.set(0,1.4*S8,-0.9*S8); g.add(u.slug,u.shell); return g; }}));

/* skins for shared monsters: Grumblobs and Spikits in helmets, Bones in a rusty helm, Clonks of stone carved with
   the King's frown, and cannonballs for the cannons' rockets */
function w41mGrumblob(){ const c='#9b5de5',d='#5a2ea6',s='#8a8aa3',l='#babad0'; return [
  [-3.5,1,-3,7,4.5,6,c],[-3.8,4.6,-3.3,7.6,1.4,6.6,s],[-2.8,6,-2.4,5.6,1.2,4.8,l],[-0.4,7.2,-0.4,0.8,1.4,0.8,W41_RED],[-3.9,4.4,2.9,7.8,0.5,0.6,shade(s,0.8)],
  ...eye(-2.8,2.5,3,2.2,1.8,1,1,1.0,0.3),...eye(0.6,2.5,3,2.2,1.8,1,1,0.2,0.3),[-3,4.1,3.1,2.4,0.5,0.4,d],[0.6,4.1,3.1,2.4,0.5,0.4,d],
  [-2,1.3,3,4,0.7,0.25,d],[-1.6,1.7,3.25,0.7,0.8,0.2,WHITE],[0.9,1.7,3.25,0.7,0.8,0.2,WHITE],[-3.2,0,-1.5,2.4,1,3.6,'#ffb347'],[0.8,0,-1.5,2.4,1,3.6,'#ffb347']]; }
function w41mSpikit(){ const c='#ff5a5f',d='#9c1c2b',s='#8a8aa3',l='#c8cee0'; const b=[
  [-3.5,0.8,-3,7,3.4,6,c],[-3,0,-2.5,6,0.8,5,'#ffb4a2'],[-3.7,3.8,-3.2,7.4,1,6.4,s],[-3.8,3.6,2.9,7.6,0.4,0.6,shade(s,0.8)],
  ...eye(-2.6,1.7,3,1.9,1.6,0.9,0.9,0.9,0.2),...eye(0.7,1.7,3,1.9,1.6,0.9,0.9,0.1,0.2),[-2.9,3.3,3,5.8,0.4,0.5,d],[-1,1,3,2,0.5,0.2,d]];
  for(const x of [-3,-0.7,1.6]) for(const z of [-2.4,0.6]) b.push([x,4.8,z,1.4,1,1.4,s],[x+0.35,5.8,z+0.35,0.7,1.1,0.7,l]);
  return b; }
function w41mBones(){ const w='#f2eedf',d='#c9c2a8',s='#8a6a5a',r='#a07a5a'; return [[-2.6,3.6,-2.4,5.2,3.6,4.8,w],[-2,3,-1.6,4,0.8,3.6,d],
  [-2.9,6.6,-2.7,5.8,1.6,5.4,s],[-3,6.4,2.6,6,0.5,0.3,r],[-0.4,8.2,-0.4,0.8,0.8,0.8,r],[-2.7,7.2,2.75,1,0.6,0.2,shade(s,0.8)],[1.8,7.6,2.75,0.8,0.5,0.2,shade(s,0.8)],
  [-1.9,4.8,2.4,1.5,1.5,0.2,INK],[0.4,4.8,2.4,1.5,1.5,0.2,INK],[-1.5,5.2,2.55,0.6,0.6,0.15,'#ffb02e'],[0.8,5.2,2.55,0.6,0.6,0.15,'#ffb02e'],[-0.3,4,2.4,0.6,0.6,0.2,INK],
  [-1.6,3,2.4,0.6,0.8,0.15,w],[-0.5,3,2.4,0.6,0.8,0.15,w],[0.6,3,2.4,0.6,0.8,0.15,w],
  [-0.5,1.2,-0.5,1,1.8,1,w],[-1.8,1.6,-0.6,3.6,0.6,1.2,d],[-1.4,0,-0.6,0.9,1.2,1.6,w],[0.5,0,-0.6,0.9,1.2,1.6,w]]; }
function w41mClonk(){ const c='#6a6680',l='#8a86a0',d='#3a3648',p='#7d3fd1'; return [[-8,0,-5,16,16,10,c],[-8,15,-5,16,1,10.1,l],[-8,0,5,16,1,0.2,d],[-8,0,5,1,16,0.2,l],[7,0,5,1,16,0.2,d],
  [-5,12,5,10,1.4,0.3,W41_GOLD],[-5,13.4,5,1.6,1.6,0.3,W41_GOLD],[-0.8,13.4,5,1.6,2,0.3,W41_GOLD],[3.4,13.4,5,1.6,1.6,0.3,W41_GOLD],
  [-5,7,5,3.4,3,0.3,WHITE],[1.6,7,5,3.4,3,0.3,WHITE],[-3.2,7.2,5.3,1.6,1.8,0.2,INK],[1.8,7.2,5.3,1.6,1.8,0.2,INK],[-5.6,10.2,5.1,4.6,1,0.4,d],[1,10.2,5.1,4.6,1,0.4,d],[-1.2,9.6,5.1,2.4,0.8,0.4,d],
  [-4,2.6,5.1,8,1.2,0.3,INK],[-4.6,1.8,5.1,1,1.2,0.3,INK],[3.6,1.8,5.1,1,1.2,0.3,INK],[-1,4.4,5.1,2,1.6,0.6,l],[-7.9,3,5.1,2,0.4,0.2,d],[5,11,5.1,2.4,0.4,0.2,d],[-6,-1.4,-3,12,1.4,6,p]]; }
function w41mBall(){ const k='#2e2a3a',l='#5a5468'; return [[-2.8,0.4,-3,5.6,5.2,6,k],[-3.2,1,-2.4,6.4,4,4.8,k],[-2.2,0,-2.2,4.4,6,4.4,k],[-1.6,4.4,-1.6,1.6,1,1.6,l],
  [2.6,2.4,0.4,0.6,1.4,1.4,WHITE],[3.1,2.6,0.8,0.2,0.8,0.8,INK],[-3.2,2.4,0.4,0.6,1.4,1.4,WHITE],[-3.3,2.6,0.8,0.2,0.8,0.8,INK],[-0.4,5.8,-0.4,0.8,1,0.8,'#c8a060'],[-0.6,6.8,-0.6,1.2,0.8,1.2,'#ffb02e']]; }

/* ---------- King Grump, the world's boss ---------- */
/* a big round grumpy king: purple, with tusks for horns, a bristling moustache and a scowl, a red cape trimmed with
   ermine, and his crown (a model of its own, so that it can jump off his head) */
function w41bGrump(){ const c='#7d3fd1',d='#4f2496',l='#a070f0',k='#fff2c2',m='#e8e4f0'; return [
  [-4.6,0,-2.4,3.6,1.4,5,'#ffb347'],[1,0,-2.4,3.6,1.4,5,'#ffb347'],[-3.6,1.4,-1.8,2.6,1.2,3.6,d],[1,1.4,-1.8,2.6,1.2,3.6,d],
  [-6.4,2.2,-5.6,12.8,9,1,W41_RED],[-6.6,10.6,-5.8,13.2,1.2,1.8,'#fff6e8'],[-5,10.8,-4,0.5,0.6,0.1,INK],[-1,10.8,-4,0.5,0.6,0.1,INK],[3,10.8,-4,0.5,0.6,0.1,INK],
  [-5.5,2.4,-4.5,11,7.6,9,c],[-4.5,10,-3.6,9,1.4,7.2,c],[-6,3.4,-3.8,0.5,5.6,7.6,c],[5.5,3.4,-3.8,0.5,5.6,7.6,c],[-3.6,2.6,4.5,7.2,2.6,0.3,l],
  ...eye(-4.2,6.2,4.5,3.2,2.4,1.4,1.4,1.6,0.3),...eye(1,6.2,4.5,3.2,2.4,1.4,1.4,0.2,0.3),
  [-4.6,8.6,4.6,3.8,0.9,0.6,d],[0.8,8.6,4.6,3.8,0.9,0.6,d],[-1.4,8.2,4.6,1.2,0.8,0.7,d],[0.2,8.2,4.6,1.2,0.8,0.7,d],
  [-1,4.8,4.5,2,1.8,1.4,shade(c,1.15)],[-3.8,4.2,4.9,3.4,0.9,0.7,m],[0.4,4.2,4.9,3.4,0.9,0.7,m],[-4.4,3.6,5,1,0.8,0.6,m],[3.4,3.6,5,1,0.8,0.6,m],
  [-2.6,3,4.5,5.2,0.8,0.4,INK],[-3.2,2.5,4.5,0.8,0.8,0.4,INK],[2.4,2.5,4.5,0.8,0.8,0.4,INK],[-1.6,3.1,4.8,0.8,0.5,0.2,WHITE],[0.8,3.1,4.8,0.8,0.5,0.2,WHITE],
  [-7.2,7.8,-0.8,1.6,1.6,1.6,k],[-8,9.2,-0.6,1.1,2.2,1.2,k],[5.6,7.8,-0.8,1.6,1.6,1.6,k],[6.9,9.2,-0.6,1.1,2.2,1.2,k]]; }
function w41bCrown(){ const g=W41_GOLD,l='#fff0a8'; return [[-4,0,-3.4,8,1.6,6.8,g],[-4,1.5,-3.4,8,0.2,6.8,l],
  [-4,1.6,2,1.4,1.8,1.4,g],[-0.7,1.6,2,1.4,2.6,1.4,g],[2.6,1.6,2,1.4,1.8,1.4,g],[-4,1.6,-3.4,1.4,1.8,1.4,g],[2.6,1.6,-3.4,1.4,1.8,1.4,g],[-0.7,1.6,-3.4,1.4,2.2,1.4,g],
  [-3.7,3.4,2.3,0.8,0.6,0.8,'#ff4f7b'],[-0.4,4.2,2.3,0.8,0.7,0.8,'#2fd6c3'],[2.9,3.4,2.3,0.8,0.6,0.8,'#ff4f7b'],[-0.8,0.4,3.4,1.6,1,0.3,'#ff4f7b'],[-3,0.5,3.4,0.8,0.7,0.2,'#2fd6c3'],[2.2,0.5,3.4,0.8,0.7,0.2,'#2fd6c3']]; }
/* an arm hung from the shoulder: the sleeve, and a fist */
function w41bArm(){ const c='#7d3fd1',d='#4f2496'; return [[-1,-4,-1.2,2,4.4,2.4,d],[-1.2,-4.4,-1.4,2.4,0.8,2.8,'#fff6e8'],[-1.4,-6,-1.6,2.8,1.8,3.2,c]]; }
function w41mBomb(){ const k='#2e2a3a',l='#5a5468'; return [[-2.4,-2.4,-2.4,4.8,4.8,4.8,k],[-2.8,-1.8,-1.8,5.6,3.6,3.6,k],[-1.8,-2.8,-1.8,3.6,5.6,3.6,k],[-1,1.4,1.8,1.2,0.8,0.7,l],
  [-0.4,2.8,-0.4,0.8,1.2,0.8,'#c8a060'],[-0.6,4,-0.6,1.2,1,1.2,'#ffb02e'],[-0.3,4.8,-0.3,0.6,0.6,0.6,'#ffe14d']]; }
const W41_KING=1.7;
/* He stamps after the hero and stops a few tiles short. Then, by turns: he lifts a foot high, wobbling, and stamps,
   sending a shockwave both ways to be jumped; or he holds a bomb over his head and hurls two (later three) in high
   arcs, the first at the hero; and every third time (later every other time) he crouches, steaming, and leaps at
   where the hero stands, to be run from. He lands so hard that he squashes flat and sits there seeing stars, his
   crown jumped off his head, for two good seconds: stomp him then. Once he is hurt his landings send a shockwave too,
   and when he is down to his last stomps his bombs burst into shockwaves of their own. */
defBoss('grump','King Grump','King Grump sits down hard among the stars he is seeing, crown over one ear, and grumbles: all that fetching and carrying for the Emperor, and never so much as a thank-you. The castle sighs, and the colour comes back into its banners.',{
  init(e,d){ bossInit(e,d); e.w=2.3; e.h=2.8; e.st='idle'; e.stT=1.2; e.k=0; e.dir=-1; e.spiky=true; e.thrown=0; e.airT=0; },
  mesh(){ const g=new T.Group(), q=new T.Group(), u=g.userData;
    u.body=vmesh('w41Grump',w41bGrump); u.crown=vmesh('w41Crown',w41bCrown); u.crown.position.set(0,11.3*S8,0);
    u.al=vmesh('w41ArmL',w41bArm); u.ar=vmesh('w41ArmR',w41bArm); u.al.position.set(-6.6*S8,7.6*S8,0.5*S8); u.ar.position.set(6.6*S8,7.6*S8,0.5*S8);
    u.bomb=vmesh('w41Bomb',w41mBomb); u.bomb.position.set(0,17*S8,0); u.bomb.visible=false;
    q.add(u.body,u.crown,u.al,u.ar,u.bomb); q.scale.setScalar(W41_KING); u.q=q; g.add(q); return g; },
  box:e=>[e.y,e.st==='dazed'?1.7:e.st==='crouch'?2.3:e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0, fast=1+rage*0.7; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    e.spiky=e.st!=='dazed';
    const face=()=>{ if(Math.abs(p.x-e.x)>0.4) e.dir=p.x<e.x?-1:1; };
    const pattern=rage>=0.4?['stamp','leap','bombs','leap']:['stamp','bombs','leap'];
    if(e.st==='idle'){ e.vx=0; face(); if(e.stT<=0&&e.onGround){ e.st='walk'; e.stT=1.3; } }
    else if(e.st==='walk'){ face(); const next=pattern[e.k%pattern.length];
      e.vx=Math.abs(p.x-e.x)>4?e.dir*2.2*fast:0;
      if(e.stT<=0){ e.vx=0; e.k++;
        if(next==='stamp'){ e.st='lift'; e.stT=0.7/fast+0.1; soundAt(e.x); sfx.bossRoar(); }
        else if(next==='bombs'){ e.st='wind'; e.stT=0.65/fast+0.1; soundAt(e.x); sfx.crackle(); }
        else { e.st='crouch'; e.stT=0.8/fast+0.15; soundAt(e.x); sfx.bossRoar(); } } }
    else if(e.st==='lift'){ e.vx=0; if(e.stT<=0){ e.st='stamp'; e.stT=0.12; } }
    else if(e.st==='stamp'){ e.vx=0; if(e.stT<=0){ shockwave(e.x,e.y); shake(0.35); soundAt(e.x); sfx.thud(); dust(e.x-1,e.y,4,-1); dust(e.x+1,e.y,4,1);
        e.st='recover'; e.stT=0.7/fast; } }
    else if(e.st==='wind'){ e.vx=0; face(); if(e.stT<=0){ e.st='bombs'; e.stT=0; e.thrown=0; } }
    else if(e.st==='bombs'){ e.vx=0;
      if(e.stT<=0){ const n=rage>=0.4?3:2, i=e.thrown, sx=e.x+e.dir*0.6, sy=e.y+3.6, vy=11, g=20, tx=i===0?p.x:clamp(p.x+(i%2?-1:1)*(2.4+i),e.x0+1,e.x1-1), dy=sy-(p.y+0.4), t=(vy+Math.sqrt(Math.max(0,vy*vy+2*g*dy)))/g;
        throwAt(sx,sy,clamp((tx-sx)/t,-11,11),vy,w41mBomb,'w41Bomb',{g,r:0.42,col:'#5a5468',wave:rage>=0.65});
        soundAt(e.x); sfx.spit(); e.thrown++; e.stT=0.32; if(e.thrown>=n){ e.st='recover'; e.stT=0.8/fast; } } }
    else if(e.st==='recover'){ e.vx=0; if(e.stT<=0){ e.st='walk'; e.stT=1.2; } }
    else if(e.st==='crouch'){ e.vx=0; face(); if(Math.random()<dt*16) spawnPart(e.x+(Math.random()-0.5)*1.8,e.y+2.6,0,'#e8e0ec',0,1.6,0,0.6,0.16,-0.4);
      if(e.stT<=0){ const tx=clamp(p.x,e.x0+1.2,e.x1-1.2), T0=2*16/40; e.vy=16; e.vx=clamp((tx-e.x)/T0,-14,14); e.st='air'; e.airT=0; e.onGround=false; soundAt(e.x); sfx.jump&&sfx.jump(); } }
    else if(e.st==='dazed'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=0.5; e.k=0; } }
    else if(e.st==='huff'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=0.45; e.k=0; } }
    bossMove(e,dt);
    if(e.st==='air'){ e.airT+=dt;
      if(e.onGround&&e.airT>0.15){ e.vx=0; shake(0.45); soundAt(e.x); sfx.thud(); ripple(e.x,e.y+1,0.02,0.5,0.5); dust(e.x-1.2,e.y,5,-1); dust(e.x+1.2,e.y,5,1);
        if(rage>=0.3) shockwave(e.x,e.y);
        e.st='dazed'; e.stT=Math.max(1.9,2.6-rage*0.7); } } },
  hurt(e){ e.st='huff'; e.stT=0.9; e.vx=0; e.dir=player.x<e.x?-1:1; },
  anim(e,m,dt,time){ const u=m.userData, q=u.q, st=e.st;
    q.rotation.y=(e.dir||-1)*(st==='walk'?0.8:0.45);
    const step=st==='walk'&&e.vx?Math.sin(time*9):0;
    let sx=1,sy=1; if(st==='crouch'){ sx=1.12; sy=0.82; } else if(st==='air'){ sx=0.92; sy=1.1; } else if(st==='dazed'){ sx=1.22; sy=0.6; }
    m.scale.set(sx,sy,sx);
    q.position.y=Math.abs(step)*0.08+(st==='stamp'?-0.05:0);
    q.rotation.z=st==='lift'?e.dir*0.16+Math.sin(time*30)*0.03:step*0.06+(st==='huff'?Math.sin(time*25)*0.06:0)+(st==='crouch'?Math.sin(time*40)*0.03:0);
    const up=st==='wind'||st==='air', out=st==='lift'||st==='crouch'||st==='huff';
    u.al.rotation.z=up?-2.7:out?-1.1:st==='dazed'?-1.4:0; u.ar.rotation.z=-u.al.rotation.z; u.al.rotation.x=step*0.5; u.ar.rotation.x=-step*0.5;
    if(st==='bombs'){ u.al.rotation.z=-1.6; u.ar.rotation.z=1.6; u.al.rotation.x=u.ar.rotation.x=-1.2; }
    u.bomb.visible=st==='wind';
    if(st==='dazed'){ u.crown.position.set(e.dir*2.2*S8,13.6*S8+Math.abs(Math.sin(time*5))*0.6*S8,0); u.crown.rotation.z=-e.dir*0.6; bossStars(e,time); }
    else { u.crown.position.set(0,11.3*S8+(st==='air'?0.8*S8:0),0); u.crown.rotation.z=st==='huff'?Math.sin(time*25)*0.15:0; }
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.castle={ music:'castle', air:'embers', w41:0,
  /* 41-1: the drawbridge at dusk */
  sky:['#1b0a22','#5a1838','#d8603a'], skyMid:0.72, glowCol:0xff7a3a, sunGlow:0.8,
  fog:0x4a1a34, fogNear:16, fogFar:150,
  hemiSky:0xd8c8e8, hemiGround:0xb06a5a, hemiI:0.64, sunI:0.55, sunCol:0xffd0b0, sunDir:[-0.5,0.62,0.55],
  top:'#9a98b3', topS:['#aeacc6','#8a88a2','#a3a1bb','#94929f'], dirt:'#5f5d7a', dirtS:['#55536e','#6f6d8a','#4c4a63'], cap:'#b4b2cc', capL:'#d0cee6', capD:'#4c4a63', stone:true, lip:false,
  brick:['#c8524f','#7d2a28','#ea8a80'], hard:['#8a8aa3','#babad0','#5a5a73'], pipe:['#8f9bb3','#c9d3e6','#5e6980','#2c3342'],
  semi:'plank', plat:['#b98a5a','#7d5630'], dust:'#cfc6d0', back:-5,
  liquid:{kind:'lava',a:'#ff5a14',b:'#ffe14d',op:1,mask:0.3,flow:0.3},
  pool:{kind:'water',a:'#1f5a5a',b:'#6ac0b0',op:0.82,mirror:0.4},
  crack:['#7a7690','#9a98b0','#4a4660'], rope:['#6a6a80','#3a3a4a','#ffc928'], door:['#3a3648','#7a4a2a','#ffc928'], bumper:['#4a4660',W41_GOLD,W41_RED],
  cart:['#7a5a48','#a07a5c','#2c2630'], rail:['#8a8aa3','#5a3c24'], rollerCol:'#8a5a32', geyser:['#d8d0dc','#ffffff'],
  skins:{blob:w41mGrumblob,spikit:w41mSpikit,bones:w41mBones,clonk:w41mClonk,rocket:w41mBall},
  bloom:1, hi:0.12, vig:0.5, cloudTint:'#4a1c34', embers:60,
  grade:{shadow:[0.94,0.92,1.08],high:[1.08,1.0,0.94]},
  looks:[null,
    /* 41-2: the moat and the battlements by moonlight */
    {w41:1, sky:['#070a20','#1c2450','#5a3a6a'], skyMid:0.7, fog:0x1c2040, glowCol:0x9aa8ff, sunGlow:0.5, stars:0.85, shoot:1,
      hemiSky:0x9aa8e8, hemiGround:0x6a4a5a, hemiI:0.6, sunI:0.5, sunCol:0xc8d0ff, sunDir:[-0.4,0.7,0.5],
      disc:['#e8ecff',null,'#e8ecff'], cloudTint:'#2a2c50', embers:30, air:'wind', grade:{shadow:[0.9,0.94,1.14],high:[1.04,1.02,1.0]}},
    /* 41-3: inside the great tower */
    {w41:2, inside:true, sky:['#120a18','#2a1428','#4a2030'], fog:0x1a1020, fogNear:6, fogFar:60, hemiSky:0xb8a8d8, hemiGround:0xff7a3a, hemiI:0.52, sunI:0.4, sunCol:0xffc890, sunDir:[-0.3,0.8,0.5],
      sunGlow:0, embers:70, vig:0.6, air:'embers'},
    /* 41-4: the dungeons, by torchlight */
    {w41:3, inside:true, sky:['#0a0810','#16101c','#221828'], fog:0x100c16, fogNear:4, fogFar:40, hemiSky:0x8a88b8, hemiGround:0x5a3a3a, hemiI:0.5, sunI:0.3, sunCol:0xffb880, sunDir:[-0.2,0.9,0.4],
      sunGlow:0, embers:0, darkAmb:0x2a2240, vig:0.62, air:'drips', grade:{shadow:[0.92,0.94,1.1],high:[1.08,1.0,0.92]}},
    /* 41-5: the keep under a red moon */
    {w41:4, sky:['#12040e','#4a0c1c','#c83a2a'], skyMid:0.75, fog:0x3a0c1a, glowCol:0xff4a2a, sunGlow:1, stars:0.5,
      hemiSky:0xc8a0c0, hemiGround:0xff5a3a, hemiI:0.62, sunI:0.5, sunCol:0xffa080, sunDir:[-0.45,0.6,0.55],
      disc:['#ff6a4a',null,'#ff6a4a'], cloudTint:'#3a0c1c', embers:120, grade:{shadow:[0.96,0.9,1.04],high:[1.1,0.98,0.92]}}],
  /* Outside: a lava moat right behind the lane, the curtain wall beyond it with banners and torches, round towers
     along it, the keep far off with its windows lit, mountains on the skyline, bats crossing the sky. Inside: walls of
     stone courses, pillars with torches, banners, slits of window, and in the dungeon, chains. */
  scenery(S,R){
    const W=S.W, H=S.H, far=S.far, gf=S.glowFar, look=S.TH.w41, L0=S.L;
    if(S.TH.inside){
      const wc=look===3?'#2e2a3c':'#3e3a52', top=H+10;
      for(let y=-4,r=0;y<top;y+=2,r++){ const off=r%2?-2:0; for(let x=-30+off;x<W+30;x+=4) far.push([x+0.05,y+0.05,-5.2+R()*0.35,3.9,1.9,1,shade(wc,0.82+R()*0.36)]); }
      for(let x=6;x<W;x+=14){ const pc=shade(wc,1.3);
        far.push([x-0.9,-2,-4.6,1.8,top+2,1.4,pc],[x-1.2,1.4,-4.8,2.4,0.8,1.8,shade(pc,1.15)]);
        for(let y=6;y<H-2;y+=8){ far.push([x-0.2,y-0.6,-3.3,0.4,0.9,0.5,'#3a3648']); gf.push([x-0.3,y+0.3,-3.3,0.6,0.7,0.5,'#ff9a2e'],[x-0.15,y+0.9,-3.2,0.3,0.4,0.3,'#ffe14d']); w41Lamp(x,y+0.8,-2.6,1.4,0xffa040,look===3?8:9); }
        if(look===2) for(let y=4;y<H-3;y+=11){ const wx=x+7; far.push([wx-0.9,y-0.2,-4.75,1.8,3.4,0.3,'#2a2638']); gf.push([wx-0.6,y,-4.72,1.2,3,0.1,'#3a4a8a'],[wx-0.5,y+2.2,-4.7,0.25,0.25,0.05,'#ffffff']); }
        if(look!==3||R()<0.5) w41fBanner(far,gf,x+5,Math.min(H-2,look===2?11+R()*(H-14):10.5),-4.62,3.6); }
      if(look===3){ for(let x=3;x<W;x+=5+R()*6){ const y=(L0.roofY||H-1); put(far,w41dChain(R).map(b=>[b[0]/8,b[1]/8,b[2]/8,b[3]/8,b[4]/8,b[5]/8,b[6]]),x,y,-3.2-R()); } S.addWeather('dust',{n:50,size:[0.06,0.06],vel:[0.05,-0.12,0],cols:['#8a8098','#6a6278'],op:0.6}); }
      else { S.addWeather('ember',{n:Math.round(S.TH.embers*Math.max(1,H/22))}); S.addWeather('dust',{n:40,size:[0.07,0.07],vel:[0.2,-0.3,0],cols:['#8a8290','#6a6474'],op:0.7}); }
      return; }
    /* the land behind the shelf, the lava moat at the foot of the wall, the wall with its banners and torches */
    far.push([-90,-12,-190,W+180,13.4,184,'#2e2a3c']);
    gf.push([-60,1.42,-7.6,W+120,0.06,1.6,W41_LAVA],[-60,1.46,-7.3,W+120,0.04,0.5,W41_HOT]);
    w41fWall(far,-60,W+60,-11,1.4,4.4,2.4,'#4a4660',R);
    for(let x=-40;x<W+40;x+=16){ const bx=x+R()*2; w41fBanner(far,gf,bx,5.4,-8.58,3);
      const tx=bx+8; far.push([tx-0.15,3.3,-8.7,0.3,0.9,0.3,'#3a3648']); gf.push([tx-0.3,4.2,-8.7,0.6,0.7,0.4,'#ff9a2e'],[tx-0.15,4.9,-8.6,0.3,0.4,0.3,'#ffe14d']); w41Lamp(tx,4.5,-7.4,1.5,0xff9a3a,9); }
    for(let x=-40+R()*20;x<W+40;x+=34+R()*20) w41fTower(S,R,x,-12.5,1.4,9+R()*4,4.2,'#4e4a64',look===4?'#5a1838':'#5a2a5a');
    /* the keep, far off, and its towers; mountains on the skyline */
    const kx=W*(L0.keep===undefined?0.7:L0.keep);
    far.push([kx-16,0,-82,32,20,14,'#3a3450'],[kx-16.4,20,-82.4,32.8,0.8,14.8,'#4a4460']);
    for(let i=0;i<8;i++) far.push([kx-16+i*4.3,20.8,-68.5,1.8,1.4,1,'#4a4460']);
    for(let y=4;y<19;y+=3.4) for(let x=kx-14;x<kx+14;x+=3.2) if(R()<0.55) gf.push([x,y,-67.96,0.9,1.6,0.05,pick(R,['#ffc86a','#ffb04a','#ffd88a'])]);
    w41fTower(S,R,kx-19,-76,0,26,7,'#3e3852','#4a1c3a'); w41fTower(S,R,kx+19,-76,0,24,7,'#3e3852','#4a1c3a'); w41fTower(S,R,kx,-90,0,32,8,'#3a3450','#4a1c3a');
    for(let x=-200;x<W+200;x+=10+R()*14){ const h=10+R()*18, w=14+R()*18; far.push([x,-4,-150-R()*20,w,h,8,shade('#2a1c34',0.85+R()*0.3)],[x+w*0.3,h-4,-148-R()*20,w*0.4,2+R()*4,6,shade('#2a1c34',0.8+R()*0.3)]); }
    for(let x=-60;x<W+60;x+=14+R()*18) S.addCloud(x,12+R()*7,-36-R()*40,R,S.TH.cloudTint);
    if(S.TH.disc) skyDisc(S.TH.disc,null,11);
    /* bats cross the sky */
    for(let i=0;i<Math.ceil(W/50);i++){ const k='#1a1424', g=new T.Group(), wl=new T.Mesh(geo('w41skyWL',()=>[[-3,0,-0.6,3,0.4,1.2,k],[-4,-0.4,-0.4,1,0.4,0.8,k]]),MAT.soft), wr=new T.Mesh(geo('w41skyWR',()=>[[0,0,-0.6,3,0.4,1.2,k],[3,-0.4,-0.4,1,0.4,0.8,k]]),MAT.soft);
      g.add(new T.Mesh(geo('w41skyB',()=>[[-0.6,-0.6,-1,1.2,1.2,2,k]]),MAT.soft),wl,wr);
      const z=-14-R()*16, y0=9+R()*5, v=(R()<0.5?-1:1)*(1.6+R()*1.4), ph=R()*9; g.position.set(R()*W,y0,z); world.add(g);
      critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; if(g.position.x<-30) g.position.x=W+30; g.position.y=y0+Math.sin(time*1.3+ph)*0.9; const f=Math.sin(time*14+ph)*0.7; wl.rotation.z=-f; wr.rotation.z=f; }}); }
    S.addWeather('ember',{n:S.TH.embers});
    S.addWeather('dust',{n:40,size:[0.08,0.08],vel:[0.4,-0.4,0],cols:['#8a8290','#6a6474','#b0a8b4'],op:0.7});
  },
  /* On the stone: torches on posts, barrels, cannonballs, shields, empty suits of armour, braziers, rubble and skulls;
     in the dungeon, more skulls and fewer torches. */
  decor(S,D,R){
    if(D.wet) return;
    const bs=S.L.boss, r=bs&&D.x>=bs.x0-3&&D.x<=bs.x1+1?0.25+R()*0.75:R(), y=D.ty*8, look=S.TH.w41, dark=look===3; /* nothing tall in the throne room */
    if(r<(dark?0.03:0.05)&&D.free(2)&&D.open){ const x=D.jx(), z=D.zb(1.8,3.2); w41Put2(S,w41dTorch(),x,y,z); w41Lamp(x/8,D.ty+1.7,z/8+0.4,1.3,0xffa040,7); }
    else if(r<0.09&&D.free(2)&&D.open) put(S.near,w41dArmour(),D.jx(),y,D.zb(2.6,4.6));
    else if(r<0.13&&D.free(1)) put(S.near,w41dBarrel(),D.jx(),y,D.zb(1.6,4.8));
    else if(r<0.16) put(S.near,w41dBalls(),D.jx(),y,D.zb(1.4,4.8));
    else if(r<0.19&&D.free(1)&&D.open) put(S.near,w41dShield(R),D.jx(),y,D.zb(1.6,4));
    else if(r<0.22&&D.free(1)){ const x=D.jx(), z=D.zb(2,4.6); w41Put2(S,w41dBrazier(),x,y,z); w41Lamp(x/8,D.ty+0.9,z/8,1,0xff8a3a,5.5); }
    else if(r<0.3) put(S.near,w41dRubble(R),D.jx(),y,D.zb(1.2,5));
    else if(r<(dark?0.4:0.33)) put(S.near,w41dSkull(),D.jx(),y,D.zb(1.2,4.6));
    else if(!dark&&r<0.38) put(S.flora,dTuft(pick(R,['#4a6a3a','#5a7a44'])),D.jx(),y,D.zb(1.2,4),1);
    const f=R();
    if(f<0.12) put(S.near,dRock(pick(R,['#5a5670','#6a6680','#4a4660'])),D.jx(),y,D.zf());
    else if(dark&&f<0.2) put(S.near,dBones(),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* a walled cellar beyond the end of a level, for a secret room: x0 is its left wall */
function w41Cellar(B,x0,x1){ B.fill(x0-4,0,x0-1,15,GROUND).ground(x0,x1).fill(x0,2,x0,15,HARD).fill(x1,2,x1,15,HARD).fill(x0,15,x1,15,HARD); return B; }

/* 41-1: The Drawbridge. Dusk at the castle gate, and everything the castle has, one at a time: ember chains, first
   alone, then two on one block, then hung between pillars over the lava; a Sentry that wakes; a Gargoyle spitting
   from a pillar, whose head bounces the hero up to a ledge; the rotten drawbridge over the moat, which crumbles and
   falls away under him. A pipe after the flag goes down to a cellar with a crumbling bridge under an ember chain. */
function w41l1(){
  const B=LevelBuilder(256,'castle');
  B.room(0,225).room(230,255,0,15,true);
  B.ground(0,49).ground(74,129).ground(132,133,4).ground(138,139,5).ground(144,145,4).ground(150,225);
  B.sign(3,'King Grump\'s castle! The moat is lava.');
  B.coins(6,3,3).row(10,5,'?M?');
  /* the first ember chain, hung over the path */
  B.sign(16,'Ember chains spin round their block. Wait, then run!');
  B.firebar(22,5,6,1.6).enemy('blob',29);
  B.sign(32,'Suits of armour wake when you come near!').enemy('castleArmour',38);
  /* a Gargoyle on a pillar; its head bounces the hero up to the second drop */
  B.fill(42,2,43,3,HARD).enemy('castleGargoyle',42,4);
  B.sign(40,'Gargoyles spit embers, but their heads are safe to bounce on.');
  B.row(45,7,'HHH').drop(46,8);
  /* the drawbridge: crumbling planks, falling ledges and an ember chain over them; the first drop in plain sight */
  B.sign(48,'The drawbridge is rotten. Keep moving!');
  B.row(50,2,'KKKKKKK').fall(59,3,3).fall(64,4,3).firebar(62,8,5,-1.5).drop(65,7).row(69,3,'KKKKK');
  /* for Pip: coins high over the moat */
  B.coins(52,11,16);
  B.enemy('castleArmour',82).row(86,5,'?B?').enemy('spikit',90);
  /* two chains on one block */
  B.firebar(98,5,6,1.3).firebar(98,5,6,1.3,Math.PI);
  /* for Pogo: a ledge out of reach */
  B.row(105,8,'==').coins(105,9,2);
  B.enemy('blob',110).enemy('castleBat',114,6,{rx:3,ry:1});
  B.checkpoint(120).row(123,5,'?M?');
  /* pillars in the lava with ember chains hung between them; for Pip, coins over them */
  B.firebar(136,7,4,1.8).firebar(142,7,4,-1.8,1).coins(131,11,18);
  /* for Tumble: a cracked niche in a block, with a Gargoyle on top */
  B.fill(153,2,159,4,HARD).clear(155,2,158,3).cracked(154,2,154,3).coinBox(155,2,158,3).enemy('castleGargoyle',158,5,{phase:1});
  B.row(164,5,'B?B').row(165,9,'I').enemy('castleArmour',172);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(177,179).coins(177,3,3);
  B.enemy('castleBat',183,5,{rx:2.5,ry:1.2}).warp(186,2,'a');
  /* for Blorp: a pillar of stone standing on a block */
  B.row(192,5,'BHB').fill(193,6,193,12,HARD).coinCol(193,13,2);
  B.warp(198,3,'b',true).enemy('spikit',202);
  B.goal(206);
  /* the cellar: a crumbling bridge over a lava pool under an ember chain, and the third drop on it */
  w41Cellar(B,230,255); B.clear(238,0,246,1);
  B.warp(232,2,'a',true).coinBox(235,3,236,4).row(238,2,'KKKKKKKKK').firebar(242,6,4,1.6).drop(242,3).row(248,5,'?L?').warp(251,2,'b');
  return B.L;
}
/* 41-2: Moat and Battlements. Night, and the moon up. The way into the castle is under its wall: a button on the bank
   opens the water gate for a few seconds only, and the swim to it is a long one (an alcove in the tunnel hides a
   drop). Out of the inner moat and up onto the walls: a chain to swing on over a drop to the lava, Clonks hanging
   over the walk, cannons firing along it, a tower, and a key lying under a Clonk for the portcullis at the end. */
function w41l2(){
  const B=LevelBuilder(262,'castle');
  B.room(0,231).room(236,261,0,15,true).set('keep',0.45);
  B.ground(0,22).stairs(17,6).ground(23,29,8).ground(30,89).ground(90,112,8).ground(122,140,8).ground(147,160,8).ground(161,162,10).ground(163,176,12).ground(184,231,8);
  B.sign(3,'Over the moat, and onto the walls.');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',14);
  /* the moat: a water gate under the wall, opened by the button for six seconds */
  B.water(30,2,43,7).water(44,2,56,3).water(57,2,89,7).fill(44,4,56,15,GROUND).fill(44,2,44,3,RED);
  B.sign(25,'The button opens the water gate. Dive, quick!',8).button(28,8,6);
  /* an alcove in the roof of the tunnel, with the second drop */
  B.clear(50,4,51,6).water(50,4,51,6).drop(50,5);
  /* the inner moat; the first drop over it; for Splosh, a ledge high over the water */
  B.enemy('puffer',66,4,{rx:3}).enemy('puffer',80,5,{rx:3,sp:1}).drop(63,10).row(72,14,'===').coins(72,15,3);
  /* up onto the walls */
  B.checkpoint(95,8).row(98,11,'?M?').enemy('castleShell',105,8);
  /* a chain to swing on over a long drop */
  B.sign(108,'Swing on the chain!',8).vine(117,15,6).coins(115,13,5);
  /* Clonks hang over the walk, and a cannon fires along it */
  B.enemy('clonk',127,13).cannon(139,8,3.4);
  B.enemy('castleGargoyle',133,9,{phase:1}).fill(133,8,133,8,HARD);
  B.fall(142,8,3);
  B.enemy('castleBat',156,12,{rx:2,ry:1});
  /* for Nutmeg: a Spikit on a ledge of coins, and a hidden life above it */
  B.row(150,11,'HHHH').coins(150,12,4).enemy('spikit',152,12).row(151,14,'I');
  B.cannon(160,8,3.6,1.2);
  /* the tower, a Gargoyle on it, and the jump down; for Pip, coins over the gap */
  B.enemy('castleGargoyle',175,12).coins(176,15,9);
  /* the key, under a Clonk, and the portcullis */
  B.sign(186,'A key opens the portcullis.',8).key(190,8).enemy('clonk',190,12);
  B.locks(196,8,196,15);
  B.warp(199,2,'s',false,8).warp(202,3,'t',true,8);
  B.goal(208,8);
  /* the cellar: the third drop on the floor under a Clonk */
  w41Cellar(B,236,261);
  B.warp(238,2,'s',true).coinBox(242,3,243,4).enemy('clonk',247,7).drop(247,2).row(251,5,'?L?').coins(251,3,3).warp(256,2,'t');
  return B.L;
}
/* 41-3: The Great Tower. Inside the tallest tower, and the lava is coming up the shaft. Ledges zigzag up past ember
   chains hung in the way of the jumps, a Gargoyle on a bracket, ledges that fall and blocks that crumble; a floor to
   rest on with the checkpoint, and above it more of the same, to the roof. A drop waits in the far corner of the
   bottom floor, behind an ember chain, for anyone who dares spend the seconds; another is down a cracked floor in a
   nook in the wall. */
function w41l3(){
  const SY=50, B=LevelBuilder(64,'castle',60); /* SY: the roof of the tower */
  B.rise(0.4,SY-2,8);
  B.fill(0,0,63,SY-1,GROUND).clear(2,2,33,SY-1);
  B.sign(4,'The lava is rising! Climb!');
  B.row(5,5,'?M?');
  /* the first drop, in the far corner of the floor behind an ember chain */
  B.firebar(27,4,5,1.8).drop(31,2).coins(29,2,2);
  /* up the first zigzag, an ember chain in the way of the second jump */
  B.row(10,4,'====').row(16,7,'====').firebar(14,10,4,1.7);
  B.row(22,10,'=====').row(30,10,'HH').enemy('castleGargoyle',30,11,{range:10});
  B.row(28,13,'===').fall(22,16,3).fall(16,18,3).row(9,20,'HHHH').enemy('castleBat',14,23,{rx:2,ry:1}).row(3,23,'===');
  /* a floor to rest on, with the checkpoint; for Rocko, coins on spikes */
  B.fill(8,26,31,26,HARD).checkpoint(12,27).row(14,30,'?M?').spikes(26,28,27).coins(26,28,3);
  /* a nook in the wall with a cracked floor, and the third drop under it */
  B.clear(34,27,37,29).cracked(35,26,37,26).clear(35,24,37,25).drop(36,24).coins(35,25,1).coins(37,25,1);
  /* the second climb: crumbling blocks, an ember chain, and the last ledge by the roof */
  B.row(4,29,'====').row(10,32,'====').row(16,35,'KKKK').drop(18,38).firebar(20,40,5,1.5).row(22,38,'====').row(28,41,'===').row(22,44,'====').row(29,46,'====');
  B.enemy('castleBat',10,40,{rx:3,ry:1.2});
  /* for Pip: coins across the top of the shaft */
  B.coins(6,49,22);
  /* the roof: for Pogo, a ledge out of reach; a hidden life */
  B.row(58,56,'==').coins(58,57,2).row(36,53,'I').enemy('castleArmour',48,SY);
  B.goal(39,SY);
  return B.L;
}
/* 41-4: The Dungeons. Under the keep, by torchlight, with the roof low overhead. A key to snatch in mid-jump over a
   lava pit opens the first portcullis; then a row of doors into cells, each of which leads somewhere different (one
   to a Sentry and the way on, one to a drop, one to nothing much); a crumbling bridge under an ember chain, and a
   long low passage with ember chains turning in its roof and the second key at its end. */
function w41l4(){
  const B=LevelBuilder(278,'castle');
  B.room(0,247).room(252,277,0,15,true).set('dark',0.72).set('lightR',6).set('roofY',12);
  B.ground(0,47).ground(57,125).ground(132,247).fill(0,12,217,15,GROUND);
  B.sign(3,'The dungeons. Keep to the torchlight!');
  B.coins(6,3,3).row(9,5,'?M?');
  B.enemy('bones',18).firebar(26,5,6,1.6).enemy('castleShell',35);
  /* the first key, over a lava pit; the first drop over the falling ledge */
  B.sign(42,'A key! Snatch it on the way over.');
  B.fall(50,3,3).key(54,6).drop(51,7).enemy('ember',55,2,{rise:3,gap:2.2});
  B.enemy('spikit',63).locks(70,2,70,11);
  /* the cells: three doors, and a fourth up on a ledge */
  B.sign(72,'Doors! Press {down} at one to go through.');
  B.door(73,2,'p').door(76,2,'q').row(77,5,'HHH').door(78,6,'r').fill(80,2,80,11,HARD);
  /* a cell with nothing but coins and old bones */
  B.door(83,2,'p').coinBox(86,3,87,5).enemy('bones',85).fill(89,2,89,11,HARD);
  /* the cell with the way on, and a Sentry in it */
  B.door(91,2,'q').enemy('castleArmour',94).door(96,2,'s').fill(98,2,98,11,HARD);
  /* a cell with the second drop */
  B.door(101,2,'r').coins(102,3,3).drop(104,4).fill(106,2,106,11,HARD);
  B.door(109,2,'s').enemy('castleBat',113,6,{rx:2.5,ry:1});
  B.checkpoint(116).row(118,5,'?M?');
  /* for Tumble: a cracked wall with coins behind it */
  B.fill(121,2,124,4,HARD).clear(122,2,123,3).cracked(121,2,121,3).coinBox(122,2,123,3);
  /* a crumbling bridge over a lava channel, under an ember chain */
  B.row(126,2,'KKKKKK').firebar(128,6,5,-1.6);
  B.enemy('bones',137);
  /* the low passage: ember chains in its roof, and the second key at its end */
  B.sign(138,'Low roof, and ember chains in it. Time it!').fill(140,6,172,11,GROUND);
  B.firebar(146,5,6,1.4).firebar(154,5,6,-1.4).firebar(162,5,6,1.4,1.5).key(169,2);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(177,179).coins(177,3,3).enemy('castleBat',186,6,{rx:3,ry:1}).enemy('castleShell',190);
  B.locks(196,2,196,11);
  B.enemy('bones',203).warp(207,2,'c').row(212,5,'?B?').enemy('bones',215).warp(219,3,'d',true);
  B.goal(226);
  /* the cellar: the third drop beyond an ember chain */
  w41Cellar(B,252,277);
  B.warp(254,2,'c',true).coinBox(258,3,259,4).firebar(264,4,5,1.7).drop(267,3).row(266,7,'L').enemy('bones',270).warp(273,2,'d');
  return B.L;
}
/* 41-5: The King's Keep. Under a red moon, the last approach, every trick of the castle in tighter turns: two ember
   chains whose sweeps cross, a bridge of falling ledges stepping up and down over the lava with a chain turning over
   its middle, Clonks over the yard, the battlements with a cannon and a turret off the way, three chains in a row,
   and the gate into the throne room, walled to the sky: King Grump stamps, hurls bombs and leaps. */
function w41l5(){
  const B=LevelBuilder(218,'castle');
  B.room(0,187).room(192,217,0,15,true).set('keep',0.55);
  B.ground(0,47).ground(72,130).ground(135,187);
  B.sign(3,'The King\'s keep. Grump is near!');
  B.coins(6,3,3).row(9,5,'?M?').enemy('blob',17);
  /* two chains whose sweeps cross */
  B.firebar(28,5,5,1.5).firebar(32,5,5,-1.5,1.6);
  B.fill(39,2,40,3,HARD).enemy('castleGargoyle',39,4).enemy('castleArmour',44);
  /* the bridge of falling ledges, a chain over its middle; the first drop over it */
  B.fall(49,2,2).fall(53,3,2).fall(57,4,2).firebar(60,8,5,1.6).fall(62,4,2).fall(66,3,2).fall(69,2,2).drop(58,7);
  /* for Pip: coins high over the lava */
  B.coins(49,11,22);
  /* Clonks over the yard */
  B.enemy('clonk',86,7).enemy('clonk',92,7).coins(85,2,9);
  B.checkpoint(99).row(102,5,'?M?');
  /* the battlements: a cannon along the walk, and a turret off the way with the second drop by a Gargoyle */
  B.stairs(105,3).ground(108,130,5).enemy('castleBat',114,9,{rx:3,ry:1}).cannon(129,5,3.2);
  B.row(111,7,'==').row(115,10,'HHH').drop(116,11).enemy('castleGargoyle',117,11,{range:7});
  /* for Blorp: a pillar on the battlements */
  B.fill(121,5,121,13,HARD).coinCol(121,14,2);
  /* three chains in a row */
  B.firebar(139,4,4,2).firebar(142,6,4,-2).firebar(145,4,4,2,1).warp(148,2,'e').warp(133,3,'f',true);
  /* the throne room: a gate at floor level, and walls to the sky */
  B.sign(151,'Jump his shockwaves. Stomp him when he sees stars!');
  B.fill(153,5,153,15,HARD).fill(182,2,187,15,HARD);
  B.boss(175,155,180,15,'grump');
  /* the cellar: a chain over a pool of lava, and the third drop beyond it */
  w41Cellar(B,192,217); B.clear(201,0,206,1);
  B.warp(194,2,'e',true).coinBox(197,3,198,4).row(201,2,'KKKKKK').firebar(203,6,4,1.5).drop(204,4).row(209,5,'?L?').warp(212,2,'f');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the keep: a square tower of dark stone with battlements, four corner turrets with pointed red roofs, lit windows,
   and a banner on top */
function w41dKeep(){ const c='#4e4a64',d='#3a3650',l='#6a6680',r='#5a1838', b=[[-9,0,-9,18,16,18,c],[-9.4,16,-9.4,18.8,1,18.8,l]];
  for(let i=0;i<5;i++){ b.push([-9.4+i*4.2,17,8.4,1.6,1.4,1,l],[-9.4+i*4.2,17,-9.4,1.6,1.4,1,l],[8.4,17,-9.4+i*4.2,1,1.4,1.6,l],[-9.4,17,-9.4+i*4.2,1,1.4,1.6,l]); }
  for(const q of [[-9,-9],[9,-9],[-9,9],[9,9]]){ b.push([q[0]-3,0,q[1]-3,6,22,6,d],[q[0]-3.4,22,q[1]-3.4,6.8,0.8,6.8,l]); for(let k=0;k<4;k++){ const w=6.4*(1-k/4); b.push([q[0]-w/2,22.8+k*1.6,q[1]-w/2,w,1.6,w,k%2?r:shade(r,1.15)]); } }
  b.push([-4,16,-4,8,8,8,d],[-4.4,24,-4.4,8.8,0.8,8.8,l],[-0.3,24.8,-0.3,0.6,6,0.6,'#3a3648'],[0.3,28.4,-0.2,4,2.4,0.4,W41_RED],[1.2,29,0.2,1.6,1.2,0.2,'#7d3fd1'],[-2,0,9,4,6,0.6,'#2a2638'],[-2.4,6,9,4.8,0.8,0.8,l]);
  return b; }
function w41dKeepGlow(){ const b=[], y0='#ffd27a';
  for(const x of [-6,-1,4]) for(const y of [4,9,13]) b.push([x,y,9.02,1.6,2.2,0.2,y0]);
  for(const q of [[-9,-9],[9,-9],[-9,9],[9,9]]) b.push([q[0]-0.6,12,q[1]+3.02,1.2,2,0.2,y0],[q[0]-0.6,17,q[1]+3.02,1.2,2,0.2,y0]);
  b.push([-2,18,4.02,1.4,2.4,0.2,y0],[0.8,18,4.02,1.4,2.4,0.2,y0]);
  return b; }
defWorld({n:41,name:'Castle Crumble',theme:'castle',levels:[w41l1,w41l2,w41l3,w41l4,w41l5],
  map:{
    /* dark stone in courses, ash in the cracks */
    ground:(h,p)=>[p<0.3?['#5a5670','#524e68']:p<0.65?['#6a6680','#625e78']:['#7a7690','#726e88'],['#3a3648','#322e40']],
    pond:['#ffb02e','#ff6a14','#c8320c'],
    scatter(M,c){ const r=c.r;
      if(r<0.06&&c.clear(1.2)){ const m=w41dTorch(); M.put(M.land,m.near,c.x,c.y,c.z,0.6); M.put(M.glow,m.glow,c.x,c.y,c.z,0.6); M.lamp(c.x,c.y+1,c.z,0xff9a3a,0.6,2.5); }
      else if(r<0.12&&c.clear(1.4)) M.put(M.land,w41dArmour(),c.x,c.y,c.z,0.55);
      else if(r<0.2) M.put(M.land,w41dRubble(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.25) M.put(M.land,w41dBalls(),c.x,c.y,c.z,0.7);
      else if(r<0.29){ const m=w41dBrazier(); M.put(M.land,m.near,c.x,c.y,c.z,0.7); M.put(M.glow,m.glow,c.x,c.y,c.z,0.7); M.smoke({x:c.x,y:c.y+0.5,z:c.z,col:'#6a5a68',rise:1,drift:0.25,size:0.14,rate:0.2+c.r2*0.1}); }
      else if(r<0.33) M.put(M.land,w41dShield(c.R),c.x,c.y,c.z,0.7);
      if(r>0.92) M.mote({kind:1,x:c.x,y:c.y+0.4+c.r2*0.5,z:c.z,col:pick(c.R,['#ff8a1f','#ffc23e','#ff6a14']),size:0.05,span:0.9,rate:0.3+c.r2*0.2}); },
    /* the keep with its windows lit, in a ring of lava */
    landmark(M,x,y,z){ const k=0.85;
      const ring=[]; for(let a=0;a<16;a++){ const t=a/16*Math.PI*2; ring.push([Math.cos(t)*15-2.4,-0.2,Math.sin(t)*15-2.4,4.8,0.3,4.8,a%2?'#ff6a14':'#ff8a1f']); }
      M.put(M.glow,ring,x,y,z,k); M.put(M.land,w41dKeep(),x,y,z,k); M.put(M.glow,w41dKeepGlow(),x,y,z,k);
      M.lamp(x,y+2.4,z+1.4,0xffb04a,1.4,6); M.lamp(x,y+0.4,z,0xff6a1f,1.2,5);
      for(let i=0;i<3;i++) M.smoke({x:x+(i-1)*0.6,y:y+0.2,z:z+1.6,col:'#4a3a48',rise:1.6,drift:0.4,size:0.3,rate:0.2,ph:i/3}); }
  }});
