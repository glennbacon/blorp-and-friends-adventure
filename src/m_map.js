/* ================= the realm maps: the islands, the route and the rules of walking ================= */
finishWorlds();
/* Nothing in this file draws. There is one map for each realm, with that realm's five islands on it. A map is a grid of voxel columns, MAP_W cells west to east and MAP_D north to south,
   with north at z = 0, so "up" on the map is north. Heights are whole steps of MAP_STEP world units. n_mapview.js
   turns the grid into a picture; tools/check-map.js checks it, and can print it as text. */
const MAP_W=64, MAP_D=46, MAP_STEP=0.5;
const MK_SEA=0, MK_LAND=1, MK_LAVA=2, MK_GOO=3, MK_POND=4;
const MAP_HOP=0.14, MAP_HOP_FAST=0.085, MAP_TILE=0.09; /* seconds per tile: walking, running, and a new path appearing */
const MAP_DIR={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};

/* a fixed scatter from 0 to 1 for each cell, so coasts are ragged and the ground is flecked the same way every time */
function mapJit(x,z){ let t=Math.imul(x*374761393+z*668265263,1274126177); t^=t>>>13; t=Math.imul(t,1274126177); return ((t^(t>>>16))>>>0)/4294967296; }
function MapBuilder(){
  const N=MAP_W*MAP_D;
  /* h: land height in steps, 0 for none. base: where a floating column stops, 0 for one that reaches the seabed.
     world: the number of the world the land belongs to, counted from 0, or -1 for open sea. kind: one of MK_. deck: height of a bridge or stair over a gap, 0 for none.
     route: the cell's place along the route, or -1. */
  const I={h:new Uint8Array(N),base:new Uint8Array(N),world:new Int8Array(N).fill(-1),kind:new Uint8Array(N),deck:new Uint8Array(N),route:new Int16Array(N).fill(-1)};
  /* every cell inside an ellipse, with how far out it is: 0 at the middle, 1 at the edge */
  function each(cx,cz,rx,rz,rag,fn){
    for(let z=Math.max(1,Math.floor(cz-rz-1));z<=Math.min(MAP_D-2,Math.ceil(cz+rz+1));z++) for(let x=Math.max(1,Math.floor(cx-rx-1));x<=Math.min(MAP_W-2,Math.ceil(cx+rx+1));x++){
      const dx=(x+0.5-cx)/rx, dz=(z+0.5-cz)/rz, d=Math.sqrt(dx*dx+dz*dz);
      if(d<=1+(mapJit(x,z)-0.5)*rag) fn(z*MAP_W+x,Math.min(d,1));
    }
  }
  const B={
    I,
    /* an ellipse of land belonging to one world */
    blob(cx,cz,rx,rz,world,h,rag){ each(cx,cz,rx,rz,rag===undefined?0.3:rag,k=>{ I.kind[k]=MK_LAND; I.world[k]=world; I.h[k]=h; I.base[k]=0; }); return B; },
    /* a stepped hill on land that is already there; pow below 1 makes a dome, above 1 a spire */
    raise(cx,cz,r,dh,pow){ each(cx,cz,r,r,0,(k,d)=>{ if(I.kind[k]===MK_LAND) I.h[k]+=Math.round(dh*Math.pow(1-d,pow||1)); }); return B; },
    /* level an area of land */
    flat(cx,cz,rx,rz,h,rag){ each(cx,cz,rx,rz,rag||0,k=>{ if(I.kind[k]===MK_LAND) I.h[k]=h; }); return B; },
    /* level a rectangle of land, corner to corner: a terrace, a courtyard, the foot of a building */
    plate(x0,z0,x1,z1,h){ for(let z=z0;z<=z1;z++) for(let x=x0;x<=x1;x++){ const k=z*MAP_W+x; if(I.kind[k]===MK_LAND) I.h[k]=h; } return B; },
    /* turn land into a pool of lava, goo or water; it keeps its world and its height, which is the pool's rim */
    pool(cx,cz,rx,rz,kind,rag){ each(cx,cz,rx,rz,rag||0,k=>{ if(I.kind[k]===MK_LAND) I.kind[k]=kind; }); return B; },
    /* take land away again: a crack, a channel, a bay */
    cut(cx,cz,rx,rz,rag){ each(cx,cz,rx,rz,rag||0,k=>{ I.kind[k]=MK_SEA; I.h[k]=0; I.base[k]=0; I.world[k]=-1; }); return B; },
    /* make land float: its columns stop at `base` instead of reaching the seabed */
    lift(cx,cz,rx,rz,base){ each(cx,cz,rx,rz,0,k=>{ if(I.kind[k]===MK_LAND) I.base[k]=base; }); return B; },
    /* Smooth what the ragged edges leave behind: a pool that would spill into the sea gets a bank, land that hangs
       on by one side goes, and a notch of sea closed in on three sides is filled. */
    tidy(){
      const NB=[[1,0],[-1,0],[0,1],[0,-1]], solid=(x,z)=>NB.filter(d=>I.kind[(z+d[1])*MAP_W+x+d[0]]!==MK_SEA);
      const inner=fn=>{ let any=false; for(let z=1;z<MAP_D-1;z++) for(let x=1;x<MAP_W-1;x++) if(fn(x,z,z*MAP_W+x)) any=true; return any; };
      inner((x,z,k)=>{ if(I.kind[k]===MK_SEA||I.kind[k]===MK_LAND) return;
        for(let dz=-1;dz<=1;dz++) for(let dx=-1;dx<=1;dx++){ const n=(z+dz)*MAP_W+x+dx; if(I.kind[n]===MK_SEA){ I.kind[n]=MK_LAND; I.h[n]=I.h[k]; I.world[n]=I.world[k]; I.base[n]=I.base[k]; } } });
      while(inner((x,z,k)=>{ if(I.kind[k]===MK_SEA||solid(x,z).length>=2) return false; I.kind[k]=MK_SEA; I.h[k]=0; I.base[k]=0; I.world[k]=-1; return true; }));
      while(inner((x,z,k)=>{ const s=solid(x,z); if(I.kind[k]!==MK_SEA||s.length<3) return false;
        const n=(z+s[0][1])*MAP_W+x+s[0][0]; I.kind[k]=MK_LAND; I.h[k]=I.h[n]; I.base[k]=I.base[n]; I.world[k]=I.world[n]; return true; }));
      return B;
    },
    /* The route: where it starts, then one string of compass letters for each stretch between two markers. */
    route(x,z,moves){
      const cells=[{x,z}], at=[0];
      for(const s of moves){ for(const c of s){ const d=MAP_DIR[c]; x+=d[0]; z+=d[1]; cells.push({x,z}); } at.push(cells.length-1); }
      const prof=routeProfile(cells.map(c=>{ const k=c.z*MAP_W+c.x; return I.kind[k]===MK_LAND?I.h[k]:-1; }));
      cells.forEach((c,i)=>{ const k=c.z*MAP_W+c.x; c.h=prof[i]; I.route[k]=i; if(I.kind[k]===MK_LAND) I.h[k]=c.h; else I.deck[k]=c.h; });
      return {nodes:at.map(i=>cells[i]),segs:moves.map((_,i)=>cells.slice(at[i],at[i+1]+1))};
    }
  };
  return B;
}
/* The height of each cell along the route, given the land under it (-1 where there is none). A gap of sea, lava or
   thin air is bridged in a straight line between its banks. Then the route is made walkable: neighbours may differ
   by one step at most. Only ever cutting into the land would flatten every summit, and only ever filling would bury
   every hollow, so the result is halfway between the highest profile that cuts and the lowest that fills. */
