/* ================= World 34: The Glitch Grid ================= */
/* Inside a computer: a dark grid floor ruled in glowing lines, circuit traces running off to chips that stand like city
   blocks, data streaming by as little lit squares, windows and dialog boxes floating in the dark, a cursor arrow
   drifting, and everything a bit pixelated and prone to tear. Its own subjects are memory that flickers on a beat
   (the red and blue blocks), ports (doors that jump across the level), firewalls (lasers on timed buttons: a button
   opens the red and lays the blue), data buses (belts and boost pads), packets (launch pods), capacitors (bumpers),
   download bars to ride, corrupted blocks for the storm bolt, and copy-paste: Copycats and the Smudge. From the clean
   boot-up grid in 34-1, through the desktop, the network and a corrupted sector, to the white-gold kernel in 34-5,
   where Captain Crash waits. Its own creatures are the Bug, the Pop-up, the Cursor and Spam. */

/* ---------- the tune ---------- */
/* @song */
/* E minor at a chiptune clip: a square lead that skips like a scratched disc (the same note four times over, then on),
   a fast square arpeggio under it, a sawtooth bass pumping eighths, glassy sine blips answering the lead from the right,
   and a kit with a stuttering roll at the end of every fourth bar. The middle goes up through C, D and B minor and
   B7 brings it home. */
SONGS.glitch=(()=>{
  const A='E5 . B4 E5 G5 - F#5 E5  D5 - E5 . C5 . G4 .  B4 B4 B4 B4 D5 - G5 -  F#5 - E5 D5 A4 - - .  '+
          'E5 . B4 E5 G5 - B5 A5  G5 - E5 . C6 - B5 G5  A5 A5 A5 . E5 . C5 .  D#5 - F#5 - B4 - - .  ';
  const Bm='C5 . E5 G5 C6 . G5 E5  D5 . F#5 A5 D6 - C6 A5  B5 - F#5 . D5 . B4 .  E5 E5 E5 E5 E5 . G5 .  '+
          'A5 . C6 . E6 - D6 C6  D6 - A5 . F#5 . D5 .  G5 . B5 . D6 - B5 G5  F#5 - D#5 - B4 - . .  ';
  const lead=A+Bm+A+Bm;
  const chA='Em C G D Em C Am B', chB='C D Bm Em Am D G B7';
  const ch=[chA,chB,chA,chB].join(' ');
  /* blips: an answer two octaves up in the gaps, only the second time round */
  const rest=n=>Array(n).fill('.').join(' ')+' ';
  const blip=rest(128)+musArp([chA,chB].join(' '),8,'. . . 8^ . . 5^ .','E5');
  const bar='k . h k s . h . ', bar2='k . h . s h k h ', roll='k k s k s s s s ';
  const four=b=>bar+bar2+bar+(b?roll:'k . h k s . s h ');
  let dr=''; for(let i=0;i<8;i++) dr+=four(i%2);
  return song({key:'E minor',bpm:140,spb:2,bpb:4,ec:0.5,fb:0.28},
    [{w:'square',v:0.05,det:6,g:0.8,e:1,r:0.15,pan:-0.1},lead],
    [{w:'square',v:0.018,g:0.45,lp:[6,1.5],pan:0.3},musArp(ch,8,'1 5 8 3^ 8 5 3 5','E4')],
    [{w:'sine',v:0.05,h:4,g:0.3,e:1,pan:0.45,r:0.2},blip],
    [{w:'sawtooth',v:0.06,g:0.55,lp:[6,1.4]},musArp(ch,8,'1 1 8 1 1 8 5 1','E2')],
    [{dr:1,v:0.9},dr]);
})();
/* @endsong */

/* ---------- colours ---------- */
const w34Neon=['#2ff6ff','#3dff7a','#ff3dd6','#ffe14d'];
const w34Chip='#141a28', w34ChipL='#232c42', w34Pin='#b8c4d8', w34Ink='#05070d';

/* ---------- props (eighths of a tile) ---------- */
/* a capacitor standing on its two legs: a can with a stripe and a scored top */
function w34dCap(c){ const d=shade(c,0.75); return [[-1.6,0,-0.3,0.5,2,0.5,w34Pin],[1.1,0,-0.3,0.5,2,0.5,w34Pin],[-2.2,2,-2.2,4.4,6,4.4,c],[-2.25,2.6,-2.25,4.5,0.5,4.5,d],[0.6,2.4,2.2,1.1,5.4,0.12,'#e8eef8'],
  [-2.1,8,-2.1,4.2,0.4,4.2,'#c8d0e0'],[-0.2,8.4,-1.6,0.4,0.12,3.2,'#7a8498'],[-1.6,8.4,-0.2,3.2,0.12,0.4,'#7a8498']]; }
/* a resistor lying on its bent legs, banded */
function w34dRes(R){ const b=[[-5,0,-0.25,0.5,2.2,0.5,w34Pin],[4.5,0,-0.25,0.5,2.2,0.5,w34Pin],[-5,2,-0.25,2.2,0.5,0.5,w34Pin],[2.8,2,-0.25,2.2,0.5,0.5,w34Pin],[-3,1.2,-1.1,6,2,2.2,'#d8c89a'],[-3.2,1.5,-1.2,0.5,1.4,2.4,'#d8c89a'],[2.7,1.5,-1.2,0.5,1.4,2.4,'#d8c89a']];
  for(let i=0;i<4;i++) b.push([-2.2+i*1.2,1.15,-1.15,0.6,2.1,2.3,pick(R,['#e8403a','#3a2a1a','#ff8a1f','#3a6ab8','#ffd24a','#5aa03a'])]); return b; }
/* an LED on two legs; its dome is a separate, glowing piece */
function w34dLed(){ return [[-1,0,-0.25,0.4,4,0.4,w34Pin],[0.6,0,-0.25,0.4,3.4,0.4,w34Pin],[-1.6,4,-1.6,3.2,0.5,3.2,'#c8d0e0']]; }
function w34dLedDome(c){ return [[-1.3,4.5,-1.3,2.6,2.4,2.6,c],[-0.8,6.9,-0.8,1.6,0.8,1.6,c]]; }
/* a little chip with legs along both sides and a dot by pin one */
function w34dChip(w){ w=w||8; const b=[[-w/2,0.8,-2.4,w,1.6,4.8,w34Chip],[-w/2,2.4,-2.4,w,0.15,4.8,w34ChipL],[-w/2+0.6,2.45,1.2,0.8,0.12,0.8,'#7a8498']];
  for(let x=-w/2+0.5;x<w/2-0.4;x+=1.4) b.push([x,0,2.4,0.6,1.4,0.9,w34Pin],[x,0,-3.3,0.6,1.4,0.9,w34Pin]); return b; }
/* a column of lit cubes, data piled up; the cubes are glowing pieces */
function w34dStack(R){ const b=[], c=pick(R,w34Neon), n=2+((R()*4)|0); for(let i=0;i<n;i++){ const s=2.6-i*0.3, o=(R()-0.5)*0.8; b.push([-s/2+o,i*2.7,-s/2,s,2.5,s,i%2?c:shade(c,0.7)]); } return b; }
/* a folder icon standing on its edge */
function w34dFolder(){ return [[-4,0,-0.6,8,5.6,1.2,'#f0c040'],[-4,5.6,-0.6,3.4,0.8,1.2,'#f0c040'],[-3.6,0.4,0.6,7.2,4,0.15,'#ffd870'],[-4,0,-0.8,8,0.4,1.6,'#c89a20']]; }

/* ---------- the far view (tiles) ---------- */
/* a chip like a city block: a slab with legs along its front and back, a label, and a lit dot; sometimes others
   stacked on it like storeys, with lit windows */
function w34Block(S,x,y,z,w,d,h,R,lit){ const far=S.far, gf=S.glowFar;
  far.push([x-w/2,y,z-d/2,w,h,d,w34Chip],[x-w/2,y+h,z-d/2,w,0.06,d,w34ChipL]);
  for(let i=-w/2+0.3;i<w/2-0.2;i+=0.6) far.push([i+x,y,z+d/2,0.25,Math.min(0.5,h*0.4),0.3,w34Pin],[i+x,y,z-d/2-0.3,0.25,Math.min(0.5,h*0.4),0.3,w34Pin]);
  far.push([x-w/2+0.3,y+h+0.06,z-d/2+0.3,Math.min(2,w*0.4),0.02,0.3,'#5a6478']);
  gf.push([x+w/2-0.6,y+h+0.06,z+d/2-0.6,0.3,0.05,0.3,pick(R,w34Neon)]);
  if(lit) for(let k=0.4;k<h-0.3;k+=0.7) for(let j=-w/2+0.4;j<w/2-0.3;j+=0.8) if(R()<0.35) gf.push([x+j,y+k,z+d/2+0.01,0.35,0.3,0.03,pick(R,lit)]); }
