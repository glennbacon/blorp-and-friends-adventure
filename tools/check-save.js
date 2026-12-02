#!/usr/bin/env node
/* Checks that progress is saved in the browser and offered back as "Continue" on the title screen.

   Each check starts the real game code (see game.js) the way a page load would, with a stand-in for the browser's
   localStorage that keeps its contents from one load to the next.

     node tools/check-save.js
*/
'use strict';
const assert=require('assert');
const {loadGame}=require('./game.js');

function storage(){ const m=new Map(); return {map:m,getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{ m.set(k,String(v)); },removeItem:k=>{ m.delete(k); }}; }
const saved=s=>{ assert.strictEqual(s.map.size,1,'expected exactly one saved entry, found '+s.map.size); return JSON.parse([...s.map.values()][0]); };
/* the parts of a save most checks are about */
const core=d=>({level:d.level,open:d.open,score:d.score,coins:d.coins,lives:d.lives,form:d.form});
/* One page load. The probe looks names up inside the game's own scope when they are asked for, so `g.act` is the
   game's act and a name the game lacks fails only the checks that use it. `els` holds the page elements it touched.
   Screen wipes are told not to wait for frames, of which there are none here. Any set of world files will do: the game
   stands plain worlds in for the ones not loaded, so there are always 225 levels to save. */
const probe=function(){ return n=>eval(n); };
function page(s){ const pg=loadGame(probe,s); pg.api('WP').instant=true; return {api:new Proxy({},{get:(_,k)=>pg.api(k)}),els:pg.els}; }
const continueShown=pg=>{ const b=pg.els['btn-continue']; return !!b&&b.hidden===false; };
const key=code=>({code,preventDefault(){}});
/* a new game: Start on the title screen, a leader and then a buddy on the screen after it (Blorp alone, unless said:
   the same card twice is nobody), and past the story to the map */
function begin(g,hero,buddy){ hero=hero||0; g.act('start'); g.chooseHero(hero); g.chooseHero(buddy===undefined||buddy<0?hero:buddy); g.act('story-ok'); }
/* stand the hero on a marker with everything before it cleared, and start its level */
function enter(g,level,open){ g.G.open=open===undefined?level:open; g.mapPlace(level); assert.strictEqual(g.mapEnter(),true,'the level did not start'); }
/* play to the end of level 2-2 (number 6, counting from 0) for the first time, with a recognisable score, coins, lives and form */
function clearLevel22(s){ const g=page(s).api; begin(g); enter(g,6); g.G.score=1234; g.G.coins=7; g.G.lives=4; g.player.form=3; g.levelClear(); return g; }
/* put a hand-written save where the game keeps its own */
function plant(s,text){ begin(page(s).api); const k=[...s.map.keys()][0]; assert(k,'nothing was saved, so there is no save to replace'); s.setItem(k,text); }
/* the friends who are not there at the start, and the level whose first clear frees each */
const RESCUED=[[4,24],[5,49],[6,74],[7,99]];