function routeProfile(p){
  const n=p.length;
  for(let i=1;i<n;i++) if(p[i]<0){ let j=i; while(p[j]<0) j++; for(let k=i;k<j;k++) p[k]=p[i-1]+(p[j]-p[i-1])*(k-i+1)/(j-i+1); i=j; }
  const lo=p.slice(), hi=p.slice();
  for(let i=1;i<n;i++){ lo[i]=Math.min(lo[i],lo[i-1]+1); hi[i]=Math.max(hi[i],hi[i-1]-1); }
  for(let i=n-2;i>=0;i--){ lo[i]=Math.min(lo[i],lo[i+1]+1); hi[i]=Math.max(hi[i],hi[i+1]-1); }
  return p.map((_,i)=>Math.max(1,Math.floor((lo[i]+hi[i])/2+0.5)));
}

/* ---------- finding the way from marker to marker ---------- */
/* The route is given as a list of markers, and the stretches between them are worked out here. Each is the plainest
   path there is: straight, an L, or a Z. Of the ones that keep to the rules (never over the path already laid, never
   alongside it, never through a lair or another marker), the one that crosses least water wins. `hints` can name the
   shape of a stretch outright, as a string of compass letters, where the plain choice is not the handsome one. */
function mapWays(I,nodes,blocked,hints){
  const key=(x,z)=>z*MAP_W+x, used=new Set([key(nodes[0][0],nodes[0][1])]), marks=new Set(nodes.map(n=>key(n[0],n[1]))), moves=[];
  /* the shapes worth trying for one stretch, least water first, and the cells each would lay */
  function shapes(i){
    const a=nodes[i], b=nodes[i+1], dx=b[0]-a[0], dz=b[1]-a[1], ax=Math.abs(dx), az=Math.abs(dz), H=(dx>0?'E':'W'), V=(dz>0?'S':'N'), h=n=>H.repeat(n), v=n=>V.repeat(n), c=[], out=[];
    if(hints&&hints[i]) c.push(hints[i]);
    else if(!az) c.push(h(ax)); else if(!ax) c.push(v(az));
    else { c.push(h(ax)+v(az),v(az)+h(ax)); for(let k=2;k<ax-1;k++) c.push(h(k)+v(az)+h(ax-k)); for(let k=2;k<az-1;k++) c.push(v(k)+h(ax)+v(az-k)); }
    c.forEach((w,wi)=>{ let x=a[0], z=a[1], ok=true, sea=0, prev=key(x,z); const mine=[prev];
      for(let j=0;j<w.length&&ok;j++){ const d=MAP_DIR[w[j]]; x+=d[0]; z+=d[1]; const k=key(x,z), last=j===w.length-1;
        if(x<1||z<1||x>=MAP_W-1||z>=MAP_D-1||used.has(k)||blocked.has(k)||(marks.has(k)&&!last)) ok=false;
        else for(const q of [[1,0],[-1,0],[0,1],[0,-1]]){ const n=key(x+q[0],z+q[1]); if(n!==prev&&(used.has(n)||mine.includes(n)||(marks.has(n)&&n!==key(b[0],b[1])))) ok=false; }
        if(I.kind[k]!==MK_LAND) sea++; mine.push(k); prev=k; }
      if(ok&&x===b[0]&&z===b[1]) out.push({w,cells:mine.slice(1),score:sea*4+wi*0.01}); });
    return out.sort((p,q)=>p.score-q.score);
  }
  /* a shape that suits one stretch may leave no room for the next, so a dead end is backed out of */
  let tries=0;
  (function lay(i){
    if(i>=nodes.length-1) return true;
    for(const s of shapes(i)){ if(++tries>200000) break; for(const k of s.cells) used.add(k); moves[i]=s.w; if(lay(i+1)) return true; for(const k of s.cells) used.delete(k); }
    return false;
  })(0)||(()=>{ throw new Error('the map has no route through its markers'); })();
  return moves;
}