/* a trace on the floor: out from x0 at depth z0, along, and in to the lane, with a pad at each end */
function w34Trace(S,x0,z0,x1,z1,c){ const g=S.glowFar, y=1.765;
  g.push([Math.min(x0,x1),y,z0-0.05,Math.abs(x1-x0)+0.1,0.02,0.1,c],[x1-0.05,y,Math.min(z0,z1),0.1,0.02,Math.abs(z1-z0),c],[x0-0.2,y,z0-0.2,0.4,0.025,0.4,c],[x1-0.2,y,z1-0.2,0.4,0.025,0.4,c]); }
/* a window floating in the dark: a frame, a title bar with three buttons, and something in it */
function w34Window(x,y,z,w,h,bar,body,R){ const b=[[x-w/2,y,z,w,h,0.25,'#c8d0e0'],[x-w/2+0.15,y+0.15,z+0.25,w-0.3,h-0.75,0.03,body],[x-w/2+0.15,y+h-0.55,z+0.25,w-0.3,0.42,0.04,bar],
    [x+w/2-0.55,y+h-0.5,z+0.3,0.32,0.32,0.03,'#ff4a4a'],[x+w/2-0.95,y+h-0.5,z+0.3,0.32,0.32,0.03,'#e8eef8'],[x+w/2-1.35,y+h-0.5,z+0.3,0.32,0.32,0.03,'#e8eef8']];
  const k=(R()*3)|0;
  if(k===0) for(let i=0;i<Math.min(5,h-1);i++) b.push([x-w/2+0.5,y+h-1.2-i*0.5,z+0.29,(w-1)*(0.4+R()*0.6),0.18,0.02,shade(body,1.8)]);
  else if(k===1){ b.push([x-0.5,y+h/2-0.5,z+0.29,1,0.9,0.02,'#ffd24a'],[x-0.1,y+h/2-0.3,z+0.3,0.2,0.5,0.02,INK]); }
  else { const bw=w-1.2; b.push([x-bw/2,y+h/2-0.3,z+0.29,bw,0.4,0.02,'#2a3448'],[x-bw/2,y+h/2-0.3,z+0.3,bw*(0.2+R()*0.7),0.4,0.02,'#3dff7a']); }
  return b; }
/* the cursor arrow, drifting high over everything */
function w34fArrow(){ const b=[], rows=[1,2,3,4,5,6,7,8,5,2,2,1]; for(let i=0;i<rows.length;i++) b.push([0,-i*0.25,0,rows[i]*0.25,0.25,0.1,'#ffffff'],[-0.08,-i*0.25,-0.02,0.08,0.25,0.12,INK],[rows[i]*0.25,-i*0.25,-0.02,0.08,0.25,0.12,INK]);
  b.push([1.25,-2.25,0,0.5,0.5,0.1,'#ffffff']); return b; }
/* a train of lit squares running along a trace */
function w34fPacket(c,n){ const b=[]; for(let i=0;i<n;i++) b.push([-i*0.6,0,-0.12,0.35,0.35,0.24,i===0?'#ffffff':c]); return b; }
/* a tear: a band of the picture slipped sideways, in two colours */
function w34fTear(c1,c2){ return [[0,0,0,9,0.35,0.05,c1],[2.5,0.35,0,6,0.18,0.05,c2],[-1.5,-0.25,0,4,0.25,0.05,'#ffffff']]; }
/* the kernel's core: a great white-gold ball in rings of light */
function w34Core(S,x,y,z,r){ const g=S.glowFar, n=8;
  for(let k=0;k<n;k++){ const a=(k+0.5)/n*Math.PI-Math.PI/2, rr=r*Math.cos(a), hh=r*2/n; g.push([x-rr,y+r*Math.sin(a)-hh/2,z-rr,2*rr,hh+0.02,2*rr,k%2?'#fff4c8':'#ffe07a']); }
  for(const q of [[1.5,0.12],[2.1,0.08]]){ const R0=r*q[0]; for(let i=0;i<24;i++){ const a=i/24*Math.PI*2; g.push([x+Math.cos(a)*R0-0.3,y+Math.sin(a)*R0*0.35-0.05,z+Math.sin(a)*R0*0.3,0.6,q[1]*2,0.2,i%3?'#ffd24a':'#ffffff']); } } }

/* ---------- blocks ---------- */
/* one-way ledges are bus bars: a dark rail with lit lanes */
SEMI_LOOKS.glitchBus=function(g,part){
  PX(g,'#1a2438',0,0,16,16); PX(g,'#3a4a6a',0,0,16,1); PX(g,'#0a0e18',0,7,16,1);
  if(part===0){ for(let x=0;x<16;x+=4) PX(g,'#2ff6ff',x+1,2,1,12); PX(g,'#0a0e18',0,15,16,1); return; }
  PX(g,'#2ff6ff',0,3,16,1); PX(g,'#3dff7a',0,5,16,1); for(let x=2;x<16;x+=5) PX(g,'#ffe14d',x,3);
  if(part===2){ PX(g,INK,6,2,1,2); PX(g,INK,9,2,1,2); } };
SEMI_UNDER.glitchBus='#0a0e18';
/* bouncy blocks are capacitors seen from above: a can with a scored top, a stripe down the side */
BOUNCE_LOOKS.glitchCap=function(g,part,c){
  if(part===0){ PX(g,c[0],0,0,16,16); PX(g,c[1],0,0,16,1); PX(g,c[2],0,15,16,1); PX(g,'#c8d0e0',2,2,12,12); PX(g,'#7a8498',7,2,2,12); PX(g,'#7a8498',2,7,12,2); return; }
  PX(g,c[0],0,0,16,16); PX(g,'#c8d0e0',0,0,16,2); PX(g,c[2],0,2,16,1); PX(g,c[1],10,3,3,13); PX(g,c[2],0,14,16,2); PX(g,'#e8eef8',11,6,1,5); };

/* ---------- the world's own creatures ---------- */
/* The Bug, a beetle made of pixels, takes the place of the Skitter: it runs round whatever it is put on. */
function w34mBug(){ const c='#3dff7a', d='#1a8a3a', k='#0a2a12', b=[[-3,0.8,-2.6,6,2.4,5.2,c],[-2.4,3.2,-2,4.8,1,4,d],[-0.2,0.8,-2.65,0.4,3.4,5.3,k],
    [-1.8,1.6,2.6,1,1,0.3,k],[0.8,2.2,2.6,1,1,0.3,k],[-2.6,2.6,2.6,1,1,0.3,'#9affc0'],[1.8,1.2,2.6,1,0.8,0.3,'#9affc0'],
    [1.6,1.2,2.62,1.2,1.2,0.4,'#ff3b3b'],[1.9,1.5,3,0.6,0.6,0.15,'#ffffff'],[-2.8,1.2,2.62,1.2,1.2,0.4,'#ff3b3b'],[-2.5,1.5,3,0.6,0.6,0.15,'#ffffff'],
    [-1.6,3.6,2,0.6,1.6,0.6,k],[1,3.6,2,0.6,1.6,0.6,k]];
  for(const z of [-2,0,1.8]) b.push([-4,0,z,1,1,0.8,k],[3,0,z,1,1,0.8,k],[-4,1,z,1,0.6,0.8,d],[3,1,z,1,0.6,0.8,d]); return b; }
/* Spam, an envelope with a red stamp and a grin, takes the place of the Gloop: stomped, it is two more. */
function w34mSpam(){ const c='#f4f0e0', d='#c8c0a8', b=[[-3.6,0,-2.6,7.2,5.2,5.2,c],[-3.65,0,-2.65,7.3,0.5,5.3,d],[-3,4.6,2.6,6,0.4,0.2,d],[-2.2,3.8,2.6,4.4,0.5,0.2,d],[-1.2,3,2.65,2.4,0.5,0.2,d],
    [1.4,1,2.62,1.6,1.6,0.2,'#e8403a'],[1.8,1.4,2.8,0.8,0.8,0.1,'#ffe14d'],...eye(-2.6,1.4,2.6,1.4,1.4,0.7,0.8,0.4,0.2),...eye(-0.6,1.4,2.6,1.4,1.4,0.7,0.8,0.3,0.2),[-2,0.6,2.65,2.4,0.4,0.15,INK]];
  return b; }
/* the Copycat is a copied sprite, all in green */
function w34mClone(){ return recolor(mCopycat(),{'#5fb0ff':'#3dff7a','#2f7fe0':'#1a9a4a','#d9efff':'#c8ffd8'}); }

/* The Pop-up: a dialog box, minimised to a little tab on the floor. When the hero comes near it springs open in his
   way, as tall as he is, and stays open until it is stomped shut. Its sides are best left alone. */
