// Schnelltest: node tools/check.js
// Lädt index.html in Chromium (Playwright), prüft auf JS-Fehler, Leitungskollisionen
// (Lkw-Varianten + Pkw) und öffnet alle Schnittmodelle.
// Ohne Internet: THREE_LIB=/pfad/zu/libs mit three.min.js, OrbitControls.js, RoomEnvironment.js
const {chromium}=require('playwright');const path=require('path');
(async()=>{
  const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:1440,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.stack));
  const lib=process.env.THREE_LIB;
  if(lib)for(const f of ['three.min.js','OrbitControls.js','RoomEnvironment.js'])await p.route('**/'+f,r=>r.fulfill({path:path.join(lib,f)}));
  await p.route('**/fonts.googleapis.com/**',r=>r.abort());
  await p.goto('file://'+path.resolve(__dirname,'..','index.html'));await p.waitForTimeout(3000);
  let bad=0;
  for(const v of ['deichsel','sattel','solo']){await p.click(`#wVeh [data-v="${v}"]`);await p.waitForTimeout(400);
    const r=await p.evaluate(()=>window.__pipeCheck());console.log('Leitungen',v,r.length?r:'OK');bad+=r.length;}
  const pk=await p.evaluate(()=>window.__pkCheck());console.log('Leitungen pkw',pk.length?pk:'OK');bad+=pk.length;
  const ids=await p.evaluate(()=>window.__cutIds());
  for(const id of ids){await p.evaluate(i=>window.__cutOpen(i),id);await p.waitForTimeout(300);await p.evaluate(()=>window.__cutClose());}
  console.log('Schnittmodelle geöffnet:',ids.join(', '));
  if(process.argv.includes('--shot'))await p.screenshot({path:'check.png'});
  console.log('JS-Fehler:',errs.length?errs:'keine');
  await b.close();process.exit(bad||errs.length?1:0);
})();