/* ---------- the nine realms ---------- */
/* Every realm has a map of its own with five islands, one for each of its worlds, and the route runs through them in
   order. An island has five markers, laid out the same way on each: a zigzag across it, west to east or east to west,
   with the fifth at the back, where the world's landmark stands on three cells square of level ground (the lair; see
   `map.landmark` in the world files). REALM_MAPS says where each realm's islands sit, which way the route crosses each,
   and what kind of land each is. The camera looks north and down, so ground hides what is just north of it: tall
   ground stands at the back of its island.
   A realm's first marker has a gate on the side the route came from, and its last a gate on the side it goes on:
   walking through one leads to the map of the realm before or after. */
const ISLE_MARKS=[[-7,1],[-3,3],[0,-1],[3,2],[6,-2]];
/* what an island is made of: [style, height of its ground in steps, raggedness of its coast]. The styles are below. */
const ISLE_STYLE={
  /* rolling ground: a hill in each far corner and a swell in the middle */
  hills(B,x,z,w,h,rag){ B.blob(x,z,8.5,5.5,w,h,rag).raise(x-5,z-2.6,3,3,0.8).raise(x+3,z-3.2,2.6,2,0.8).raise(x,z-0.6,3.4,2,0.8).raise(x+6,z-1.4,2.4,2,0.8).raise(x-2.6,z+3.6,2.2,1,0.8); },
  /* low and level, with a pond or two */
  flat(B,x,z,w,h,rag){ B.blob(x,z,8.5,5.6,w,h,rag).pool(x-1.4,z-1.8,2.3,1.2,MK_POND,0.25).raise(x+5.6,z-2.8,3,3,0.8).raise(x-5.6,z-2.4,2,2,0.8).raise(x+1,z+3.4,2.6,1,0.8); },
  /* squared off, in terraces front and back */
  blocks(B,x,z,w,h,rag){ B.blob(x,z,8,6,w,h,rag===undefined?0.12:rag).plate(x-6,z-5,x,z-3,h+2).plate(x-5,z-5,x-2,z-4,h+4).plate(x-7,z-2,x-2,z,h+1).plate(x+3,z+2,x+7,z+5,h+1).plate(x+4,z-4,x+8,z,h+2); },
  /* one great peak at the back */
  peak(B,x,z,w,h,rag){ B.blob(x,z,7.5,6.4,w,h,rag).raise(x-0.5,z-4.6,4.2,8,0.9).raise(x+2,z+3.6,2.4,2,0.8).pool(x-4.2,z+4.2,1.5,1,MK_POND,0.2); },
  /* two tablelands with a gulch between them */
  mesa(B,x,z,w,h,rag){ B.blob(x,z,8,5.5,w,h,rag===undefined?0.15:rag).flat(x+4.4,z-0.4,3.4,4.6,h+2,0.15).flat(x+4,z-2.8,3.2,1.8,h+4,0.15).flat(x-5,z-2,3.2,2.6,h+2,0.15).flat(x-0.4,z,1.2,5.4,Math.max(1,h-1),0); },
  /* warm, wet and full of pools */
  pools(B,x,z,w,h,rag){ B.blob(x,z,8.4,5.8,w,h,rag).pool(x-3,z+2.4,1.9,1.2,MK_POND,0.3).pool(x+3.6,z-2.8,1.7,1.1,MK_POND,0.3).pool(x-0.6,z-4.2,1.4,1,MK_POND,0.3).pool(x+6.4,z+2.6,1.3,1,MK_POND,0.3).raise(x-4.6,z-2,3,3,0.8).raise(x+5.4,z-0.6,2.4,2,0.8); },
  /* a shelf that steps up at the back */
  shelf(B,x,z,w,h,rag){ B.blob(x,z,8.2,5.5,w,h,rag).flat(x-2,z-2.8,5.6,2.4,h+2,0.2).raise(x+2.6,z-4,2.2,2,0.8).raise(x+3,z+3.6,2.4,2,0.8); },
  /* a stone step for something grand to stand on, and lawns before it */
  court(B,x,z,w,h,rag){ B.blob(x,z,8,5.2,w,h,rag===undefined?0.08:rag).plate(x-4,z-5,x+7,z-1,h+2).plate(x-8,z+1,x-5,z+3,h+1); },
  /* rock round a pool of lava */
  crater(B,x,z,w,h,rag){ B.blob(x,z,8.2,5.6,w,h,rag).raise(x-4.6,z-2.6,3.4,5,0.9).raise(x+5,z-1.6,2.8,3,0.8).pool(x-0.6,z+2.2,2.6,1.3,MK_LAVA,0.25).pool(x+4.4,z+3.2,1.4,0.9,MK_LAVA,0.2); },
  /* hollow ground with goo in the low places */
  hollow(B,x,z,w,h,rag){ B.blob(x,z,8.4,5.6,w,h,rag).raise(x-5.4,z-2.4,3,4,0.7).raise(x+5.6,z-2.8,3,4,0.7).pool(x+0.6,z+2.8,2.2,1.2,MK_GOO,0.25).pool(x-4.6,z+3,1.3,0.9,MK_GOO,0.2); },
  /* soft hills and one tall tower of them */
  tower(B,x,z,w,h,rag){ B.blob(x,z,8,5.4,w,h,rag).raise(x-4,z-2.4,2.6,3,0.6).raise(x+6,z-2.4,3,6,0.7).raise(x-2.6,z+3.4,2.4,2,0.8); },
  /* afloat: its underside hangs in the air, and a stair of light leads up to it */
  sky(B,x,z,w,h,rag){ B.blob(x,z,7.6,5.5,w,h,rag).plate(x-1,z-5,x+6,z-2,h+1).lift(x,z,8.6,6.5,h-4); }
};
/* For each realm: where its five islands sit, as [centre x, centre z, which way the route crosses (1 west to east, -1 the
   other way), style, ground height, raggedness]. */