function w34mPopup(){ const f='#c8d0e0', bd='#e8eef8', bar='#2a5aff', b=[[-5.5,0,-0.9,11,9,1.8,f],[-5,0.5,0.9,10,6.4,0.1,bd],[-5,7,0.9,10,1.6,0.12,bar],[2.8,7.2,1,1.8,1.2,0.15,'#ff4a4a'],[3.4,7.6,1.15,0.6,0.4,0.05,'#ffffff'],
    [-4.2,2.4,1,2.6,2.6,0.12,'#ffd24a'],[-3.2,3.2,1.12,0.6,1.4,0.05,INK],[-3.2,2.7,1.12,0.6,0.4,0.05,INK],...eye(-0.6,3.4,1,1.6,1.6,0.8,1,0.5,0.2),...eye(1.6,3.4,1,1.6,1.6,0.8,1,0.4,0.2),
    [-0.4,0.9,1,2.2,1,0.15,'#9aa4b8'],[2.4,0.9,1,2.2,1,0.15,'#9aa4b8'],[-0.1,1.2,1.15,1.6,0.4,0.05,'#ffffff'],[2.7,1.2,1.15,1.6,0.4,0.05,'#ffffff'],[-5.6,8.6,-1,11.2,0.4,2,'#9aa4b8']];
  return b; }
function w34mTab(){ return [[-3.2,0,-0.8,6.4,1.1,1.6,'#2a3a5a'],[-2.8,0.25,0.8,1,0.6,0.1,'#2a5aff'],[-1.5,0.4,0.8,3.8,0.3,0.1,'#c8d0e0']]; }
defEnemy('glitchPopup',{w:1.3,h:1.1,stomp:true,solo:true,
  init(e){ e.st=0; e.ext=0; e.vx=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.tab=vmesh('w34Tab',w34mTab); u.win=vmesh('w34Popup',w34mPopup); u.win.visible=false; g.add(u.tab,u.win); return g; },
  box:e=>e.ext<1?null:[e.y,e.h],
  tick(e,dt){ const p=player; e.vx=0; walk(e,dt);
    if(e.st===0){ const d=Math.abs(p.x-e.x); if(!p.dead&&d<7.5&&d>2.2&&Math.abs(p.y-e.y)<3.5&&onScreen(e)){ e.st=1; soundAt(e.x); sfx.bleep(); } }
    else if(e.st===1){ e.ext=Math.min(1,e.ext+dt*3.3); if(e.ext>=1){ e.st=2; soundAt(e.x); sfx.pop(); } } },
  onKill(e){ burst(e.x,e.y+0.6,'#2a5aff',8,4,0.12,0.4,true); },
  anim(e,m,dt,time){ const u=m.userData; u.win.visible=e.ext>0.02; u.tab.visible=e.ext<0.5;
    u.win.scale.set(0.3+0.7*e.ext,Math.max(0.05,e.ext),1); if(e.st===0) u.tab.position.y=(Math.sin(time*6+e.x)>0.7?0.06:0);
    m.rotation.y=(player.x>e.x?1:-1)*0.25; }});

/* The Cursor: an arrow pointer that drifts after the hero at its height, dragging a block. When it is right over him
   it clicks (the block blinks), lets the block fall, and drags up another. Stomp the arrow. */
function w34mCursor(){ const b=[], rows=[1,2,3,4,5,6,7,5,2,2]; for(let i=0;i<rows.length;i++){ b.push([-0.5,8-i,-0.6,rows[i],1,1.2,'#ffffff'],[-1.1,8-i,-0.7,0.6,1,1.4,INK],[rows[i]-0.5,8-i,-0.7,0.6,1,1.4,INK]); }
  b.push([2,-1,-0.6,1.2,1,1.2,'#ffffff'],...eye(0.1,4.6,0.6,1.2,1.4,0.6,0.8,0.4,0.2),...eye(1.6,3.6,0.6,1.2,1.4,0.6,0.8,0.3,0.2)); return b; }
function w34mDrag(){ return [[-3.6,-3.6,-3.6,7.2,7.2,7.2,'#2a3570'],[-3.7,2.6,-3.7,7.4,1,7.4,'#4a5aa8'],[-3.7,-3.7,3.65,7.4,0.4,0.1,'#2ff6ff'],[-3.7,3.3,3.65,7.4,0.4,0.1,'#2ff6ff'],[-3.7,-3.7,3.65,0.4,7.4,0.1,'#2ff6ff'],[3.3,-3.7,3.65,0.4,7.4,0.1,'#2ff6ff'],[-1.2,-1.2,3.7,2.4,2.4,0.1,'#ffe14d']]; }
defEnemy('glitchCursor',{w:0.8,h:1,stomp:true,fly:true,
  init(e,d){ e.ox=d.x; e.oy=d.y; e.rx=d.rx===undefined?5:d.rx; e.has=true; e.load=0; e.click=0; },
  mesh(){ const g=new T.Group(), u=g.userData; u.arrow=vmesh('w34Cursor',w34mCursor); u.blk=vmesh('w34Drag',w34mDrag); u.blk.position.set(0.15,-0.55,0); g.add(u.arrow,u.blk); return g; },
  box:e=>[e.y-(e.has?0.5:0),e.has?1.5:1],
  tick(e,dt){ const p=player, tx=clamp(p.x,e.ox-e.rx,e.ox+e.rx); e.y=e.oy+Math.sin(e.t*2)*0.12;
    if(e.click>0){ e.click-=dt; if(e.click<=0){ e.has=false; e.load=2.4; throwAt(e.x+0.15,e.y-0.6,0,0,w34mDrag,'w34Drag',{g:30,r:0.45,col:'#2ff6ff'}); soundAt(e.x); sfx.clonk(); } return; }
    e.x+=clamp(tx-e.x,-1,1)*2.4*dt;
    if(!e.has){ e.load-=dt; if(e.load<=0){ e.has=true; soundAt(e.x); sfx.pop(); } return; }
    if(!p.dead&&Math.abs(p.x-e.x)<0.45&&p.y<e.y-1.2&&p.y>e.y-9&&onScreen(e)){ e.click=0.55; soundAt(e.x); sfx.bleep(); } },
  anim(e,m,dt,time){ const u=m.userData; u.blk.visible=e.has&&!(e.click>0&&((time*16|0)%2)); u.blk.scale.setScalar(e.has&&e.load>-0.3?1:1);
    u.arrow.rotation.z=e.click>0?-0.25:Math.sin(time*2+e.ox)*0.08; }});

/* ---------- Captain Crash, the world's boss ---------- */
/* A computer virus with a pirate's swagger: a jagged heap of slipped slices in magenta, black and red, one great red
   error eye, and a tricorn hat folded out of error boxes with a warning sign for a skull. */
function w34bSlice(i){ const m='#d02aa8', k='#1a0a1e', r='#ff2a4a', b=[];
  if(i===0) b.push([-6,0,-3.5,5,2,7,k],[1,0,-3.5,5,2,7,k],[-5,2,-4,10,4,8,m],[-5.4,3,-4.2,2,2,8.4,r],[3.4,4,-4.2,2,1,8.4,'#ffffff']);
  else if(i===1) b.push([-6,0,-4.5,12,5,9,k],[-5,0.6,4.5,10,3.8,0.3,m],[-8,1,-2,2.4,3,4,m],[5.6,1.6,-2,2.4,3,4,m],[-9.4,0,-1.4,1.8,1.6,2.8,k],[7.6,0.4,-1.4,1.8,1.6,2.8,k],[-3,1.4,4.8,6,0.6,0.2,r],[-1,2.4,4.8,1,0.6,0.2,r],[1.5,3,4.8,2,0.5,0.2,'#ffffff']);
  else b.push([-5,0,-4,10,5,8,m],[-5.2,4,-4.2,10.4,1,8.4,k],[-3.2,1,4,4,3,0.5,'#ffffff'],[-2.4,1.6,4.5,2.2,1.8,0.3,r],[-1.8,2.1,4.8,0.9,0.8,0.2,'#ffffff'],[1.6,2.2,4,2.6,0.8,0.5,k],[2,1.4,4,1.8,0.6,0.3,k]);
  return b; }
function w34bHat(){ const k='#14101e', g='#c8d0e0', b=[[-8,0,-4.5,16,1.4,9,k],[-9,0.8,-1.5,3,2,3,k],[6,0.8,-1.5,3,2,3,k],[-6,1.4,-3.5,12,4,7,k],[-6.2,1.4,3.4,12.4,0.8,0.3,'#ffd24a'],
    [-2,2.6,3.6,4,3.4,0.2,g],[-1.6,5.2,3.7,3.2,0.6,0.15,'#ff4a4a'],[-0.4,3,3.8,0.8,1.4,0.15,INK],[-0.4,2.8,3.8,0.8,0.3,0.15,INK],
    [-5.6,5.4,-3.2,3.4,2.4,2,g],[-5.6,7.2,-3.2,3.4,0.6,2.1,'#2a5aff'],[2.6,5.4,-3,3.2,2,2,g],[2.6,6.8,-3,3.2,0.6,2.1,'#ff4a4a']];
  return b; }
