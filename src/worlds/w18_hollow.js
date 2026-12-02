/* ================= World 18: Spooky Hollow ================= */
/* A haunted wood at night, playful-spooky rather than frightening: bare trees with faces in their knots, gravestones
   with candles on them, grinning pumpkins, iron fences, mist lying in the dips, a crooked chapel on the hill and the
   green bog in every pit (deadly). Lanterns on crooked posts light the way. It is the world where ghosts follow and
   blocks blink on and off: Shyde the ghost creeps up while the hero's back is turned, red and blue graves change over
   on the beat, Smudge (the hero's own shadow, got loose) chases him through the wood, Rattles fall to bits and pick
   themselves up, the ghost train runs on its rails over the bog, and the crooked house has doors that lead round in
   circles. Its own creatures are the Dangle, a spider that yo-yos on its thread, and Jack, a pumpkin who walks about
   with a candle in his head and lights the dark; pumpkins roll out of hatches, owls swoop, and bats fly in flocks.
   The night travels: a moonlit lane in 18-1, a green fog over the bog in 18-2, a purple sky with the northern lights
   for the ghost train, candlelight inside the crooked house, and a storm over the chapel where Count Boohoo weeps. */

/* ---------- the tune ---------- */
/* @song */
/* D minor on tiptoe, with a swing: short plucked notes that creep past their neighbours, a ghost whistling far above,
   a music box tinkling in the gaps, and a major-key middle (F and C) so it stays friendly. Congas take over from the
   hats in the middle, and a clap marks every bar's second half. */
SONGS.hollow=(()=>{
  const h='D5 . F5 . A5 . G#5 A5  D6 . . A5 . F5 . .  G5 . Bb5 . D6 . C#6 D6  G6 . . D6 . Bb5 . . ';
  const a=h+'A5 . A5 G#5 A5 . F5 .  D5 . F5 . A5 - . .  C#5 . E5 . G5 . Bb5 .  A5 - - . E5 . C#5 . ';
  const a2=h+'F6 . D6 . Bb5 . D6 .  E6 . C#6 . A5 . G5 E5  D5 . F5 A5 D6 - . .  . . A4 . D5 . . . ';
  const b='C6 - A5 . F5 . A5 .  C6 . C6 D6 C6 - A5 .  Bb5 - G5 . E5 . G5 .  Bb5 . Bb5 C6 Bb5 - G5 .  A5 - G5 . D5 . G5 .  Bb5 . A5 . G5 - D5 .  E5 . G5 . Bb5 . A5 G5  A5 - - . C#6 - - . ';
  const ch='Dm Dm Gm Gm Dm Dm A7 A7  Dm Dm Gm Gm Bb A7 Dm Dm  F F C7 C7 Gm Gm A7 A7  Dm Dm Gm Gm Bb A7 Dm Dm';
  const d='k . h h p . h h ', f='k . h h p p h p ', cg='k . c b p . c c ', cf='k c c b p b p p ';
  return song({key:'D minor',bpm:116,sw:0.18,ec:0.75,fb:0.35},
    [{w:'square',v:0.05,g:0.5,lp:[5,1.6],e:1,r:0.25,pan:-0.1},a+a2+b+a2],
    [{w:'triangle',v:0.1,g:0.35,pan:0.3},musArp(ch,8,'. 3 . 5 . 3 . 5','G3')],
    [{w:'sine',v:0.04,vib:18,vr:4.5,s:0.9,a:0.12,g:1,e:1,r:0.5,pan:-0.35},musArp(ch,8,'5 - - - - - - -','A4')],
    [{w:'sine',v:0.03,h:4,g:0.3,e:1,r:0.4,pan:0.45},musArp(ch,8,'8 . . 3^ . . 5^ .','D5')],
    [{w:'triangle',v:0.25,g:0.5},musArp(ch,8,'1 . 5 . 8 . 5 .','F2')],
    [{dr:1,v:0.7},(d.repeat(7)+f).repeat(2)+cg.repeat(7)+cf+d.repeat(7)+'k . h h p p p p ']);
})();
/* @endsong */

/* ---------- models (eighths of a tile unless they say otherwise) ---------- */
/* a bare tree that leans this way and that as it climbs, with a few last leaves */
function w18Tree(R){ const t='#4a4070',t2='#5a4f86',b=[],leaf=['#d9742a','#b8502a','#e0a83a']; let x=0,y=0; const n=5+((R()*3)|0);
  for(let i=0;i<n;i++){ const w=3.4-i*0.32; b.push([x-w/2,y,-w/2,w,3.3,w,i%2?t:t2]); x+=(i%2?1:-1)*(0.5+R()*0.9); y+=3; }
  for(const s of [-1,1,R()<0.5?-1:1]){ let bx=x*0.6,by=y*(0.5+R()*0.32); const len=3+((R()*3)|0);
    for(let k=0;k<len;k++){ b.push([s>0?bx:bx-2.4,by,-0.7,2.4,1.3,1.4,k%2?t:t2]); bx+=s*2.2; by+=0.9+R()*1.3; }
    b.push([bx-0.6,by,-0.5,1.2,2.8,1,t2]);
    if(R()<0.85) b.push([bx-0.3+s*-1.8,by-2.2,-0.2,0.8,1.7,0.4,pick(R,leaf)]);
    if(R()<0.5) b.push([bx-0.2,by-1.9,0,0.8,1.5,0.4,pick(R,leaf)]); }
  b.push([x-0.7,y,-0.7,1.4,3,1.4,t],[x-2.8,y+1.8,-0.5,2.4,1,1,t2],[x+0.6,y+2.4,-0.5,2.6,1,1,t],[x-3.2,y+2.8,-0.4,0.9,2.4,0.8,t2],[x+2.6,y+3.4,-0.4,0.9,2.6,0.8,t],[x-0.4,y+3,-0.4,0.8,2.2,0.8,t2]);
  return b; }
/* the face in a tree's knot: two hollows and a mouth, and the eyes that glow in them */
function w18Knot(){ const k='#1c1233'; return [[-1.6,4.4,1.7,1.1,1.1,0.2,k],[0.5,4.4,1.7,1.1,1.1,0.2,k],[-1,2.4,1.7,2,0.9,0.2,k],[-0.6,2.1,1.7,1.2,0.4,0.2,k]]; }
function w18KnotEyes(c){ return [[-1.35,4.65,1.85,0.6,0.6,0.1,c],[0.75,4.65,1.85,0.6,0.6,0.1,c]]; }
/* a great dead tree with a face, for the map and for the far hills */
function w18FaceTree(){ const t='#3d3566',t2='#4a4070',b=[[-3,0,-3,6,14,6,t],[-4.4,0,-4,8.8,2,8,t2],[-2.4,14,-2.4,4.8,4,4.8,t2],[-1.6,18,-1.6,3,3,3,t],
    [2.6,9,-1,6,1.8,2,t2],[7.6,9.6,-0.8,1.6,5,1.6,t],[7.8,14.4,-0.6,3.6,1.2,1.2,t2],[-8.6,11,-1,6,1.8,2,t],[-9.8,11.6,-0.8,1.6,4.4,1.6,t2],[-12,15.4,-0.6,3.8,1.2,1.2,t],
    [1,18.6,-0.8,4.4,1.4,1.6,t2],[4.6,19.4,-0.6,1.2,3.2,1.2,t],[-5.6,20,-0.6,4.4,1.2,1.4,t],[-6.4,20.8,-0.5,1.2,3,1.2,t2],[-0.6,21,-0.6,1.2,4,1.2,t2],
    [-2.2,8,3,1.6,1.8,0.3,'#1c1233'],[0.8,8,3,1.6,1.8,0.3,'#1c1233'],[-1.8,4.2,3,3.6,1.6,0.3,'#1c1233'],[-1.2,3.6,3,0.8,0.6,0.3,'#1c1233'],[0.6,3.6,3,0.8,0.6,0.3,'#1c1233']];
  return b; }
function w18FaceTreeEyes(){ return [[-1.8,8.4,3.2,0.8,0.9,0.1,'#c8ff9a'],[1.2,8.4,3.2,0.8,0.9,0.1,'#c8ff9a']]; }
function w18Lantern(){ const p='#5a4f86',q='#4a4070',i='#2a2548'; return [[-0.7,0,-0.7,1.4,5,1.4,q],[-0.3,5,-0.6,1.2,4.6,1.2,p],[-0.9,9.6,-0.6,1.2,3.6,1.2,q],[-0.9,12.4,-0.5,4.8,0.9,1,p],[-1.4,0,-1.2,2.8,0.8,2.4,i],
  [2.5,11.5,-0.2,0.4,0.9,0.4,i],[1.5,10.8,-1.2,2.4,0.7,2.4,i],[1.9,11.5,-0.8,1.6,0.5,1.6,i],[1.6,7.7,-1.1,0.3,3.1,0.3,i],[3.6,7.7,-1.1,0.3,3.1,0.3,i],[1.6,7.7,0.8,0.3,3.1,0.3,i],[3.6,7.7,0.8,0.3,3.1,0.3,i],[1.5,7.1,-1.2,2.4,0.6,2.4,i]]; }
function w18LanternLit(){ return [[1.9,7.7,-0.8,1.6,3.1,1.6,'#ffc85a'],[2.3,8.3,-0.4,0.8,1.6,1.3,'#fff0b0']]; }
function w18Pumpkin(s){ const c='#f0831f',d='#c45c12'; return [[-2.4*s,0,-2*s,4.8*s,3.4*s,4*s,c],[-3*s,0.5*s,-1.6*s,6*s,2.4*s,3.2*s,c],[-1.3*s,3.4*s,-1.6*s,0.5*s,0.14,3.2*s,d],[0.8*s,3.4*s,-1.6*s,0.5*s,0.14,3.2*s,d],
  [-0.4*s,3.4*s,-0.4*s,0.8*s,1.1*s,0.8*s,'#5f8a3a'],[0.2*s,4.2*s,-0.4*s,0.9*s,0.5*s,0.8*s,'#5f8a3a']]; }