const REALM_MAPS=[
  /* 1 The Sunny Side: along the south, then home along the north */
  {isles:[[11,33,1,'shelf',3,0.25],[32,34,1,'hills',2,0.3],[53,33,1,'shelf',3,0.3],[43,12,-1,'hills',2,0.3],[21,12,-1,'hills',3,0.25]]},
  /* 2 The Salty Coast: low sandy islands, north row first */
  {isles:[[11,12,1,'flat',2,0.3],[32,11,1,'flat',2,0.3],[53,12,1,'pools',2,0.25],[43,33,-1,'pools',2,0.3],[21,34,-1,'peak',2,0.3]]},
  /* 3 The Wildwood */
  {isles:[[53,33,-1,'hills',3,0.3],[32,34,-1,'shelf',3,0.25],[11,33,-1,'peak',3,0.3],[21,12,1,'pools',2,0.3],[43,12,1,'shelf',3,0.2]]},
  /* 4 The Dim */
  {isles:[[53,12,-1,'hollow',3,0.25],[32,11,-1,'hollow',3,0.2],[11,12,-1,'hills',3,0.3],[21,33,1,'court',3,0.1],[43,34,1,'court',3,0.08]]},
  /* 5 The Scorchlands */
  {isles:[[11,33,1,'hills',2,0.25],[32,34,1,'mesa',3,0.15],[53,33,1,'blocks',3,0.2],[43,12,-1,'mesa',3,0.2],[21,12,-1,'crater',3,0.25]]},
  /* 6 Playland */
  {isles:[[11,12,1,'blocks',3,0.12],[32,11,1,'peak',3,0.1],[53,12,1,'blocks',3,0.1],[43,33,-1,'tower',3,0.3],[21,34,-1,'flat',2,0.15]]},
  /* 7 Gizmo City */
  {isles:[[53,33,-1,'blocks',3,0.12],[32,34,-1,'court',3,0.1],[11,33,-1,'hills',3,0.15],[21,12,1,'blocks',3,0.08],[43,12,1,'court',3,0.1]]},
  /* 8 The High Places: two white mountains, then up into the sky */
  {isles:[[11,33,1,'peak',3,0.2],[32,34,1,'peak',3,0.2],[53,33,1,'sky',12,0.25],[43,12,-1,'sky',14,0.2],[21,12,-1,'sky',16,0.15]]},
  /* 9 Rogues' Reach: a lair in each corner, and the last one hanging over the middle */
  {isles:[[11,34,-1,'crater',3,0.2],[15,11,1,'sky',12,0.15],[51,11,1,'court',3,0.1],[53,34,-1,'sky',14,0.2],[32,22,-1,'sky',18,0.12]]}];