function w34bGlow(){ return [[-2.4,1.6,4.6,2,1.6,0.2,'#ff3b3b'],[-2,2,4.8,0.8,0.8,0.1,'#ffffff']]; }
function w34mError(){ return [[-3,-2.5,-1,6,5,2,'#c8d0e0'],[-3,1.4,-1.05,6,1.2,2.1,'#ff2a4a'],[1.4,1.6,1.05,1,0.8,0.1,'#ffffff'],[-2.4,-1.8,1,4.8,3,0.1,'#e8eef8'],[-0.3,-1.2,1.1,0.6,1.6,0.1,'#ff2a4a'],[-0.3,-1.6,1.1,0.6,0.3,0.1,'#ff2a4a']]; }
/* where an error box will land: a dark square ringed in red; and a stretch of floor gone to static */
function w34mMark(){ return [[-4,0,-4,8,0.2,8,'#200010'],[-4.4,0.1,-4.4,8.8,0.15,0.6,'#ff2a4a'],[-4.4,0.1,3.8,8.8,0.15,0.6,'#ff2a4a'],[-4.4,0.1,-4.4,0.6,0.15,8.8,'#ff2a4a'],[3.8,0.1,-4.4,0.6,0.15,8.8,'#ff2a4a']]; }
function w34mStatic(){ const b=[], R=rng(34); for(let x=-12;x<12;x+=1.5) for(let y=0;y<9;y+=1.5) if(R()<0.75) b.push([x,y,-5+R()*2,1.5,1.5,6+R()*2,pick(R,['#ffffff','#8a94ab','#ff3dd6','#2ff6ff','#3a3a4a'])]); return b; }
function w34mWheel(){ const b=[]; for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; b.push([Math.cos(a)*3-0.7,Math.sin(a)*3-0.7,-0.3,1.4,1.4,0.6,i<3?'#2ff6ff':shade('#2ff6ff',0.3+i*0.08)]); } return b; }
const W34_CRASH=1.25;
/* He drifts after the hero. Then, round after round: he throws up his arms and two or three stretches of the floor
   flicker and turn to static for a moment (step off them); he raises his hat and error boxes rain down, each where a
   red square shows first; then he crackles, crouches, and tears across the arena as a low streak of pixels (jump him).
   At the far wall he stops responding: he hangs there, grey, with a wheel turning over his hat, for a good two and a
   half seconds: stomp him then. Once he is down to his last two stomps he tears across and back. */