function w18PumpkinFace(s){ const g='#ffe14d'; return [[-1.7*s,1.9*s,2*s,1.1*s,0.9*s,0.14,g],[0.6*s,1.9*s,2*s,1.1*s,0.9*s,0.14,g],[-1.6*s,0.7*s,2*s,3.2*s,0.6*s,0.14,g],[-0.9*s,1.3*s,2*s,0.5*s,0.35*s,0.14,g],[0.5*s,0.35*s,2*s,0.5*s,0.35*s,0.14,g]]; }
function w18Grave(k){ const c='#8388b0',d='#5d6189',l='#a4a9cc';
  if(k===0) return [[-2.2,0,-0.8,4.4,5,1.6,c],[-1.6,5,-0.8,3.2,1,1.6,c],[-2.2,4.6,-0.8,4.4,0.4,1.7,l],[-1.2,2.8,0.8,2.4,0.4,0.12,d],[-0.8,1.8,0.8,1.6,0.4,0.12,d],[-2.6,0,-1.1,5.2,0.8,2.2,d]];
  if(k===1) return [[-0.7,0,-0.6,1.4,8.2,1.2,c],[-2.4,4.8,-0.6,4.8,1.4,1.2,c],[-0.7,8.2,-0.6,1.4,0.3,1.2,l],[-1.5,0,-1,3,0.8,2,d]];
  if(k===2) return [[-1.8,0,-0.8,3.6,3.4,1.6,c],[-1.8,3.4,-0.8,2.2,1.2,1.6,c],[-0.4,3.4,-0.8,0.8,0.5,1.6,c],[-2.2,0,-1.1,4.4,0.7,2.2,d],[0.1,1.4,0.8,1.2,0.3,0.12,d],[2.4,0,0.2,1.4,0.9,1.2,c]];
  return [[-1.6,0,-0.8,3.2,6.4,1.6,c],[-1,6.4,-0.8,2,0.9,1.6,c],[-0.3,7.3,-0.5,0.6,1.1,1,c],[-0.9,3.6,0.8,1.8,1.8,0.12,d],[-0.25,4.1,0.9,0.5,0.8,0.1,l],[-2,0,-1.1,4,0.8,2.2,d]]; }
function w18Candle(){ return [[-0.6,0,-0.6,1.2,2.4,1.2,'#f4ead0'],[-0.8,0,-0.8,1.6,0.4,1.6,'#d9cfb0']]; }
function w18Flame(){ return [[-0.4,2.5,-0.4,0.8,1.2,0.8,'#ffc85a'],[-0.2,3.5,-0.2,0.4,0.7,0.4,'#fff0b0']]; }
function w18Fence(){ const i='#33305c',b=[[-4,3.7,-0.2,8,0.5,0.4,i],[-4,1,-0.2,8,0.4,0.4,i]]; for(let x=-3.5;x<4;x+=2) b.push([x,0,-0.25,0.5,5.3,0.5,i],[x-0.15,5.3,-0.4,0.8,0.7,0.8,'#45427a']); return b; }
function w18Web(){ const p='#4a4070',w='#d5d9f5'; return [[-0.6,0,-0.6,1.2,9.6,1.2,p],[-0.6,9,-0.5,6.4,0.9,1,p],[5.2,7.6,-0.4,0.7,1.6,0.8,p],
  [0.6,8.7,0,5,0.25,0.12,w],[0.6,7.2,0,3.9,0.25,0.12,w],[0.6,5.7,0,2.8,0.25,0.12,w],[0.6,4.2,0,1.7,0.25,0.12,w],[1.7,4.2,0,0.25,4.8,0.12,w],[2.9,5.7,0,0.25,3.3,0.12,w],[4.1,7.2,0,0.25,1.8,0.12,w],[2.1,6.3,0.1,0.9,0.9,0.5,'#1c1233'],[2,6.2,0.6,0.3,0.3,0.1,'#ff4f7b']]; }
function w18Well(){ const c='#7a7fa3',d='#55597c',w='#5a4f86',b=[[-3.2,0,-3.2,6.4,3,6.4,c],[-3.5,3,-3.5,7,0.7,7,d],[-2.4,3.7,-2.4,4.8,0.1,4.8,'#151233'],[-3.3,3.7,-0.5,0.9,6,1,w],[2.4,3.7,-0.5,0.9,6,1,w],[-4.2,9.7,-2.4,8.4,0.8,4.8,'#3d3566'],[-3.2,10.5,-1.6,6.4,0.8,3.2,'#3d3566'],[-2.6,8.3,-0.2,5.2,0.5,0.5,w],[-0.2,5.6,-0.1,0.3,2.7,0.3,'#c9c4f0'],[-0.8,4.4,-0.7,1.5,1.3,1.4,'#8a5a3c']];
  for(const q of [[-3.2,1],[0.6,1.6],[-1.4,0.3],[1.9,0.2]]) b.push([q[0],q[1],3.2,1.3,0.7,0.12,d]); return b; }
function w18Scarecrow(){ const w='#6a5a3c',s='#8a4a6a',h='#e0b25a'; return [[-0.5,0,-0.5,1,12,1,w],[-5,8.4,-0.4,10,0.9,0.8,w],[-2.2,5.4,-0.9,4.4,4,1.8,s],[-5.2,7.6,-0.6,1.6,2,1.2,s],[3.6,7.6,-0.6,1.6,2,1.2,s],[-5.4,6.6,-0.3,0.5,1.2,0.5,h],[4.9,6.4,-0.3,0.5,1.4,0.5,h],
  [-1.7,9.6,-1.5,3.4,3.2,3,h],[-2.6,12.6,-2.2,5.2,0.5,4.4,'#33305c'],[-1.5,13.1,-1.4,3,2,2.8,'#33305c'],[-0.6,10.2,1.5,1.2,0.3,0.12,'#1c1233'],[-2,4.6,-0.7,1,1,1.4,h],[1,4.4,-0.7,1,1.2,1.4,h]]; }
function w18Shroom(c,s){ return [[-1.9*s,2*s,-1.9*s,3.8*s,1.2*s,3.8*s,c],[-1.1*s,3.2*s,-1.1*s,2.2*s,0.8*s,2.2*s,shade(c,1.2)]]; }
/* the crooked chapel: a nave with a steep roof, a tower that leans, a round window and a lit doorway */
function w18Chapel(){ const s='#6a6f9a',sd='#55597c',r='#2c2447',rl='#3d3566',k='#1c1233'; return [
  [-7,0,-5,14,9,10,s],[-7.4,0,-5.4,14.8,1,10.8,sd],[-8,9,-6,16,1.2,12,r],[-6.6,10.2,-5.6,13.2,1.4,11.2,rl],[-5.2,11.6,-5.2,10.4,1.4,10.4,r],[-3.8,13,-4.8,7.6,1.4,9.6,rl],[-2.4,14.4,-4.4,4.8,1.2,8.8,r],[-1.1,15.6,-4,2.2,1,8,rl],
  [7,0,-3.6,6,16,7,sd],[7.4,16,-3.3,5.6,2.4,6.6,s],[7.8,18.4,-3.4,5.6,1,6.8,r],[8.4,19.4,-3,4.6,1.6,6,rl],[9,21,-2.6,3.6,1.8,5.2,r],[9.8,22.8,-2,2.4,2,4,rl],[10.4,24.8,-1.4,1.4,2.4,2.8,r],
  [10.8,27.2,-0.3,0.5,3,0.5,'#c9b26a'],[10,28.6,-0.3,2.1,0.5,0.5,'#c9b26a'],
  [-2,0,5,4,5.4,0.3,k],[-2.6,5.4,5,5.2,0.6,0.4,sd],[-6,3,5,2,4,0.2,k],[4,3,5,2,4,0.2,k],[8.6,9,3.4,2.4,3.6,0.2,k],
  [-1.6,10.2,5.2,3.2,0.4,0.3,sd],[-11,0,3,3,4.6,1,sd],[-10.6,4.6,3,2.2,1,1,s],[-11.6,0,-1,1,3,1,sd],[-13.4,0,1,2,2.6,0.8,s],[-13.8,2.6,1,0.8,0.5,0.8,s]]; }
function w18ChapelGlow(){ return [[-1.6,0.2,5.32,3.2,5,0.1,'#ffb45a'],[-5.7,3.3,5.22,1.4,3.4,0.1,'#ffd76a'],[4.3,3.3,5.22,1.4,3.4,0.1,'#ffd76a'],[8.9,9.3,3.62,1.8,3,0.1,'#ff9a3d'],
  [-1.2,6.6,5.05,2.4,2.4,0.1,'#ffe48a'],[-0.2,6.6,5.12,0.4,2.4,0.08,'#3d3566'],[-1.2,7.6,5.12,2.4,0.4,0.08,'#3d3566']]; }
/* the crooked house's own furniture, inside */
function w18Candelabrum(){ const m='#c9a85a',d='#8a6a2a'; return [[-1.2,0,-1.2,2.4,0.6,2.4,d],[-0.3,0.6,-0.3,0.6,9,0.6,m],[-3.4,8.4,-0.3,6.8,0.6,0.6,m],[-3.4,8.4,-0.3,0.6,2,0.6,m],[2.8,8.4,-0.3,0.6,2,0.6,m],
  [-3.6,10.4,-0.5,1,1.8,1,'#f4ead0'],[2.6,10.4,-0.5,1,1.8,1,'#f4ead0'],[-0.5,9.6,-0.5,1,2.6,1,'#f4ead0']]; }
function w18CandelabrumLit(){ return [[-3.5,12.2,-0.4,0.8,1.2,0.8,'#ffc85a'],[2.7,12.2,-0.4,0.8,1.2,0.8,'#ffc85a'],[-0.4,12.2,-0.4,0.8,1.4,0.8,'#fff0b0']]; }
function w18Clock(){ const w='#5a3a2a',d='#3a2418',g='#c9a85a'; return [[-2,0,-1.6,4,12,3.2,w],[-2.4,12,-1.8,4.8,4.4,3.6,w],[-2.6,16.4,-2,5.2,0.8,4,d],[-1.6,12.6,1.85,3.2,3.2,0.15,'#efe6c8'],[-0.15,14,2,0.3,1.4,0.1,INK],[-0.15,14,2,1.2,0.3,0.1,INK],
  [-1.2,3,1.65,2.4,7,0.1,d],[-0.3,4,1.75,0.6,4,0.1,g],[-0.8,3.4,1.8,1.6,1.6,0.12,g],[-2.2,0,-1.8,4.4,0.8,3.6,d]]; }
