/* ================= World 29: Pillow Fort Peaks ================= */
/* Bedtime, and what comes after. The first three levels are the bed at a giant's scale: mountains of pillows and quilts,
   bedposts like towers, a lamp and a ticking clock on the bedside table, a mobile of felt planets turning overhead and
   sheep hopping a fence far off for anyone still counting; dusk, then lamplight, then lights out with only the
   night-lights to see by. The last two are the dream itself: pastel skies, clouds of stuffing, staircases that go
   nowhere, and gravity gone soft. Pillows are bouncy blocks, and there are a lot of them, often in long chains over
   nothing: the pits are plain darkness under the bed. Sheets knotted into ropes hang from the bed rails, the dark under
   the covers is a tunnel to crawl through by your own glow, and in the dream the furniture floats loose among satin
   bumpers and doors open onto places they should not. Also here: dream bubbles, spilt cocoa (sticky blocks), crumbs
   that crumble, Wisps, Mimics and Smudge the bad dream. Its own creatures are the Inchsock, the Dust Bunny and the
   Rouser, an alarm clock that rings and then runs. No boss: 29-5 is the long fall to the bottom of the dream and the
   climb back up, through doors, to morning. */

/* ---------- the tune ---------- */
/* @song */
/* A lullaby waltz in A flat, three in a bar and in no hurry to finish: a music box carries the tune, a harp rocks
   underneath, a soft choir holds the chords, the bass sways on one and three, and the drums are a bedside clock, tick
   and tock, with a shaker for the dreaming middle. */
SONGS.pillow=(()=>{
  const A='Eb5 - - C5 Eb5 Ab5  G5 - F5 - C5 .  Db5 - F5 Ab5 - F5  G5 - - Bb4 - .  Eb5 - - C5 Eb5 Ab5  C6 - Bb5 - Ab5 F5  Db6 - C6 Bb5 - F5  Eb5 - - - . . '+
          'F5 - Ab5 Db6 - C6  Bb5 - G5 Eb5 - .  G5 - Eb5 C5 - Eb5  Ab5 - - F5 - .  Db5 - F5 Bb5 - Ab5  G5 - Bb5 Eb6 - Db6  C6 - - Ab5 - Eb5  Ab5 - - - . . ';
  const B='F5 - - - Ab5 -  Db6 - - C6 - Ab5  C6 - - - Eb5 -  Ab5 - - G5 - Ab5  Bb5 - - Db6 - Bb5  G5 - - Eb5 - G5  Ab5 - Eb5 C5 - Eb5  F5 - - - . . '+
          'Ab4 - Db5 F5 - Ab5  G5 - Eb5 Bb4 - Eb5  Eb5 - G5 C6 - Bb5  Ab5 - F5 C5 - F5  Db6 - - Bb5 - F5  Db6 - - Bb5 - G5  Ab5 - Eb5 C5 Eb5 G5  Ab5 - - - . . ';
  const cA='Ab Fm Db Eb Ab Fm Bbm Eb Db Eb Cm Fm Bbm Eb Ab Ab', cB='Db Db Ab Ab Bbm Eb Ab Fm Db Eb Cm Fm Bbm Eb7 Ab Ab', ch=cA+' '+cB+' '+cA;
  const t='k . t . T . ', t2='k . t . T t ', fill='k . t T t T ', s='k r t r T r ', sf='k r t r b b ';
  const dA=(t+t+t+t2).repeat(3)+t+t+t+fill, dB=(s.repeat(7)+sf).repeat(2);
  return song({key:'Ab major',bpm:138,spb:2,bpb:3,sw:0.06,ec:1.5,fb:0.42},
    [{w:'triangle',v:0.12,h:4,g:0.62,lp:[8,2],e:1,r:0.35,pan:-0.15},A+B+A],
    [{w:'triangle',v:0.05,g:0.9,lp:[4,1],r:0.3,pan:0.35},musArp(ch,6,'1 5 8 3^ 8 5','Eb3')],
    [{w:'sine',v:0.034,a:0.35,s:0.9,g:1,vib:8,r:0.8,pan:-0.35},musChord(ch,6,'x - - - - -','Eb3')],
    [{w:'triangle',v:0.22,g:0.85},musArp(ch,6,'1 - . 5 . .','Eb2')],
    [{dr:1,v:0.5},dA+dB+dA]);
})();
/* @endsong */

/* ---------- models ---------- */
const w29Wood=['#c99a6a','#e8c08e','#9a6e46'];
/* a cushion with piped edges, tufted corners and a button */
function w29dPillow(c){ const l=shade(c,1.08), d=shade(c,0.82); return [[-3.4,0,-2.4,6.8,2.2,4.8,c],[-3.8,0.5,-2.8,7.6,1.2,5.6,d],[-2.8,2.2,-1.8,5.6,0.5,3.6,l],
  [-4,0.3,-3,0.9,1.6,0.9,d],[3.1,0.3,-3,0.9,1.6,0.9,d],[-4,0.3,2.1,0.9,1.6,0.9,d],[3.1,0.3,2.1,0.9,1.6,0.9,d],[-0.4,1,2.4,0.8,0.8,0.25,d]]; }
/* a folded blanket, two colours, with its satin edge */
function w29dBlanket(a,b){ return [[-3.5,0,-2.5,7,1.2,5,a],[-3.3,1.2,-2.4,6.6,1.2,4.8,b],[-3.5,2.4,-2.5,7,1.2,5,a],[-3.5,1.2,2.4,7,0.25,0.2,'#fff4fa'],[-3.5,3.6,-2.5,7,0.15,5,shade(a,1.1)],[3.5,0,-2.5,0.4,3.6,5,shade(a,0.85)]]; }
function w29dSlippers(c){ const s='#fff0f6', one=x=>[[x,0,-1.6,1.8,1,4,s],[x-0.1,1,-1.6,2,1,2.4,c],[x,1,0.8,1.8,0.6,1.6,c],[x+0.3,1.6,1.8,1.2,1,1,'#ffffff']]; return [...one(-2.4),...one(0.6)]; }
function w29dBooks(R){ const C=['#ff8a8a','#8ab4ff','#ffd56a','#9be0b0','#c9a0ff'], b=[]; let y=0;
  for(let i=0,n=3+((R()*3)|0);i<n;i++){ const w=5+R()*2, d=3.6+R(), h=0.9+R()*0.6, x=(R()-0.5)*1.2, c=pick(R,C); b.push([x-w/2,y,-d/2,w,h,d,c],[x-w/2+0.3,y+0.15,-d/2+0.2,w-0.2,h-0.3,d,'#fff8e8']); y+=h; }
  return b; }
function w29dMug(c){ return [[-1.6,0,-1.6,3.2,3,3.2,c],[1.6,0.8,-0.4,1,1.6,0.8,c],[-1.3,2.6,-1.3,2.6,0.5,2.6,'#7a4a2e'],[-1.2,0.6,1.6,2.4,1,0.15,shade(c,0.8)]]; }
function w29dSpool(c){ const w=w29Wood[1]; return [[-1.6,0,-1.6,3.2,0.6,3.2,w],[-1.2,0.6,-1.2,2.4,2.4,2.4,c],[-1.6,3,-1.6,3.2,0.6,3.2,w],[1.2,1,1.2,0.3,1.6,0.3,shade(c,1.2)]]; }
function w29dButton(c){ const d=shade(c,0.75); return [[-1.6,0,-1.6,3.2,0.5,3.2,c],[-1.2,0.5,-1.2,2.4,0.15,2.4,shade(c,1.1)],[-0.7,0.6,-0.7,0.4,0.1,0.4,d],[0.3,0.6,-0.7,0.4,0.1,0.4,d],[-0.7,0.6,0.3,0.4,0.1,0.4,d],[0.3,0.6,0.3,0.4,0.1,0.4,d]]; }
/* a tassel off the quilt's fringe, for the flora list */
function w29dTassel(c){ const l=shade(c,1.15); return [[-0.3,0,-0.3,0.6,3.6,0.6,c],[-1,3.4,-0.5,2,1.2,1,l],[-0.9,0,-0.2,0.4,3,0.4,l],[0.5,0,0,0.4,3.2,0.4,c]]; }
/* a turned bedpost with a ball on top */
function w29dPost(){ const w=w29Wood; return [[-1.4,0,-1.4,2.8,3,2.8,w[2]],[-1,3,-1,2,18,2,w[0]],[-1.5,8,-1.5,3,1,3,w[2]],[-1.5,15,-1.5,3,1,3,w[2]],[-1.8,21,-1.8,3.6,1,3.6,w[2]],[-1.6,22,-1.6,3.2,3,3.2,w[1]],[-1,25,-1,2,1,2,w[0]]]; }
/* a bedside lamp: its stand, and its shade (which glows once the lamps are on) */
function w29dLampBase(){ return [[-2.5,0,-2.5,5,1,5,w29Wood[0]],[-1.5,1,-1.5,3,2.6,3,w29Wood[0]],[-0.5,3.6,-0.5,1,6.4,1,w29Wood[1]]]; }
function w29dShade(c){ return [[-4,10,-3.5,8,4,7,c],[-3,14,-2.5,6,1,5,shade(c,1.08)],[-4.4,10,-3.9,8.8,0.6,7.8,shade(c,0.9)]]; }
/* a plug-in night-light: a little stand and a star that glows */
function w29dLightStand(){ return [[-1.2,0,-0.9,2.4,1.2,1.8,'#e8e0f0'],[-0.3,1.2,-0.3,0.6,1.4,0.6,'#cfc4e0']]; }
function w29dGlowStar(c){ return [[-1,2.6,-0.5,2,2,1,c],[-0.4,1.9,-0.5,0.8,3.4,1,c],[-1.7,3.2,-0.5,3.4,0.8,1,c]]; }
/* in the dream: a little staircase that goes nowhere, a puff of stuffing, a star on a stick */
function w29dStairs(c){ const b=[]; for(let i=0;i<5;i++) b.push([-6+i*2.4,i*2.2,-2,2.4,2.2,4,i%2?c:shade(c,1.1)],[-6+i*2.4,i*2.2+2.2,-2,2.4,0.3,4,'#ffffff']); return b; }
function w29dFluff(){ return [[-2.4,0,-2,4.8,2.4,4,'#ffffff'],[-1.6,2.2,-1.4,3.2,1.4,2.8,'#fbf6ff'],[1.6,0,-0.6,2,1.6,2,'#f4eeff'],[-3.4,0,0,1.6,1.2,1.6,'#f4eeff']]; }
function w29dStick(){ return [[-0.3,0,-0.3,0.6,7,0.6,'#e8e0f0']]; }
/* a star lantern on a ribbon, hung `len` eighths below where it is put: the night-lights of the dark level */
function w29dRibbon(len){ const b=[]; for(let y=0,i=0;y<len;y+=3,i++) b.push([-0.3,-Math.min(len,y+3),-0.3,0.6,Math.min(3,len-y),0.6,i%2?'#ffb3cf':'#ffd6e4']); return b; }
function w29dLantern(c){ const l=mixc(c,'#ffffff',0.5); return [[-1.6,-4.4,-1.2,3.2,3.2,2.4,c],[-0.6,-5.6,-1,1.2,5.6,2,c],[-2.8,-3.4,-1,5.6,1.2,2,c],[-1,-3.8,-1.3,2,2,2.6,l]]; }