defBoss('crash','Captain Crash','Captain Crash shows a blue screen, reboots as a harmless screensaver, and drifts off to sulk in the recycle bin.',{
  init(e,d){ bossInit(e,d); e.w=1.9; e.h=2.5; e.st='idle'; e.stT=1.6; e.dir=-1; e.spiky=true; e.zOn=0; e.za=-99; e.zb=-99; e.zc=-99;
    e.s0=-99; e.s1=-99; e.s2=-99; e.s3=-99; e.thT=0; e.thrown=0; e.left=0; },
  mesh(){ const g=new T.Group(), q=new T.Group(), u=g.userData; u.sl=[];
    for(let i=0;i<3;i++){ const s=vmesh('w34Crash'+i,()=>w34bSlice(i)); s.position.y=[0,6,11][i]*S8; q.add(s); u.sl.push(s); }
    u.hat=vmesh('w34CrashHat',w34bHat); u.hat.position.y=16*S8; u.eye=vmesh('w34CrashEye',w34bGlow,MAT.glow); u.eye.position.y=11*S8; u.wheel=vmesh('w34Wheel',w34mWheel,MAT.glow); u.wheel.position.y=27*S8; u.wheel.castShadow=false;
    q.add(u.hat,u.eye,u.wheel); q.scale.setScalar(W34_CRASH); g.add(q); u.q=q;
    u.zone=[]; for(let i=0;i<3;i++){ const z=vmesh('w34Static',w34mStatic,MAT.glow); z.castShadow=false; z.visible=false; g.add(z); u.zone.push(z); }
    u.mark=[]; for(let i=0;i<4;i++){ const k=vmesh('w34Mark',w34mMark,MAT.glow); k.castShadow=false; k.visible=false; g.add(k); u.mark.push(k); }
    return g; },
  box:e=>[e.y,e.st==='dash'?1.1:e.h],
  tick(e,dt){ const p=player, rage=e.hp<=e.hp0/2; e.inv=Math.max(0,e.inv-dt); e.stT-=dt;
    e.spiky=e.st!=='hang';
    const face=()=>{ if(Math.abs(p.x-e.x)>0.4) e.dir=p.x<e.x?-1:1; }, lo=e.x0+2, hi=e.x1-2;
    if(e.st==='idle'){ face(); e.vx=Math.abs(p.x-e.x)>5?e.dir*1.6:0;
      if(e.stT<=0&&e.onGround){ e.vx=0; e.st='raise'; e.stT=1.1; soundAt(e.x); sfx.crackle();
        const a=clamp(Math.round(p.x),lo,hi), b2=a+7<=hi?a+7:a-7; e.za=a; e.zb=b2; e.zc=rage?(b2>a?(a-7>=lo?a-7:b2+7<=hi?b2+7:-99):(a+7<=hi?a+7:b2-7>=lo?b2-7:-99)):-99; e.zOn=1; } }
    else if(e.st==='raise'){ e.vx=0; if(e.stT<=0){ e.st='freeze'; e.stT=1.5; e.zOn=2; soundAt(e.x); sfx.zap(); shake(0.15); } }
    else if(e.st==='freeze'){ e.vx=0;
      if(!p.dead&&p.y<e.y+0.9) for(const z of [e.za,e.zb,e.zc]) if(z>-50&&Math.abs(p.x-z)<1.5+p.w/2-0.1) hurtPlayer();
      if(e.stT<=0){ e.zOn=0; e.za=e.zb=e.zc=-99; e.st='throw'; e.thT=0; e.thrown=0; face();
        const n=rage?4:3, base=clamp(p.x,e.x0+1,e.x1-1), off=[0,-3.2,3.2,6.4];
        for(let i=0;i<4;i++){ let x=i<n?base+off[i]*(p.x<(e.x0+e.x1)/2?-1:1):-99; if(x>-50) x=clamp(x,e.x0+0.8,e.x1-0.8); e['s'+i]=x; }
        soundAt(e.x); sfx.bossRoar(); } }
    else if(e.st==='throw'){ e.vx=0; e.thT+=dt; const n=rage?4:3;
      while(e.thrown<n&&e.thT>=0.7+0.4*e.thrown){ const x=e['s'+e.thrown]; throwAt(x,13.2,0,0,w34mError,'w34Error',{g:30,r:0.45,col:'#ff2a4a'}); soundAt(e.x); sfx.shot(); e.thrown++; }
      for(let i=0;i<4;i++) if(e['s'+i]>-50&&e.thT>0.7+0.4*i+0.95) e['s'+i]=-99;
      if(e.thT>0.7+0.4*(n-1)+1.1){ e.st='tell'; e.stT=0.95; e.left=rage?2:1; face(); soundAt(e.x); sfx.crackle(); } }
    else if(e.st==='tell'){ e.vx=0; if(e.stT<=0){ e.st='dash'; e.vx=e.dir*13; soundAt(e.x); sfx.dash(); } }
    else if(e.st==='hang'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=1.2; } }
    else if(e.st==='hit'){ e.vx=0; if(e.stT<=0){ e.st='idle'; e.stT=1; } }
    bossMove(e,dt);
    if(e.st==='dash'){ if(Math.random()<dt*50) spawnPart(e.x-e.dir*0.8,e.y+0.2+Math.random()*0.8,0,pick(Math.random,['#ff3dd6','#2ff6ff','#ffffff']),-e.dir*2,0,0,0.4,0.16,0,true);
      if(e.wall){ e.vx=0; e.left--; shake(0.3); soundAt(e.x); sfx.thud();
        if(e.left>0){ e.st='tell'; e.stT=0.6; e.dir=-e.dir; }
        else { e.st='hang'; e.stT=2.6; soundAt(e.x); sfx.bleep(); } } } },
  hurt(e){ e.st='hit'; e.stT=0.9; e.vx=0; e.zOn=0; e.za=e.zb=e.zc=-99; e.s0=e.s1=e.s2=e.s3=-99; },
  down(e){ e.zOn=0; e.za=e.zb=e.zc=-99; e.s0=e.s1=e.s2=e.s3=-99; },
  anim(e,m,dt,time){ const u=m.userData, q=u.q, st=e.st;
    q.rotation.y=(e.dir||-1)*(st==='dash'?1.3:0.5);
    const jit=st==='hang'?0:st==='tell'||st==='raise'||st==='hit'?0.18:0.05;
    for(let i=0;i<3;i++){ const s=u.sl[i]; s.position.x=Math.random()<0.25?(Math.random()-0.5)*jit*8:s.position.x*0.6; }
    q.scale.set(W34_CRASH*(st==='dash'?1.8:1),W34_CRASH*(st==='dash'?0.42:st==='tell'?0.85:1),W34_CRASH);
    q.position.y=st==='dash'?0.1:st==='hang'?0:0.1+Math.sin(time*3)*0.06;
    q.rotation.z=st==='hang'?0.12:0;
    u.hat.position.y=(16+(st==='throw'&&e.thT<0.7?3:0)+(st==='raise'?Math.abs(Math.sin(time*14))*1.5:0))*S8; u.hat.rotation.z=st==='hang'?-0.3:0;
    u.wheel.visible=st==='hang'; u.wheel.rotation.z=-time*6; u.eye.visible=st!=='hang'&&!(st==='tell'&&((time*14|0)%2));
    for(let i=0;i<3;i++){ const z=[e.za,e.zb,e.zc][i], k=u.zone[i]; k.visible=!e.dead&&e.zOn>0&&z>-50&&(e.zOn===2||((time*10|0)%2===0));
      if(k.visible){ k.position.set(z-e.x,(e.zOn===2?Math.random()*0.05:0)-q.position.y*0,0); k.scale.set(1,e.zOn===2?1:0.12,1); } }
    for(let i=0;i<4;i++){ const x=e['s'+i], k=u.mark[i]; k.visible=!e.dead&&st==='throw'&&x>-50; if(k.visible){ k.position.set(x-e.x,0.02,0); const s=0.8+Math.sin(time*12+i)*0.15; k.scale.set(s,1,s); } }
    if(st==='hang') bossStars(e,time);
    if(st!=='hang') glowAt(e.x,e.y+1.6,1,0xff3dd6,st==='tell'||st==='raise'?1.8:0.9,6);
    bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.glitch={ music:'glitch', air:'hum',
  /* boot-up: black over a cyan horizon, the grid clean and bright */
  sky:['#020308','#05101c','#0c3444'], skyMid:0.55, glowCol:0x2ff6ff, sunGlow:0.25, stars:0.25,
  fog:0x061420, fogNear:18, fogFar:120,
  hemiSky:0xb8e8ff, hemiGround:0x1a2a40, hemiI:0.62, sunI:0.62, sunCol:0xd8f4ff, sunDir:[-0.4,0.75,0.5],
  /* the floor: dark tiles ruled in cyan, with a lit edge */
  top:'#141c30', topS:['#18223a','#101828','#1a2440','#121a2e'], dirt:'#0a0e1a', dirtS:['#0c1220','#080c16','#101626'], cap:'#1c2a44', capL:'#2ff6ff', capD:'#060a14', lip:false,
  brick:['#2a3570','#4a5aa8','#161c40'], hard:['#232c42','#3a4a6a','#0e1220'], pipe:['#1aa07a','#6fffc0','#0a5a40','#03241a'],
  semi:'glitchBus', plat:['#3dff7a','#0a5a2a'], dust:'#2ff6ff', back:-5,
  liquid:{kind:'data',a:'#04101e',b:'#2ff6ff',op:1,mask:0.5,flow:1.6,glint:'#3dff7a',far:60},
  bounce:{kind:'glitchCap',cols:['#2a5aff','#8ab0ff','#10208a']}, bounceCol:'#8ab0ff',
  laser:'#ff3b2e', crack:['#6a1a5a','#ff3dd6','#2a0a24'], bumper:['#2a5aff','#e8f4ff','#ffe14d'], door:['#2a3a5a','#0a1a2a','#2ff6ff'],
  rope:['#3a4a6a','#1a2438','#2ff6ff'], cart:['#3dff7a','#e8eef8','#1a2438'], rail:['#2ff6ff','#1a2438'], scale:['#3a4a6a','#1a2438'],
  disc:null, bloom:1.35, hi:0.28, rays:0, sat:1.12, con:1.06, vig:0.5, dof:0.45, grade:{shadow:[0.92,0.98,1.12],high:[1.0,1.04,1.06]},
  skins:{skitter:w34mBug,gloop:w34mSpam,copycat:w34mClone},
  looks:[null,
    /* 34-2: the desktop: a deep blue wallpaper, windows floating everywhere */
    {sky:['#06123a','#123a8a','#3a7ad8'],skyMid:0.5,fog:0x10306a,fogNear:18,fogFar:110,hemiSky:0xc8dcff,hemiGround:0x24305a,hemiI:0.66,sunI:0.6,glowCol:0x8ab0ff,sunGlow:0.3,stars:0,desk:true,
      grade:{shadow:[0.92,0.96,1.12],high:[1.02,1.02,1.04]}},
    /* 34-3: the network: green on black, packets streaming everywhere */
    {sky:['#010604','#03140a','#08341a'],skyMid:0.55,fog:0x04180c,fogNear:16,fogFar:110,hemiSky:0xc8ffd8,hemiGround:0x0a2a14,hemiI:0.6,sunI:0.58,glowCol:0x3dff7a,sunGlow:0.3,stars:0.3,net:true,
      liquid:{kind:'data',a:'#020c06',b:'#3dff7a',op:1,mask:0.5,flow:2.2,glint:'#c8ffd8',far:60},grade:{shadow:[0.92,1.06,0.96],high:[1.0,1.05,1.0]}},
    /* 34-4: a corrupted sector: reds and static, the picture tearing */
    {sky:['#0a0204','#2a0610','#6a1020'],skyMid:0.5,fog:0x2a0810,fogNear:14,fogFar:100,hemiSky:0xffc8d0,hemiGround:0x3a1018,hemiI:0.6,sunI:0.6,sunCol:0xffd0d8,glowCol:0xff2a4a,sunGlow:0.5,stars:0,bad:true,
      liquid:{kind:'data',a:'#1a0206',b:'#ff2a4a',op:1,mask:0.5,flow:2.6,glint:'#ffffff',far:60},laser:'#ffe14d',haze:0.0008,grade:{shadow:[1.06,0.92,0.96],high:[1.06,1.0,1.0]}},
    /* 34-5: the kernel: the white-gold core burning at the heart of it all */
    {sky:['#080604','#2a1c08','#8a6a20'],skyMid:0.5,fog:0x2a200a,fogNear:16,fogFar:120,hemiSky:0xfff0c8,hemiGround:0x3a2a10,hemiI:0.66,sunI:0.66,sunCol:0xfff0c8,glowCol:0xffd24a,sunGlow:0.8,stars:0.2,core:true,
      liquid:{kind:'data',a:'#140c02',b:'#ffd24a',op:1,mask:0.5,flow:1.8,glint:'#ffffff',far:60},grade:{shadow:[1.0,0.96,0.92],high:[1.06,1.03,0.96]}}],

  /* The far view: the grid floor running back into the dark, ruled in light; traces running out to chips that stand
     like city blocks, some stacked into towers with lit windows; windows floating in the air; a cursor drifting high
     up; packets running along the traces; and now and then a band of the picture slipping sideways. The desktop
     fills the air with windows, the network with packets, the corrupted sector tears and fizzes with static, and in
     the kernel the core burns white and gold far behind. */
  scenery(S,R){
    const W=S.W, far=S.far, gf=S.glowFar, desk=!!TH.desk, net=!!TH.net, bad=!!TH.bad, core=!!TH.core;
    const line=bad?'#ff2a4a':core?'#ffd24a':net?'#3dff7a':'#2ff6ff', line2=bad?'#ff3dd6':core?'#fff4c8':net?'#2ff6ff':'#3dff7a';
    const lit=bad?['#ff2a4a','#ff8a8a','#ffe14d']:core?['#ffd24a','#fff4c8']:net?['#3dff7a','#c8ffd8']:['#2ff6ff','#c8f8ff','#3dff7a'];
    /* the grid floor */
    for(let x=-80;x<W+80;x+=8) far.push([x,-8,-60,8.05,9.75,47.9,'#060a14'],[x,-8,-12.2,8.05,9.75,0.1,'#0a1020']);
    for(let z=-13;z>-60;z-=3) gf.push([-80,1.755,z,W+160,0.02,0.05,z<-36?shade(line,0.45):shade(line,0.8)]);
    for(let x=-80;x<W+80;x+=3) gf.push([x,1.755,-60,0.05,0.02,47.8,shade(line,0.6)]);
    /* the bodies of windows whose title bars are ledges, and the frames download bars run in */
    for(const q of (S.L.wins||[])){ const x=q[0]*8, y=q[1]*8, w=q[2]*8, bar=pick(R,['#2a5aff','#ff3dd6','#1aa07a']), body=pick(R,['#0a1020','#e8eef8']);
      S.near.push([x-1,y-24,-15,w+2,32,3,'#c8d0e0'],[x,y-23,-12,w,22,0.3,body],[x+w-5,y+1.5,-11.8,3,2.5,0.3,'#ff4a4a']);
      S.glow.push([x,y,-11.9,w,3.6,0.2,bar]);
      for(let i=0;i<3;i++) S.glow.push([x+3,y-6-i*5,-11.6,(w-6)*(0.4+R()*0.6),1.4,0.1,body==='#0a1020'?shade(line,0.8):'#5a6a8a']); }
    for(const q of (S.L.bars||[])){ const x=q[0]*8, y=q[1]*8, w=q[2]*8, n=q[4]*8, hz=q[3]==='x', fw=hz?n+w:w, fh=hz?8:n+8, y0=hz?y-8:y-8;
      S.near.push([x-2,y0-2,-13,fw+4,fh+4,2,'#c8d0e0'],[x,y0,-11,fw,fh,0.3,'#0a1020']);
      for(let i=0;i<(hz?fw:fh);i+=8) S.glow.push(hz?[x+i+3,y0+1,-10.6,2,1,0.2,shade(line,0.7)]:[x+1,y0+i+3,-10.6,1,2,0.2,shade(line,0.7)]); }
    /* chips and towers of chips, with traces out to the lane */
    for(let x=-60;x<W+60;){ const w=3+R()*6, d=2+R()*4, z=-18-R()*20, h=0.4+R()*1.2;
      w34Block(S,x,1.75,z,w,d,h,R,null);
      if(R()<0.45){ let y=1.75+h, ww=w*0.8; for(let k=0;k<1+((R()*4)|0);k++){ const hh=1+R()*2.5; w34Block(S,x+(R()-0.5)*0.6,y,z,ww,d*0.8,hh,R,lit); y+=hh; ww*=0.85; } }
      if(R()<0.6) w34Trace(S,x+(R()-0.5)*w*0.6,z+d/2+0.4,x+(R()-0.5)*6,-12.6-R()*0.4,R()<0.5?line:line2);
      x+=w+2+R()*6; }
    /* the far towers, dim, and the motherboard's edge */
    for(let x=-80;x<W+80;x+=6+R()*10){ const h=4+R()*10, w=3+R()*4, z=-62-R()*20; far.push([x,1.75,z,w,h,w,'#0a0e1a']);
      for(let k=1;k<h-0.5;k+=1.2) if(R()<0.6) gf.push([x+0.4+R()*(w-1),1.75+k,z+w+0.01,0.5,0.25,0.03,shade(pick(R,lit),0.7)]); }
    /* windows in the air */
    const nWin=desk?Math.ceil(W/9):bad?Math.ceil(W/22):Math.ceil(W/30);
    for(let i=0;i<nWin;i++){ const w=3+R()*5, h=2.4+R()*3, x=-20+R()*(W+40), y=4+R()*9, z=-16-R()*30;
      const bar=bad?pick(R,['#ff2a4a','#8a1a2a']):pick(R,['#2a5aff','#3dff7a','#ff3dd6','#2a9aaa']), body=bad?'#1a0610':pick(R,['#0a1020','#e8eef8','#14202e']);
      const b=w34Window(x,y,z,w,h,bar,body,R); if(bad&&R()<0.6){ for(const q of b) q[0]+=(R()<0.3?(R()-0.5)*1.2:0); }
      for(const q of b) (q[6]===body||q[6]==='#c8d0e0'?far:gf).push(q); }
    /* desktop icons in a column on the left of the wallpaper */
    if(desk) for(let x=-20;x<W+40;x+=60+R()*40) for(let k=0;k<4;k++){ const y=6+k*2.2, z=-58; far.push([x,y,z,1,0.8,0.1,pick(R,['#f0c040','#e8eef8','#3a7ad8','#3dff7a'])],[x-0.2,y-0.5,z,1.4,0.25,0.1,'#c8d0e0']); }
    /* the kernel's core, far behind, and gold traces running to it */
    if(core){ for(let x=40;x<W+40;x+=140) w34Core(S,x,9,-70,6);
      for(let x=-40;x<W+40;x+=12) gf.push([x,1.76,-70+R()*4,0.08,0.02,58,'#ffd24a']);
      S.addWeather('ember',{n:60,cols:['#ffd24a','#fff4c8','#ffb02e'],glow:1}); }
    else if(bad) S.addWeather('dust',{n:150,size:[0.07,0.07],vel:[0.6,-0.4,0],sway:[1.4,0.6,6],cols:['#ffffff','#8a94ab','#ff2a4a','#ff3dd6'],glow:1,op:0.9});
    else S.addWeather('dust',{n:60,size:[0.06,0.06],vel:[0,0.35,0],sway:[0.3,0.3,0.6],cols:[line,line2,'#ffffff'],glow:1,op:0.85});
    /* things that move: packets on the traces, the cursor high up, and tears in the picture */
    const nPk=net?Math.ceil(W/6):Math.ceil(W/16);
    for(let i=0;i<nPk;i++){ const c=pick(R,[line,line2,'#ffffff']), n=2+((R()*5)|0), m=new T.Mesh(geo('w34Pk'+c+n,()=>w34fPacket(c,n),1),MAT.glow), x0=R()*W, sp=(R()<0.5?-1:1)*(3+R()*7), span=W+80, z=-13-R()*(net?40:22), y=net&&R()<0.4?3+R()*10:1.78;
      if(sp<0) m.rotation.y=Math.PI; world.add(m); critters.push({tick(dt,time){ m.position.set(((x0+time*sp)%span+span)%span-40,y,z); }}); }
    for(let i=0;i<Math.max(1,Math.round(W/150));i++){ const m=new T.Mesh(geo('w34Arrow',w34fArrow,1),MAT.glow), x0=R()*W, y0=11+R()*3, z=-24-R()*10, ph=R()*9;
      world.add(m); critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*0.23+ph)*9,y0+Math.sin(time*0.37+ph)*2,z); }}); }
    const nT=bad?10:4;
    for(let i=0;i<nT;i++){ const c1=pick(R,bad?['#ff2a4a','#ff3dd6']:[line,'#ff3dd6']), c2=pick(R,[line2,'#2ff6ff']), m=new T.Mesh(geo('w34Tear'+c1+c2,()=>w34fTear(c1,c2),1),MAT.glow), rate=bad?0.9:0.35;
      m.visible=false; world.add(m); let t=0;
      critters.push({tick(dt,time){ t-=dt; if(t<=0){ if(m.visible){ m.visible=false; t=Math.random()/rate; } else { m.visible=true; t=0.06+Math.random()*0.14; m.position.set(camX+(Math.random()-0.5)*30,2+Math.random()*12,-14-Math.random()*20); m.scale.x=0.5+Math.random()*1.5; } } }}); }
  },
  /* On the floor: capacitors, resistors on their legs, LEDs lit in every colour, little chips, piles of lit cubes,
     and the odd folder icon; along the front lip, single lit pixels. */
  decor(S,D,R){
    if(D.wet) return;
    const r=R(), y=D.ty*8, bad=!!TH.bad;
    if(r<0.07&&D.open) put(S.near,w34dCap(pick(R,bad?['#6a1a2a','#3a3a4a']:['#2a5aff','#1aa07a','#3a3a4a','#6a2a8a'])),D.jx(),y,D.zb(1.4,4));
    else if(r<0.13) put(S.near,w34dRes(R),D.jx(),y,D.zb(1.4,3.6));
    else if(r<0.2){ const x=D.jx(), z=D.zb(1.4,3.6), c=pick(R,bad?['#ff2a4a','#ffe14d']:w34Neon); put(S.near,w34dLed(),x,y,z); put(S.glow,w34dLedDome(c),x,y,z); }
    else if(r<0.26) put(S.near,w34dChip(6+((R()*3)|0)*2),D.jx(),y,D.zb(1.6,4));
    else if(r<0.31&&D.free(2)&&D.open) put(S.glow,w34dStack(R),D.jx(),y,D.zb(2.2,4.2));
    else if(r<0.33&&D.free(1)) put(S.near,w34dFolder(),D.jx(),y,D.zb(2,3.4));
    const f=R(); if(f<0.25) S.glow.push([D.jx(),y,D.zf(),0.7,0.25,0.7,pick(R,bad?['#ff2a4a','#ffffff']:w34Neon)]);
  }
};