function w18Books(R){ const b=[]; let y=0; const c=['#8a3a4a','#3a5a8a','#5a7a3a','#8a6a2a','#5a3a7a'];
  for(let i=0;i<3+((R()*3)|0);i++){ const w=3+R()*1.6, h=0.7+R()*0.4; b.push([-w/2+(R()-0.5)*0.8,y,-1.4,w,h,2.8,pick(R,c)],[-w/2+0.2,y+0.15,1.42,w-0.4,h-0.3,0.05,'#efe6c8']); y+=h; } return b; }
function w18Chair(){ const r='#6a2a4a',d='#3a1a2a',w='#4a2a1a'; return [[-2.6,0,-2.4,0.6,2.6,0.6,w],[2,0,-2.4,0.6,2.6,0.6,w],[-2.6,0,1.8,0.6,2.6,0.6,w],[2,0,1.8,0.6,2.6,0.6,w],[-2.8,2.6,-2.6,5.6,1.4,5.2,r],
  [-2.8,4,-2.6,5.6,6.4,1.4,r],[-2.2,10.4,-2.4,4.4,1,1,d],[-3.4,2.6,-2.6,0.8,3.4,5.2,d],[2.6,2.6,-2.6,0.8,3.4,5.2,d]]; }
/* the far view's bare tree, in tiles */
function w18Twig(list,x,y,z,s,col){
  list.push([x-0.2*s,y,z,0.4*s,2.3*s,0.4,col],[x+0.05*s,y+2.1*s,z,0.28*s,1.6*s,0.4,col],[x-1.1*s,y+1.5*s,z,1*s,0.2*s,0.4,col],[x-1.2*s,y+1.6*s,z,0.2*s,1*s,0.4,col],
    [x+0.2*s,y+2.2*s,z,1.3*s,0.2*s,0.4,col],[x+1.3*s,y+2.3*s,z,0.2*s,0.9*s,0.4,col],[x-0.6*s,y+3.1*s,z,0.8*s,0.18*s,0.4,col],[x-0.65*s,y+3.2*s,z,0.18*s,0.7*s,0.4,col],[x+0.3*s,y+3.5*s,z,0.6*s,0.16*s,0.4,col]); }
/* a crooked house far off, with lit windows: k is its size, d and r the colours of wall and roof */
function w18House(S,cx,by,z,k,d,r,R){
  const far=S.far,g=S.glowFar,win=pick(R,['#ffd76a','#ffc85a','#ffb04a']);
  far.push([cx-2*k,by,z-1.5,4*k,3.4*k,3,d],[cx-2.5*k,by+3.4*k,z-1.8,5*k,0.7*k,3.6,r],[cx-1.8*k,by+4.1*k,z-1.5,3.8*k,0.7*k,3,r],[cx-1*k,by+4.8*k,z-1.2,2.4*k,0.6*k,2.4,r],[cx+0.9*k,by+3.6*k,z-0.6,0.7*k,2.4*k,1.2,d],[cx-0.5*k,by,z+1.5,1*k,1.7*k,0.1,r]);
  if(R()<0.8) g.push([cx-1.5*k,by+1.5*k,z+1.52,0.8*k,1*k,0.1,win]); g.push([cx+0.7*k,by+1.6*k,z+1.52,0.8*k,1*k,0.1,win]); if(R()<0.5) g.push([cx-0.3*k,by+3.6*k,z+1.85,0.6*k,0.6*k,0.1,win]); }
/* the skins: a pumpkin that rolls out of the hatches, an owl on a Swoop's rules, a bat for a flock */
function w18RollPumpkin(){ const c='#f0831f',d='#c45c12',g='#ffe14d'; return [[-3,-3.2,-3,6,6.4,6,c],[-3.7,-2.6,-2.4,7.4,5.2,4.8,c],[-1.3,-3.3,-3.1,0.5,6.6,6.2,d],[0.9,-3.3,-3.1,0.5,6.6,6.2,d],[-0.4,3.2,-0.4,0.8,1.2,0.8,'#5f8a3a'],
  [-2.2,0.2,3.05,1.3,1.1,0.12,g],[0.8,0.2,3.05,1.3,1.1,0.12,g],[-2,-1.8,3.05,4,0.8,0.12,g],[-1.1,-1.1,3.05,0.6,0.5,0.12,g],[0.6,-1.1,3.05,0.6,0.5,0.12,g]]; }
function w18Owl(){ return mSwoop('#7a6a8a','#4a3a5a','#ffc928').concat([[-1.9,5.4,1.4,1,1.4,1,'#4a3a5a'],[0.9,5.4,1.4,1,1.4,1,'#4a3a5a'],[-1.4,1.2,2.8,2.8,1.6,0.3,'#bfb0cf']]); }
function w18OwlWing(sx){ return mSwoopWing(sx,'#4a3a5a','#9a8aaa'); }
function w18BatKite(c){ const k='#2c2447',d='#1c1233';
  return [[-1.6,-1.2,-1.2,3.2,2.6,2.4,k],[-1.2,1.4,-0.6,0.8,1,0.8,k],[0.4,1.4,-0.6,0.8,1,0.8,k],[-1,0,1.2,0.7,0.7,0.2,'#ff4f7b'],[0.3,0,1.2,0.7,0.7,0.2,'#ff4f7b'],
    [-6.4,-0.2,-0.8,4.8,0.6,1.6,d],[-7.6,-1,-0.6,1.4,1.4,1.2,d],[1.6,-0.2,-0.8,4.8,0.6,1.6,d],[6.2,-1,-0.6,1.4,1.4,1.2,d],[-0.6,-1.8,-0.4,1.2,0.6,0.8,c]]; }
/* bats a long way off, for the scenery to flap */
function w18FarBat(c){ return [[-1,-0.8,-1.4,2,1.8,2.8,c],[-0.8,1,-0.2,0.5,0.7,0.5,c],[0.3,1,-0.2,0.5,0.7,0.5,c]]; }
function w18FarBatWing(sx,c){ return sx>0?[[0,0,-1.2,4.6,0.5,2.4,c],[4.6,0,-0.5,1.4,0.4,1.4,c]]:[[-4.6,0,-1.2,4.6,0.5,2.4,c],[-6,0,-0.5,1.4,0.4,1.4,c]]; }

/* ---------- the Dangle ---------- */
/* A fat spider on a thread of silk. It lets itself down and climbs back up for ever, `len` tiles below the tile it
   hangs from, so the thread shows where it will be. It can be stomped. Options: len, sp (how fast, default 1.5),
   phase. Put it in the tile just under what its thread is tied to (a block, or a branch of blocks in the air). */
function w18mDangle(){ const b='#2c2447',l='#4a3a7a',r='#ff4f7b';
  return [[-2.6,-2.6,-2.4,5.2,4.4,4.8,b],[-2,1.8,-1.8,4,1,3.6,l],[-1.8,-3.2,-1.6,3.6,0.6,3.2,l],[-1.4,-1.6,2.4,1.2,1.2,0.3,WHITE],[0.2,-1.6,2.4,1.2,1.2,0.3,WHITE],[-1,-1.4,2.6,0.6,0.7,0.2,INK],[0.5,-1.4,2.6,0.6,0.7,0.2,INK],
    [-1.2,-0.4,2.4,2.4,1.2,0.3,r],[-0.6,-2.6,2.4,0.4,0.6,0.3,WHITE],[0.2,-2.6,2.4,0.4,0.6,0.3,WHITE],
    [-5.6,0.4,-0.4,3,0.6,0.8,b],[-6,-2.6,-0.4,0.6,3.2,0.8,b],[2.6,0.4,-0.4,3,0.6,0.8,b],[5.4,-2.6,-0.4,0.6,3.2,0.8,b],[-5,-1.2,1,2.4,0.5,0.7,b],[-5.2,-3.6,1,0.5,2.6,0.7,b],[2.6,-1.2,1,2.4,0.5,0.7,b],[4.7,-3.6,1,0.5,2.6,0.7,b]]; }
function w18mSilk(){ return [[-0.12,0,-0.12,0.24,8,0.24,'#d5d9f5']]; }
defEnemy('hollowDangle',{w:0.8,h:0.7,stomp:true,fly:true,
  init(e,d){ e.oy=d.y+1; e.len=d.len||4; e.sp=d.sp||1.5; e.t=d.phase||0; e.y=e.oy-1; },
  mesh(){ const g=new T.Group(), u=g.userData; u.body=vmesh('w18Dangle',w18mDangle); u.body.position.y=0.35; u.silk=vmesh('w18Silk',w18mSilk); u.silk.castShadow=false; g.add(u.body,u.silk); return g; },
  tick(e){ const u=0.5-0.5*Math.cos(e.t*e.sp); e.y=e.oy-1-(e.len-1)*u; },
  anim(e,m,dt,time){ const u=m.userData; u.silk.position.y=0.6; u.silk.scale.y=Math.max(0.05,e.oy-e.y-0.6);
    u.body.rotation.z=Math.sin(time*3+e.oy)*0.12; const s=Math.sin(e.t*e.sp); u.body.scale.set(1,1+Math.max(0,s)*0.08,1); }});

/* ---------- Jack ---------- */
/* A pumpkin out for a walk with a candle in his head: his face lights the ground round him (and the dark, in a dark
   level). He plods his beat, turns round at walls and before the edge of anything, and can be stomped. */