/* ---------- the far view's own pieces (in tiles) ---------- */
/* a mountain of pillows, each smaller than the one under it */
function w29Pile(far,R,P,x,z,n,w){ let y=-8;
  for(let i=0;i<n;i++){ const c=pick(R,P), h=Math.max(1.6,w*0.26), d=Math.min(w*0.55,11), cx=x+(R()-0.5)*w*0.2;
    far.push([cx-w/2,y,z-d/2,w,h,d,c],[cx-w/2-0.35,y+h*0.3,z-d/2-0.35,w+0.7,h*0.4,d+0.7,shade(c,0.93)],[cx-w*0.42,y+h,z-d*0.42,w*0.84,0.45,d*0.84,shade(c,1.05)]);
    if(R()<0.6) far.push([cx-0.45,y+h*0.42,z+d/2+0.35,0.9,0.9,0.2,shade(c,0.78)]);
    y+=h*0.9; w*=0.74+R()*0.1; if(w<4) break; }
  return y; }
/* a bedpost the size of a tower */
function w29Post(far,x,z,h){ const w=w29Wood; far.push([x-0.9,-8,z-0.9,1.8,h+8,1.8,w[0]]);
  for(let y=1;y<h-2;y+=5) far.push([x-1.2,y,z-1.2,2.4,0.8,2.4,w[2]]);
  far.push([x-1.4,h,z-1.4,2.8,0.6,2.8,w[2]],[x-1.3,h+0.6,z-1.3,2.6,2.2,2.6,w[1]],[x-1,h+2.8,z-1,2,0.6,2,w[0]],[x-0.4,h+3.4,z-0.4,0.8,0.6,0.8,w[1]]); }
/* a flight of steps hanging in the air, up to nowhere */
function w29FarStairs(far,x,y,z,n,c,dir){ for(let i=0;i<n;i++){ const sx=x+i*1.6*dir; far.push([sx,y+i*1.1,z-1.5,1.6,1.1,3,i%2?c:shade(c,1.08)],[sx,y+i*1.1-0.5,z-1.5,1.6,0.5,3,shade(c,0.8)]); }
  const dx=x+(n-1)*1.6*dir; far.push([dx-0.1,y+n*1.1,z-0.2,1.8,2.6,0.3,shade(c,0.7)],[dx+0.15,y+n*1.1,z+0.1,1.3,2.2,0.2,shade(c,0.85)],[dx+1.05,y+n*1.1+1,z+0.3,0.25,0.25,0.1,'#ffd23e']); }
/* the mobile of felt planets, in eighths: it turns on its string */
function w29mMobile(){ const b=[[-0.3,0,-0.3,0.6,90,0.6,'#f2e6ff'],[-22,0,-0.4,44,0.8,0.8,w29Wood[0]],[-0.4,0,-22,0.8,0.8,44,w29Wood[0]],[-1.2,-0.8,-1.2,2.4,1.6,2.4,'#ffd23e']];
  const hang=(x,z,len,m)=>{ b.push([x-0.15,-len,z-0.15,0.3,len,0.3,'#f2e6ff']); for(const q of m) b.push([q[0]+x,q[1]-len,q[2]+z,q[3],q[4],q[5],q[6]]); };
  const ball=(c,r)=>[[-r*0.7,-2*r,-r*0.7,r*1.4,2*r,r*1.4,c],[-r,-r*1.7,-r,2*r,r*1.4,2*r,c],[-r*1.15,-r*1.45,-r*0.6,r*2.3,r*0.9,r*1.2,shade(c,1.08)],[-r*0.6,-r*1.45,-r*1.15,r*1.2,r*0.9,r*2.3,shade(c,0.94)],[-r*0.3,-r*1.2,r*1.0,r*0.5,r*0.5,0.3,shade(c,1.2)]];
  hang(-21,0,10,ball('#ffb38a',3.6).concat([[-7,-4,-1.2,14,0.8,2.4,'#ffe08a'],[-1.2,-4,-7,2.4,0.8,14,'#ffe08a']]));
  hang(21,0,14,[[-4,-7,-1,2,5,2,'#fff3b0'],[-3,-8.4,-1,2.6,1.6,2,'#fff3b0'],[-3,-2.2,-1,2.6,1.6,2,'#fff3b0'],[-0.6,-9,-1,2.2,1.2,2,'#fff3b0'],[-0.6,-1.2,-1,2.2,1.2,2,'#fff3b0']]);
  hang(0,-21,8,[[-1.5,-6,-1,3,3,2,'#ffd23e'],[-0.6,-8.4,-1,1.2,7.8,2,'#ffd23e'],[-4,-5.1,-1,8,1.2,2,'#ffd23e'],[-3,-7.6,-1,1.4,1.4,2,'#ffd23e'],[1.6,-7.6,-1,1.4,1.4,2,'#ffd23e']]);
  hang(0,21,12,ball('#9be0c8',3).concat([[-1,-4,3.2,2,1,0.3,'#5aa0e0'],[0.6,-2.4,3.4,1.4,1.4,0.3,'#9be0b0']]));
  return b; }
function w29mHand(len){ return [[-0.5,-1,-0.25,1,len,0.5,'#2c2447']]; }

/* ---------- the creatures ---------- */
/* the Inchsock: a striped sock that inches along on its heel and toe */
function w29mSock(){ const a='#ff8fb0', b='#ffe08a', w='#fff6ea', d='#d0607e'; return [
  [-5.4,0.4,-1.7,1.6,3.2,3.4,a],[-4,0,-2,2,4,4,a],[-2,0,-2,2,4,4,b],[0,0,-2,2,4,4,a],[2,0,-2,1.6,4,4,b],[0.6,0,-2.05,2.6,1.6,4.1,d],
  [3.6,0,-2.2,1.2,5.2,4.4,w],[4.6,0,-2.2,0.8,5.4,4.4,'#ece2d6'],[3.8,5.2,-1.6,1.4,0.4,3.2,'#ffe9f0'],
  ...eye(-5.3,2,1.7,1.5,1.6,0.8,0.9,0.3,0.3),...eye(-3.5,2,2,1.5,1.6,0.8,0.9,0.4,0.3),[-4.4,0.9,2.05,1.6,0.35,0.1,INK]]; }
/* the Dust Bunny: a hopping ball of fluff from under the bed, with two long ears */
function w29mBunny(){ const c='#b8b0c8', l='#d8d2e4', d='#8e86a2'; return [
  [-3,0.4,-2.6,6,4.4,5.2,c],[-3.6,1,-2,7.2,3.2,4,c],[-2.4,4.6,-2,4.8,0.8,4,l],[-4,2.6,-1,0.8,0.8,0.8,l],[3.4,3.4,0.4,0.8,0.8,0.8,l],[-0.6,5.2,1.6,0.8,0.7,0.8,l],
  [-2.6,4.8,-0.6,1.1,3.4,1,c],[-2.4,7.6,-0.4,0.7,1,0.6,l],[1.4,4.8,-0.6,1.1,3,1,c],[1.6,7.2,-0.4,0.7,1,0.6,l],
  ...eye(-2.2,2.2,2.6,1.5,1.6,0.8,0.9,0.4,0.3),...eye(0.6,2.2,2.6,1.5,1.6,0.8,0.9,0.3,0.3),[-0.5,1.4,2.6,1,0.5,0.15,'#ff9bb0'],
  [-2.4,0,0.6,1.6,0.6,1.8,d],[0.8,0,0.6,1.6,0.6,1.8,d]]; }