const MAP_HINTS=[{},{},{},{},{},{},{},{},{}]; /* per realm: where the plain way between two markers is not the one wanted, the stretch's number and its shape as compass letters */
function realmMarks(r){ const out=[]; for(const q of REALM_MAPS[r].isles) for(const m of ISLE_MARKS) out.push([q[0]+q[2]*m[0],q[1]+m[1]]); return out; }
/* which way the gates of a realm's map face: where the route came in from, and where it goes on */
function realmGates(r){ const q=REALM_MAPS[r].isles; return {entry:q[0][2]>0?'W':'E',exit:q[4][2]>0?'E':'W'}; }
function buildIsle(r){
  const B=MapBuilder(), I=B.I, blocked=new Set(), R=REALM_MAPS[r], marks=realmMarks(r), w0=r*REALM_WORLDS;
  R.isles.forEach((q,s)=>ISLE_STYLE[q[3]](B,q[0],q[1],w0+s,q[4],q[5]));
  const baseOf=s=>R.isles[s][3]==='sky'?R.isles[s][4]-4:0;
  /* every marker stands on its own world's ground, with a cell of it on each side, whatever the ragged coast did */
  marks.forEach((n,i)=>{ const s=(i/WORLD_STAGES)|0, w=w0+s, at=I.kind[n[1]*MAP_W+n[0]]===MK_LAND&&I.world[n[1]*MAP_W+n[0]]===w?I.h[n[1]*MAP_W+n[0]]:R.isles[s][4];
    for(const q of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){ const k=(n[1]+q[1])*MAP_W+n[0]+q[0]; if(I.kind[k]!==MK_LAND||I.world[k]!==w){ I.kind[k]=MK_LAND; I.world[k]=w; I.h[k]=at; I.base[k]=baseOf(s); } } });
  /* the lairs: ground made sure of behind each world's fifth marker, and kept clear of the path */
  for(let s=0;s<REALM_WORLDS;s++){ const n=marks[s*WORLD_STAGES+4], at=I.h[n[1]*MAP_W+n[0]], base=I.base[n[1]*MAP_W+n[0]];
    for(let dz=-3;dz<=-1;dz++) for(let dx=-1;dx<=1;dx++){ const k=(n[1]+dz)*MAP_W+n[0]+dx; I.kind[k]=MK_LAND; I.world[k]=w0+s; I.h[k]=at; I.base[k]=base; blocked.add(k); } }
  /* the gates: a cell of ground beyond the first marker and the last, which the path keeps off */
  /* A gate that juts out from the coast would have only the marker beside it, and tidy() would take it away; so the
     cells either side of it are made ground too, if they are sea. They lean on the marker's own side cells. */
  const G_=realmGates(r), gate=(n,dir,s)=>{ const d=MAP_DIR[dir], k=(n[1]+d[1])*MAP_W+n[0]+d[0], m=n[1]*MAP_W+n[0], side=[];
    for(const j of [k,k+(d[0]?MAP_W:1),k-(d[0]?MAP_W:1)]) if(j===k||I.kind[j]===MK_SEA){ I.kind[j]=MK_LAND; I.world[j]=w0+s; I.h[j]=I.h[m]; I.base[j]=I.base[m]; if(j!==k) side.push(j); }
    blocked.add(k); return {x:n[0]+d[0],z:n[1]+d[1],dir,side}; };
  const gates={entry:r>0?gate(marks[0],G_.entry,0):null,exit:r<REALMS.length-1?gate(marks[marks.length-1],G_.exit,REALM_WORLDS-1):null};
  B.tidy();
  const made=B.route(marks[0][0],marks[0][1],mapWays(I,marks,blocked,MAP_HINTS[r]));
  /* a lair stands level with its marker, whatever the path did to the marker's height; so does a gate */
  for(let s=0;s<REALM_WORLDS;s++){ const n=made.nodes[s*WORLD_STAGES+4]; for(let dz=-3;dz<=-1;dz++) for(let dx=-1;dx<=1;dx++) I.h[(n.z+dz)*MAP_W+n.x+dx]=n.h; }
  for(const [g,n] of [[gates.entry,made.nodes[0]],[gates.exit,made.nodes[made.nodes.length-1]]]) if(g){ g.h=n.h; I.h[g.z*MAP_W+g.x]=g.h; for(const j of g.side) if(I.route[j]<0) I.h[j]=g.h; delete g.side; }
  return {ISLE:I,MAPNODES:made.nodes,MAPSEGS:made.segs,GATES:gates};
}
/* The map in use: the islands, markers and stretches of path of one realm. MAPNODES and MAPSEGS count from that realm's
   first level; MAPBASE is that level's number among all of them. A map is worked out the first time it is wanted. */