/* ---------- level helpers ---------- */
/* a secret room past the hut: walled in to the top */
function w34Hut(B,x0,x1,H){ B.fill(x0-4,2,x0-1,H-1,GROUND).ground(x0,x1).fill(x0,2,x0,H-1,HARD).fill(x1,2,x1,H-1,HARD); return B; }
/* a window whose title bar is a one-way ledge; its body hangs behind the lane */
function w34Win(B,x,y,w){ B.row(x,y,'='.repeat(w)); (B.L.wins=B.L.wins||[]).push([x,y,w]); return B; }
/* a download bar: a moving ledge in a frame that shows where it runs ('x' along, 'y' up) */
function w34Bar(B,x,y,w,axis,range,speed,phase){ B.plat(x,y,w,axis,range,speed,phase); (B.L.bars=B.L.bars||[]).push([x,y,w,axis,range]); return B; }
function w34Stub(){ const B=LevelBuilder(64,'glitch'); B.ground(0,63).coins(8,3,3).drop(14,3).drop(22,3).drop(30,3).row(18,5,'?M?').goal(40); return B.L; }

/* ---------- the levels ---------- */
/* 34-1: Boot Sequence. The grid powers up, clean and bright: Pop-ups springing open in the way, Bugs running round
   their perches, memory that flickers red and blue on the beat (stepping stones over the data, then a staircase up a
   wall), capacitors to bounce across on, a data bus that throws you over a long gap, and a pipe down to the cache. */