/* the Rouser: an alarm clock on legs, and its two bells, which shake when it rings */
function w29mClock(){ const r='#ff5a5f', d='#c23a48', f='#fff6e0'; return [
  [-3.4,1.2,-2,6.8,5.6,4,r],[-2.8,0.6,-2,5.6,6.8,4,r],[-3.8,1.8,-1.6,7.6,4.4,3.2,d],[-2.6,1.8,2,5.2,4.4,0.3,f],[-2,1.2,2,4,5.6,0.3,f],
  [-0.2,6.2,2.3,0.4,0.5,0.1,INK],[-0.2,1.3,2.3,0.4,0.5,0.1,INK],[-2.5,3.8,2.3,0.5,0.4,0.1,INK],[2,3.8,2.3,0.5,0.4,0.1,INK],
  ...eye(-1.9,3.6,2.3,1.4,1.6,0.8,0.9,0.3,0.3),...eye(0.5,3.6,2.3,1.4,1.6,0.8,0.9,0.3,0.3),[-1.2,2.4,2.35,2.4,0.4,0.15,INK],
  [-2.6,0,-0.8,1,0.9,1.6,INK],[1.6,0,-0.8,1,0.9,1.6,INK],[-0.4,7.4,-0.4,0.8,0.8,0.8,d]]; }
function w29mBells(){ const y='#ffd23e', l='#fff3a0'; return [[-3.8,6.6,-1.2,2.6,1.4,2.4,y],[-3.4,8,-0.8,1.8,0.6,1.6,l],[1.2,6.6,-1.2,2.6,1.4,2.4,y],[1.6,8,-0.8,1.8,0.6,1.6,l],[-0.3,8.2,-0.3,0.6,1.2,0.6,'#8a94ab'],[-1.4,9.2,-0.3,2.8,0.5,0.6,'#8a94ab']]; }
/* shared monsters in this world's clothes: a sheep for every kite, a star night-light for every Wisp, a ball of wool for every roller */
function w29mSheep(c){ const k='#4a4458', d=shade(c,0.9); return [[-3.6,-2.2,-2.6,7.2,4.6,5.2,c],[-4.2,-1.4,-2,8.4,3.2,4,c],[-2.8,2.4,-2,5.6,0.9,4,d],[-3,-2.8,-2,6,0.8,4,d],
  [-6.6,-0.6,-1.4,3,3,2.8,k],[-6.2,2.2,-1.1,2.2,0.7,2.2,c],[-7.1,1.2,-0.4,0.8,1.6,0.8,k],[-4.2,1.2,-0.4,0.8,1.6,0.8,k],
  ...eye(-6.4,0.6,1.4,1,1.1,0.55,0.65,0.25,0.2),[-6,-0.2,1.45,1,0.3,0.1,'#ff9bb0'],
  [-3,-4.2,-1,1,1.6,1,k],[1.8,-4.2,-1,1,1.6,1,k],[-3,-4.2,1,1,1.6,0.8,k],[1.8,-4.2,1,1,1.6,0.8,k],[3.4,-0.2,-0.6,1.2,1.2,1.2,c]]; }
function w29mStar(){ const c='#fff0a0', l='#fffbe0'; return [[-1.8,1.6,-1.2,3.6,3.6,2.4,c],[-0.7,0,-0.8,1.4,6.8,1.6,c],[-3.6,2.8,-0.8,7.2,1.4,1.6,c],[-2.8,0.6,-0.8,1.2,1.2,1.6,c],[1.6,0.6,-0.8,1.2,1.2,1.6,c],
  [-1,2.4,-1.3,2,2,2.6,l],[-1.2,3.2,1.25,0.6,0.8,0.15,INK],[0.6,3.2,1.25,0.6,0.8,0.15,INK],[-0.5,2.2,1.25,1,0.3,0.15,INK]]; }
function w29mYarn(){ const c='#ff8fb0', d='#d0607e', l='#ffc2d4'; return [[-3,-3.6,-3.4,6,7.2,6.8,c],[-3.6,-3,-3.4,7.2,6,6.8,c],[-3.4,-3.4,-3.6,6.8,6.8,7.2,c],[-3.7,-1,-3.7,7.4,0.6,7.4,d],[-3.7,1.4,-3.7,7.4,0.6,7.4,l],
  [-1,-3.7,-3.7,0.6,7.4,7.4,d],[1.2,-3.7,-3.7,0.6,7.4,7.4,l],[-1.5,-0.2,3.7,1.1,1.3,0.15,INK],[0.5,-0.2,3.7,1.1,1.3,0.15,INK],[-1,-2,3.7,2,0.4,0.15,INK],[3,-3.8,-0.4,3,0.6,0.8,c]]; }

/* Inchsock: inches along, bunching up and stretching out, and turns back at a ledge. One stomp. */
defEnemy('pillowSock',{w:1,h:0.6,stomp:true, init(e){ e.dir=-1; e.ph=Math.random()*3; e.vx=-0.3; },
  mesh:()=>G1('w29Sock',w29mSock),
  tick(e,dt){ if(e.vx&&sgn(e.vx)!==e.dir) e.dir=sgn(e.vx);
    e.ph+=dt*1.4; e.vx=e.dir*(0.3+2.3*Math.max(0,Math.sin(e.ph*Math.PI*2)));
    if(ledgeAhead(e)){ e.dir=-e.dir; e.vx=-e.vx; }
    if(walk(e,dt)) e.dir=-e.dir; },
  anim(e,m,dt){ const k=1+Math.sin(e.ph*Math.PI*2)*0.16; m.rotation.y=-0.35*e.dir; m.scale.set(-e.dir*k,1/k,1); }});
/* Dust Bunny: hops along in little bounds, turning at ledges and walls, and comes after the hero once it sees him. */
defEnemy('pillowBunny',{w:0.75,h:0.7,stomp:true, init(e){ e.dir=-1; e.wait=0.3+Math.random()*0.5; },
  mesh:()=>G1('w29Bunny',w29mBunny), onKill(e){ puff(e.x,e.y+0.4,'#d8d2e4',8,0.2,0.7); },
  tick(e,dt){ const p=player;
    if(e.onGround){ e.vx=0; e.wait-=dt;
      if(e.wait<=0){ if(!p.dead&&Math.abs(p.x-e.x)<6&&Math.abs(p.y-e.y)<3) e.dir=p.x<e.x?-1:1;
        const ax=Math.floor(e.x+e.dir*0.9), ay=Math.floor(e.y-0.5); if(!solidAt(ax,ay)&&!semiAt(ax,ay)) e.dir=-e.dir;
        e.vx=e.dir*2.8; e.vy=6.5; e.onGround=false; e.wait=0.35+Math.random()*0.25; } }
    if(walk(e,dt)) e.dir=sgn(e.vx); },
  anim(e,m,dt,time){ const k=e.onGround?1-Math.max(0,0.2-e.wait)*1.2:1+clamp(e.vy,-5,6)*0.04, q=1/Math.sqrt(k); m.scale.set(q,k,q); m.rotation.y=e.dir*0.5; m.rotation.z=Math.sin(time*5+e.x)*0.06; }});
/* Rouser: an alarm clock asleep on its feet. When the hero comes near it rings (and its bells are not to be landed on),
   then runs straight at where he was until it meets a ledge or a wall or runs out of puff, then stands dizzy. */
defEnemy('pillowAlarm',{w:0.95,h:0.95,stomp:true,solo:true, init(e){ e.st=0; e.stT=0.5+Math.random(); e.dir=-1; },
  mesh(){ const g=G1('w29Rouser',w29mClock), u=g.userData; u.bells=vmesh('w29Bells',w29mBells); g.add(u.bells); return g; },
  spiky:e=>e.st===1,
  tick(e,dt){ const p=player, d=p.x-e.x; e.stT-=dt;
    if(e.st===0){ e.vx=0; if(e.stT<=0&&!p.dead&&!p.goal&&Math.abs(d)<6.5&&Math.abs(p.y-e.y)<2.5&&onScreen(e)){ e.st=1; e.stT=0.75; e.dir=d<0?-1:1; soundAt(e.x); sfx.rattle(); } }
    else if(e.st===1){ e.vx=0; if(e.stT<=0){ e.st=2; e.stT=1.5; } else if(Math.random()<dt*7){ soundAt(e.x); sfx.rattle(); } }
    else if(e.st===2){ e.vx=e.dir*5.2; if(ledgeAhead(e)||e.stT<=0){ e.st=3; e.stT=1.4; e.vx=0; } }
    else { e.vx=0; if(e.stT<=0){ e.st=0; e.stT=1; } }
    if(walk(e,dt)&&e.st===2){ e.st=3; e.stT=1.4; e.vx=0; } },
  anim(e,m,dt,time){ const u=m.userData;
    u.bells.rotation.z=e.st===1?Math.sin(time*70)*0.25:0; u.bells.position.y=e.st===1?Math.abs(Math.sin(time*50))*0.04:0;
    m.rotation.y=e.dir*0.55; m.rotation.z=e.st===1?Math.sin(time*45)*0.08:e.st===2?-e.dir*0.18:e.st===3?Math.sin(time*9)*0.12:0;
    if(e.st===2&&Math.random()<dt*10) dust(e.x-e.dir*0.3,e.y,1,-e.dir); }});