const MAPS=[];
let ISLE=null, MAPNODES=null, MAPSEGS=null, MAPGATES=null, MAPREALM=-1, MAPBASE=0;
function mapOf(r){ return MAPS[r]||(MAPS[r]=buildIsle(r)); }
/* turn to a realm's map; true if that is a change */
function mapUse(r){ if(r===MAPREALM) return false; const m=mapOf(r); ISLE=m.ISLE; MAPNODES=m.MAPNODES; MAPSEGS=m.MAPSEGS; MAPGATES=m.GATES; MAPREALM=r; MAPBASE=r*REALM_LEVELS; return true; }
mapUse(0);

/* ---------- the rules of walking ---------- */
/* G.open is the furthest level opened: level i can be played when i <= G.open and has been cleared when i < G.open.
   It runs one past the last level once that is cleared. The stretch of path from marker i to marker i+1 exists once
   level i is cleared. MAPST.at is the level whose marker the hero stands on, counted through all the realms; the
   stretches of path, and `seg` wherever it appears, count from the first marker of the map in use. */
const MAPST={at:0,walk:null,reveal:null,x:0,y:0,z:0,face:'S'};
function mapStandH(x,z){ const k=z*MAP_W+x; return ISLE.deck[k]||(ISLE.kind[k]===MK_LAND?ISLE.h[k]:0); }
const mapDirOf=(a,b)=>b.x>a.x?'E':b.x<a.x?'W':b.z>a.z?'S':'N';
/* Which way the path leaves a marker: on toward the next one, and back toward the one before. At the two ends of a
   realm's map the way on or back is through a gate. */