function w34l1(){
  const B=LevelBuilder(268,'glitch');
  B.room(0,233).room(238,267,0,15,true).beat(2.4);
  B.ground(0,40).ground(45,51).ground(73,91).ground(102,135).ground(146,233);
  B.coins(6,3,3).row(10,5,'?M?').enemy('blob',17);
  B.sign(19,'Pop-ups open in your way. Stomp them shut!').enemy('glitchPopup',25);
  /* a Bug runs round its perch */
  B.row(31,5,'HHH').enemy('skitter',32,6).coins(31,3,3).arc(39,4,7);
  /* memory on the beat: stepping stones over the data, red and blue by turns */
  B.sign(47,'Memory flickers! Red and blue come and go on the beat.');
  B.row(53,3,'RRR').row(58,4,'UUU').row(63,3,'RRR').row(68,4,'UUU').drop(64,5).coins(58,6,3).coins(68,6,3);
  /* for Pip: coins far out over the data */
  B.coins(53,10,9);
  B.enemy('gloop',80).row(83,5,'B?B?B');
  /* capacitors over the next gap */
  B.sign(88,'Capacitors! Land on them to bounce.').bumper(94,3).bumper(98,3).coins(94,7,1).coins(98,7,1);
  /* a capacitor on the floor throws you up to a bus bar and the second drop */
  B.bumper(107,2).row(109,7,'===').drop(110,8).coins(111,8,1);
  B.enemy('glitchPopup',114);
  B.checkpoint(119).row(123,5,'?M?').enemy('gloop',128);
  /* the data bus: it throws you along; jump at its end */
  B.sign(126,'A data bus! Run onto it and jump at the end.').boost(130,134,1).coins(137,6,8);
  B.enemy('glitchPopup',152).row(156,6,'HH').enemy('skitter',156,7);
  /* a staircase of memory up a wall */
  B.sign(159,'Up on the beat!').row(162,4,'RR').row(165,7,'UU').fill(168,2,170,9,HARD).coins(168,10,3);
  B.enemy('blob',176);
  /* for Pogo: a bus bar too high to jump to */
  B.row(178,9,'==').coins(178,10,2);
  /* for Blorp: a pillar with nothing to kick off */
  B.row(184,5,'?H?').fill(185,6,185,12,HARD).coinCol(185,13,2);
  /* for Tumble: a corrupted door with coins behind it */
  B.fill(189,2,193,4,HARD).clear(190,2,192,3).cracked(189,2,189,3).coinBox(190,2,192,3);
  B.warp(198,2,'in').enemy('skitter',203,5).row(202,4,'HH').warp(207,3,'out',true);
  B.goal(214);
  /* the cache: memory steps up to a bus bar for the third drop */
  w34Hut(B,238,267,16);
  B.warp(240,2,'in',true).coinBox(243,3,245,4).row(247,4,'UU').row(250,6,'RR').row(253,8,'====').drop(255,9).coins(253,9,2).row(259,5,'?L?').warp(263,2,'out');
  return B.L;
}
/* 34-2: Drag and Drop. The desktop, windows floating everywhere: Cursors that drag blocks over your head and drop
   them, window title bars to climb across the data, Copycats copying every jump, a download bar to ride over the
   widest gap and another that climbs a wall, and the Recycle Bin, to be pounded into from above. */
function w34l2(){
  const B=LevelBuilder(250,'glitch');
  B.ground(0,44).ground(70,100).ground(122,170).ground(176,249);
  B.coins(5,3,3).row(9,5,'?M?').enemy('copycat',15);
  B.sign(19,'A Cursor! It drops blocks on you. Stomp it!').enemy('glitchCursor',29,5.5,{rx:5});
  /* windows over the data, a Cursor above them, and the first drop on the middle one */
  w34Win(B,47,4,5); w34Win(B,54,6,5); w34Win(B,61,4,5);
  B.drop(56,8).enemy('glitchCursor',56,10,{rx:6}).coins(48,5,3).coins(62,5,3);
  B.enemy('gloop',77).row(80,5,'B?B').enemy('copycat',88);
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(91,6,'HHHH').coins(91,7,2).enemy('spikit',93,7);
  /* the download bar across the widest gap, with a Cursor riding along over it */
  B.sign(97,'Downloading! Ride the bar across.');
  w34Bar(B,102,2,4,'x',16,0.5).enemy('glitchCursor',112,8,{rx:8});
  /* for Pip: coins far up over the gap */
  B.coins(104,11,14);
  B.checkpoint(127).row(131,5,'?M?').enemy('copycat',138).enemy('copycat',142);
  /* a bar that climbs the wall; from its top, a leap back to a window and the second drop */
  B.sign(146,'This one goes up!');
  w34Bar(B,150,2,3,'y',10,0.6).fill(153,2,156,12,HARD).coins(153,13,4);
  w34Win(B,143,12,4); B.drop(144,13).coins(146,13,1);
  B.enemy('glitchPopup',163).enemy('gloop',167);
  /* for Rocko: coins over a bed of spikes */
  B.spikes(180,183).coins(180,3,4);
  B.enemy('glitchCursor',189,5.5,{rx:4});
  /* the Recycle Bin: pound through its lid; the third drop is inside, and a door lets you out */
  B.sign(195,'The Recycle Bin. Pound your way in! ({down} in the air)');
  B.row(196,3,'HH').fill(199,2,207,6,HARD).clear(200,2,206,5).cracked(202,6,204,6).coinBox(200,2,201,3).drop(203,2).row(204,5,'I').door(206,2,'r').door(211,2,'r',true);
  /* for Pogo: a ledge too high to jump to */
  B.row(216,9,'==').coins(216,10,2).enemy('blob',220);
  B.goal(228);
  return B.L;
}
/* 34-3: Port to Port. The network, packets streaming everywhere: every node is walled off to the sky, and the only
   way on is through its ports, which jump you across. Bus belts over the data, one running against you; a packet pod
   that fires you up to a high node; a bus that throws you over a gap; a string of packet pods over the widest stretch
   of data; and a port by the wayside into the server room. */
function w34l3(){
  const B=LevelBuilder(280,'glitch');
  B.room(0,245).room(250,279,0,15,true);
  const wall=x=>B.fill(x,2,x+1,15,HARD);
  /* node A */
  B.ground(0,39).coins(5,3,3).row(9,5,'?M?').enemy('gloop',17);
  B.sign(24,'A port! Stand in front of it and press {down}.').door(33,2,'a'); wall(38);
  /* node B: bus belts over the data, the second against you; a packet pod up to a high ledge */
  B.ground(40,49).door(42,2,'a').ground(70,89);
  B.sign(46,'Bus belts! The second runs against you.').conveyor(50,58,1,1).conveyor(62,69,1,-1).drop(60,5).coins(51,3,3).coins(64,3,3);
  B.enemy('gloop',74).row(77,5,'HH').enemy('skitter',77,6);
  B.pod(81,2,8,24).row(78,10,'=====').drop(80,11).coins(78,11,2);
  B.door(85,2,'c'); wall(88);
  /* node C */
  B.ground(90,115).ground(126,150).door(92,2,'c');
  B.checkpoint(99).row(103,5,'?M?').enemy('copycat',108);
  B.sign(109,'A bus! Run onto it and jump at its end.').boost(111,114,1).coins(117,6,8);
  B.enemy('glitchPopup',131).row(134,5,'HHH').enemy('skitter',135,6);
  /* for Tumble: a corrupted wall with coins behind it */
  B.fill(137,2,140,4,HARD).clear(138,2,140,3).cracked(137,2,137,3).coinBox(138,2,140,3);
  B.door(143,2,'h').door(147,2,'e'); wall(150);
  /* node D: packets over the widest stretch of data */
  B.ground(152,160).door(154,2,'e').ground(192,205);
  B.sign(157,'Packets! Jump in and you are sent.').pod(160,3,38,21).row(169,6,'HHHH').pod(172,7,38,21).row(181,8,'HHHH').coins(169,7,4).coins(181,9,4);
  /* for Pip: coins far out over the data */
  B.coins(163,12,12);
  B.enemy('gloop',196).door(201,2,'g'); wall(204);
  /* node E */
  B.ground(206,245).door(208,2,'g').row(212,5,'?L?').enemy('copycat',216);
  /* for Pogo: a ledge too high to jump to */
  B.row(218,9,'==').coins(218,10,2);
  B.goal(226);
  /* the server room, through the port by the wayside: belts up to a shelf and the third drop */
  w34Hut(B,250,279,16);
  B.door(252,2,'h').coinBox(255,3,257,4).conveyor(259,262,4,1).conveyor(265,268,7,1).row(271,10,'===').drop(272,11).row(275,5,'?B?');
  return B.L;
}
/* 34-4: Corrupted Sector. Everything tearing and fizzing with static, in red: the firewall, whose beams a button puts
   out while it opens the red gate and lays a blue bridge; a Smudge copying your every step across ledges that drop
   away; the logic gate, where the same button that opens the red turns on a blue beam over your head; a sealed
   block of corrupted data that only the storm bolt opens; and ledges that drop away over the data. */