/* ---------- the pillow look for bouncy blocks, and a quilted edge for one-way ledges ---------- */
BOUNCE_LOOKS.pillowPuff=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[1],2,2,12,12); PX(g,c[0],4,4,8,8); PX(g,c[2],0,0,16,1); PX(g,c[2],0,15,16,1); PX(g,c[2],0,0,1,16); PX(g,c[2],15,0,1,16);
    PX(g,c[2],7,7,2,2); PX(g,WHITE,7,7); PX(g,c[2],1,1,2,2); PX(g,c[2],13,1,2,2); PX(g,c[2],1,13,2,2); PX(g,c[2],13,13,2,2); return; }
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,2,16,4); PX(g,WHITE,2,3,5,1); PX(g,c[2],0,0,16,2); PX(g,c[2],0,14,16,2); for(let x=1;x<16;x+=3) PX(g,c[1],x,0,1,1);
  PX(g,shade(c[0],0.92),0,10,16,4); PX(g,c[2],7,7,2,2); };
SEMI_LOOKS.pillowQuilt=function(g,part,R,c){ c=c||['#ffc8dc','#fff0f6','#b890c8'];
  const P=[c[0],'#d8ccff','#c8e6ff','#fff0c8'];
  if(part===0){ for(let y=0;y<16;y+=8) for(let x=0;x<16;x+=8) PX(g,P[((x+y)/8)%4],x,y,8,8); for(let i=0;i<16;i+=2){ PX(g,c[2],i,7); PX(g,c[2],7,i); } return; }
  PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,2); PX(g,c[2],0,7,16,1); for(let x=0;x<16;x+=4) PX(g,P[(x/4)%4],x,2,4,5); for(let x=1;x<16;x+=2) PX(g,c[2],x,4);
  PX(g,shade(c[0],0.9),0,8,16,8); for(let x=2;x<16;x+=5) PX(g,c[1],x,11,2,1);
  if(part===2){ PX(g,INK,6,3,1,2); PX(g,INK,9,3,1,2); } };
SEMI_UNDER.pillowQuilt='#9a86c4';