const checks=[
  ['a first visit offers no Continue',()=>{
    assert(!continueShown(page(storage())));
  }],
  ['starting a new game opens the map on 1-1 and saves it, with no drops, no clears and the four friends who start',()=>{
    const s=storage(), g=page(s).api; begin(g);
    assert.strictEqual(g.G.state,'map'); assert.strictEqual(g.MAPST.at,0); assert.strictEqual(g.MAPREALM,0);
    assert.deepStrictEqual(core(saved(s)),{level:0,open:0,score:0,coins:0,lives:3,form:0});
    assert.deepStrictEqual([saved(s).hero,saved(s).buddy,saved(s).friends],[0,-1,15]); assert(saved(s).done.every(b=>b===0));
    assert.strictEqual(saved(s).drops.length,g.LEVELS.length); assert(saved(s).drops.every(b=>b===0));
  }],
  ['clearing a level opens the next one and saves both, with the score, coins, lives and form',()=>{
    const s=storage(); clearLevel22(s);
    assert.deepStrictEqual(core(saved(s)),{level:6,open:7,score:1234,coins:7,lives:4,form:3});
  }],
  ['clearing a level again opens nothing new',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,6,9); g.levelClear();
    assert.strictEqual(saved(s).open,9);
  }],
  ['after a reload the title offers Continue at the marker the hero stood on',()=>{
    const s=storage(); clearLevel22(s);
    const pg=page(s);
    assert(continueShown(pg),'Continue is not shown');
    assert.strictEqual(pg.els['btn-continue'].textContent,'Continue at 2-2');
  }],
  ['with a save, the main action on the title continues on the map and restores everything',()=>{
    const s=storage(); clearLevel22(s);
    const g=page(s).api; g.primaryAction();
    assert.deepStrictEqual({at:g.MAPST.at,open:g.G.open,score:g.G.score,coins:g.G.coins,lives:g.G.lives,form:g.player.form,state:g.G.state},
      {at:6,open:7,score:1234,coins:7,lives:4,form:3,state:'map'});
  }],
  ['a drop is saved the moment it is touched, and is still there after a reload',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,3);
    g.collectDrop(g.drops[1]);
    assert.strictEqual(saved(s).drops[3],2);
    g.collectDrop(g.drops[0]); assert.strictEqual(saved(s).drops[3],3);
    const h=page(s).api; h.primaryAction();
    assert.deepStrictEqual([h.dropHad(3,0),h.dropHad(3,1),h.dropHad(3,2),h.dropCount(3),h.dropTotal()],[1,1,0,2,2]);
    enter(h,3); assert.deepStrictEqual(h.drops.map(q=>q.had),[1,1,0],'a drop already found should show as found');
  }],
  ['a drop found before is not counted twice',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0);
    g.collectDrop(g.drops[2]); const score=g.G.score; g.afterDeath();
    assert.strictEqual(g.drops[2].had,1); g.collectDrop(g.drops[2]);
    assert.strictEqual(g.G.score,score); assert.strictEqual(g.dropTotal(),1);
  }],
  ['a new game forgets the drops of the last one',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0); g.collectDrop(g.drops[0]); g.levelClear();
    const h=page(s).api; begin(h);
    assert.strictEqual(h.dropTotal(),0); assert(saved(s).drops.every(b=>b===0));
  }],
  ['a save with no furthest level, or with drops that make no sense, is repaired',()=>{
    const s=storage(); plant(s,'{"level":7,"score":10,"coins":2,"lives":3,"form":1,"drops":[9,"x",-1,3.7,null,7]}');
    const pg=page(s); assert.strictEqual(pg.els['btn-continue'].textContent,'Continue at 2-3');
    const g=pg.api; g.primaryAction();
    assert.deepStrictEqual({at:g.MAPST.at,open:g.G.open,score:g.G.score,form:g.player.form,state:g.G.state},{at:7,open:7,score:10,form:1,state:'map'});
    assert.strictEqual(g.G.drops.length,g.LEVELS.length); assert(g.G.drops.every(b=>Number.isInteger(b)&&b>=0&&b<=7),'drops are not all whole numbers from 0 to 7: '+g.G.drops.slice(0,7));
    assert.strictEqual(g.G.drops[5],7);
  }],
  ['a save whose furthest opened level makes no sense falls back to the level the hero stood on',()=>{
    for(const open of ['-1','226','999','"3"','2.5','4','null']){
      const s=storage(); plant(s,'{"level":5,"open":'+open+',"score":0,"coins":0,"lives":3,"form":0}');
      const g=page(s).api; g.primaryAction();
      assert.strictEqual(g.G.open,5,'for an opened level of '+open); assert.strictEqual(g.MAPST.at,5);
    }
  }],
  ['losing a life saves the lives that are left',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,0); g.afterDeath();
    assert.strictEqual(saved(s).lives,2);
  }],
  ['game over keeps the map and the drops, and resets the rest',()=>{
    const s=storage(), g=page(s).api; begin(g); enter(g,9,12); g.collectDrop(g.drops[0]);
    g.G.lives=1; g.G.score=500; g.G.coins=3; g.player.form=1; g.afterDeath();
    assert.strictEqual(g.G.state,'over');
    assert.deepStrictEqual(core(saved(s)),{level:9,open:12,score:0,coins:0,lives:3,form:0}); assert.strictEqual(saved(s).drops[9],1);
    g.primaryAction();
    assert.deepStrictEqual({state:g.G.state,at:g.MAPST.at,open:g.G.open,score:g.G.score,coins:g.G.coins,lives:g.G.lives,form:g.player.form,drops:g.dropTotal()},
      {state:'map',at:9,open:12,score:0,coins:0,lives:3,form:0,drops:1});
  }],
  ['a graphics setting chosen by hand is saved and comes back; Auto is not pinned',()=>{
    const s=storage(), g=page(s).api; begin(g);
    assert.strictEqual(saved(s).gfx,-1);
    enter(g,0); g.G.state='pause'; g.act('gfx'); assert.strictEqual(g.Q.auto,false);
    const level=g.Q.level; assert.strictEqual(saved(s).gfx,level);
    const h=page(s).api; assert.deepStrictEqual([h.Q.auto,h.Q.level],[false,level]);
  }],
  ['finishing the game keeps the save, with every level open',()=>{
    const s=storage(), g=page(s).api, last=g.LEVELS.length-1; begin(g); enter(g,last); g.showWin();
    assert.deepStrictEqual([saved(s).level,saved(s).open],[last,last+1]);
    const pg=page(s); assert(continueShown(pg),'Continue is not shown'); pg.api.primaryAction();
    assert.strictEqual(pg.api.G.state,'map'); assert.strictEqual(pg.api.mapMarkState(last-pg.api.MAPBASE),2);
  }],
  ['a damaged save is ignored',()=>{
    for(const bad of ['not json','null','[]','{"level":999}','{"level":225}','{"level":-1}','{"level":"2"}','{"level":1.5}']){
      const s=storage(); plant(s,bad);
      const pg=page(s), g=pg.api; assert(!continueShown(pg),'Continue shown for '+bad);
      g.primaryAction(); assert.strictEqual(g.G.state,'hero','the title did not go on to the friends screen for '+bad);
      g.primaryAction(); g.primaryAction(); assert.strictEqual(g.G.state,'story','choosing a leader and no buddy did not go on to the story for '+bad);
      g.primaryAction(); assert.deepStrictEqual([g.G.state,g.MAPST.at,g.G.open],['map',0,0],'did not start a new game for '+bad);
    }
  }],
  ['a new game asks who leads, then who tags along, then tells the story; nothing is saved before the map; leader and buddy are saved and come back with Continue',()=>{
    const s=storage(), g=page(s).api; g.act('start');
    assert.deepStrictEqual([g.G.state,g.heroStep],['hero',0]);
    g.chooseHero(2); assert.deepStrictEqual([g.G.state,g.heroStep,g.G.hero,g.G.buddy],['hero',1,2,-1],'the first pick is the leader');
    g.chooseHero(3); assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['story',2,3],'the second pick is the buddy, and then the story');
    assert.strictEqual(s.map.size,0,'something was saved before the story was read');
    g.keyDown(key('Enter')); assert.strictEqual(g.G.state,'map','Enter does not leave the story');
    assert.deepStrictEqual([saved(s).hero,saved(s).buddy,saved(s).friends],[2,3,15]);
    const h=page(s).api; assert.deepStrictEqual([h.G.hero,h.G.buddy],[2,-1],'the title screen does not show the saved leader alone');
    h.primaryAction(); assert.deepStrictEqual([h.G.state,h.G.hero,h.G.buddy,h.G.friends],['map',2,3,15]);
    const n=page(storage()).api; n.act('start'); n.chooseHero(1); n.chooseHero(1); assert.deepStrictEqual([n.G.state,n.G.hero,n.G.buddy],['story',1,-1],'the same card twice should mean no buddy');
  }],
  ['on the friends screen the arrows move from card to card past the locked ones, Enter picks, and Escape goes back a step',()=>{
    const g=page(storage()).api; g.act('start'); assert.strictEqual(g.G.hero,0);
    g.keyDown(key('ArrowRight')); g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,2);
    g.keyDown(key('ArrowLeft')); assert.strictEqual(g.G.hero,1); g.keyDown(key('ArrowLeft')); g.keyDown(key('ArrowLeft')); assert.strictEqual(g.G.hero,3,'the cards do not wrap round past the four locked ones');
    g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,0,'a locked friend was offered');
    g.chooseHero(5); assert.deepStrictEqual([g.G.state,g.heroStep,g.G.hero],['hero',0,0],'a locked friend could be picked');
    g.keyDown(key('Escape')); assert.deepStrictEqual([g.G.state,g.G.hero],['title',0],'Escape did not go back to the title with the hero as he was');
    g.act('start'); g.keyDown(key('ArrowRight')); g.keyDown(key('Enter')); assert.deepStrictEqual([g.G.state,g.heroStep,g.G.hero],['hero',1,1]);
    g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,1,'looking at buddies changed the leader');
    g.keyDown(key('Escape')); assert.deepStrictEqual([g.G.state,g.heroStep],['hero',0],'Escape from the buddy did not go back to the leader');
    g.keyDown(key('ArrowLeft')); g.keyDown(key('Enter')); g.keyDown(key('ArrowRight')); g.keyDown(key('Enter')); assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['story',1,2]);
  }],
  ['a new game begins on a friend who can be picked, even after a save led by a rescued one',()=>{
    const s=storage(), g=page(s).api; begin(g); g.G.friends=255; g.G.open=100; g.act('hero'); g.chooseHero(6); g.chooseHero(7);
    assert.deepStrictEqual([saved(s).hero,saved(s).buddy],[6,7]);
    const h=page(s).api; h.act('start'); h.primaryAction(); h.primaryAction();
    assert.strictEqual(h.G.state,'story','Enter on the friends screen of a new game picked nobody');
    assert(h.G.hero<4&&h.G.buddy<4,'a new game is led by '+h.G.hero+' with '+h.G.buddy+', who are not free yet');
    h.primaryAction(); assert.deepStrictEqual([saved(s).hero<4,saved(s).friends,saved(s).open],[true,15,0]);
  }],
  ['friends can be changed on the map, and only there; backing out keeps whoever was walking; in a level C swaps leader and buddy',()=>{
    const s=storage(), g=page(s).api; begin(g,0); g.G.open=3; g.mapPlace(2);
    g.keyDown(key('KeyC')); assert.strictEqual(g.G.state,'hero'); g.chooseHero(3); g.chooseHero(1);
    assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy,g.MAPST.at,g.G.open,saved(s).hero,saved(s).buddy],['map',3,1,2,3,3,1],'changing friends moved the hero or lost the map');
    g.act('hero'); g.keyDown(key('ArrowRight')); assert.strictEqual(g.G.hero,0); g.keyDown(key('Escape')); assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['map',3,1]);
    g.keyDown(key('KeyH')); g.chooseHero(1); assert.strictEqual(g.G.buddy,-1,'the old buddy is still the buddy while leading'); g.chooseHero(3); assert.deepStrictEqual([g.G.hero,g.G.buddy],[1,3]);
    enter(g,2); g.G.state='play'; g.act('hero'); assert.strictEqual(g.G.state,'play','friends can be chosen in the middle of a level');
    g.keyDown(key('KeyC')); assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['play',3,1],'C did not swap leader and buddy');
    g.player.swapCool=0; g.keyDown(key('KeyQ')); assert.deepStrictEqual([g.G.hero,g.G.buddy],[1,3],'Q did not swap them back');
    g.levelClear(); assert.deepStrictEqual([saved(s).hero,saved(s).buddy],[1,3]); assert.strictEqual(g.doneBy(2,1),1,'the clear went to the wrong friend');
    const n=page(storage()).api; begin(n,2); enter(n,0); n.G.state='play'; n.keyDown(key('KeyC')); assert.deepStrictEqual([n.G.hero,n.G.buddy],[2,-1],'with no buddy, C changed someone');
  }],
  ['a level remembers which friends have cleared it, all eight of them, across swaps and reloads; a new game forgets',()=>{
    const s=storage(), g=page(s).api; begin(g,1); enter(g,0); g.levelClear();
    assert.deepStrictEqual([g.doneBy(0,0),g.doneBy(0,1),g.doneBy(0,2),g.doneBy(0,3),saved(s).done[0]],[0,1,0,0,2]);
    g.act('map'); g.MAPST.reveal=null; g.act('hero'); g.chooseHero(3); g.chooseHero(3); g.mapPlace(0); enter(g,0,1); g.levelClear();
    assert.deepStrictEqual([saved(s).done[0],saved(s).done[1]],[10,0]);
    g.G.friends=255; g.act('map'); g.MAPST.reveal=null; g.act('hero'); g.chooseHero(7); g.chooseHero(7); enter(g,0,1); g.levelClear();
    assert.strictEqual(saved(s).done[0],138,'Zig\'s clear was not kept in the eighth bit');
    const h=page(s).api; h.primaryAction(); assert.deepStrictEqual([h.doneBy(0,1),h.doneBy(0,3),h.doneBy(0,7),h.doneBy(0,0),h.doneBy(1,3)],[1,1,1,0,0]);
    const n=page(s).api; begin(n,0); assert(saved(s).done.every(b=>b===0),'a new game kept the old game\'s clears');
  }],
  ['clearing the last level of each of the first four realms sets a friend free, once, and says so; the friend is saved and can then be chosen',()=>{
    const s=storage(), g=page(s).api; begin(g); let want=15;
    for(const [hero,level] of RESCUED){
      enter(g,level-1); g.levelClear(); assert.strictEqual(g.G.friends,want,'clearing level '+(level-1)+' freed somebody');
      g.act('map'); g.MAPST.reveal=null; enter(g,level); g.levelClear(); want|=1<<hero;
      assert.strictEqual(g.G.friends,want,'clearing level '+level+' did not free '+g.HEROES[hero].name); assert.strictEqual(g.friendHas(hero),true);
      const note=String(g.$('clear-note').textContent);
      assert(note.includes(g.HEROES[hero].name+' is free'),'the clear screen does not say so: '+note); assert.strictEqual(g.$('clear-note').hidden,false);
      assert.strictEqual(saved(s).friends,want);
      g.act('map'); g.MAPST.reveal=null; enter(g,level,level+5); g.levelClear(); assert(!String(g.$('clear-note').textContent).includes('is free'),'a friend was freed twice');
      g.act('map'); }
    assert.deepStrictEqual(g.RESCUES.map(r=>[r.hero,r.level]),RESCUED);
    g.act('hero'); assert(!/locked/.test(g.$('heroes').innerHTML),'a rescued friend still shows as locked');
    g.chooseHero(4); g.chooseHero(7); assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['map',4,7]);
    const h=page(s).api; h.primaryAction(); assert.deepStrictEqual([h.G.friends,h.G.hero,h.G.buddy],[255,4,7]);
    assert.deepStrictEqual([0,24,25,49,50,99,100,225].map(o=>h.friendsAt(o)),[15,15,31,31,63,127,255,255]);
  }],
  ['game over keeps the map, the drops and the friends, and resets the rest',()=>{
    const s=storage(), g=page(s).api; begin(g,0,2); enter(g,24); g.levelClear(); g.act('map'); g.MAPST.reveal=null;
    enter(g,29,31); g.collectDrop(g.drops[0]);
    g.G.lives=1; g.G.score=500; g.G.coins=3; g.player.form=1; g.afterDeath();
    assert.strictEqual(g.G.state,'over'); assert(String(g.$('over-note').textContent).includes('friends'),'the game over screen does not say the friends are kept');
    assert.deepStrictEqual(core(saved(s)),{level:29,open:31,score:0,coins:0,lives:3,form:0}); assert.strictEqual(saved(s).drops[29],1);
    assert.deepStrictEqual([saved(s).friends,saved(s).hero,saved(s).buddy],[31,0,2]);
    g.primaryAction();
    assert.deepStrictEqual({state:g.G.state,at:g.MAPST.at,open:g.G.open,score:g.G.score,coins:g.G.coins,lives:g.G.lives,form:g.player.form,drops:g.dropTotal(),friends:g.G.friends,hero:g.G.hero,buddy:g.G.buddy},
      {state:'map',at:29,open:31,score:0,coins:0,lives:3,form:0,drops:1,friends:31,hero:0,buddy:2});
  }],
  ['a save with friends, a leader, a buddy or clears that make no sense is repaired',()=>{
    for(const hero of ['9','-1','"2"','1.5','null','4']){
      const s=storage(); plant(s,'{"level":2,"open":4,"score":0,"coins":0,"lives":3,"form":0,"hero":'+hero+',"buddy":'+hero+',"done":[999,"x",-3,2.5]}');
      const g=page(s).api; g.primaryAction();
      assert.deepStrictEqual([g.G.state,g.G.hero,g.G.buddy],['map',0,-1],'for a leader and buddy of '+hero);
      assert.strictEqual(g.G.done.length,g.LEVELS.length); assert(g.G.done.every(b=>Number.isInteger(b)&&b>=0&&b<=255),'clears are not all whole numbers from 0 to 255: '+g.G.done.slice(0,5));
      assert.deepStrictEqual(g.G.done.slice(0,4),[999&255,0,253,2]);
    }
    for(const [friends,open,want] of [['0',0,15],['"x"',30,31],['null',60,63],['15',100,255],['48',3,63],['2.5',0,15]]){
      const s=storage(); plant(s,'{"level":'+Math.min(open,224)+',"open":'+open+',"score":0,"coins":0,"lives":3,"form":0,"hero":4,"buddy":5,"friends":'+friends+'}');
      const g=page(s).api; g.primaryAction(); assert.strictEqual(g.G.friends,want,'friends '+friends+' with the path open to '+open);
      assert.deepStrictEqual([g.G.hero,g.G.buddy],[g.friendHas(4)?4:0,g.friendHas(5)?5:-1],'the leader or buddy is not free');
      assert(g.friendHas(g.G.hero),'the leader is not free'); }
    const s=storage(); plant(s,'{"level":2,"open":4,"score":0,"coins":0,"lives":3,"form":5}');
    const g=page(s).api; g.primaryAction(); assert.deepStrictEqual([g.G.hero,g.G.buddy,g.G.friends,g.player.form,g.G.done.length],[0,-1,15,5,g.LEVELS.length],'a save from before there were friends');
    const t=storage(); plant(t,'{"level":2,"open":4,"score":0,"coins":0,"lives":3,"form":99}');
    const h=page(t).api; h.primaryAction(); assert(h.player.form>=0&&h.player.form<h.FORM_N,'a form of 99 was kept: '+h.player.form);
  }],
  ['a save keeps drops three bits a level and clears eight, for every one of the levels',()=>{
    const s=storage(), g=page(s).api; begin(g); const d=saved(s);
    assert.deepStrictEqual(Object.keys(d).sort(),['buddy','coins','done','drops','form','friends','gfx','hero','level','lives','open','score'].sort());
    assert.strictEqual(d.drops.length,225); assert.strictEqual(d.done.length,225); assert.strictEqual(g.SAVE_KEY,'blorp-and-friends-adventure.save'); assert.deepStrictEqual([...s.map.keys()],[g.SAVE_KEY]);
    g.G.drops[224]=7; g.G.done[224]=255; g.writeSave(0); const h=page(s).api; h.primaryAction(); assert.deepStrictEqual([h.dropCount(224),h.G.done[224]],[3,255]);
  }],
  ['the story is told once, for a new game, and Continue goes straight to the map',()=>{
    const s=storage(), g=page(s).api; const log=[]; g.act('start'); g.chooseHero(0); g.chooseHero(0);
    assert.strictEqual(g.G.state,'story');
    g.act('continue'); g.act('start'); assert.strictEqual(g.G.state,'story','something else answered on the story screen');
    g.act('story-ok'); assert.strictEqual(g.G.state,'map'); g.act('story-ok'); assert.strictEqual(g.G.state,'map');
    const h=page(s).api; h.primaryAction(); assert.strictEqual(h.G.state,'map','Continue told the story again');
  }],
  ['a browser that blocks storage still plays',()=>{
    const boom=()=>{ throw new Error('storage is blocked'); };
    for(const s of [{getItem:boom,setItem:boom,removeItem:boom},undefined]){
      const g=page(s).api; begin(g,0,1); assert.strictEqual(g.G.state,'map');
      enter(g,0); assert.strictEqual(g.G.state,'card');
      g.collectDrop(g.drops[0]); assert.strictEqual(g.dropTotal(),1);
      g.levelClear(); g.act('map'); assert.strictEqual(g.G.open,1);
      g.G.lives=1; g.MAPST.reveal=null; enter(g,0,1); g.afterDeath(); g.act('map'); g.showWin();
    }
  }]
];

let bad=0;
for(const [name,run] of checks){
  try{ run(); console.log('ok   '+name); }
  catch(e){ bad++; console.log('FAIL '+name+'\n       '+String(e.message).split("\n").slice(0,process.env.V?12:1).join("\n       ")); }
}
console.log(bad?bad+' of '+checks.length+' checks failed':'all '+checks.length+' checks pass');
process.exit(bad?1:0);