function w34l4(){
  const B=LevelBuilder(262,'glitch');
  B.ground(0,40).ground(49,57).ground(62,68).ground(79,90).ground(96,134).ground(145,184).ground(200,261);
  B.coins(5,3,3).row(9,5,'?T?').enemy('gloop',16);
  /* the firewall: beams down from the roof and a red gate; the button puts them out and lays a blue bridge */
  B.sign(20,'Firewall! The button puts it out, opens the red and lays the blue. Run!').button(25,2,6);
  B.fill(29,11,38,15,HARD).laser(31,10,'d',8,0,0,{sw:'red'}).laser(35,10,'d',8,0,0,{sw:'red'}).fill(39,2,39,15,RED);
  B.row(41,2,'UUUUUUUU').drop(44,4).coins(32,3,2).coins(36,3,2);
  /* the Smudge comes after you, over ledges that drop away */
  B.sign(51,'A Smudge is copying you! Keep moving!').enemy('shade',50,2,{until:112});
  B.coins(58,5,4).fall(70,3,3).fall(74,4,3).enemy('copycat',84).row(87,6,'HH').enemy('skitter',87,7);
  B.arc(90,4,6).stairs(101,3).fill(104,2,107,4,HARD).stairs(108,3,-1).enemy('gloop',112);
  /* for Blorp: a pillar with nothing to kick off */
  B.row(113,5,'?H?').fill(114,6,114,12,HARD).coinCol(114,13,2);
  B.checkpoint(118).row(122,5,'?T?');
  /* the logic gate: the button opens the red and lays the blue, and lights a blue beam over the bridge */
  B.sign(125,'Red opens, blue closes. Keep your head down!').button(128,2,7);
  B.fill(131,9,150,15,HARD).laser(132,8,'d',6,0,0,{sw:'red'}).laser(134,6,'r',13,0,0,{sw:'blue'}).row(135,2,'UUUUUUUUUU').fill(148,2,148,8,RED).coins(136,4,8);
  /* a sealed block of corrupted data: a bolt from the ledge opens it, and the third drop is inside */
  B.stairs(155,4).row(159,8,'HHHHHHHHH').fill(168,8,174,12,HARD).clear(169,9,173,11).cracked(168,9,168,11).drop(171,9,'storm').coinBox(172,9,173,10);
  /* for Rocko: coins over a bed of spikes */
  B.spikes(177,179).coins(177,3,3);
  /* ledges that drop away over the data; the second drop over a higher one off to the side */
  B.sign(181,'Corrupted ledges. Do not stop!').fall(186,3,2).fall(191,4,2).fall(196,3,2).fall(191,8,2).drop(192,10).coins(186,12,12);
  B.enemy('glitchPopup',206).row(209,5,'?L?');
  /* for Nutmeg: a Spikit pacing a shelf of coins */
  B.row(214,6,'HHHH').coins(214,7,2).enemy('spikit',216,7).enemy('skitter',222,6).row(222,5,'H');
  B.goal(234);
  return B.L;
}
/* 34-5: The Kernel. The white-gold core of it all: memory on the beat over the data, Cursors and Pop-ups, capacitors
   over a gap, firewalls flicking on and off with the beat (stand between them and wait), a packet pod up to a
   ledge, a pipe down to the core cache, and the gate into Captain Crash's arena. */
function w34l5(){
  const B=LevelBuilder(196,'glitch');
  B.room(0,163).room(168,195,0,15,true).beat(2.2);
  B.ground(0,30).ground(48,70).ground(84,163);
  B.sign(3,'The kernel! Captain Crash is near.').coins(6,3,3).row(10,5,'?M?').enemy('blob',17).enemy('glitchPopup',25);
  /* memory over the data */
  B.row(33,3,'RRR').row(38,4,'UUU').row(43,4,'RRR').coins(38,6,3).enemy('glitchCursor',40,9,{rx:5});
  B.enemy('gloop',54).row(57,5,'B?B').enemy('glitchCursor',62,5.5,{rx:4}).enemy('glitchPopup',67);
  /* capacitors over the gap; for Pip, coins far up */
  B.bumper(73,3).bumper(77,4).bumper(81,3).coins(72,11,11);
  B.checkpoint(88).row(92,5,'?M?');
  /* firewalls on the beat: red and blue by turns, so wait between them */
  B.sign(95,'Firewalls on the beat. Wait between them!');
  B.fill(98,9,112,15,HARD).laser(100,8,'d',7,0,0,{sw:'red'}).laser(105,8,'d',7,0,0,{sw:'blue'}).laser(110,8,'d',7,0,0,{sw:'red'}).drop(103,3).coins(107,3,2);
  /* a packet pod up to a ledge and the second drop */
  B.row(115,3,'H').pod(115,4,22,22).row(121,9,'====').drop(122,10).coins(124,10,1);
  B.warp(126,2,'e').warp(119,2,'f',true);
  B.sign(124,'Jump his streak. Stomp him while he hangs!');
  /* the arena: a gate at floor level, and walls to the sky */
  B.fill(132,5,132,15,HARD).fill(162,2,163,15,HARD);
  B.boss(154,134,160,12,'crash');
  /* the core cache: memory steps up to a bus bar and the third drop */
  w34Hut(B,168,195,16);
  B.warp(170,2,'e',true).coinBox(173,3,175,4).row(177,4,'UU').row(180,6,'RR').row(183,8,'====').drop(185,9).row(189,5,'L').warp(191,2,'f');
  return B.L;
}

/* ---------- the island on the map ---------- */
/* the great chip: a black slab on legs, a lid with its maker's mark, and a window in the middle onto the core */
function w34dBigChip(){ const b=[[-14,2,-14,28,4,28,w34Chip],[-14.2,6,-14.2,28.4,0.6,28.4,w34ChipL],[-6,6.6,-6,12,0.6,12,'#2a3448']];
  for(let i=-12;i<=11;i+=3) b.push([i,0,13.6,1.4,3.4,2.4,w34Pin],[i,0,-16,1.4,3.4,2.4,w34Pin],[13.6,0,i,2.4,3.4,1.4,w34Pin],[-16,0,i,2.4,3.4,1.4,w34Pin]);
  b.push([-12,6.6,9,6,0.2,2,'#5a6478'],[7,6.6,-12,4,0.2,1.2,'#5a6478']); return b; }
function w34dBigChipGlow(){ return [[-4.5,7.2,-4.5,9,1.2,9,'#ffe07a'],[-3,8.4,-3,6,0.8,6,'#fff4c8'],[-1.5,9.2,-1.5,3,0.6,3,'#ffffff'],[10,6.65,10,1.5,0.2,1.5,'#3dff7a']]; }
defWorld({n:34,name:'The Glitch Grid',theme:'glitch',levels:[w34l1,w34l2,w34l3,w34l4,w34l5],
  map:{
    /* dark circuit board in two tones, with traces of green and cyan in the patches */
    ground:(h,p)=>[p<0.25?['#1a3a34','#163028']:p<0.6?['#142034','#101a2c']:['#1c2840','#18223a'],['#0a0e1a','#080c16']],
    pond:['#2ff6ff','#1a8aa0','#04303a'],
    scatter(M,c){ const r=c.r;
      if(r<0.08&&c.clear(1.2)) M.put(M.land,w34dCap(pick(c.R,['#2a5aff','#1aa07a','#6a2a8a'])),c.x,c.y,c.z,0.8);
      else if(r<0.16) M.put(M.land,w34dChip(8),c.x,c.y,c.z,0.7);
      else if(r<0.22) M.put(M.land,w34dRes(c.R),c.x,c.y,c.z,0.9);
      else if(r<0.3){ M.put(M.land,w34dLed(),c.x,c.y,c.z,0.9); M.put(M.glow,w34dLedDome(pick(c.R,w34Neon)),c.x,c.y,c.z,0.9); }
      else if(r<0.34&&c.clear(1.2)) M.put(M.glow,w34dStack(c.R),c.x,c.y,c.z,0.7);
      if(r>0.85) M.mote({kind:2,x:c.x,y:c.y+0.05,z:c.z,col:pick(c.R,w34Neon),size:0.06,rate:0.4+c.r2*0.6}); },
    /* the great chip, its core glowing, pulses running in along its traces */
    landmark(M,x,y,z){ const k=0.95;
      M.put(M.land,w34dBigChip(),x,y,z,k); M.put(M.glow,w34dBigChipGlow(),x,y,z,k);
      M.lamp(x,y+1.4,z,0xffd24a,1.6,7); M.lamp(x+1.2,y+0.6,z+1.4,0x2ff6ff,0.8,4);
      for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; M.mote({kind:2,x:x+Math.cos(a)*1.9,y:y+0.08,z:z+Math.sin(a)*1.9,col:i%2?'#3dff7a':'#2ff6ff',size:0.08,rate:0.8,ph:i*0.4}); }
      for(let i=0;i<6;i++) M.mote({kind:0,x:x+(i%3-1)*0.3,y:y+1,z:z+((i>>1)%2-0.5)*0.3,col:'#fff4c8',size:0.06,span:1.4,rate:0.5,ph:i/6}); }
  }});
