#!/usr/bin/env node
/* Proves the eight friends' own moves do what the read-me says, in numbers, and so do the leap out of water, the swap
   to the buddy, the frost and storm forms, and the ropes, doors, timed buttons and bumpers.

   The game code in src/ is loaded as-is (see game.js), with three.js and the page stubbed out, and three bare test
   levels are added after the real ones. The first has flat ground, a tall wall with nothing opposite, bricks, a cracked
   wall, a roof one tile high, and a few monsters; the second a pool, a bed of spikes and a ledge of bricks; the third
   one of each new fixture. A plain boss of the check's own stands in for a real one. Each check starts a level afresh
   as one hero, feeds it buttons, and measures. Any set of world files will do (ROMP_ONLY=w04 loads one).

     node tools/check-heroes.js
*/
'use strict';
const assert=require('assert');
const {loadGame}=require('./game.js');

const probe=function(){
  WP.instant=true;
  let seed=7; Math.random=()=>{ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; };
  const theme=WORLDS[0].theme, at=LEVELS.length;
  LEVELS.push(()=>{
    const B=LevelBuilder(160,theme,24);
    B.ground(0,159);
    B.fill(20,2,20,20,HARD);                                   /* a wall to scramble up */
    B.fill(40,2,40,3,BRICK).fill(44,2,44,3,CRACK);             /* things to roll through */
    B.fill(48,3,54,3,HARD);                                    /* a roof one tile high */
    B.enemy('blob',78).enemy('spikit',82);
    B.enemy('batty',124,5,{rx:0.4,ry:0.1});
    B.drop(150,3).drop(151,3).drop(152,3).goal(138);
    const L=B.L; L.name='Test'; L.world=0; L.stage=0; L.stages=1; L.label='T'; L.rooms.push({x0:0,x1:L.W,y0:0,y1:L.H}); return L;
  });
  /* the second: a pool 8 deep with a floor under it, a bed of spikes, a ledge of bricks, a storm block, and room to run */
  LEVELS.push(()=>{
    const B=LevelBuilder(240,theme,24);
    B.ground(0,239);
    B.water(10,2,49,9);                                        /* surface at 10 */
    B.spikes(60,66);
    B.fill(80,6,84,6,BRICK);                                   /* a ledge of bricks to pound */
    B.row(100,6,'T');                                          /* a storm block */
    B.drop(230,3).drop(231,3).drop(232,3);
    const L=B.L; L.name='Test 2'; L.world=0; L.stage=0; L.stages=1; L.label='T2'; L.rooms.push({x0:0,x1:L.W,y0:0,y1:L.H}); return L;
  });
  /* the third: a rope, two doors and a one-way pair, a timed button with red and blue blocks, and two bumpers */
  LEVELS.push(()=>{
    const B=LevelBuilder(240,theme,24);
    B.ground(0,239);
    B.vine(30,12,6);                                           /* its ring comes down to 6 */
    B.door(60,2,'a').door(120,2,'a').door(130,2,'b',true).door(140,2,'b');
    B.button(160,2,4).row(166,2,'R').row(168,2,'U');
    B.bumper(190,5).bumper(210,2);
    B.drop(230,3).drop(231,3).drop(232,3);
    const L=B.L; L.name='Test 3'; L.world=0; L.stage=0; L.stages=1; L.label='T3'; L.rooms.push({x0:0,x1:L.W,y0:0,y1:L.H}); return L;
  });
  for(let i=0;i<3;i++){ LABELS.push('T'+i); LEVEL_WORLD.push(0); G.drops.push(0); G.done.push(0); }
  /* a boss with nothing to it but hit points, standing still */
  defBoss('checkBoss','Check Boss','The check boss is beaten.',{init(e,d){ bossInit(e,d); }, mesh:()=>G1('checkBoss',()=>[[-8,0,-8,16,16,16,'#ffffff']]), tick(e,dt){ if(e.inv>0) e.inv-=dt; bossMove(e,dt); }});
  /* start a test level (0, 1 or 2) as a hero (-1: nobody's own move), in a form, at a place, with a buddy or none */
  function begin(hero,form,x,y,lvl,buddy){
    G.lives=3; G.cp=false; G.bossSeen=false; G.bossDead=false; player.form=form||0; player.plain=hero<0; G.hero=Math.max(0,hero); G.buddy=buddy===undefined?-1:buddy; G.friends=255;
    loadLevel(at+(lvl||0),false); G.state='play'; player.x=x; player.y=y===undefined?2:y; player.onGround=player.y<=2; player.face=1; setRoom(); focusY=player.y; updateCamera(0,true);
    input.left=input.right=input.jump=input.run=input.down=false; input.jumpBuf=0; input.runEdge=false; input.downEdge=false;
  }
  /* hold some buttons for a while: o is {dir, run, jump, down}; a press of jump or down counts once, at the start */
  function hold(sec,o){
    o=o||{}; if(o.jump&&!input.jump) input.jumpBuf=0.11; if(o.down&&!input.down) input.downEdge=true; if(o.fire) input.runEdge=true;
    input.jump=!!o.jump; input.down=!!o.down; input.run=!!o.run; input.left=o.dir<0; input.right=o.dir>0;
    let top=player.y; for(let t=0;t<sec;t+=STEP){ step(STEP); updateCamera(STEP,false); if(player.y>top) top=player.y; }
    return top;
  }
  return n=>eval(n);
};
function game(){ const g=loadGame(probe).api; return new Proxy({},{get:(_,k)=>g(k)}); }
const live=(m,type)=>m.enemies.filter(e=>e.type===type&&!e.dead&&!e.gone);
/* put a monster down where it is wanted, awake */
function put(m,type,x,y,o){ const e=m.spawnEnemy(Object.assign({type,x,y:y===undefined?2:y},o||{})); e.active=true; return e; }
const BLORP=0, PIP=1, POGO=2, TUMBLE=3, SPLOSH=4, NUTMEG=5, ROCKO=6, ZIG=7, NOBODY=-1, STORM=6;
/* Replace some of the game's functions with ones that only note they were called. */
function listen(m,names){ const log=[]; globalThis.__heard=log; for(const n of names) m[n+'=function(){ __heard.push("'+n+'"); }']; return log; }