function w18mJack(){ const c='#f0831f',d='#c45c12',g='#ffe14d',k='#5f8a3a';
  return [[-3.2,1.4,-3,6.4,5.4,6,c],[-3.8,2,-2.4,7.6,4.2,4.8,c],[-1.4,1.3,-3.1,0.5,5.6,6.2,d],[1,1.3,-3.1,0.5,5.6,6.2,d],[-0.5,6.8,-0.5,1,1.4,1,k],[0.3,7.6,-0.5,1.8,0.6,1,k],
    [-2.6,0,-1,1.6,1.6,2,'#3a2a4a'],[1,0,-1,1.6,1.6,2,'#3a2a4a'],[-4.6,3,-0.6,1,2.6,1.2,k],[3.6,3,-0.6,1,2.6,1.2,k]]; }
function w18mJackFace(){ const g='#ffe14d',h='#fff3b0'; return [[-2.4,4.2,3.05,1.4,1.2,0.15,g],[1,4.2,3.05,1.4,1.2,0.15,g],[-0.4,3.4,3.05,0.8,0.6,0.15,h],[-2.2,2.2,3.05,4.4,0.8,0.15,g],[-1.4,3,3.05,0.6,0.4,0.15,g],[0.8,3,3.05,0.6,0.4,0.15,g]]; }
defEnemy('hollowJack',{w:0.9,h:0.95,stomp:true,fireproof:true,
  init(e){ e.vx=-1.2; },
  mesh(){ const g=G1('w18Jack',w18mJack); g.add(vmesh('w18JackFace',w18mJackFace,MAT.glow)); return g; },
  tick(e,dt){ if(ledgeAhead(e)) e.vx=-e.vx; walk(e,dt); },
  anim(e,m,dt,time){ m.rotation.y=(e.vx<0?-1:1)*0.5; m.rotation.z=Math.sin(time*6+e.x)*0.08; m.position.y=e.y+Math.abs(Math.sin(time*6+e.x))*0.06;
    if(onScreen(e)) glowAt(e.x,e.y+0.6,0.7,0xffa040,0.9+Math.sin(time*13+e.x)*0.12,5.5); }});

/* ---------- Count Boohoo, the world's boss ---------- */
/* A great weeping ghost in a top hat and an opera cape, with his handkerchief always out */
function w18bBoohoo(){ const b=mGhost().concat(mGhostHands()), k='#2c2447', c='#7a2a5a', l='#a8ccff';
  b.push([-3,8.5,-2.4,6,0.6,4.8,k],[-2,9.1,-1.6,4,2.6,3.2,k],[-2,9.1,1.6,4,0.7,0.1,'#ff4f7b'],
    [-3.6,5.6,-2.8,7.2,1.2,1,c],[-3.8,1,-3,0.8,5.2,1,c],[3,1,-3,0.8,5.2,1,c],[-3.4,6.4,-1.8,1,1.2,2,c],[2.4,6.4,-1.8,1,1.2,2,c],
    [-2.4,6.5,2.6,2,0.5,0.3,k],[0.4,6.5,2.6,2,0.5,0.3,k],[-2.2,3,2.6,0.6,2.2,0.2,l],[1.6,3,2.6,0.6,2.2,0.2,l],[-1.2,2,2.6,2.4,0.6,0.3,k],[-0.8,1.6,2.6,1.6,0.4,0.3,k],
    [3.4,4.6,0.6,1.8,1.4,0.4,WHITE],[3.8,3.2,0.7,1.2,1.4,0.3,'#e6e9ff']); return b; }
function w18Tear(){ return [[-1,-1.2,-1,2,2.2,2,'#7fc0ff'],[-0.6,1,-0.6,1.2,1,1.2,'#a8d8ff'],[-0.3,2,-0.3,0.6,0.8,0.6,'#e0f2ff'],[-0.5,0,1,0.5,0.6,0.1,WHITE]]; }
const w18BooMat=voxMat({transparent:true,opacity:1,emissive:0x444466});
/* He fades to a wisp and drifts over the hero weeping, and his tears fall: dodge them. Then he slips away to the far
   end of the chapel yard, shows himself and wails (the tell), and swoops the length of the yard along the ground: jump
   him. At the other wall he sinks down sobbing into his handkerchief for a good two seconds: stomp him then. Faded, he
   cannot be touched at all. The crosser he gets, the faster he swoops and the harder he cries. */
defBoss('boohoo','Count Boohoo','Count Boohoo blows his nose, says it was only the onions, and floats off through the chapel wall. Behind it, a shadow with red shoes is tapping on the glass!',{
  init(e,d){ bossInit(e,d); e.w=2; e.h=2.2; e.st='fade'; e.stT=2.2; e.y=7.6; e.alpha=0.3; e.spiky=true; e.side=1; e.tear=0.6; e.ex=e.x; },
  mesh(){ const g=new T.Group(), m=vmesh('w18Boohoo',w18bBoohoo,w18BooMat); m.castShadow=false; m.scale.setScalar(2.3); g.add(m); return g; },
  box:e=>e.st==='fade'||e.st==='go'?null:[e.y,e.h],
  tick(e,dt){ const p=player, rage=(e.hp0-e.hp)/e.hp0; e.inv=Math.max(0,e.inv-dt); e.stT-=dt; e.vx=0;
    e.spiky=e.st!=='tired';
    if(e.st==='walk'){ e.st='fade'; e.stT=2; }
    if(e.st==='fade'){ const tx=clamp(p.x+(e.n%2?3:-3),e.x0+1,e.x1-1); e.x+=clamp(tx-e.x,-1,1)*4*dt; e.y+=(7.6-e.y)*Math.min(1,dt*3);
      e.tear-=dt; if(e.tear<=0){ e.tear=0.75-rage*0.35; soundAt(e.x); throwAt(e.x+(Math.random()-0.5)*1.6,e.y+0.4,(Math.random()-0.5)*1.2,-1,w18Tear,'w18Tear',{g:9,r:0.3,col:'#9fd0ff',glow:true}); }
      if(e.stT<=0){ e.st='go'; e.side=p.x<(e.x0+e.x1)/2?1:-1; e.ex=e.side>0?e.x1-1.2:e.x0+1.2; } }
    else if(e.st==='go'){ e.x+=clamp(e.ex-e.x,-1,1)*Math.min(Math.abs(e.ex-e.x),11*dt); e.y+=(2-e.y)*Math.min(1,dt*4);
      if(Math.abs(e.ex-e.x)<0.1&&e.y<2.15){ e.y=2; e.st='wail'; e.stT=1.1-rage*0.2; soundAt(e.x); sfx.ghost(); sfx.bossRoar(); } }
    else if(e.st==='wail'){ e.y=2; if(Math.random()<dt*14) spawnPart(e.x+(Math.random()-0.5)*1.6,e.y+1.6,0.6,'#9fd0ff',(Math.random()-0.5)*2,2,0,0.4,0.12,-0.8);
      if(e.stT<=0){ e.st='swoop'; e.vx=-e.side*(7+rage*2.4); } }
    else if(e.st==='swoop'){ e.vx=-e.side*(7+rage*2.4); e.x+=e.vx*dt; e.y=2;
      if(Math.random()<dt*20) spawnPart(e.x+e.side*1.2,e.y+0.4+Math.random()*1.4,0,'#d5d9f5',e.side*2,0.3,0,0.5,0.14,0);
      const end=e.side>0?e.x0+1.2:e.x1-1.2; if((e.side>0&&e.x<=end)||(e.side<0&&e.x>=end)){ e.x=end; e.st='tired'; e.stT=2.5-rage*0.4; e.n++; shake(0.2); soundAt(e.x); sfx.thud(); } }
    else if(e.st==='tired'){ e.y=2; if(e.stT<=0){ e.st='fade'; e.stT=2.4-rage*0.6; e.tear=0.5; } }
    else if(e.st==='hurt'){ e.y+=(7.6-e.y)*Math.min(1,dt*2); if(e.stT<=0){ e.st='fade'; e.stT=1.6-rage*0.4; e.tear=0.8; } }
    e.x=clamp(e.x,e.x0,e.x1); },
  hurt(e){ e.st='hurt'; e.stT=1; soundAt(e.x); sfx.ghost(); },
  anim(e,m,dt,time){ const q=m.children[0], a=e.st==='fade'||e.st==='go'?0.26:e.st==='hurt'?0.6:1; e.alpha+=(a-e.alpha)*Math.min(1,dt*6); w18BooMat.opacity=e.alpha;
    const face=e.st==='swoop'?-e.side:e.st==='wail'?-e.side:(player.x>e.x?1:-1);
    m.position.y=e.y+(e.st==='tired'?-0.25:e.st==='swoop'?0.1:Math.sin(time*3)*0.15); q.rotation.y=face*0.6;
    q.rotation.z=e.st==='tired'?Math.sin(time*8)*0.1:e.st==='wail'?Math.sin(time*40)*0.07:e.st==='swoop'?e.side*0.25:0;
    const k=e.st==='tired'?0.88+Math.sin(time*10)*0.03:1; q.scale.set(2.3/Math.sqrt(k),2.3*k,2.3/Math.sqrt(k));
    if(e.st==='tired') bossStars(e,time); bossBlink(e,m,time); }});

