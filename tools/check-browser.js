#!/usr/bin/env node
/* Opens the built game in a headless browser and visits every level, to catch what the other checks cannot see: a
   model, a texture or a piece of scenery that the real renderer chokes on. Each level is loaded, the hero is put at
   three places along it (the last is where a boss would be), leader and buddy swap, and anything the page reports as
   an error or a warning fails the level. Each level is visited as a different friend in a different form.

     node tools/check-browser.js                  every level of index.html
     node tools/check-browser.js 40 45            levels 40 to 44, counting from 0
     node tools/check-browser.js --page .dev/w07.html   another built page

   Like tools/shot.js this needs Playwright (npm i playwright), and THREE_JS set to a local copy of three.min.js
   (r128) where the network cannot reach the CDN. It takes about three seconds a level. */
'use strict';
const path=require('path');
let chromium; try{ ({chromium}=require('playwright')); }catch(e){ console.error('tools/check-browser.js needs Playwright: npm i playwright'); process.exit(2); }
const args=process.argv.slice(2), at=args.indexOf('--page'), pageFile=path.resolve(at>=0?args.splice(at,2)[1]:path.join(__dirname,'..','index.html'));
const from=+(args[0]||0), to=+(args[1]||1e9);
(async()=>{
  const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const page=await (await browser.newContext({viewport:{width:960,height:540},deviceScaleFactor:1})).newPage();
  let errs=[];
  page.on('console',m=>{ if((m.type()==='error'||m.type()==='warning')&&!/GPU stall|GL Driver/.test(m.text())) errs.push(m.type()+': '+m.text()); });
  page.on('pageerror',e=>errs.push('page error: '+e.message));
  if(process.env.THREE_JS) await page.route('**/three.min.js',r=>r.fulfill({path:process.env.THREE_JS,contentType:'application/javascript'}));
  await page.goto('file://'+pageFile+'?q=0');
  await page.waitForTimeout(1500);
  if(!(await page.evaluate('!!window.__romp'))){ console.error('the game did not start'+(errs.length?': '+errs[0]:'')+'. Is three.js reachable? (see THREE_JS)'); await browser.close(); process.exit(1); }
  const n=await page.evaluate('__romp.count()'), labels=await page.evaluate('__romp.labels()');
  let bad=0, seen=0;
  for(let i=from;i<Math.min(n,to);i++){
    errs=[];
    try{
      await page.evaluate(`(()=>{ const r=__romp; r.friends(255); r.hero(${i%8}); r.buddy(${(i+3)%8}); r.load(${i}); })()`);
      await page.waitForTimeout(500);
      const W=await page.evaluate('__romp.view().W');
      for(const f of [0.3,0.6,0.93]){
        await page.evaluate(`(()=>{ const r=__romp; r.form(${i%7}); r.player.inv=99; r.tp(${(W*f).toFixed(1)},${f>0.9?6:8}); })()`);
        await page.waitForTimeout(350);
      }
      await page.evaluate('__romp.swap()'); await page.waitForTimeout(150);
      const frames=await page.evaluate('new Promise(res=>{ let k=0; const t=performance.now(), f=()=>{ k++; if(performance.now()-t>300) res(k); else requestAnimationFrame(f); }; requestAnimationFrame(f); })');
      if(!frames) errs.push('no frames drawn');
    }catch(e){ errs.push('script: '+e.message.split('\n')[0]); }
    seen++;
    if(errs.length){ bad++; console.log('FAIL '+labels[i]+'  '+[...new Set(errs)].slice(0,4).join(' | ')); }
    else if(i%25===0) console.log('ok   '+labels[i]+' ...');
  }
  console.log(bad?`${bad} of ${seen} levels reported errors`:`all ${seen} levels load and draw without an error`);
  await browser.close(); process.exit(bad?1:0);
})();