function mapDirAt(i){ const li=i-MAPBASE, f=MAPSEGS[li], b=MAPSEGS[li-1];
  return {fwd:f?mapDirOf(f[0],f[1]):MAPGATES.exit?MAPGATES.exit.dir:null,back:b?mapDirOf(b[b.length-1],b[b.length-2]):MAPGATES.entry?MAPGATES.entry.dir:null}; }
function mapPlace(i){ mapUse(realmOf(i)); const n=MAPNODES[i-MAPBASE], s=MAPST; s.at=i; s.walk=null; s.x=n.x+0.5; s.y=n.h*MAP_STEP; s.z=n.z+0.5; s.face='S'; }
/* the first level of the last world: the bridge to it asks for rainbow drops */
const BRIDGE_LEVEL=(WORLD_N-1)*WORLD_STAGES;
/* Set off from the marker the hero stands on. 'go' he is walking; 'locked' the path that way is not open yet; 'none'
   there is no path that way; 'busy' he is already walking, or a path is still appearing; 'bridge' the way is open but
   the rainbow bridge wants more drops; 'next' and 'prev' the way leads through a gate to another realm's map. */
function mapGo(dir){
  const s=MAPST; if(s.walk||s.reveal) return 'busy';
  const d=mapDirAt(s.at), li=s.at-MAPBASE; if(!dir) return 'none';
  if(dir===d.fwd){ if(s.at>=G.open||s.at>=LEVELS.length-1) return 'locked';
    if(s.at+1===BRIDGE_LEVEL&&dropTotal()<BRIDGE_DROPS) return 'bridge';
    if(!MAPSEGS[li]) return 'next';
    s.walk={seg:li,dir:1,k:0,t:0}; return 'go'; }
  if(dir===d.back){ if(li<=0) return s.at>0?'prev':'none'; s.walk={seg:li-1,dir:-1,k:MAPSEGS[li-1].length-1,t:0}; return 'go'; }
  return 'none';
}
/* One frame of the map. `held` is the direction being held, if any. It never sets the hero off from a standstill, which
   takes a press, but when he reaches a marker and the path carries on that way, he carries on too. It only ever
   carries him further the way he was going: where a path doubles back, the same key would otherwise walk him home. */