/* ---------- the theme ---------- */
THEMES.hollow={ music:'hollow', air:'crickets',
  sky:['#060822','#131a54','#39489c'], skyMid:0.42, stars:0.95, shoot:1, glowCol:0xc8d4ff, sunGlow:0.55,
  disc:['#e8ecff',null,'#8a92c9'], moonY:12.5, cloud:0.25, cloudCol:'#3a4488', cloudShade:'#1e2558', cloudY:0.7,
  fog:0x2a3880, fogNear:14, fogFar:130,
  hemiSky:0xa9b6ff, hemiGround:0x4a3a78, hemiI:0.62, sunI:0.42, sunCol:0xb4c4ff, sunDir:[-0.38,0.8,0.5],
  top:'#36606a', topS:['#3f6e76','#2f5660','#467a7e','#335c66'], dirt:'#4b3472', dirtS:['#573f84','#3e2a60','#634a92'], cap:'#36606a', capL:'#5a9a94', capD:'#2a1c46',
  brick:['#8a62b4','#4a2f72','#b894dc'], hard:['#7078a4','#a2a9d2','#434a74'], pipe:['#56c46a','#c2f7a8','#2f8a48','#0f3018'],
  semi:'plank', plat:['#c79af0','#7448b0'], dust:'#c9c4f0', back:-6, fringe:['#467a7e','#36606a','#5a9a94'],
  liquid:{kind:'goo',a:'#27b84f',b:'#d6ff8a',op:1,mask:0.4,flow:0.5,glint:'#d6ff8a'}, pool:{kind:'water',a:'#3a5aa8',b:'#a8c8ff',op:0.7},
  bloom:1.05, hi:0.24, vig:0.5, sat:1.1, rays:0.3, ao:0.85, grade:{shadow:[0.92,0.94,1.12],high:[1.04,1.0,1.02]},
  /* graves crack, the ghost train is a black coach with gold lamps, ropes are strands of web, doors are the
     crooked house's own */
  crack:['#8388b0','#a4a9cc','#5d6189'], cart:['#2c2447','#ffcf6a','#5a4f86'], rail:['#8a8aa3','#3d3566'], rope:['#c9c4f0','#8a86b0','#ffcf6a'],
  door:['#3a2a4a','#6a3a5a','#ffcf6a'], bumper:['#f0831f','#ffe14d','#5f8a3a'], kiteCols:['#ff4f7b','#ffe14d','#c79aff','#5ff2d0','#ff9a3d'],
  stackCols:['#8388b0','#a4a9cc','#c9c4f0'], rollerCol:'#f0831f', wispCol:0xa8ffe6, heapCol:'#4b3472',
  skins:{roller:w18RollPumpkin,swoop:w18Owl,swoopWL:()=>w18OwlWing(-1),swoopWR:()=>w18OwlWing(1),kite:w18BatKite},
  w18:{hill:'#222a70',hill2:'#181c52',ink:'#0c0c28',moor:'#11122e',mist:'#4f5cb4',mote:'#cfffb0',wisp:'#a8ffe6'},
  looks:[null,
    /* 18-2: a green fog over the bog */
    {sky:['#04161c','#0e3840','#3f8a7a'],fog:0x2f6a64,fogNear:9,fogFar:95,hemiSky:0xa8f0d8,hemiGround:0x3a5a66,sunCol:0xb8ffdc,stars:0.6,glowCol:0xc8ffd8,
      disc:['#d8ffe8',null,'#7ab89a'],moonY:11,cloudCol:'#1c4a50',cloudShade:'#0d2a30',air:'frogs',grade:{shadow:[0.9,1.02,1.02],high:[1.02,1.04,0.98]},
      w18:{hill:'#12393e',hill2:'#0d2a30',ink:'#07191e',moor:'#0b2428',mist:'#4f9a90',mote:'#d8ff9a',wisp:'#c8ff9a'}},
    /* 18-3: a purple night with the northern lights, for the ghost train */
    {sky:['#0f0628','#2a1260','#6a3aa6'],fog:0x4a2c84,hemiSky:0xd0b0ff,hemiGround:0x4a2f70,sunCol:0xd8c0ff,band:'#2fd6a0',stars:1,glowCol:0xe0c8ff,
      disc:['#fff0f8',null,'#b08ac9'],moonY:13.5,cloudCol:'#34207a',cloudShade:'#1e0f48',air:'wind',
      w18:{hill:'#2a1660',hill2:'#1e0f48',ink:'#120830',moor:'#170a38',mist:'#7458b8',mote:'#ffd0ff',wisp:'#ffc0f0'}},
    /* 18-4: inside the crooked house, by candlelight */
    {sky:['#070618','#141034','#2a2058'],fog:0x1c1430,fogNear:18,fogFar:120,hemiSky:0xffd2a0,hemiGround:0x6a4a3a,hemiI:0.66,sunI:0.36,sunCol:0xffc890,sunDir:[-0.3,0.85,0.55],stars:0,hi:0.2,disc:null,cloud:0,air:'drips',
      top:'#6a4a3a', topS:['#5f4234','#74503f','#684636','#5a3e30'], cap:'#6a4a3a', capL:'#9a7058', capD:'#3a2418', dirt:'#3d3060', dirtS:['#352a54','#463870','#2f254a'], stone:true, fringe:null,
      darkAmb:0x2a2040, grade:{shadow:[0.96,0.92,1.08],high:[1.08,1.0,0.92]},
      w18:{hill:'#1b1d52',hill2:'#14153e',ink:'#0c0c28',moor:'#11122e',mist:'#4f5cb4',mote:'#ffe0a0',wisp:'#ffd76a'}},
    /* 18-5: a storm-violet night over the chapel, rain coming */
    {sky:['#12082c','#3a1c6e','#8450b4'],fog:0x4c3288,fogNear:12,fogFar:110,hemiSky:0xc8a8ff,hemiGround:0x4a2a6a,sunCol:0xe0c8ff,sunDir:[-0.5,0.7,0.5],stars:0.3,shoot:0,
      disc:['#f0e0ff',null,'#9a7ac9'],moonY:13,cloud:0.6,cloudCol:'#3c2484',cloudShade:'#200f4c',cloudY:0.6,air:'rain',storm:1,
      w18:{hill:'#2c1764',hill2:'#200f4c',ink:'#130830',moor:'#190b3a',mist:'#7a58c0',mote:'#e0d0ff',wisp:'#d8b8ff'}}],
  /* The far view: hills with bare trees and the crooked chapel on the highest, crooked houses with lit windows on the
     nearer ones, graves and fences in silhouette close behind the lane, banks of mist drifting low, bats crossing the
     moon, and will-o'-wisps behind the lane. Inside the crooked house (a level that says `house`) it is the back wall
     instead: striped paper, panelling, portraits whose eyes glow, tall windows full of moonlight, candelabra lit. */
  scenery(S,R){
    const W=S.W, far=S.far, C=TH.w18, Lv=S.L;
    if(Lv.house){
      const z=-7.5;
      for(let x=-40;x<W+40;x+=1) far.push([x,3.2,z,1.02,30,0.6,(x&1)?'#3d2a5a':'#4a3470']);
      far.push([-40,-2,z+0.1,W+80,5.2,0.7,'#3a2418'],[-40,3.1,z+0.3,W+80,0.5,0.8,'#5a3a2a'],[-40,15.4,z+0.3,W+80,1,1,'#3a2418'],[-40,8.6,z+0.2,W+80,0.3,0.6,'#5a3a2a']);
      for(let x=-36;x<W+40;x+=9) far.push([x,-2,z+0.4,0.4,5.2,0.6,'#2a1a10']);
      for(let x=-30+R()*6,i=0;x<W+30;x+=13+R()*5,i++){
        if(i%2===0){ /* a tall window and the moonlit night through it */
          far.push([x-0.3,5.2,z+0.6,4.6,0.4,0.6,'#3a2418'],[x-0.3,13.2,z+0.6,4.6,0.4,0.6,'#3a2418'],[x-0.3,5.2,z+0.6,0.4,8.4,0.6,'#3a2418'],[x+3.9,5.2,z+0.6,0.4,8.4,0.6,'#3a2418'],[x+1.8,5.6,z+0.66,0.3,7.6,0.4,'#3a2418'],[x+0.1,9.2,z+0.66,3.8,0.3,0.4,'#3a2418']);
          S.glowFar.push([x+0.1,5.6,z+0.62,3.8,7.6,0.1,'#2a3a7a'],[x+2.4,10.2,z+0.64,1.2,1.2,0.08,'#e8ecff']);
          S.addShaft(x+2,2,-4-R()*1.5,2.8,8,'#9aaaff',-0.5); }
        else { /* a portrait in a gilt frame, its eyes following */
          const pw=2.6+R()*0.8, ph=3.2+R()*0.6, py=8.4+R()*1.4;
          far.push([x,py,z+0.6,pw+0.6,ph+0.6,0.3,'#c9a85a'],[x+0.3,py+0.3,z+0.7,pw,ph,0.25,pick(R,['#2a1a3a','#1a2a3a','#3a1a2a'])],[x+0.3+pw*0.25,py+0.3,z+0.8,pw*0.5,ph*0.55,0.2,pick(R,['#6a5a8a','#8a6a5a','#5a7a8a'])]);
          S.glowFar.push([x+0.3+pw*0.32,py+0.3+ph*0.42,z+0.98,0.22,0.22,0.05,'#ffe14d'],[x+0.3+pw*0.6,py+0.3+ph*0.42,z+0.98,0.22,0.22,0.05,'#ffe14d']); } }
      /* candelabra on the wall, the light to see by */
      for(let x=4;x<W;x+=11){ const cx=x*8+4; put(S.near,w18Candelabrum(),cx,2*8+40,-5.5*8); put(S.glow,w18CandelabrumLit(),cx,2*8+40,-5.5*8); lamps.push({x:x+0.5,y:8.6,z:-4.4,col:0xffb45a,power:1.8,reach:10}); }
      for(let x=-30;x<W+30;x+=8) far.push([x,16.4,-7,0.8,0.8,7.6,'#2a1a10']);
      S.addMotes(C.mote,Math.round(W*0.25),0.06,0.05,true);
      return; }
    far.push([-70,-4,-96,W+140,5.4,96+TH.back-0.15,C.moor]);
    /* far hills, the crooked chapel standing on one of them */
    const mx=Lv.w18chapel===undefined?W*0.5+R()*24:Lv.w18chapel;
    for(let x=-60;x<W+60;x+=20+R()*22){ const z=-50-R()*30, w=16+R()*18, top=4+R()*5;
      hill(far,x,top,z,w,C.hill,R,false);
      for(let k=0;k<3;k++) if(R()<0.6) w18Twig(far,x+(R()-0.5)*w*0.3,top-0.2,z,1+R()*0.8,C.hill2); }
    hill(far,mx,9.5,-58,34,C.hill2,R,false); put(far,recolor(scaled(w18Chapel(),0.55),{'#6a6f9a':C.ink,'#55597c':shade(C.ink,1.3),'#2c2447':shade(C.ink,0.8),'#3d3566':shade(C.ink,1.15)}),mx,9.3,-57); put(S.glowFar,scaled(w18ChapelGlow(),0.55),mx,9.3,-57);
    put(far,recolor(scaled(w18FaceTree(),0.4),{'#3d3566':C.ink,'#4a4070':C.ink}),mx-14,8,-56); put(S.glowFar,scaled(w18FaceTreeEyes(),0.4),mx-14,8,-56);
    /* nearer hills with crooked houses, crosses and trees */
    for(let x=-40;x<W+40;x+=15+R()*16){ const z=-22-R()*14, w=12+R()*12, top=2.6+R()*2.6;
      hill(far,x,top,z,w,C.hill2,R,false);
      const q=R();
      if(q<0.4) w18House(S,x+(R()-0.5)*2,top-0.15,z,0.8+R()*0.5,C.ink,shade(C.ink,0.7),R);
      else if(q<0.75){ w18Twig(far,x-1,top-0.2,z,1.5+R(),C.ink); if(R()<0.6) w18Twig(far,x+2.2,top-1.2,z+1,1.1+R()*0.6,C.ink); }
      else for(let k=0;k<4;k++){ const gx=x-2.4+k*1.5+R()*0.5, gy=top-0.3-Math.abs(k-1.5)*0.5; far.push([gx,gy,z+1,0.22,1.2,0.3,C.ink],[gx-0.3,gy+0.7,z+1,0.82,0.2,0.3,C.ink]); } }
    /* close behind the shelf: big bare trees, stones and runs of fence, all in silhouette */
    for(let x=-20;x<W+20;x+=6+R()*9){ const z=-8.5-R()*5, q=R();
      if(q<0.5) w18Twig(far,x,1.3,z,2.2+R()*1.8,C.ink);
      else if(q<0.75) for(let k=0;k<3;k++){ const gx=x+k*1.7+R()*0.6; if(R()<0.5) far.push([gx,1.3,z,0.9,1.3+R()*0.5,0.4,C.ink],[gx+0.15,2.6,z,0.6,0.35,0.4,C.ink]); else far.push([gx+0.3,1.3,z,0.3,2,0.4,C.ink],[gx-0.1,2.5,z,1.1,0.28,0.4,C.ink]); }
      else { for(let k=0;k<7;k++) far.push([x+k*0.8,1.3,z,0.14,1.7,0.14,C.ink]); far.push([x,2.5,z,5,0.14,0.14,C.ink],[x,1.7,z,5,0.12,0.14,C.ink]); } }
    /* mist lying low and drifting, and dark clouds */
    for(let x=-50;x<W+50;x+=7+R()*9){ const w=8+R()*12, c=C.mist, m=new T.Mesh(tmpGeo(voxGeo([[0,0,0,w,0.3,2,c],[w*0.15,0.3,0.2,w*0.5,0.22,1.6,c],[w*0.3,-0.22,0.1,w*0.6,0.22,1.8,shade(c,0.85)],[w*0.55,0.3,0.3,w*0.25,0.16,1.4,shade(c,0.92)]],1)),MAT.soft);
      m.position.set(x,1.5+R()*1.2,-10-R()*38); world.add(m); clouds.push({m,v:0.12+R()*0.3}); }
    if(TH.cloud) for(let x=-50;x<W+50;x+=16+R()*18) S.addCloud(x,9+R()*8,-34-R()*36,R,TH.cloudCol,0.15+R()*0.2);
    if(TH.disc) skyDisc(TH.disc,null,TH.moonY||12.5,1.2);
    /* bats crossing the sky */
    for(let i=0;i<Math.ceil(W/30);i++){ const g=new T.Group(), k=C.ink, wl=new T.Mesh(geo('w18batL'+k,()=>w18FarBatWing(-1,k)),MAT.soft), wr=new T.Mesh(geo('w18batR'+k,()=>w18FarBatWing(1,k)),MAT.soft);
      g.add(new T.Mesh(geo('w18bat'+k,()=>w18FarBat(k)),MAT.soft),wl,wr);
      const z=-7-R()*12, y0=8.5+R()*4.5, v=(R()<0.5?-1:1)*(2+R()*1.6), ph=R()*9; g.position.set(R()*W,y0,z); g.rotation.y=v>0?Math.PI/2:-Math.PI/2; world.add(g);
      critters.push({tick(dt,time){ g.position.x+=v*dt; if(g.position.x>W+30) g.position.x=-30; else if(g.position.x<-30) g.position.x=W+30; g.position.y=y0+Math.sin(time*1.1+ph)*1.1+Math.sin(time*3.7+ph)*0.25; const f=Math.sin(time*13+ph)*0.75; wl.rotation.z=-f; wr.rotation.z=f; }}); }
    /* will-o'-wisps drifting behind the lane */
    for(let i=0;i<Math.ceil(W/24);i++){ const m=new T.Mesh(geo('w18wisp'+C.wisp,()=>[[-1,-1,-1,2,2,2,C.wisp],[-0.5,1,-0.5,1,0.9,1,shade(C.wisp,1.2)],[-0.4,-1.6,-0.4,0.8,0.6,0.8,C.wisp]]),MAT.glow);
      const x0=R()*W, y0=3.6+R()*4, z=-1.7-R()*3.6, ph=R()*9, sp=0.25+R()*0.35; world.add(m);
      critters.push({tick(dt,time){ m.position.set(x0+Math.sin(time*sp+ph)*3.5,y0+Math.sin(time*sp*2.3+ph)*0.9,z); m.rotation.y=time*1.5; }}); }
    S.addMotes(C.mote,Math.round(W*0.3),0.085,0,true);
    if(TH.storm){ S.addWeather('rain',{n:120,op:0.45,cols:['#b8a8e8']});
      /* now and then the lightning: the sky flashes white for a moment */
      critters.push({t:4,tick(dt){ this.t-=dt; if(this.t<=0){ this.t=5+Math.random()*6; if(typeof flash==='function') flash(0.22); } }}); }
    else if(Lv.stage===0) S.addWeather('leaf',{n:24,cols:['#d9742a','#b8502a','#e0a83a','#5a4f86']});
    else S.addWeather('firefly',{n:36});
  },
  /* Beside the lane: lanterns at a steady pace, bare trees (some with faces), graves with candles, grinning pumpkins,
     mushrooms that glow, cobwebs, a well, a scarecrow, iron fences. Inside the house: a clock, chairs, books and candles. */
  decor(S,D,R){
    const r=R(), y=D.ty*8, x=D.x, st=S.L.stage||0, yard=S.L.yard?1:0;
    const lampAt=(lx,ly,lz,col,power,reach)=>lamps.push({x:lx,y:ly,z:lz,col,power,reach});
    if(D.wet) return;
    if(S.L.house){
      if(r<0.06&&D.free(3)&&D.open) put(S.near,w18Clock(),D.jx(),y,D.zb(2.4,4.4));
      else if(r<0.16&&D.free(2)&&D.open) put(S.near,w18Chair(),D.jx(),y,D.zb(1.8,4.6));
      else if(r<0.28) put(S.near,w18Books(R),D.jx(),y,D.zb(1.4,5));
      else if(r<0.36){ const cx=D.jx(), cz=D.zb(1.4,4.8); put(S.near,w18Candle(),cx,y,cz); put(S.glow,w18Flame(),cx,y,cz); }
      else if(r<0.42&&D.free(2)&&D.open) put(S.near,w18Web(),D.jx(),y,D.zb(2,4.6));
      if(R()<0.08) put(S.near,scaled(w18Books(R),0.6),D.jx(),y,D.zf());
      return; }
    /* a lantern every so often, wherever there is room */
    if(x%([11,13,12,12,10][st]||11)===5&&D.free(3)&&D.open){ const lx=x*8+4, lz=-(2.2+R()*1.2)*8; put(S.near,scaled(w18Lantern(),1.4),lx,y,lz); put(S.glow,scaled(w18LanternLit(),1.4),lx,y,lz); lampAt(x+0.85,D.ty+2.7,0.7,0xffb45a,2.3,9.5); return; }
    /* a stretch of iron fence along the back of the shelf */
    if(Math.sin(x*0.29+st)+Math.sin(x*0.083+st*2)>(yard?0.2:0.95)&&D.free(1)) put(S.near,w18Fence(),x*8+4,y,-5.5*8);
    if(r<0.07&&D.free(6)&&D.open){ const tx=D.jx(), tz=D.zb(2.8,5); put(S.flora,scaled(w18Tree(R),1.25),tx,y,tz,0.4);
      if(R()<0.35){ put(S.near,w18Knot(),tx,y,tz); put(S.glow,w18KnotEyes(pick(R,['#c8ff9a','#ffe14d','#ff9ad0'])),tx,y,tz); } }
    else if(r<0.13+yard*0.16&&D.free(2)){ const gx=D.jx(), gz=D.zb(1.7,4.8), k=(R()*4)|0; put(S.near,w18Grave(k),gx,y,gz);
      if(R()<0.4){ put(S.near,w18Candle(),gx+3.2,y,gz+1.5); put(S.glow,w18Flame(),gx+3.2,y,gz+1.5); if(R()<0.5) lampAt(gx/8+0.4,D.ty+1.6,0.4,0xffb45a,1.1,6); } }
    else if(r<0.19+yard*0.16&&D.free(1)){ const s=0.75+R()*0.5, px=D.jx(), pz=D.zb(1.5,4.6); put(S.near,w18Pumpkin(s),px,y,pz); put(S.glow,w18PumpkinFace(s),px,y,pz); if(R()<0.6) lampAt(px/8,D.ty+1.7,0.5,0xff9430,1.4,6.5); }
    else if(r<0.27+yard*0.14){ const c=pick(R,['#5ff2d0','#8affb0','#c79aff']), mx=D.jx(), mz=D.zb(1.3,5); for(let k=0;k<1+((R()*3)|0);k++){ const s=0.5+R()*0.6, ox=mx+(R()-0.5)*5, oz=mz+(R()-0.5)*4; put(S.near,[[-0.5*s,0,-0.5*s,1*s,2*s,1*s,'#d9d4f5']],ox,y,oz); put(S.glow,w18Shroom(c,s),ox,y,oz); } }
    else if(r<0.29+yard*0.14&&D.free(2)&&D.open) put(S.near,w18Web(),D.jx(),y,D.zb(2,4.6));
    else if(r<0.298+yard*0.14&&D.free(3)&&D.open) put(S.near,w18Well(),x*8+4,y,D.zb(2.6,4.2));
    else if(r<0.312+yard*0.14&&D.free(3)&&D.open) put(S.flora,w18Scarecrow(),D.jx(),y,D.zb(2.4,4.6),0.25);
    else if(r<0.42+yard*0.1) put(S.flora,dTuft('#4f908a'),D.jx(),y,D.zb(1.2,5.4),1.4);
    else if(r<0.48+yard*0.1) put(S.near,dRock(pick(R,['#6a6f9a','#585c86'])),D.jx(),y,D.zb(1.2,5.2));
    else if(r<0.51+yard*0.1) put(S.near,dBones(),D.jx(),y,D.zb(1.2,4));
    const f=R();
    if(f<0.07){ const c=pick(R,['#5ff2d0','#c79aff']), fx=D.jx(), fz=D.zf(); put(S.near,[[-0.3,0,-0.3,0.6,1.1,0.6,'#d9d4f5']],fx,y,fz); put(S.glow,w18Shroom(c,0.42),fx,y,fz); }
    else if(f<0.17) put(S.near,scaled(dRock(pick(R,['#6a6f9a','#585c86'])),0.5),D.jx(),y,D.zf());
    else if(f<0.2) put(S.near,scaled(dBones(),0.6),D.jx(),y,D.zf());
  }
};