/* ---------- the theme ---------- */
THEMES.pillow={ music:'pillow', air:'crickets',
  sky:['#4a3f8f','#c97fb0','#ffc48a'], skyMid:0.55, glowCol:0xffb070, sunGlow:0.85, cloud:0.4, cloudCol:'#ffd8e6', cloudShade:'#c08ab8', cloudY:0.64,
  fog:0xe8b4c8, fogNear:18, fogFar:140,
  hemiSky:0xffe6f0, hemiGround:0xb89ac8, hemiI:0.62, sunI:0.66, sunCol:0xffd2a8, sunDir:[-0.62,0.5,0.5],
  top:'#f6c9d9', topS:['#ffd6e4','#f2b8cd','#fbe0ea','#e9b0c6'], dirt:'#8a76c4', dirtS:['#7a66b4','#9886d2','#6c5aa6'], cap:'#fff4fa', capL:'#ffffff', capD:'#d8b8d0',
  brick:['#8fb0ff','#5a72c8','#c4d4ff'], hard:['#c99a6a','#e8c08e','#8e6a48'], pipe:['#b49cf0','#e2d6ff','#7a62c0','#2a1f4a'],
  semi:'pillowQuilt', semiCols:['#ffc8dc','#fff0f6','#b890c8'], plat:['#ffcf6a','#c9902a'], dust:'#fff0f6', back:-6, fringe:['#fff4fa','#ffd6e4','#d8ccff','#ffe9c4'],
  liquid:{kind:'void'},
  bounce:{kind:'pillowPuff',cols:['#cfe3ff','#f2f8ff','#8fa8e0']}, bounceCol:'#f2f8ff',
  sticky:['#7a4a2e','#a8714a','#4f2c1a'], stickyCol:'#a8714a', crack:['#e8cfa0','#fff0d0','#b8955e'],
  scale:['#ffcf6a','#c9902a'], cart:['#ff8fb0','#fff0f6','#4a4458'],
  kiteCols:['#ffffff','#fff2e0','#ffe6f2','#e6ecff','#f0e6ff'], rollerCol:'#ff8fb0', wispCol:0xfff0a0, darkAmb:0x2c2654,
  skins:{kite:w29mSheep,wisp:w29mStar,roller:w29mYarn},
  /* knotted sheets for ropes with a curtain ring at the end, satin bumpers, and bedroom doors */
  rope:['#fff0f6','#d8b8d0','#ffcf6a'], bumper:['#ffb8d8','#fff6fb','#ffd23e'], door:['#9a6e46','#f6d8b0','#ffd23e'],
  disc:['#ffb060','#ffd8a0','#c0602a'], rays:0.35, bloom:0.95, hi:0.16, sat:1.08, grade:{shadow:[0.96,0.93,1.08],high:[1.06,1.0,0.95]},
  /* the colours of the pillows, quilts and far shapes, the bed skirt that hangs over the dark, and what kind of night it is */
  pil:['#ffd6e4','#ffe9c4','#d8ccff','#c8e6ff','#fff4fa','#ffc8a8'], skirt:['#f2b8cd','#ffd6e4'], under:'#130d24',
  looks:[null,
    /* lamplight: night outside, the bedside lamp on */
    {sky:['#151a44','#2c2f6a','#6a5a92'],skyMid:0.5,fog:0x5a4a80,fogNear:16,fogFar:130,hemiSky:0xffe2c0,hemiGround:0x6a5a8a,hemiI:0.6,sunI:0.62,sunCol:0xffc888,sunDir:[0.55,0.55,0.5],
      glowCol:0xfff2c8,sunGlow:0.5,stars:0.6,cloud:0.25,cloudCol:'#4a4a8a',cloudShade:'#2a2a5a',disc:['#fff6d8','#fffdf0','#c9b8a0'],rays:0.2,lit:true,
      pil:['#ffd6e4','#ffe9c4','#d8ccff','#c8e6ff','#fff4fa','#b8e8d0'],grade:{shadow:[0.92,0.93,1.12],high:[1.08,1.0,0.92]}},
    /* lights out: the night-lights are all there is */
    {sky:['#07061a','#100d2c','#1e1842'],skyMid:0.5,fog:0x1a1638,fogNear:12,fogFar:100,hemiSky:0xe8dcff,hemiGround:0x4a3a6a,hemiI:0.62,sunI:0.45,sunCol:0xd6ccff,sunDir:[-0.3,0.8,0.5],
      glowCol:0xc8b8ff,sunGlow:0.3,stars:0.9,shoot:1,cloud:0,disc:['#f6f2ff','#ffffff','#b8b0d8'],rays:0,lit:true,vig:0.5,
      pil:['#c8a8d8','#a8b8e8','#b8a0d0','#9aa8d8','#d0c0e8'],skirt:['#6a5a9a','#8070b0'],under:'#07051a',grade:{shadow:[0.9,0.92,1.14],high:[1.04,1.0,1.0]}},
    /* the dream: soft colours, and everything floats */
    {grav:0.82,dream:true,sky:['#5a8cf0','#c4a0f4','#ffc8e4'],skyMid:0.5,fog:0xd8bcec,fogNear:18,fogFar:150,hemiSky:0xfff4ff,hemiGround:0xb8a0d8,hemiI:0.6,sunI:0.56,sunCol:0xfff0f8,sunDir:[-0.4,0.75,0.5],
      glowCol:0xffe0f8,sunGlow:0.8,cloud:0.55,cloudCol:'#ffffff',cloudShade:'#e8c8f0',cloudY:0.6,stars:0.25,spokes:0.3,disc:['#fff3b0','#ffffff','#e0a0c0'],ring:'#ff9ad0',rays:0.3,
      cloudTints:['#f4e8ff','#ffe8f6','#e4eeff'],sat:1.1,hi:0.1,bloom:0.8,pil:['#ffb8e0','#b0e0ff','#dcc0ff','#ffe8a0','#b8f0d0','#ffc8a8'],skirt:['#c8a8f0','#e0c8ff'],under:'#1c1440',grade:{shadow:[0.98,0.94,1.08],high:[1.04,1.0,1.02]}},
    /* morning: the climb out of the dream into the dawn, the last stars going out over a sunrise */
    {grav:0.82,dream:true,sky:['#34479e','#c98fd0','#ffd09a'],skyMid:0.5,fog:0xe2b4cc,fogNear:18,fogFar:150,hemiSky:0xfff0e4,hemiGround:0xa58cc4,hemiI:0.64,sunI:0.64,sunCol:0xffdcb8,sunDir:[0.5,0.45,0.5],
      glowCol:0xffc080,sunGlow:0.85,stars:0.3,cloud:0.45,cloudCol:'#ffe2ea',cloudShade:'#c08ac0',cloudY:0.58,disc:['#ffc45a','#fff2c8','#ff8a4a'],rays:0.45,spokes:0.15,
      neb:['#ff9ac8','#8a9aff'],nebI:0.18,sat:1.1,bloom:0.85,dof:0.35,hi:0.12,cloudTints:['#ffe0ec','#ffe8d4','#e8d8ff'],pil:['#ffc8d8','#ffe4a8','#d8c8ff','#b8e4ff','#ffd8b8'],skirt:['#a88ad0','#c8a8e0'],under:'#1a1240',grade:{shadow:[0.96,0.93,1.08],high:[1.07,1.0,0.93]}}],
  /* The far view. Under the lane, the dark under the bed with a frilled skirt along its top. Behind: mountains of
     pillows, quilted hills, bedposts like towers, the bedside table with its clock (the hands go round) and lamp, sheep
     hopping a fence for whoever is counting, and the mobile of felt planets turning overhead. In the dream the bed falls
     away: floating stairs to nowhere, drifting pillows, clouds of stuffing, and a ringed planet in the sky. */
  scenery(S,R){
    const W=S.W, H=S.H, L=S.L, far=S.far, gf=S.glowFar, lit=!!TH.lit, dream=!!TH.dream, P=TH.pil, tall=H>20, dark=(L.dark===undefined?(TH.dark||0):L.dark)>0.3;
    /* under the bed */
    far.push([-60,-60,-9.5,W+120,59.7,2.5,TH.under]);
    for(let x=-60,i=0;x<W+60;x+=1.6,i++) far.push([x,-3.6+(i%3)*0.12,-8.2,1.6,2,0.5,shade(TH.skirt[i%2],0.62)],[x+0.5,-4,-8.1,0.6,0.5,0.4,shade(TH.skirt[(i+1)%2],0.62)]);
    if(dream) for(let i=0;i<W/3;i++) gf.push([R()*(W+80)-40,-3-R()*14,-9.4,0.18,0.18,0.1,pick(R,['#ffffff','#fff3a0','#c8e6ff'])]);
    /* the far mountains of pillows (or, in the dream, of cloud) */
    for(let x=-50;x<W+50;x+=24+R()*22){ const z=-62-R()*34;
      if(dream){ const top=w29Pile(far,R,P,x,z,4+((R()*3)|0),26+R()*16); if(!tall) S.addCloud(x-6+R()*8,top+1+R()*3,z+6,R,pick(R,TH.cloudTints),0.15); }
      else w29Pile(far,R,P,x,z,5+((R()*3)|0),28+R()*14); }
    /* quilted hills nearer, with patches stitched on */
    for(let x=-40;x<W+40;x+=18+R()*16){ const z=-36-R()*12, w=16+R()*14, top=1+R()*5, c=pick(R,P);
      hill(far,x,top,z,w,c,R,false,shade(c,1.08));
      for(let k=0;k<6;k++){ const d=1.6+R()*4.5, py=top-d, half=w*0.17+d*w*0.045-1.5; if(half<0.4) continue; const px=x+(R()*2-1)*half, c2=pick(R,P);
        far.push([px-1.1,py-1.1,z+2.02,2.2,2.2,0.12,c2===c?shade(c2,0.9):c2]); for(let s=0;s<3;s++) far.push([px-1.1+s*0.8,py+1.12,z+2.05,0.4,0.12,0.1,'#ffffff']); } }
    if(!dream){
      /* bedposts, and the rail between two of them */
      for(let x=10+R()*20;x<W+20;x+=46+R()*30){ const z=-30-R()*14, h=(tall?H*0.7:20)+R()*6; w29Post(far,x,z,h); if(R()<0.5){ w29Post(far,x+14,z,h); far.push([x,h-6,z-0.6,14,1.2,1.2,w29Wood[2]]); } }
      /* the bedside table: a lamp and a clock whose hands go round */
      for(let x=30+R()*30;x<W;x+=110+R()*60){ const z=-58, ty=5+(tall&&L.goal?L.goal.y*0.4:0);
        far.push([x-9,-8,z-6,1.4,ty+8,1.4,w29Wood[2]],[x+7.6,-8,z-6,1.4,ty+8,1.4,w29Wood[2]],[x-9,-8,z+3.6,1.4,ty+8,1.4,w29Wood[2]],[x+7.6,-8,z+3.6,1.4,ty+8,1.4,w29Wood[2]],
          [x-10,ty,z-7,20,1.2,12,w29Wood[0]],[x-9.4,ty-4,z-6,18.8,4,10.6,w29Wood[1]],[x-1.2,ty-2.6,z+4.7,2.4,0.8,0.3,w29Wood[2]]);
        const cx=x-4.5, cy=ty+1.2;
        far.push([cx-3.6,cy,z-1.8,7.2,7.2,3.6,'#7fa8ff'],[cx-4.2,cy+0.8,z-1.4,8.4,5.6,2.8,'#7fa8ff'],[cx-2.8,cy+0.9,z+1.85,5.6,5.6,0.2,'#fff6e0'],
          [cx-4,cy+7.2,z-0.8,2.6,1.2,1.6,'#ffd23e'],[cx+1.4,cy+7.2,z-0.8,2.6,1.2,1.6,'#ffd23e'],[cx-3,cy-0.6,z-0.6,1,0.6,1.2,'#2c2447'],[cx+2,cy-0.6,z-0.6,1,0.6,1.2,'#2c2447']);
        for(let k=0;k<12;k++){ const a=k/12*6.283; far.push([cx+Math.sin(a)*2.3-0.15,cy+3.7+Math.cos(a)*2.3-0.15,z+2.05,0.3,0.3,0.05,'#2c2447']); }
        for(const q of [[1.8,0.9],[2.6,0.07]]){ const hm=new T.Mesh(geo('w29Hand'+q[0],()=>w29mHand(q[0]*8)),MAT.vox); hm.position.set(cx,cy+3.7,z+2.15); world.add(hm); const sp=q[1];
          critters.push({tick(dt,time){ hm.rotation.z=-time*sp; }}); }
        const lx=x+5; far.push([lx-1.6,ty+1.2,z-1.6,3.2,0.8,3.2,w29Wood[2]],[lx-0.3,ty+2,z-0.3,0.6,5,0.6,w29Wood[1]]);
        (lit?gf:far).push([lx-3,ty+6.5,z-2.6,6,3,5.2,lit?'#ffd890':'#ffe8c8'],[lx-2.2,ty+9.5,z-1.8,4.4,0.6,3.6,lit?'#ffeab0':'#fff0d8']);
        if(lit){ lamps.push({x:lx,y:ty+5,z:z+3,col:0xffc070,power:1.4,reach:24}); S.addShaft(lx+2,ty-6,z+4,5,11,'#ffd890',0.2); } }
      /* counting sheep: a fence, and a sheep that hops it for ever */
      if(!dark) for(let x=40+R()*30;x<W;x+=90+R()*50){ const z=-46, gy=3+(tall?(L.goal?L.goal.y*0.5:0):0);
        hill(far,x,gy,z-2.5,34,pick(R,P),R,false); far.push([x-5,gy,z,10,0.5,0.4,w29Wood[1]],[x-5,gy+1.4,z,10,0.5,0.4,w29Wood[1]],[x-4.6,gy-2,z-0.1,0.6,4.2,0.6,w29Wood[0]],[x-0.3,gy-2,z-0.1,0.6,4.2,0.6,w29Wood[0]],[x+4,gy-2,z-0.1,0.6,4.2,0.6,w29Wood[0]]);
        const m=new T.Mesh(geo('w29SheepFar',()=>w29mSheep('#ffffff')),MAT.vox); m.scale.setScalar(2.6); m.rotation.y=Math.PI; world.add(m); const ph=R();
        critters.push({tick(dt,time){ const u=(time*0.32+ph)%1, j=u<0.7?u/0.7:1; m.position.set(x-8+j*16,gy+0.8+Math.sin(j*Math.PI)*3.4+(u>=0.7?-30:0),z+0.6); m.rotation.z=(0.5-j)*0.5; }}); }
    } else {
      /* stairs that go nowhere, and pillows that drift */
      for(let x=-20+R()*20;x<W+20;x+=26+R()*24){ const z=-36-R()*24, y=(tall?R()*H*0.8:-2+R()*8)+2; w29FarStairs(far,x,y,z,5+((R()*5)|0),pick(R,P),R()<0.5?1:-1); }
      for(let i=0;i<Math.ceil(W/30);i++){ const c=pick(R,P), m=new T.Mesh(geo('w29FloatPil'+c,()=>w29dPillow(c)),MAT.vox), x0=R()*W, y0=(tall?4+R()*(H-6):8+R()*7), z=-22-R()*16, ph=R()*9;
        m.scale.setScalar(4+R()*3); m.position.set(x0,y0,z); world.add(m);
        critters.push({tick(dt,time){ m.position.y=y0+Math.sin(time*0.5+ph)*0.8; m.rotation.z=Math.sin(time*0.3+ph)*0.25; m.rotation.y=Math.sin(time*0.2+ph)*0.6; }}); }
      for(let x=-40;x<W+40;x+=14+R()*12) S.addCloud(x,(tall?R()*H:8+R()*8),-44-R()*30,R,pick(R,TH.cloudTints),0.2);
      /* sheep floating by in the dream */
      for(let i=0;i<Math.ceil(W/60);i++){ const m=new T.Mesh(geo('w29SheepFar',()=>w29mSheep('#ffffff')),MAT.vox), y0=(tall?6+R()*(H-10):9+R()*5), z=-20-R()*10, ph=R()*W;
        m.scale.setScalar(2.4); world.add(m); critters.push({tick(dt,time){ const x=((ph-time*1.6)%(W+40)+W+40)%(W+40)-20; m.position.set(x,y0+Math.sin(time*1.4+ph)*0.6,z); m.rotation.z=Math.sin(time*2+ph)*0.15; }}); }
    }
    /* the mobile of felt planets, turning overhead */
    const colTop=x=>{ let t=0; for(let cx=Math.max(0,Math.floor(x)-8);cx<Math.min(W,Math.floor(x)+8);cx++) for(let y=H-1;y>t;y--) if(SOLID[L.tiles[y*W+cx]]===1){ t=y+1; break; } return t; };
    for(let x=24+R()*30;x<W;x+=70+R()*40){ const y=(tall?colTop(x)+13:14.5), z=-17-R()*4, m=new T.Mesh(geo('w29Mobile',w29mMobile),MAT.vox), sp=0.15+R()*0.1, ph=R()*6;
      m.scale.setScalar(1.6); m.position.set(x,y,z); world.add(m); critters.push({tick(dt,time){ m.rotation.y=time*sp+ph; }}); }
    /* the sky's own lamp: the sun going down, the moon, or a ringed planet in the dream */
    if(!dark||true) skyDisc(TH.disc,dream?TH.ring:null,tall?H*0.72:13.5);
    /* night-lights hung where the level asks for them */
    const sol=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&SOLID[L.tiles[y*W+x]]===1;
    for(const q of L.w29Lamps||[]){ const x=q[0]+0.5, y=q[1], tx=Math.floor(x); let top=Math.ceil(y); while(top<H&&!sol(tx,top)) top++;
      const c=pick(R,['#fff0a0','#ffd0e8','#c8f0ff']); put(S.near,w29dRibbon(Math.max(2,(top-y)*8)),x*8,top*8,-14); put(S.glow,w29dLantern(c),x*8,y*8+2,-14);
      lamps.push({x,y:y-0.2,z:-1.2,col:0xffe6b0,power:1.25,reach:9.5}); }
    /* the air: lamp-lit dust, fireflies in the dark, or stars and feathers in the dream */
    if(dream){ S.addWeather('star',{n:70,cols:['#ffffff','#fff3a0','#ffd0ec','#c8f0ff']}); S.addWeather('petal',{n:34,cols:['#ffffff','#fff6fb','#f6f0ff'],size:[0.22,0.12]}); S.addWeather('petal',{n:8,z:6,size:[0.3,0.16],box:[46,18,4],cols:['#ffffff']}); }
    else if(dark){ S.addWeather('firefly',{n:28,cols:['#fff0a0','#ffe6b0']}); S.addWeather('star',{n:40,cols:['#c8c0ff','#ffffff']}); }
    else { S.addWeather('dust',{n:60,cols:['#fff0d0','#ffe0c0','#ffffff'],glow:lit?1:0,twinkle:lit?1.2:0,size:[0.08,0.08],vel:[0.1,-0.05,0]}); S.addWeather('petal',{n:10,cols:['#ffffff'],size:[0.2,0.1]});
      if(!lit) for(let x=12;x<W;x+=16+R()*16) S.addShaft(x,4+R()*3,-3.6-R()*2,2.4+R()*2,10,'#ffd0a0',-0.5); }
  },
  /* On the quilt: pillows, folded blankets, slippers, books, cocoa mugs, cotton reels and buttons, tassels on the front
     edge, and now and then a bedpost or a bedside lamp (lit once it is dark). In the dream: little staircases to
     nowhere, puffs of stuffing and stars on sticks. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, lit=!!TH.lit, P=TH.pil;
    if(D.wet) return;
    if(TH.dream){
      if(r<0.06&&D.free(3)&&D.open) put(S.near,w29dStairs(pick(R,P)),D.jx(),y,D.zb(2.8,5.2));
      else if(r<0.15) put(S.near,w29dPillow(pick(R,P)),D.jx(),y,D.zb(1.4,5.4));
      else if(r<0.25) put(S.near,w29dFluff(),D.jx(),y,D.zb(1.3,5.6));
      else if(r<0.3&&D.free(2)){ const x=D.jx(), z=D.zb(1.6,4.6), c=pick(R,['#fff0a0','#ffd0ec','#c8f0ff']); put(S.near,w29dStick(),x,y,z); put(S.glow,scaled(w29dGlowStar(c),1.3),x,y+4.4,z); }
      else if(r<0.38) put(S.near,w29dButton(pick(R,P)),D.jx(),y,D.zb(1.2,5.6));
      else if(r<0.46) put(S.flora,w29dTassel(pick(R,P)),D.jx(),y,D.zb(1.2,5.6),1);
      const f=R(); if(f<0.12) put(S.near,scaled(w29dFluff(),0.6),D.jx(),y,D.zf()); else if(f<0.2) put(S.flora,w29dTassel(pick(R,P)),D.jx(),y,D.zf(),1);
      return; }
    if(r<0.035&&D.free(6)&&D.open){ const x=D.jx(), z=D.zb(3,5.4), c=pick(R,['#ffe8c8','#ffd6e4','#d8ccff']); put(S.near,w29dLampBase(),x,y,z);
      put(lit?S.glow:S.near,w29dShade(lit?'#ffd890':c),x,y,z); if(lit) lamps.push({x:x/8,y:D.ty+1.5,z:z/8,col:0xffc070,power:1.3,reach:8}); }
    else if(r<0.06&&D.free(5)&&D.open) put(S.near,w29dPost(),D.jx(),y,D.zb(3.2,5.4));
    else if(r<0.09&&D.free(2)) put(S.near,w29dBooks(R),D.jx(),y,D.zb(1.6,5.2));
    else if(r<0.19) put(S.near,w29dPillow(pick(R,P)),D.jx(),y,D.zb(1.4,5.4));
    else if(r<0.25){ const a=pick(R,P); put(S.near,w29dBlanket(a,pick(R,P)),D.jx(),y,D.zb(1.5,5.4)); }
    else if(r<0.29) put(S.near,w29dSlippers(pick(R,['#ff8fb0','#8ab4ff','#c9a0ff','#ffcf6a'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.32) put(S.near,w29dMug(pick(R,['#ff8a8a','#8ab4ff','#ffffff','#9be0b0'])),D.jx(),y,D.zb(1.3,5.2));
    else if(r<0.35) put(S.near,w29dSpool(pick(R,['#ff8fb0','#8ab4ff','#ffd56a','#9be0b0'])),D.jx(),y,D.zb(1.3,5.4));
    else if(r<0.39&&lit){ const x=D.jx(), z=D.zb(1.3,4), c=pick(R,['#fff0a0','#ffd0e8','#c8f0ff']); put(S.near,w29dLightStand(),x,y,z); put(S.glow,w29dGlowStar(c),x,y,z); lamps.push({x:x/8,y:D.ty+0.5,z:z/8,col:0xfff0b0,power:0.9,reach:5}); }
    else if(r<0.5) put(S.flora,w29dTassel(pick(R,P)),D.jx(),y,D.zb(1.2,5.6),1);
    const f=R();
    if(f<0.1) put(S.near,w29dButton(pick(R,P)),D.jx(),y,D.zf());
    else if(f<0.2) put(S.flora,w29dTassel(pick(R,P)),D.jx(),y,D.zf(),1);
  }
};
/* a night-light on a ribbon, hung at a tile: the scenery reads the list */
function w29Lamp(B,x,y){ (B.L.w29Lamps=B.L.w29Lamps||[]).push([x,y]); return B; }

/* 29-1: Mattress Mountain, at dusk. Bounce chains: pillows strung over the dark under the bed, a whole mattress to
   spring from up to a shelf, bounce wells between bedposts that only a held bounce gets out of, a pillow that a pound
   sends sky-high, and a last chain of single cushions, each a different height, with a Puff drifting over them. */
function w29l1(){
  const B=LevelBuilder(266,'pillow');
  B.room(0,241).room(242,265,0,15,true);
  B.ground(0,32).ground(59,100).ground(123,175).ground(204,241);
  /* a bedpost at the very start, for a hero who can climb a single wall */
  B.fill(0,2,1,13,HARD).coins(0,14,2);
  B.coins(5,3,3).sign(7,'Pillows are bouncy. Land on one and up you go!').row(11,5,'?M?').enemy('pillowSock',20).row(24,5,'B?B');
  /* the first chain over the dark; the first drop hangs over the second pillow */
  B.sign(29,'Under the bed there is nothing at all. Bounce across!');
  B.bounce(36,37,2).bounce(42,43,3).bounce(48,49,2).bounce(54,55,3).arc(37,6,6).arc(49,6,6).drop(42,8);
  /* the mattress: a held bounce reaches the shelf over it, and the second drop */
  B.enemy('pillowBunny',63).row(66,5,'?B?');
  B.sign(69,'Hold {jump} as you land on a pillow to bounce high.');
  B.bounce(72,86,1).row(76,9,'=====').coins(76,10,4).drop(80,10).enemy('pillowSock',84).row(90,5,'I');
  /* for Rocko: coins on a row of pins */
  B.spikes(94,96).coins(94,3,3);
  /* bounce wells between bedposts: only a held bounce clears each post */
  B.bounce(101,104,1).fill(105,0,106,7,HARD).bounce(107,110,1).fill(111,0,112,8,HARD).bounce(113,116,1).fill(117,0,118,7,HARD).bounce(119,122,1);
  B.coins(105,9,2).coins(111,10,2).coins(117,9,2);
  B.checkpoint(127).row(132,5,'?M?').enemy('pillowSock',140);
  /* a pillow for pounding, and a shelf up near the canopy with a life on it */
  B.sign(143,'Pound a pillow ({down} in the air) and fly higher still.');
  B.bounce(147,147,1).coinCol(147,5,5).row(144,13,'=====').coins(144,14,3).row(148,14,'L');
  /* for Tumble: a cracked wall in a box of hard block, coins inside */
  B.fill(156,2,161,4,HARD).clear(157,2,160,3).cracked(156,2,156,3).coinBox(157,2,160,3);
  B.enemy('pillowAlarm',168);
  /* single cushions, each at a different height, with a Puff over them */
  B.bounce(179,179,3).bounce(184,184,5).bounce(189,189,3).bounce(194,194,6).bounce(199,199,4).enemy('puff',191,11,{rx:2});
  B.coins(179,7,1).coins(184,9,1).coins(189,7,1).coins(194,10,1).coins(199,8,1);
  B.warp(208,2,'in').enemy('pillowBunny',214).warp(217,3,'out',true);
  B.goal(222).fill(240,2,241,15,GROUND);
  /* under the bed: a mattress, two shelves and the third drop */
  B.ground(242,265).fill(242,2,242,15,HARD).fill(265,2,265,15,HARD);
  B.warp(244,2,'in',true).bounce(248,253,1).row(251,9,'===').coins(251,10,3).row(256,12,'===').drop(257,13).coinBox(258,3,261,4).warp(262,2,'out');
  return B.L;
}
/* 29-2: Knotted Sheets, by lamplight. Sheets knotted into ropes hang from the bed rails over the dark: one to learn on,
   then a chain of three from the top of the chest of drawers, balls of wool rolling off it, a rope whose swing holds the
   second drop just out of reach, and a pair to finish. A Mimic among the blocks, and a drawer to pound into for the
   third drop, with a pillow in its floor to bounce back out. */
function w29l2(){
  const B=LevelBuilder(264,'pillow');
  B.ground(0,30).ground(43,92).ground(121,150).ground(163,200).ground(219,263);
  B.row(9,5,'?M?').coins(13,3,3).enemy('pillowBunny',17).enemy('pillowAlarm',25);
  /* the first rope */
  B.sign(27,'Leap for the ring at the end of a knotted sheet to swing. Press {jump} to let go.');
  B.vine(36,12,6).coins(33,9,6);
  B.row(48,5,'B?B').row(52,5,'I').enemy('pillowSock',55);
  /* up onto the chest of drawers; balls of wool roll off the top of it */
  B.stairs(57,3).ground(60,92,5).chute(84,10,3.4,-1).enemy('pillowBunny',70,5);
  B.coins(63,7,3).coins(72,8,3).drop(77,8);
  /* two ropes from the top of the drawers, with a bedknob to rest on between; coins far out over them for a hero who can hang in the air */
  B.vine(98,11,6).row(104,4,'HHH').vine(112,11,6,0.9,1.7,1.2).coins(101,11,3).coins(115,11,3);
  B.checkpoint(125).row(129,5,'?M?').row(134,5,'?').enemy('mimic',136).row(138,5,'?').enemy('pillowSock',145);
  /* a rope whose swing carries a hero who lets go at the bottom up to the second drop */
  B.vine(156,13,7,0.9,1.5).drop(157,11);
  B.enemy('pillowAlarm',170).row(174,5,'B?B').row(180,5,'I');
  /* for Pogo: a shelf with nothing under it to climb by */
  B.row(186,8,'==').coins(186,9,2);
  /* for Rocko: a cache under a lid of bricks */
  B.fill(192,2,198,4,HARD).clear(193,2,197,3).fill(193,4,197,4,BRICK).coinBox(193,2,197,3);
  /* two ropes to finish */
  B.vine(205,12,6).vine(213,12,6,0.9,1.7,1.0).coins(208,10,3);
  /* the drawer: pound through its cracked top for the third drop, and bounce back out on the pillow inside */
  B.stairs(221,4).fill(225,2,234,7,HARD).clear(226,2,233,6).cracked(229,7,230,7).bounce(229,230,1).drop(232,3).coinBox(226,2,227,3).enemy('pillowBunny',238);
  B.goal(244);
  return B.L;
}
/* 29-3: Under the Covers. Lights out, and the way on is a tunnel under the quilt, lit by a hero's own glow and the odd
   night-light on a ribbon. A key to fetch from a fold of the quilt up a cocoa chimney, for the locked gate of the
   sock drawer; Smudge the bad dream on your heels over crumbling crumbs; a pillow to pound up through a hole in the
   covers to the second drop; star Wisps over cushions in the dark. */
function w29l3(){
  const B=LevelBuilder(272,'pillow');
  B.room(0,247).room(248,271,0,15,true).set('dark',0.72).set('lightR',5.5);
  B.ground(0,40).ground(49,96).ground(110,180).ground(196,247);
  /* the covers overhead, low where they sag over the dips */
  B.fill(0,12,40,15,GROUND).fill(41,10,48,15,GROUND).fill(49,11,96,15,GROUND).fill(97,11,109,15,GROUND).fill(110,11,126,15,GROUND).fill(127,10,140,15,GROUND).fill(141,11,180,15,GROUND).fill(181,10,195,15,GROUND).fill(196,12,226,15,GROUND);
  B.sign(4,'Under the covers it is dark. Your own glow shows the way.').row(9,5,'?M?').coins(13,3,3).enemy('pillowBunny',17).row(22,5,'B?B').enemy('pillowSock',30);
  B.bounce(44,45,2).coins(44,6,2);
  /* the key, in a fold of the quilt at the top of a cocoa chimney */
  B.sign(51,'The gate ahead is locked. Kick up between the cocoa for the key.');
  B.sticky(58,5,58,10).sticky(62,5,62,10).clear(59,11,61,11).clear(59,12,73,14).key(71,12).coins(64,12,5).enemy('pillowSock',67);
  B.coins(59,3,3).locks(80,2,80,10);
  B.row(84,5,'?B?').enemy('pillowBunny',90);
  /* Smudge, and crumbs that crumble under the dip */
  B.sign(86,'Smudge, a bad dream, follows your every step. Keep moving!').enemy('shade',84,2,{until:114});
  B.row(98,3,'KK').row(102,4,'KK').row(106,3,'KK').coins(98,5,2).coins(102,6,2).coins(106,5,2).drop(102,7);
  B.checkpoint(114).row(118,5,'?M?').enemy('pillowSock',124);
  /* a pillow under a hole in the covers: pound it, and up into the fold with the second drop */
  B.bounce(128,129,1).clear(127,10,130,10).clear(127,11,138,13).drop(136,11).coins(131,11,4).coinCol(128,4,4);
  B.enemy('pillowAlarm',146).row(150,5,'B?B').row(154,5,'I');
  /* for Rocko: coins on a row of pins; for Tumble, a tunnel one tile high through a heap of pillows */
  B.spikes(158,160).coins(158,3,3);
  B.fill(165,2,175,5,GROUND).clear(165,2,175,2).coins(166,2,9).enemy('pillowBunny',172,6);
  /* cushions over the dark, with star Wisps turning over them */
  B.bounce(184,184,3).bounce(188,188,4).bounce(192,192,3).enemy('wisp',186,8,{rx:1}).enemy('wisp',190,8.5,{rx:1,phase:1.5});
  B.row(200,5,'?').warp(204,2,'in').enemy('pillowSock',210).warp(214,3,'out',true);
  /* for Pogo: a shelf too high to jump to */
  B.row(219,8,'==').coins(219,9,2);
  B.goal(228).fill(246,2,247,15,GROUND);
  /* the sock drawer: a cocoa chimney up to the third drop */
  B.ground(248,271).fill(248,2,248,15,HARD).fill(271,2,271,15,HARD);
  B.warp(250,2,'in',true).sticky(255,3,255,12).sticky(259,3,259,12).coinCol(257,4,7).drop(257,13).coinBox(261,3,264,5).warp(267,2,'out');
  for(const q of [[6,9],[19,9],[33,9],[44,8],[54,8.5],[66,12.8],[75,8.5],[90,8.5],[103,8.5],[116,8.5],[133,12.6],[145,8.5],[160,8.5],[170,9],[186,7],[190,7],[201,9],[216,9],[232,9],[252,10],[264,10]]) w29Lamp(B,q[0],q[1]);
  return B.L;
}
/* 29-4: Drifting Furniture. Asleep at last, and the bedroom has come loose: a bed adrift with a mattress to spring
   from, satin bumpers strung across the dark, a chair and a table drifting, a wardrobe hanging in the air with the
   second drop on its roof, a ledge circling like the mobile, an armchair over nothing, and a door that opens onto a
   staircase that goes nowhere. Everything floats: jumps go higher and further. */
function w29l4(){
  const B=LevelBuilder(272,'pillow',20);
  B.room(0,245).room(246,271,0,19,true);
  B.ground(0,22).ground(57,82).ground(108,140).ground(186,245);
  B.sign(4,'You are dreaming! Everything floats here: jumps go higher, and further.').row(9,6,'?F?').coins(13,3,3).enemy('pillowSock',17);
  /* a bed adrift: a low footboard, a mattress, a high headboard */
  B.fill(26,4,36,4,HARD).fill(26,5,26,6,HARD).fill(36,5,36,9,HARD).bounce(27,35,5).coins(29,8,5);
  /* satin bumpers across the dark; the first drop over the middle one */
  B.sign(20,'Bumpers bounce you on. Land on top of each!');
  B.bumper(42,9).bumper(47,11).bumper(52,9).drop(47,15).coins(42,13,1).coins(52,13,1);
  B.enemy('pillowBunny',62).row(66,6,'?B?').enemy('pillowAlarm',79);
  /* for Pogo: a shelf too high to jump to, even here */
  B.row(73,11,'==').coins(73,12,2);
  /* a chair and a table drifting, and another chair */
  B.plat(86,4,3,'y',4,1.2).plat(93,6,3,'x',4,1.3).plat(102,5,3,'y',4,1.2,1.5).coins(94,10,3);
  B.checkpoint(112).row(116,6,'?M?').enemy('pillowSock',121);
  /* the wardrobe in the air: two bumpers up to its roof and the second drop */
  B.fill(130,8,135,12,HARD).bumper(124,6).bumper(127,9).drop(133,14).coins(131,13,2);
  /* a ledge that circles like the mobile, bumpers, an armchair over nothing, and more bumpers */
  B.plat(146,8,3,'c',3,1.0).bumper(155,7).bumper(160,9).enemy('puff',163,14,{rx:2});
  B.fill(165,6,169,6,HARD).fill(165,7,165,7,HARD).fill(170,6,170,10,HARD).coins(166,8,3).bumper(175,8).bumper(180,6).row(167,13,'I');
  B.row(190,6,'?B?').enemy('pillowBunny',195);
  /* a door standing on its own: it opens onto somewhere else */
  B.sign(199,'A door to nowhere? Press {down} in front of it and see.').door(203,2,'odd');
  /* for Rocko: coins on a row of pins */
  B.spikes(208,210).coins(208,3,3).enemy('pillowAlarm',215);
  B.goal(224).fill(244,2,245,19,GROUND);
  /* the other side of the door: a staircase to nowhere, and the third drop at the top of it */
  B.ground(246,271).fill(246,2,246,19,HARD).fill(271,2,271,19,HARD);
  B.door(249,2,'odd').row(253,5,'HH').row(256,8,'HH').row(259,11,'HH').row(262,14,'HH').drop(265,17).coins(253,6,2).coins(256,9,2).coins(259,12,2).coinBox(264,3,268,5);
  return B.L;
}
/* 29-5: Back to Morning. The dream's last stretch, still floating, at dawn. First the long fall, from the top of the
   dream down a shaft past quilt ledges and star Wisps to the very bottom; then the climb back up: a door that comes out
   on a cliff top, a pillow to spring up the next cliff, a door to a ledge hung in the sky for the second drop, a long
   knotted sheet across the dark, dream bubbles up a wall, and cushions over nothing to the flag in the sunrise. */
function w29l5(){
  const B=LevelBuilder(230,'pillow',48);
  /* the top of the dream, where the level starts, and the shaft down */
  B.fill(0,0,20,37,GROUND).start(3,38).ground(21,60).fill(35,8,36,47,HARD);
  B.sign(6,'Morning is a long way up. But first, the long way down!',38).row(9,41,'?M?').coins(14,39,3);
  B.row(23,30,'====').coins(23,31,4).row(29,20,'=====').drop(31,23).row(22,11,'===').coins(22,12,3);
  B.enemy('wisp',27,25,{rx:1.4}).enemy('wisp',31,14,{rx:1.4,phase:2}).coinCol(33,26,6);
  /* the bottom of the dream; a door that goes somewhere it should not */
  B.row(40,5,'?B?').enemy('pillowBunny',46);
  B.sign(50,'Doors in a dream open onto odd places. Press {down} in front of one.').door(57,2,'d1');
  /* the first cliff: through the door to its top. For Blorp, a wall to scramble up instead. */
  B.fill(61,0,84,13,GROUND).door(63,14,'d1').enemy('pillowSock',70,14).row(72,18,'B?B');
  /* a pillow in the cliff top to spring up to the next */
  B.bounce(80,82,13).coinCol(84,17,4);
  B.fill(90,0,118,21,GROUND).checkpoint(93,22).row(97,26,'?M?').enemy('pillowAlarm',106,22);
  /* a door to a ledge hung in the sky, with the second drop on it */
  B.door(113,22,'d2').fill(97,36,105,36,HARD).door(103,37,'d2').drop(99,38).coins(98,37,4);
  /* a long knotted sheet across the dark; for Pip, coins far out over it */
  B.vine(123,32,8,0.9,1.5).coins(120,31,8);
  B.fill(129,0,150,23,GROUND).enemy('pillowBunny',137,24).row(142,28,'?L?');
  /* for Pogo: a shelf too high to jump to, even here */
  B.row(131,32,'==').coins(131,33,2);
  /* dream bubbles up the wall */
  B.bubbles(147,24,12).coinCol(146,30,4);
  B.fill(151,0,170,33,GROUND).enemy('pillowSock',158,34).enemy('pillowAlarm',165,34);
  /* for Rocko: coins on a row of pins */
  B.spikes(154,155,34).coins(154,35,2);
  /* cushions over nothing to the morning; the third drop high over the middle one */
  B.bounce(174,175,33).bounce(180,181,35).bounce(186,187,33).drop(180,44).coins(174,37,2).coins(186,37,2);
  B.fill(191,0,229,37,GROUND).goal(198,38);
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the pillow fort: a tower of cushions under a blanket roof, a flag on top, and a night-light in its window */
function w29mpFort(){ const P=['#ff9ec0','#b8a4f4','#94cff4','#ffd98a','#ffb8d8','#9be0c8','#ffffff'], b=[];
  for(let i=0;i<7;i++){ const s=20-i*1.8, y=i*4.2, c=P[i]; b.push([-s/2,y,-s/2,s,4,s,c],[-s/2-0.5,y+1.4,-s/2-0.5,s+1,1.2,s+1,shade(c,0.9)],[-s/2+1,y+4,-s/2+1,s-2,0.3,s-2,shade(c,1.06)],[-0.6,y+1.6,s/2+0.5,1.2,1.2,0.3,shade(c,0.75)]); }
  const t=29.4;
  b.push([-8,t,-8,16,1,16,'#8a76c4'],[-6.5,t+1,-6.5,13,1.2,13,'#9a86d4'],[-5,t+2.2,-5,10,1.2,10,'#8a76c4'],[-3.4,t+3.4,-3.4,6.8,1.2,6.8,'#9a86d4'],[-1.8,t+4.6,-1.8,3.6,1.2,3.6,'#8a76c4'],
    [-8.4,t-1.6,7.6,1,2.6,0.8,'#fff4fa'],[7.4,t-1.6,7.6,1,2.6,0.8,'#fff4fa'],[-0.5,t-1.4,7.8,1,2.2,0.8,'#fff4fa'],
    [-0.3,t+5.8,-0.3,0.6,9,0.6,w29Wood[1]],[0.3,t+11.4,-0.2,6,3.6,0.4,'#ff5f8f'],[1.6,t+12.3,0.2,1.6,1.6,0.2,'#ffd23e'],
    [-2.6,0,9.9,5.2,5.6,0.3,'#3a2a55'],[-3.2,5.6,9.9,6.4,0.8,0.5,'#c99a6a'],[-2.4,17,6.5,4.8,3.6,0.2,'#3a2a55']);
  for(const s of [-1,1]) b.push([s*12-1.5,0,4,3,6,3,'#c8e6ff'],[s*12-1.2,6,4.3,2.4,0.4,2.4,'#e0f2ff'],[s*13-1.5,0,-6,3,4,3,'#ffd6e4']);
  return b; }
function w29mpFortGlow(){ return [[-1.6,17.4,6.75,3.2,2.8,0.15,'#ffe9a0'],[-0.6,16.8,6.8,1.2,4,0.15,'#fff6c8'],[-2,0.4,10.25,4,4.6,0.1,'#ffd27a']]; }
defWorld({n:29,name:'Pillow Fort Peaks',theme:'pillow',levels:[w29l1,w29l2,w29l3,w29l4,w29l5],
  map:{
    /* soft hills of patchwork quilt */
    ground:(h,p)=>[p<0.18?['#ff9ec0','#f592b6']:p<0.32?['#b8a4f4','#ad98ea']:p<0.42?['#94cff4','#88c4ea']:p<0.5?['#ffd98a','#f6cf7e']:['#f7b6cf','#efaac6'],['#8a76c4','#7f6ab8']],
    pond:['#d8a878','#a8744e','#7a4f32'],
    scatter(M,c){ const r=c.r, P=['#ff9ec0','#ffd98a','#b8a4f4','#94cff4','#ffffff'];
      if(r<0.1) M.put(M.land,w29dPillow(pick(c.R,P)),c.x,c.y,c.z,0.75);
      else if(r<0.14&&c.clear(2)) M.put(M.land,w29dPost(),c.x,c.y,c.z,0.55);
      else if(r<0.19){ M.put(M.land,w29dLightStand(),c.x,c.y,c.z,0.8); M.put(M.glow,w29dGlowStar(pick(c.R,['#fff0a0','#ffd0e8','#c8f0ff'])),c.x,c.y,c.z,0.8); if(c.r2<0.4) M.lamp(c.x,c.y+0.4,c.z+0.2,0xfff0b0,0.9,4); }
      else if(r<0.25) M.put(M.land,w29dBlanket(pick(c.R,P),pick(c.R,P)),c.x,c.y,c.z,0.7);
      else if(r<0.29) M.put(M.land,w29dBooks(c.R),c.x,c.y,c.z,0.7);
      else if(r<0.32) M.put(M.land,w29dSlippers(pick(c.R,['#ff8fb0','#8ab4ff','#c9a0ff'])),c.x,c.y,c.z,0.8);
      else if(r<0.44) M.put(M.flora,w29dTassel(pick(c.R,P)),c.x,c.y,c.z,0.9,1);
      if(r>0.9) M.mote({kind:2,x:c.x,y:c.y+0.5+c.r2*0.7,z:c.z,col:pick(c.R,['#fff3a0','#ffffff','#ffd0ec']),size:0.05,span:0.6,rate:0.4+c.r2*0.4}); },
    landmark(M,x,y,z){ M.put(M.land,w29mpFort(),x,y,z,1.1); M.put(M.glow,w29mpFortGlow(),x,y,z,1.1); M.lamp(x,y+2.2,z+0.9,0xffd890,1.5,7); M.lamp(x,y+0.6,z+1.4,0xffc070,1.1,5); }
  }});