function mapTick(dt,held,fast){
  const s=MAPST, r=s.reveal, w=s.walk;
  if(r){ const n=MAPSEGS[r.seg].length; r.t+=dt;
    /* the reveal is over before the game hears of its last tile, so that what it then draws is the opened marker */
    while(r.t>=MAP_TILE&&r.k<n){ r.t-=MAP_TILE; r.k++; if(r.k>=n) s.reveal=null; mapRevealed(r.seg,r.k,r.k>=n); }
    return; }
  if(!w) return;
  const seg=MAPSEGS[w.seg], end=w.dir>0?seg.length-1:0;
  w.t+=dt/(fast?MAP_HOP_FAST:MAP_HOP);
  while(w.t>=1&&w.k!==end){ w.t-=1; w.k+=w.dir; if(w.k!==end) mapStepped(); }
  const a=seg[w.k];
  if(w.k===end){ s.walk=null; s.at=MAPBASE+(w.dir>0?w.seg+1:w.seg); s.x=a.x+0.5; s.y=a.h*MAP_STEP; s.z=a.z+0.5; mapArrived();
    const d=mapDirAt(s.at); if(held&&held===(w.dir>0?d.fwd:d.back)&&MAPSEGS[w.dir>0?w.seg+1:w.seg-1]) mapGo(held); return; }
  const b=seg[w.k+w.dir]; s.face=mapDirOf(a,b);
  s.x=a.x+0.5+(b.x-a.x)*w.t; s.y=(a.h+(b.h-a.h)*w.t)*MAP_STEP; s.z=a.z+0.5+(b.z-a.z)*w.t;
}
/* Show a newly opened stretch appearing, tile by tile: the stretch that leaves the marker of level `level`. Until it has
   finished nothing else can happen on the map. A stretch that leads through a gate has nothing to show. */
function mapReveal(level){ const seg=level-MAPBASE; if(MAPSEGS[seg]) MAPST.reveal={seg,k:0,t:0}; }
/* how many of a stretch's tiles are showing, counting the markers at both ends */
function mapSegShown(seg){ const r=MAPST.reveal; return r&&r.seg===seg?r.k:seg+MAPBASE<G.open?MAPSEGS[seg].length:0; }
/* a marker of the map in use: 0 locked, 1 open, 2 cleared; a marker whose path is still appearing stays locked until it has */
function mapMarkState(k){ const r=MAPST.reveal, i=k+MAPBASE; return r&&k===r.seg+1?0:i<G.open?2:i===G.open?1:0; }
/* one of the three little drops by a marker: 0 not shown, because the marker is still locked; 1 a drop yet to be
   found in that level; 2 a drop found */
function mapMoonState(k,j){ return mapMarkState(k)===0?0:dropHad(k+MAPBASE,j)?2:1; }
/* how a realm stands: its levels cleared, its drops found, and whether it can be gone to yet */
function realmState(r){ let drops=0; for(let i=r*REALM_LEVELS;i<(r+1)*REALM_LEVELS&&i<LEVELS.length;i++) drops+=dropCount(i);
  return {open:G.open>=r*REALM_LEVELS,cleared:clamp(G.open-r*REALM_LEVELS,0,REALM_LEVELS),drops}; }