/* ---------- the levels ---------- */
/* 18-1: Lantern Lane. A moonlit walk through the graveyard to meet the hollow: Shyde the ghost (look at him and he
   hides), a Jack plodding with his candle, a bank with a hatch that rolls pumpkins down at you, a Dangle letting
   itself down from a branch of blocks, Rattles that pick themselves up again, an owl, and a bridge of old graves that
   crumble underfoot over the bog. A pipe by the gate leads down into the crypt. */
function w18l1(){
  const B=LevelBuilder(236,'hollow');
  B.room(0,203).room(208,235,0,15,true);
  B.ground(0,40).ground(45,86).ground(92,121).ground(132,203);
  B.coins(6,3,3).row(11,5,'?M?').enemy('hollowJack',19);
  /* the first ghost, alone, with room to try turning round */
  B.sign(23,'Shyde the ghost creeps up while your back is turned. Face him and he hides!');
  B.row(28,5,'B?B').enemy('ghost',36,6).row(38,6,'I').arc(40,4,6);
  /* the bank with the pumpkin hatch; blocks over it with the first drop on top */
  B.row(47,2,'H').ground(60,86,4).chute(60,2,3.6,-1).coins(51,5,4);
  B.row(66,7,'?B?').drop(67,9);
  /* a Dangle on its thread from a branch of blocks */
  B.row(71,10,'HHH').enemy('hollowDangle',72,9,{len:5.6}).enemy('bones',80,4);
  /* for Pip: coins far out over the bog */
  B.coins(86,9,8);
  B.enemy('swoop',99,8,{span:9});
  /* for Pogo: a plank too high to jump to */
  B.row(102,8,'==').coins(102,9,2);
  B.enemy('ghost',108,7).row(104,5,'B?B');
  B.checkpoint(113);
  B.row(117,5,'?M?');
  /* a bridge of old graves over the bog: they crumble underfoot */
  B.sign(119,'Old graves crumble underfoot. Keep moving!');
  B.row(122,2,'KKKKKKKKKK').coins(123,4,8);
  /* crumbling steps up to the second drop */
  B.row(136,5,'KK').row(139,8,'KK').coins(136,6,2).coins(139,9,2).drop(140,11).enemy('bones',145);
  B.enemy('ghost',150,7).enemy('hollowJack',154);
  /* for Blorp: a lone post on a block */
  B.row(157,5,'?H?').fill(158,6,158,13,HARD).coinCol(158,14,2);
  /* for Tumble: a crypt with a cracked door */
  B.fill(162,2,166,4,HARD).clear(163,2,165,3).cracked(162,2,162,3).coinBox(163,2,165,3);
  B.warp(170,2,'in').enemy('hollowJack',174).warp(177,3,'out',true);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(181,183).coins(181,3,3);
  B.goal(185);
  /* the crypt: coins by the coffins, and a raised tomb up to the third drop */
  B.fill(204,2,207,15,GROUND).ground(208,235).fill(208,2,208,15,HARD).fill(235,2,235,15,HARD);
  B.warp(210,2,'in',true).coinBox(214,3,217,4).row(219,13,'HHH').enemy('hollowDangle',220,12,{len:8}).fill(223,2,226,4,HARD).row(223,7,'====').coins(223,8,4).drop(225,10).row(224,12,'L').warp(231,2,'out');
  return B.L;
}
/* 18-2: Blink Bog. Green fog over the bog, where the red and blue graves change over on the beat by themselves. First
   a red bridge and a blue one, each to be waited for; then a stepping-stone with Shyde creeping up while you wait for
   the blue; after the checkpoint a staircase of red and blue up to a ledge with a drop, and a long crossing where you
   hop from colour to colour as they swap. An old tomb at the end has a cracked lid: pound in. */