/* a running jump with jump held throughout: how far along the hero comes down */
function runJump(m,hero){ m.begin(hero,0,24); m.hold(1,{dir:1,run:1}); const x0=m.player.x; m.hold(0.3,{dir:1,run:1,jump:1});
  for(let i=0;i<60&&!m.player.onGround;i++) m.hold(0.05,{dir:1,run:1,jump:1}); return m.player.x-x0; }
/* against the lone wall: jump at it, then press and hold jump again and again while pushing at it */
function climb(m,hero){ m.begin(hero,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); let top=m.player.y;
  for(let i=0;i<8;i++){ m.hold(0.2,{dir:1}); top=Math.max(top,m.hold(0.5,{dir:1,jump:1})); } return top; }

const checks=[
  ['nobody in particular: a running jump covers 7 to 9 tiles, and a lone wall gives one kick and no more',()=>{
    const m=game(), far=runJump(m,NOBODY); assert(far>7&&far<9.5,'a running jump covered '+far.toFixed(1)+' tiles');
    const top=climb(m,NOBODY); assert(top<11,'a hero with no move of his own got '+top.toFixed(1)+' up a lone wall');
  }],
  ['Blorp scrambles up a lone wall, kick after kick, and slides down it slowly',()=>{
    const m=game(), top=climb(m,BLORP); assert(top>16,'Blorp only got '+top.toFixed(1)+' up the wall in eight kicks');
    m.begin(BLORP,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.6,{dir:1}); assert(m.player.wallT>0||m.player.wall===1,'Blorp is not on the wall'); assert(m.player.vy>-2.5,'Blorp slides at '+m.player.vy.toFixed(1));
    m.begin(NOBODY,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.6,{dir:1}); assert(m.player.vy<-3,'everyone else should slide faster than Blorp');
  }],
  ['Blorp pushing away from the wall kicks off it like anyone else',()=>{
    const m=game(); m.begin(BLORP,0,17); m.hold(0.45,{dir:1}); m.hold(0.5,{dir:1,jump:1}); m.hold(0.25,{dir:1}); m.hold(0.06,{}); m.hold(0.3,{jump:1});
    assert(m.player.x<18.5,'a kick with the stick let go did not send Blorp away from the wall (x '+m.player.x.toFixed(1)+')');
  }],
  ['Pip flutters: a running jump carries her 12 tiles or more, once an airtime, and only while jump is held',()=>{
    const m=game(), far=runJump(m,PIP), plain=runJump(m,NOBODY); assert(far>12&&far<16,'Pip covered '+far.toFixed(1)+' tiles'); assert(far>plain+3.5);
    m.begin(PIP,0,24); m.hold(0.5,{jump:1}); m.hold(0.2,{jump:1}); assert(m.player.flut>0,'holding jump at the top of a jump did not start a flutter');
    m.hold(0.05,{}); assert.strictEqual(m.player.flut,0,'letting go did not end the flutter'); m.hold(0.1,{jump:1}); assert.strictEqual(m.player.flut,0,'a second flutter began in the same airtime');
    m.hold(1,{}); assert(m.player.onGround); m.hold(0.5,{jump:1}); m.hold(0.2,{jump:1}); assert(m.player.flut>0,'landing did not give the flutter back');
  }],
  ['Pogo jumps a second time in mid-air: about 7 tiles up in all, and once an airtime',()=>{
    const m=game(); m.begin(POGO,0,24); let top=m.hold(0.5,{jump:1}); m.hold(0.06,{}); top=Math.max(top,m.hold(0.6,{jump:1})); m.hold(0.06,{}); top=Math.max(top,m.hold(0.6,{jump:1}));
    assert(top-2>6.5&&top-2<8.5,'Pogo reached '+(top-2).toFixed(1)+' tiles');
    m.begin(NOBODY,0,24); let low=m.hold(0.5,{jump:1}); m.hold(0.06,{}); low=Math.max(low,m.hold(0.6,{jump:1})); assert(low-2<4.6,'a second jump worked for a hero who is not Pogo');
  }],
  ['in the fluff form anyone has a second jump, and Pogo has a third',()=>{
    const m=game(), up=hero=>{ m.begin(hero,3,24); let top=m.hold(0.5,{jump:1}); for(let i=0;i<3;i++){ m.hold(0.06,{}); top=Math.max(top,m.hold(0.5,{jump:1})); } return top-2; };
    const a=up(NOBODY), b=up(POGO); assert(a>6.5,'the fluff form gave '+a.toFixed(1)); assert(b>a+2.5,'Pogo in the fluff form reached '+b.toFixed(1)+', others '+a.toFixed(1));
  }],
  ['Tumble rolls: through bricks and cracked blocks at any size, under a roof one tile high, and over monsters',()=>{
    for(const form of [0,1]){ const m=game(); m.begin(TUMBLE,form,30); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1});
      assert(m.player.roll>0,'pressing down on the run did not start a roll'); assert(m.player.h<1,'a rolling hero is '+m.player.h+' tall');
      m.hold(3.4,{dir:1,run:1}); assert(m.player.x>55,(form?'big':'small')+' Tumble only rolled to x '+m.player.x.toFixed(1));
      assert.strictEqual(m.tileAt(40,2),m.AIR,'the brick in his way is still there'); assert.strictEqual(m.tileAt(44,2),m.AIR,'the cracked block in his way is still there');
      assert.strictEqual(m.tileAt(44,3),m.CRACK,'a ball one tile high broke the block above it'); assert(!m.player.dead); }
    const m=game(); m.begin(TUMBLE,0,66); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); m.hold(1.4,{dir:1,run:1});
    assert.strictEqual(m.enemies.filter(e=>!e.dead&&!e.gone&&(e.type==='blob'||e.type==='spikit')).length,0,'the roll did not bowl over the blob and the spikit'); assert(!m.player.dead&&m.player.form===0);
  }],
  ['a roll needs a run-up, a jump out of one is a long one, and nobody else rolls',()=>{
    const m=game(); m.begin(TUMBLE,0,90); m.hold(0.05,{down:1}); assert(!m.player.roll,'Tumble rolled from a standstill');
    m.begin(TUMBLE,0,90); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); m.hold(0.15,{dir:1,run:1}); const x0=m.player.x; m.hold(0.3,{dir:1,run:1,jump:1}); assert(!m.player.roll,'a jump did not end the roll');
    for(let i=0;i<60&&!m.player.onGround;i++) m.hold(0.05,{dir:1,run:1,jump:1}); assert(m.player.x-x0>9,'a jump out of a roll covered '+(m.player.x-x0).toFixed(1)+' tiles');
    m.begin(BLORP,0,90); m.hold(0.9,{dir:1,run:1}); m.hold(0.05,{dir:1,run:1,down:1}); assert(!m.player.roll,'Blorp rolled');
  }],
  ['the frost form: a snowball freezes a monster into a ledge that can be stood on, and it thaws',()=>{
    const m=game(); m.begin(NOBODY,5,121.5); m.hold(0.5,{}); m.hold(0.1,{jump:1}); m.hold(0.02,{jump:1,fire:1}); m.hold(0.6,{});
    const b=m.enemies.find(e=>e.type==='batty'); assert(b&&b.frozen>0,'the batty was not frozen'); const y=b.y;
    m.hold(1,{}); assert.strictEqual(b.y,y,'a frozen monster moved');
    /* onto its back from above */
    m.player.x=b.x; m.player.y=b.y+3; m.player.vx=m.player.vy=0; m.hold(1,{}); assert(m.player.onGround&&m.player.y>4.5,'the hero is not standing on the ice (y '+m.player.y.toFixed(2)+')'); assert.strictEqual(m.player.form,5,'the ice hurt');
    m.hold(7,{}); assert(!(b.frozen>0),'the ice never thawed');
  }],
  ['a block of ice is smashed by a bump from the side, and nothing heavy can be frozen',()=>{
    const m=game(); m.begin(NOBODY,5,118); const b=m.enemies.find(e=>e.type==='batty'); m.freezeEnemy(b); b.y=2; b.ice.y=b.y+b.h+0.1; m.hold(0.02,{});
    m.hold(1.2,{dir:1,run:1}); assert(b.dead,'running into the ice did not smash it'); assert.strictEqual(m.player.form,5,'smashing the ice hurt');
    for(const t of ['saw','wisp','roller','clonk','balloon','whirl','kite','rang']) assert(!m.canFreeze({K:m.ETYPES[t]}),t+' can be frozen');
    for(const t of ['blob','batty','copycat','volt','flinger','dugg','springle','inky','skitter']) assert(m.canFreeze({K:m.ETYPES[t]}),t+' cannot be frozen');
  }],
  ['out of water a tap at the surface leaps about 4 tiles clear, for everyone; below the surface a tap is only a stroke',()=>{
    for(const hero of [NOBODY,BLORP,PIP,POGO,TUMBLE,NUTMEG,ROCKO,ZIG]){ const m=game(); m.begin(hero,0,20,9.4,1); m.hold(0.02,{jump:1}); const top=m.hold(1.6,{})-10;
      assert(top>3.3&&top<4.8,'hero '+hero+' leapt '+top.toFixed(2)+' tiles clear of the water'); }
    const m=game(); m.begin(NOBODY,1,20,9.4-0.85,1); m.hold(0.02,{jump:1}); const big=m.hold(1.6,{})-10; assert(big>3.3&&big<4.8,'a big hero leapt '+big.toFixed(2)+' tiles clear');
    m.begin(NOBODY,0,20,5,1); m.hold(0.02,{jump:1}); const deep=m.hold(0.5,{}); assert(deep<7.5,'a tap 4 tiles down rose to '+deep.toFixed(1));
  }],
  ['Splosh swims fast, hangs where he is left, rises and dives at will, and leaps about 8 tiles out of the water',()=>{
    const m=game(), speed=(hero,run)=>{ m.begin(hero,0,15,5,1); m.hold(1.2,{dir:1,run}); return Math.abs(m.player.vx); };
    const fs=speed(SPLOSH,0), fr=speed(SPLOSH,1), ns=speed(NOBODY,0), nr=speed(NOBODY,1);
    assert(fs>6.8&&fs<7.2,'Splosh swims at '+fs.toFixed(2)); assert(fr>8.4&&fr<8.8,'Splosh swims at '+fr.toFixed(2)+' on the run');
    assert(ns>4.1&&ns<4.5,'others swim at '+ns.toFixed(2)); assert(nr>5.2&&nr<5.6,'others swim at '+nr.toFixed(2)+' on the run');
    m.begin(SPLOSH,0,20,5,1); m.hold(1.5,{}); assert(Math.abs(m.player.y-5)<0.3,'Splosh left alone drifted to '+m.player.y.toFixed(2));
    m.begin(NOBODY,0,20,5,1); m.hold(1.5,{}); assert(m.player.y<4,'others left alone should sink (y '+m.player.y.toFixed(2)+')');
    m.begin(SPLOSH,0,20,5,1); m.hold(0.02,{jump:1}); m.hold(0.4,{jump:1}); assert(m.player.y>6.5,'holding jump, Splosh only rose to '+m.player.y.toFixed(2));
    m.begin(SPLOSH,0,20,5,1); m.hold(0.4,{down:1}); assert(m.player.y<3.6,'holding down, Splosh only sank to '+m.player.y.toFixed(2));
    m.begin(SPLOSH,0,20,9.4,1); m.hold(0.02,{jump:1}); const top=m.hold(2,{})-10; assert(top>7.2&&top<9,'Splosh leapt '+top.toFixed(2)+' tiles clear of the water');
  }],
  ['Nutmeg lobs an acorn with the run button, one at a time, at any size; it bounces once and bowls over what a fireball would',()=>{
    const m=game(); m.begin(NUTMEG,0,150,2,1); const log=listen(m,['sfx.toss']); m.hold(0.02,{fire:1});
    const nut=m.shots.find(s=>s.nut); assert(nut,'the run button threw nothing'); assert.deepStrictEqual(log,['sfx.toss']);
    m.hold(0.02,{fire:1}); assert.strictEqual(m.shots.filter(s=>s.nut).length,1,'a second acorn while the first is out');
    let first=null, last=nut.x; for(let t=0;t<3&&m.shots.includes(nut);t+=m.STEP){ const vy=nut.vy; m.hold(m.STEP,{}); if(first===null&&vy<0&&nut.vy>0) first=nut.x; last=nut.x; }
    assert(first!==null,'the acorn never bounced'); assert(first-150>3&&first-150<5,'the acorn first came down '+(first-150).toFixed(1)+' tiles away'); assert(last-150>5.5&&last-150<8.5,'the acorn went '+(last-150).toFixed(1)+' tiles in all, bounce and all');
    for(const form of [0,1]){ m.begin(NUTMEG,form,150,2,1); const sp=put(m,'spikit',155); sp.vx=0; m.hold(0.02,{fire:1}); m.hold(1,{}); assert(sp.dead,(form?'big':'small')+' Nutmeg\'s acorn did not bowl over a spikit'); }
    m.begin(NUTMEG,0,150,2,1); const w=put(m,'wisp',154,2.6,{rx:0}); m.hold(0.02,{fire:1}); m.hold(1,{}); assert(!w.dead,'an acorn put out a wisp');
    for(const hero of [NOBODY,BLORP,ZIG]){ m.begin(hero,1,150,2,1); m.hold(0.02,{fire:1}); assert.strictEqual(m.shots.length,0,'hero '+hero+' threw something'); }
    m.begin(NUTMEG,2,150,2,1); m.hold(0.02,{fire:1}); assert(m.shots.length===1&&!m.shots[0].nut,'in the fire form Nutmeg should spit fire, not acorns');
  }],
  ['Rocko walks on spikes unhurt, and his pound breaks bricks at any size and shakes monsters over from further off',()=>{
    const m=game(); m.begin(ROCKO,0,57,2,1); m.hold(3,{dir:1}); assert(!m.player.dead&&m.player.x>67,'small Rocko did not walk over the spikes (x '+m.player.x.toFixed(1)+', dead '+m.player.dead+')');
    m.begin(NOBODY,1,57,2,1); m.hold(1,{dir:1}); assert.strictEqual(m.player.form,0,'the spikes did not hurt anyone else');
    const pound=(hero,form)=>{ m.begin(hero,form,82.5,9,1); m.hold(0.02,{down:1}); m.hold(1.2,{}); return m.tileAt(82,6); };
    assert.strictEqual(pound(ROCKO,0),m.AIR,'small Rocko\'s pound did not break the brick under him');
    assert.strictEqual(pound(NOBODY,0),m.BRICK,'a small hero\'s pound broke a brick'); assert.strictEqual(pound(NOBODY,1),m.AIR,'a big hero\'s pound did not break a brick');
    const shock=hero=>{ m.begin(hero,0,120,6,1); const b=put(m,'blob',123.1); b.vx=0; m.hold(0.05,{}); b.vx=0; m.hold(0.02,{down:1}); m.hold(0.5,{}); return b.dead; };
    assert(shock(ROCKO),'Rocko\'s pound did not shake over a blob 3 tiles off'); assert(!shock(NOBODY),'anyone\'s pound shook over a blob 3 tiles off');
  }],
  ['Zig runs a third faster than anyone and keeps it through a jump',()=>{
    const m=game(), top=hero=>{ m.begin(hero,0,110,2,1); m.hold(2.5,{dir:1,run:1}); return m.player.vx; };
    const z=top(ZIG), n=top(NOBODY); assert(Math.abs(z-n*1.32)<0.1,'Zig runs at '+z.toFixed(2)+', others '+n.toFixed(2)); assert(z>12.5&&z<12.9);
    m.begin(ZIG,0,110,2,1); m.hold(2.5,{dir:1,run:1}); m.hold(0.4,{dir:1,run:1,jump:1}); assert(!m.player.onGround&&m.player.vx>12.5,'Zig\'s jump lost his speed: '+m.player.vx.toFixed(2));
    const far=runJump(m,ZIG), plain=runJump(m,NOBODY); assert(far>plain+2&&far>10,'Zig\'s running jump covered '+far.toFixed(1)+' tiles, others '+plain.toFixed(1));
    m.begin(ZIG,0,110,2,1); m.hold(2.5,{dir:1}); assert(Math.abs(m.player.vx-5.86)<0.05,'Zig walks at '+m.player.vx.toFixed(2)+', not at everyone\'s pace');
  }],
  ['the buddy: C swaps leader and buddy in mid-air, keeping speed, without giving back a spent second jump; not while dead, pounding or in a pipe or door',()=>{
    const m=game(); m.begin(BLORP,0,110,2,1,ZIG); m.hold(1,{dir:1,run:1}); m.hold(0.15,{dir:1,run:1,jump:1});
    const v=[m.player.vx,m.player.vy,m.player.x,m.player.y]; assert(!m.player.onGround);
    assert.strictEqual(m.swapBuddy(),true,'the swap was refused'); assert.deepStrictEqual([m.G.hero,m.G.buddy],[ZIG,BLORP]);
    assert.deepStrictEqual([m.player.vx,m.player.vy,m.player.x,m.player.y],v,'the swap changed his speed or place');
    assert.strictEqual(m.swapBuddy(),false,'a second swap straight after the first'); m.hold(0.4,{dir:1,run:1});
    assert.strictEqual(m.swapBuddy(),true); assert.deepStrictEqual([m.G.hero,m.G.buddy],[BLORP,ZIG]);
    /* Pogo spends his second jump, then swaps out and back: it stays spent */
    m.begin(POGO,0,110,2,1,BLORP); m.hold(0.3,{jump:1}); m.hold(0.05,{}); m.hold(0.1,{jump:1}); assert.strictEqual(m.player.airJumps,0,'Pogo did not jump twice');
    m.swapBuddy(); assert.strictEqual(m.player.airJumps,0); m.hold(0.4,{}); assert(!m.player.onGround,'he landed too soon for this to be shown');
    m.swapBuddy(); assert.strictEqual(m.G.hero,POGO); assert.strictEqual(m.player.airJumps,0,'swapping out and back gave Pogo his second jump again');
    /* Blorp jumps and swaps to Pogo, who has not used his */
    m.begin(BLORP,0,110,2,1,POGO); m.hold(0.3,{jump:1}); m.swapBuddy(); assert.strictEqual(m.player.airJumps,1,'Pogo swapped in mid-air has no second jump');
    m.hold(0.05,{}); const y=m.player.y; m.hold(0.3,{jump:1}); assert(m.player.y>y+1,'Pogo\'s second jump after a swap did nothing');
    /* refused */
    m.begin(BLORP,0,110,2,1,-1); assert.strictEqual(m.swapBuddy(),false,'a swap with no buddy');
    m.begin(BLORP,0,110,2,1,PIP); m.player.dead=true; assert.strictEqual(m.swapBuddy(),false,'a swap while dying');
    m.begin(BLORP,0,110,6,1,PIP); m.hold(0.02,{down:1}); assert(m.player.pound,'no pound'); assert.strictEqual(m.swapBuddy(),false,'a swap mid-pound');
    m.begin(BLORP,0,60.5,2,2,PIP); m.hold(0.02,{down:1}); assert(m.player.warp,'the door did not take him'); assert.strictEqual(m.swapBuddy(),false,'a swap in a door');
    m.begin(BLORP,0,110,2,1,PIP); m.G.state='pause'; assert.strictEqual(m.swapBuddy(),false,'a swap while paused');
    assert.deepStrictEqual([m.G.hero,m.G.buddy],[BLORP,PIP]);
  }],
  ['the storm form: a storm block gives a thunderplum to a big hero, and the run button looses a bolt 7.5 tiles ahead',()=>{
    const m=game(); m.begin(NOBODY,1,100.5,2,1); m.hold(0.4,{jump:1}); const it=m.items.find(i=>i.kind==='thunderplum'); assert(it,'the storm block gave '+m.items.map(i=>i.kind));
    m.hold(1,{}); m.player.x=it.x; m.player.y=it.y; m.hold(0.05,{}); assert.strictEqual(m.player.form,STORM,'the thunderplum did not give the storm form');
    m.begin(NOBODY,0,100.5,2,1); m.hold(0.4,{jump:1}); assert(m.items.some(i=>i.kind==='muffin'),'a small hero should get a muffin from a storm block');
    m.begin(NOBODY,STORM,150,2,1); const log=listen(m,['sfx.zap']); const near=put(m,'blob',152), mid=put(m,'blob',156), far=put(m,'blob',159.5), high=put(m,'batty',154,6,{rx:0,ry:0}), back=put(m,'blob',147);
    for(const e of [near,mid,far,back]) e.vx=0;
    m.hold(0.02,{fire:1}); assert.deepStrictEqual(log,['sfx.zap']);
    assert(near.dead&&mid.dead,'the bolt did not go through every monster in line'); assert(!far.dead,'the bolt reached further than 7.5 tiles'); assert(!high.dead,'the bolt hit a monster above it'); assert(!back.dead,'the bolt went backwards');
    m.hold(0.1,{fire:1}); assert.strictEqual(log.length,1,'a second bolt with no pause between');
    m.begin(NOBODY,STORM,150,2,1); const saw=put(m,'saw',153,2.3,{rx:0}), wisp=put(m,'wisp',155,2.6,{rx:0}); m.hold(0.02,{fire:1}); assert(!saw.dead&&!wisp.dead,'the bolt killed something heavy');
    m.begin(NOBODY,STORM,150,2,1); const boss=put(m,'checkBoss',156,2,{x0:140,x1:170,hp:9}); m.hold(0.02,{fire:1}); assert.strictEqual(boss.hp,8,'the bolt took '+(9-boss.hp)+' from a boss');
    log.length=0; m.begin(NOBODY,1,150,2,1); m.hold(0.02,{fire:1}); assert.strictEqual(log.length,0,'a bolt but in the storm form');
  }],
  ['the bolt breaks a cracked block or a brick at range, only the first it meets, flips a switch, and stops at a wall',()=>{
    const m=game(), at=(x,id)=>{ m.begin(NOBODY,STORM,150,2,1); m.L.tiles[2*m.W+x]=id; return ()=>m.tileAt(x,2); };
    let t=at(156,m.CRACK); m.hold(0.02,{fire:1}); assert.strictEqual(t(),m.AIR,'a cracked block 6 tiles off did not break');
    t=at(156,m.BRICK); m.hold(0.02,{fire:1}); assert.strictEqual(t(),m.AIR,'a brick 6 tiles off did not break');
    t=at(159,m.BRICK); m.hold(0.02,{fire:1}); assert.strictEqual(t(),m.BRICK,'a brick 9 tiles off broke');
    m.begin(NOBODY,STORM,150,2,1); m.L.tiles[2*m.W+153]=m.BRICK; m.L.tiles[2*m.W+155]=m.BRICK; const b=put(m,'blob',156); b.vx=0; m.hold(0.02,{fire:1});
    assert.deepStrictEqual([m.tileAt(153,2),m.tileAt(155,2),b.dead],[m.AIR,m.BRICK,false],'the bolt went on past the first block it broke');
    m.begin(NOBODY,STORM,150,2,1); m.L.tiles[2*m.W+153]=m.HARD; const c=put(m,'blob',155); c.vx=0; m.hold(0.02,{fire:1}); assert(!c.dead,'the bolt went through a wall');
    m.begin(NOBODY,STORM,150,2,1); m.L.tiles[2*m.W+155]=m.SWITCH; const sw=m.swOn; m.hold(0.02,{fire:1}); assert.strictEqual(m.swOn,!sw,'the bolt did not flip the switch');
    m.begin(NOBODY,STORM,150,2,1); m.L.tiles[2*m.W+155]=m.QBLOCK; m.hold(0.02,{fire:1}); assert.strictEqual(m.tileAt(155,2),m.USED,'the bolt did not empty a coin block');
  }],
  ['a rope: a hero in the air catches its ring, swings with it, jumps off with its speed, and lets go with down',()=>{
    const m=game(), grab=hero=>{ m.begin(hero,0,25,2,2); const v=m.vines[0]; let n=0; while(!(Math.abs(v.a)<0.05&&v.vx>0)&&n++<2000) m.step(m.STEP);
      m.player.x=v.ex; m.player.y=v.ey-0.6; m.player.onGround=false; m.player.vx=m.player.vy=0; m.hold(m.STEP,{}); return v; };
    const log=listen(m,['sfx.grab']); let v=grab(BLORP); assert.strictEqual(m.player.vine,v,'the hero did not catch the ring'); assert.deepStrictEqual(log,['sfx.grab']);
    const x0=m.player.x; m.hold(0.3,{}); assert(m.player.vine&&Math.abs(m.player.x-v.ex)<0.01&&Math.abs(m.player.x-x0)>1,'he does not swing with the rope');
    m.hold(0.6,{dir:1}); assert(m.player.vine,'pushing a direction let go of the rope');
    v=grab(BLORP); for(let n=0;n<2000&&!(Math.abs(v.a)<0.03&&v.vx>0);n++) m.hold(m.STEP,{}); const sx=m.player.x, sy=m.player.y, vx=v.vx;
    m.hold(0.02,{jump:1}); assert(!m.player.vine,'jump did not let go'); assert(m.player.vx>vx,'the jump did not keep the rope\'s speed: '+m.player.vx.toFixed(1)+' from '+vx.toFixed(1));
    let far=0; for(let t=0;t<2;t+=0.01){ m.hold(0.01,{jump:1}); if(m.player.y<=sy&&m.player.vy<0){ far=m.player.x-sx; break; } }
    assert(far>7&&far<10,'a release at the bottom of a 6-tile rope carried '+far.toFixed(1)+' tiles'); m.hold(0.3,{}); assert(!m.player.vine,'he caught the rope again at once');
    grab(BLORP); m.hold(0.02,{down:1}); assert(!m.player.vine,'down did not let go'); assert(m.player.vy<=0,'letting go with down threw him up');
    m.begin(BLORP,0,30.5,2,2); m.hold(1,{}); assert(!m.player.vine,'a hero on the ground caught the rope');
  }],
  ['a door: down in front of one steps out of its twin; a one-way door is a way out only',()=>{
    const m=game(); m.begin(BLORP,0,60.5,2,2); const log=listen(m,['sfx.door']); m.hold(0.02,{down:1}); assert(m.player.warp&&m.player.warp.from.door,'down did not open the door');
    m.hold(1.5,{}); assert(!m.player.warp&&Math.abs(m.player.x-120.5)<0.01&&m.player.y===2,'he came out at '+m.player.x.toFixed(2)+','+m.player.y); assert.deepStrictEqual(log,['sfx.door','sfx.door']);
    m.hold(0.02,{down:1}); m.hold(1.5,{}); assert(Math.abs(m.player.x-60.5)<0.01,'the doorway does not work both ways');
    m.begin(BLORP,0,130.5,2,2); m.hold(0.02,{down:1}); m.hold(1,{}); assert(!m.player.warp&&Math.abs(m.player.x-130.5)<0.01,'a one-way door let him in');
    m.begin(BLORP,0,140.5,2,2); m.hold(0.02,{down:1}); m.hold(1.5,{}); assert(Math.abs(m.player.x-130.5)<0.01,'the way out of a one-way door is not its twin');
    m.begin(BLORP,0,62,2,2); m.hold(0.02,{down:1}); assert(!m.player.warp,'a door opened from two tiles off');
  }],
  ['a timed button turns the red and blue blocks over, ticks, turns them back after its seconds, and a second press winds it up afresh',()=>{
    const m=game(); m.begin(BLORP,0,157,2,2); const log=listen(m,['sfx.tick']); const red=()=>m.solidAt(166,2), blue=()=>m.solidAt(168,2);
    assert.deepStrictEqual([red(),blue()],[true,false]);
    m.player.x=160.5; m.hold(0.1,{}); assert.deepStrictEqual([red(),blue(),m.G.swTimer>3.8],[false,true,true],'stepping on the button did not turn the blocks over');
    m.player.x=157; m.hold(3,{}); assert.deepStrictEqual([red(),blue()],[false,true],'the blocks turned back too soon'); assert(log.length>=5,'only '+log.length+' ticks in three seconds');
    m.hold(1.1,{}); assert.deepStrictEqual([red(),blue(),m.G.swTimer],[true,false,0],'the blocks did not turn back after four seconds');
    m.player.x=160.5; m.hold(0.1,{}); m.player.x=157; m.hold(3,{}); assert.deepStrictEqual([red(),blue()],[false,true]);
    m.player.x=160.5; m.hold(0.1,{}); assert(m.G.swTimer>3.8,'a second press did not wind it up afresh'); assert.deepStrictEqual([red(),blue()],[false,true],'a second press turned the blocks back');
    m.player.x=157; m.hold(3,{}); assert.deepStrictEqual([red(),blue()],[false,true],'the second press did not count from itself'); m.hold(1.2,{}); assert.deepStrictEqual([red(),blue()],[true,false]);
    m.player.x=160.5; m.hold(6,{}); assert.deepStrictEqual([red(),blue()],[true,false],'standing on it should not keep pressing it');
  }],
  ['a bumper throws a hero about 4 tiles up from above, sideways with a small hop from the side, and never hurts',()=>{
    const m=game(); m.begin(BLORP,0,190.5,9,2); const log=listen(m,['sfx.bumper']); let hit=null, top=0;
    for(let t=0;t<2.5;t+=m.STEP){ m.hold(m.STEP,{}); if(hit===null&&m.player.vy>0) hit=m.player.y; if(hit!==null) top=Math.max(top,m.player.y-hit); }
    assert(hit!==null,'the bumper did not throw him'); assert(top>3.5&&top<5.5,'landing on the bumper threw him '+top.toFixed(2)+' tiles up'); assert(log.length>=1);
    /* walking into its side, and still pushing at it: knocked back, a small hop, and the push brings him up short */
    m.begin(BLORP,0,207,2,2); m.hold(0.6,{dir:1}); const x=m.player.x, y0=m.player.y; let rose=0, back=null;
    for(let t=0;t<3;t+=m.STEP){ m.hold(m.STEP,{dir:1}); rose=Math.max(rose,m.player.y-y0); if(back===null&&m.player.vx>=0&&m.player.x<x-1) back=x-m.player.x; }
    assert(back!==null&&back>4.5&&back<9,'the side of the bumper shoved him '+(back===null?'nowhere':back.toFixed(1)+' tiles')); assert(rose>0.15&&rose<1.5,'the hop was '+rose.toFixed(2)+' tiles');
    assert(!m.player.dead&&m.player.form===0,'the bumper hurt');
  }]
];

let bad=0;
for(const [name,run] of checks){
  try{ run(); console.log('ok   '+name); }
  catch(e){ bad++; console.log('FAIL '+name+'\n       '+String(e.message).split("\n").slice(0,process.env.V?12:1).join("\n       ")); }
}
console.log(bad?bad+' of '+checks.length+' checks failed':'all '+checks.length+' checks pass');
process.exit(bad?1:0);