function w18l2(){
  const B=LevelBuilder(244,'hollow');
  B.beat(3);
  B.ground(0,29).ground(38,52).ground(61,74).ground(83,84).ground(93,155).ground(176,243);
  B.coins(6,3,3).row(10,5,'?M?').enemy('hollowJack',20);
  B.sign(24,'Red and blue graves swap over on the beat: three ticks, then they change. Wait for your colour!');
  /* a red bridge, then a blue one */
  B.row(30,2,'RRRRRRRR').coins(31,4,6);
  B.row(42,5,'B?B').enemy('bones',48);
  B.row(53,2,'UUUUUUUU').drop(57,5);
  B.enemy('ghost',68,7).row(64,5,'?I?');
  /* a stepping-stone in the bog: Shyde creeps up while you wait for the blue */
  B.row(75,2,'RRRRRRRR').row(85,2,'UUUUUUUU').enemy('ghost',88,7);
  /* for Pip: coins far out over the bog */
  B.coins(76,9,16);
  B.enemy('batty',101,6,{rx:3}).row(104,5,'B?B');
  /* for Nutmeg: a Spikit pacing a ledge of coins */
  B.fill(108,6,113,6,HARD).enemy('spikit',111,7).coins(108,7,3);
  B.enemy('hollowDangle',118,9,{len:7.5}).row(117,10,'HHH');
  B.checkpoint(123);
  B.row(127,5,'?M?');
  /* a staircase of red and blue, up to a ledge and the second drop */
  B.row(131,4,'RRR').row(135,6,'UUU').row(139,8,'RRR').row(143,10,'UUU').row(147,10,'HHHH').coins(147,11,3).drop(150,11);
  /* for Pogo: a plank high over the ground */
  B.row(133,9,'==').coins(133,10,2);
  /* the long crossing: hop from colour to colour as they swap */
  B.row(156,2,'RRRR').row(161,3,'UUUU').row(166,2,'RRRR').row(171,3,'UUUU').enemy('batty',165,8,{rx:4,ry:1});
  B.enemy('bones',184).row(188,5,'B?B').enemy('ghost',194,7);
  /* the tomb with a cracked lid: pound in for the third drop */
  B.fill(198,2,202,4,HARD).clear(199,2,201,3).cracked(199,4,201,4).coins(199,2,1).drop(200,2).coins(201,2,1);
  B.enemy('hollowJack',207);
  B.stairs(211,4).fill(215,2,215,5,HARD);
  B.goal(220);
  return B.L;
}
/* 18-3: Shadow Run and the Ghost Train. Under the northern lights Smudge, the hero's own shadow, comes loose and does
   whatever he did a moment ago: the first half is a run (jumps, a bridge of crumbling graves, a Dangle to time) where
   standing about is the one thing not to do. He gives up at the checkpoint. Then the ghost train: two black coaches on
   rails over the bog, a flock of bats flying the other way to bounce on for a drop up in the sky, and a mausoleum
   whose door leads into the vault. */
function w18l3(){
  const B=LevelBuilder(270,'hollow');
  B.room(0,237).room(242,269,0,15,true);
  B.ground(0,22).ground(27,44).ground(50,70,4).ground(77,89,4).ground(90,130).ground(168,182,4).ground(206,237);
  B.coins(6,3,3).row(9,5,'?M?');
  B.sign(15,'Smudge! Your shadow has come loose and does what you did a moment ago. Keep moving!');
  B.enemy('shade',34,2,{until:119});
  B.row(31,5,'B?B').enemy('bones',40);
  /* a jump over the bog with the first drop at the top of it */
  B.arc(44,4,7).drop(47,7);
  B.enemy('swoop',62,10,{span:9});
  /* for Pogo: a plank high over the bank */
  B.row(56,11,'==').coins(56,12,2);
  /* a bridge of graves that crumble, which suits a hero who must not stop */
  B.row(71,3,'KKKKKK').coins(71,5,6);
  /* for Tumble: a cache behind a cracked stone in the bank */
  B.fill(84,4,88,6,HARD).clear(85,4,87,5).cracked(84,4,84,5).coinBox(85,4,87,5);
  B.enemy('hollowJack',96).row(99,5,'?B?').enemy('ghost',102,7);
  B.row(104,10,'HHH').enemy('hollowDangle',105,9,{len:7.4});
  /* for Rocko: coins on a bed of spikes */
  B.spikes(110,112).coins(110,3,3);
  B.checkpoint(121);
  B.row(125,5,'?M?');
  /* the first coach: over the bog and up, with bats flying the other way; bounce on one for the drop in the sky */
  B.sign(127,'The ghost train! Step aboard. Bats fly the other way: bounce off one!');
  B.cart(131,2,3,[[5,0],[6,5],[8,0],[6,-3],[9,0]]).flock(131,168,10,2.4,-1,0.5).coins(144,13,3).drop(152,13);
  /* for Pip: coins far out over the bog */
  B.coins(132,8,6);
  B.row(172,8,'B?B').enemy('batty',177,7,{rx:2}).enemy('hollowJack',179,4);
  /* the second coach: down to the gate of the graveyard */
  B.cart(183,4,3,[[6,0],[6,-2],[8,0]]).coins(190,7,4).enemy('batty',196,7,{rx:3});
  /* the mausoleum door, into the vault, and the way out of it by the gate */
  B.fill(207,2,211,6,HARD).clear(207,2,210,4).door(209,2,'vault').door(214,2,'back',true).fill(202,2,203,4,HARD).coins(202,5,2);
  B.goal(218);
  /* the vault: coins and a stair of coffins to the third drop, and a door out by the gate */
  B.fill(238,2,241,15,GROUND).ground(242,269).fill(242,2,242,15,HARD).fill(269,2,269,15,HARD);
  B.door(245,2,'vault',true).coinBox(248,3,251,4).stairs(254,3).row(258,7,'===').coins(258,8,3).drop(260,10).row(259,12,'L').door(265,2,'back');
  return B.L;
}
/* 18-4: The Crooked House. Inside, by candlelight (a mild dark level): pumpkins roll down the grand staircase from a
   hatch on the landing, a Dangle hangs in the library, and then the doors. In the hall of doors one leads round in a
   circle, one up to a gallery with a drop, and one, with coins over it, on into the dining hall. Shelves climb to a
   door into the attic. Then two rooms whose wrong doors send you back to the start of them: follow the coins. */
function w18l4(){
  const B=LevelBuilder(264,'hollow');
  B.set('house',1).set('dark',0.45).set('lightR',5.5);
  B.room(0,235).room(240,263,0,15,true);
  B.ground(0,61).ground(66,235);
  B.coins(6,3,3).row(10,5,'?M?').enemy('hollowJack',19);
  /* the grand staircase, pumpkins rolling down it from the hatch by the landing, and a footstool they break on */
  B.fill(25,2,25,2,HARD).stairs(28,4).fill(32,2,50,5,HARD).fill(51,2,52,7,HARD).chute(51,6,3.6,-1);
  B.coins(34,7,4).drop(41,9).enemy('ghost',46,9);
  /* the library: a hole in the floorboards, a bat, and a Dangle hanging from the chandelier */
  B.row(56,5,'?B?').enemy('batty',64,6,{rx:3}).enemy('bones',70);
  B.row(72,10,'HHH').enemy('hollowDangle',73,9,{len:5.6});
  /* for Pogo: a bookshelf too high to jump to */
  B.row(78,8,'==').coins(78,9,2);
  /* the hall of doors: one goes round in a circle, one up to the gallery, the one with coins over it goes on */
  B.sign(83,'Some doors here lead round in circles. The right one has coins over it!');
  B.door(86,2,'w18h1',true).door(92,2,'w18h1');
  B.door(100,2,'w18h2').coinCol(100,5,3).door(116,2,'w18h2',true);
  B.door(107,2,'w18h3').row(94,10,'HHHHHHH').door(95,11,'w18h3',true).coins(97,11,2).drop(99,12);
  B.enemy('ghost',104,8);
  B.fill(112,2,113,15,HARD);
  /* the dining hall */
  B.checkpoint(120).row(124,5,'?M?');
  B.row(128,4,'======').coins(128,5,6).enemy('hollowJack',131);
  /* shelves up to the attic door */
  B.row(136,5,'===').row(140,8,'===').row(135,11,'====').door(137,12,'w18att').coins(140,9,3);
  B.enemy('bones',145);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(148,150).coins(148,3,3);
  /* for Tumble: a cache in the sideboard behind a cracked panel */
  B.fill(153,2,157,4,HARD).clear(154,2,156,3).cracked(153,2,153,3).coinBox(154,2,156,3);
  /* the rooms that go round in circles: the doors without coins send you back to the start */
  B.door(159,2,'w18p3',true).door(161,2,'w18p4',true).door(164,2,'w18p1').fill(166,2,167,15,HARD);
  B.door(170,2,'w18p1',true).door(175,2,'w18p2').coinCol(175,5,3).door(180,2,'w18p3').enemy('ghost',178,8).fill(184,2,185,15,HARD);
  B.door(188,2,'w18p2',true).door(192,2,'w18p4').door(198,2,'w18p5').coinCol(198,5,3).enemy('hollowJack',195).fill(202,2,203,15,HARD);
  B.door(206,2,'w18p5',true);
  B.goal(217);
  /* the attic: rafters, an old trunk, a life up in the roof and the third drop, and a door back down */
  B.fill(236,2,239,15,GROUND).ground(240,263).fill(240,2,240,15,HARD).fill(263,2,263,15,HARD);
  B.door(242,2,'w18att',true).coinBox(245,2,247,3).enemy('hollowJack',250).row(248,5,'===').row(252,8,'===').row(256,11,'===').drop(257,13).row(250,11,'I').coins(252,9,3);
  B.door(260,2,'w18att2').door(143,2,'w18att2',true);
  return B.L;
}
/* 18-5: Chapel Yard. A storm over the graveyard on the hill: strands of web to swing on over the bog, the
   lightning showing the way, two swings in a row with a drop between them, a stack of pumpkin bumpers up to a
   bell-cote high over the path, and the chapel's own pipe down into the yard where Count Boohoo weeps. */
function w18l5(){
  const B=LevelBuilder(200,'hollow');
  B.set('yard',1).set('w18chapel',178);
  B.room(0,151).room(156,199);
  B.ground(0,31).ground(42,77).ground(97,151);
  B.coins(6,3,3).row(10,5,'?M?').enemy('bones',18).enemy('ghost',25,7);
  /* a strand of web over the bog */
  B.vine(36,10,6).coins(35,4,2);
  /* a grave tower with the first drop on top, a Jack, an owl */
  B.row(50,5,'B?B').drop(51,8).enemy('hollowJack',57).enemy('swoop',68,9,{span:9}).row(62,5,'?I?');
  /* two swings in a row, and the second drop between them */
  B.vine(82,10,6).vine(90,10,6,0.9,1.7,1.2).coins(81,4,2).coins(89,4,2).drop(86,11);
  /* for Pip: coins far out over the bog */
  B.coins(78,13,6);
  B.checkpoint(102).row(106,5,'?M?');
  B.row(112,10,'HHH').enemy('hollowDangle',113,9,{len:5.6}).enemy('ghost',118,7);
  /* for Pogo: a plank too high to jump to */
  B.row(120,8,'==').coins(120,9,2);
  B.enemy('bones',124);
  /* pumpkin bumpers up to the bell-cote, and the third drop under its roof */
  B.bumper(128,3).bumper(131,6).row(133,9,'HHH').coins(133,10,3).fill(133,13,135,13,HARD).drop(134,11);
  /* for Rocko: coins on a bed of spikes */
  B.spikes(138,140).coins(138,3,3);
  B.sign(143,'Count Boohoo! Dodge his tears, jump his swoop, and stomp him while he sobs.');
  B.warp(147,2,'w18yard');
  /* the chapel yard */
  B.fill(152,2,155,15,GROUND).ground(156,199).fill(156,2,157,15,HARD).fill(196,2,199,15,HARD);
  B.warp(158,2,'w18yard',true);
  B.boss(184,162,194,12,'boohoo');
  return B.L;
}

/* ---------- the island on the map ---------- */
defWorld({n:18,name:'Spooky Hollow',theme:'hollow',levels:[w18l1,w18l2,w18l3,w18l4,w18l5],
  map:{
    /* night grass, patched with dead bracken, over purple earth */
    ground:(h,p)=>[p<0.3?['#2f5660','#2a4f58']:p<0.5?['#4a4070','#443a68']:['#36606a','#325a64'],['#4b3472','#3e2a60']],
    pond:['#8affb0','#27b84f','#14702e'],
    scatter(M,c){ const r=c.r;
      if(r<0.14&&c.clear(1.8)) M.put(M.flora,w18Tree(c.R),c.x,c.y,c.z,0.55,0.15);
      else if(r<0.26) M.put(M.land,w18Grave((c.r2*4)|0),c.x,c.y,c.z,0.8);
      else if(r<0.34){ const s=0.7+c.r2*0.4; M.put(M.land,w18Pumpkin(s),c.x,c.y,c.z,0.7); M.put(M.glow,w18PumpkinFace(s),c.x,c.y,c.z,0.7); }
      else if(r<0.38&&c.clear(1.4)){ M.put(M.land,w18Lantern(),c.x,c.y,c.z,0.8); M.put(M.glow,w18LanternLit(),c.x,c.y,c.z,0.8); }
      else if(r<0.44) M.put(M.land,w18Fence(),c.x,c.y,c.z,0.9);
      else if(r<0.5) M.put(M.glow,w18Shroom(pick(c.R,['#5ff2d0','#c79aff']),0.6),c.x,c.y,c.z,0.8);
      if(r>0.9) M.mote({kind:1,x:c.x,y:c.y+0.5+c.r2*0.6,z:c.z,col:pick(c.R,['#a8ffe6','#c8ff9a','#ffc0f0']),size:0.05,span:0.8,rate:0.25+c.r2*0.2}); },
    /* the crooked chapel with its window lit, and the great dead tree with a face beside it */
    landmark(M,x,y,z){ M.put(M.land,w18Chapel(),x+0.3,y,z-0.2,0.9); M.put(M.glow,w18ChapelGlow(),x+0.3,y,z-0.2,0.9);
      M.put(M.land,w18FaceTree(),x-1.15,y,z+0.2,0.75); M.put(M.glow,w18FaceTreeEyes(),x-1.15,y,z+0.2,0.75);
      M.put(M.land,w18Grave(1),x+0.9,y,z+1.1,0.8); M.put(M.land,w18Grave(0),x+1.3,y,z+0.9,0.8); M.put(M.land,w18Pumpkin(1),x-0.3,y,z+1.25,0.7); M.put(M.glow,w18PumpkinFace(1),x-0.3,y,z+1.25,0.7);
      M.lamp(x+0.3,y+0.8,z+0.8,0xffb45a,1.6,7); M.lamp(x-1.1,y+1.6,z+0.6,0xc8ff9a,0.8,4); }
  }});
