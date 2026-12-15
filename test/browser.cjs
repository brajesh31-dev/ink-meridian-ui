const assert=require('node:assert/strict');
const {readFile,mkdtemp,readdir,rm}=require('node:fs/promises');
const {createServer}=require('node:http');
const {join,resolve,extname}=require('node:path');
const {tmpdir}=require('node:os');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const root=resolve(__dirname,'../dist');
const packagesRoot=resolve(__dirname,'../artifacts');
const tag=slug=>'ink-meridian-'+slug;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml'};
(async()=>{
 const {components}=await import('../scripts/catalog.mjs');
 const installed=await mkdtemp(join(tmpdir(),'ink-meridian-install-'));
 let browser,server;
 try{
  const names=(await readdir(packagesRoot)).filter(f=>f.endsWith('.tgz'));
  assert.equal(names.length,9,'run npm run pack before browser checks');
  execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund',...names.map(n=>join(packagesRoot,n))],{cwd:installed,env:{...process.env,npm_config_cache:join(installed,'cache')},stdio:'pipe'});
  server=createServer(async(req,res)=>{
    const url=new URL(req.url,'http://localhost');
    if(url.pathname.startsWith('/test-install/')){
      const slug=url.pathname.split('/')[2];
      if(slug!=='umbrella'&&!components.includes(slug)){res.writeHead(404).end();return;}
      const p=slug==='umbrella'?'ink-meridian-ui':'ink-meridian-ui-'+slug;
      const main=slug==='umbrella'?'ink-meridian-ui':slug;
      res.setHeader('Content-Type',mime['.html']);res.end('<!doctype html><script type="module" src="/installed/@brajesh31-dev/'+p+'/'+main+'.js"></script>');
      return;
    }
    const mount=url.pathname.startsWith('/installed/')?join(installed,'node_modules'):root;
    let pathname=decodeURIComponent(url.pathname.replace(/^\/installed\//,'/'));
    if(pathname.endsWith('/'))pathname+='index.html';
    const file=resolve(mount,'.'+pathname);
    if(!file.startsWith(mount+'/')){res.writeHead(403).end();return;}
    try{
      const data=await readFile(file);res.setHeader('Content-Type',mime[extname(file)]??'text/plain; charset=utf-8');res.end(data);
    }catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const host='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const desktop=await browser.newContext({viewport:{width:1440,height:960}});
  const page=await desktop.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(host+'/');await page.waitForFunction(()=>customElements.get('ink-meridian-legend-lens'));
  assert.equal(await page.locator('.panel').count(),8);
  assert.ok(await page.locator('.intro img').evaluate(im=>im.naturalWidth>0));
  await page.evaluate(()=>document.addEventListener('meridian-change',e=>{(window.events??=[]).push(e.detail);}));

  const compass=page.locator('ink-meridian-paper-compass');
  await compass.locator('input').focus();await page.keyboard.press('End');
  assert.equal(await compass.locator('output').textContent(),'359°');
  await compass.evaluate(el=>{el.heading=350;});
  await page.waitForFunction(()=>parseFloat(document.querySelector('ink-meridian-paper-compass').shadowRoot.querySelector('figure').style.getPropertyValue('--bearing'))===-10);
  const frames=await compass.evaluate(el=>new Promise(resolve=>{
    const output=[],figure=el.shadowRoot.querySelector('figure');el.heading=5;
    const sample=()=>{output.push(parseFloat(figure.style.getPropertyValue('--bearing')));if(output.length<25)requestAnimationFrame(sample);else resolve(output);};sample();
  }));
  assert.ok(frames.some(x=>x>-8&&x<3)&&frames.every(x=>x>=-12&&x<=7),'normal compass spring takes the short seam arc');
  const rose=compass.locator('svg');await rose.scrollIntoViewIfNeeded();
  const rect=await rose.boundingBox(),scale=Math.min(rect.width/540,rect.height/252);
  const cx=rect.x+(rect.width-540*scale)/2+271*scale,cy=rect.y+(rect.height-252*scale)/2+126*scale;
  const before=await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'heading')).length);
  await page.mouse.move(cx,cy-51*scale);await page.mouse.down();await page.mouse.move(cx+56*scale,cy,{steps:7});await page.mouse.up();
  assert.equal(await compass.evaluate(el=>el.heading),90);
  assert.equal(await page.evaluate(()=>window.events.filter(x=>Object.hasOwn(x,'heading')).length),before+1,'pointer commit emits once');

  const longitude=page.locator('ink-meridian-longitude-resolver');await longitude.locator('input').focus();await page.keyboard.press('Home');
  assert.equal(await longitude.locator('output').textContent(),'180° W');await page.keyboard.press('End');
  assert.equal(await longitude.locator('output').textContent(),'180° E');

  const atlas=page.locator('ink-meridian-atlas-hinge');assert.equal(await atlas.getByRole('button',{name:'Previous plate'}).isDisabled(),true);
  await atlas.getByRole('button',{name:'Next plate'}).focus();await page.keyboard.press('Enter');
  assert.equal(await atlas.locator('output').textContent(),'02 / Pine ridge');
  assert.equal(await atlas.locator('.turned').evaluate(el=>getComputedStyle(el).animationName),'leaf');

  const terrain=page.locator('ink-meridian-terrain-rating');await terrain.getByRole('button',{name:'Terrain challenge 5'}).focus();await page.keyboard.press('Space');
  assert.equal(await terrain.locator('.mark.inked').count(),5);assert.equal(await terrain.locator('output').textContent(),'5 / Rugged');

  const thread=page.locator('ink-meridian-waypoint-thread');
  for(const name of ['Copse','Harbour','Ridge']){await thread.getByRole('button',{name}).focus();await page.keyboard.press('Space');}
  assert.deepEqual(await thread.evaluate(e=>e.waypoints),['copse','harbour','ridge']);
  assert.equal(await thread.locator('.thread').getAttribute('points'),'374,151 174,137 274,91');
  await thread.getByRole('button',{name:'Harbour'}).focus();await page.keyboard.press('Space');
  assert.deepEqual(await thread.evaluate(e=>e.waypoints),['copse','ridge']);

  const contour=page.locator('ink-meridian-contour-scale');await contour.locator('input').focus();await page.keyboard.press('End');
  assert.equal(await contour.locator('.selected').count(),5);
  const tide=page.locator('ink-meridian-tide-gate');await tide.getByRole('button',{name:'Raise tide gate'}).focus();await page.keyboard.press('Space');
  assert.equal(await tide.locator('output').textContent(),'HIGH TIDE');
  await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('ink-meridian-tide-gate').shadowRoot.querySelector('.tide')).transform).f===-27);

  const lens=page.locator('ink-meridian-legend-lens');await lens.locator('select').focus();await page.keyboard.press('End');
  assert.equal(await lens.locator('output').textContent(),'Relief symbol');

  const mobile=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',isMobile:true,hasTouch:true});
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(e.message));
  for(const slug of ['',...components]){
    const response=await phone.goto(host+'/'+(slug?slug+'/':''));
    assert.equal(response.status(),200);await phone.waitForFunction(t=>customElements.get(t),tag(slug||components[0]));
    assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390,slug+' must fit 390px');
    if(slug)assert.equal(await phone.locator('main '+tag(slug)).count(),1);
  }
  await phone.goto(host+'/paper-compass/');
  const mobileCompass=phone.locator('ink-meridian-paper-compass');
  const face=mobileCompass.locator('svg');await face.scrollIntoViewIfNeeded();
  const b=await face.boundingBox(),z=Math.min(b.width/540,b.height/252);
  const mx=Math.round(b.x+(b.width-540*z)/2+271*z),my=Math.round(b.y+(b.height-252*z)/2+126*z);
  const touch=await phone.context().newCDPSession(phone);
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:mx,y:my-Math.round(53*z)}]});
  await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:mx+Math.round(60*z),y:my}]});
  assert.ok((await mobileCompass.evaluate(el=>el.heading))>85);
  await touch.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  assert.equal(await mobileCompass.evaluate(el=>el.heading),0,'cancel restores the compass heading');
  await phone.touchscreen.tap(mx+Math.round(60*z),my);
  const heading=await mobileCompass.evaluate(el=>el.heading);assert.ok(heading>=87&&heading<=93);
  const shown=await mobileCompass.locator('figure').evaluate(el=>parseFloat(el.style.getPropertyValue('--bearing')));
  assert.equal(((shown%360)+360)%360,heading,'reduced motion directly applies the heading');

  await phone.goto(host+'/atlas-hinge/');const mobileAtlas=phone.locator('ink-meridian-atlas-hinge');
  await mobileAtlas.getByRole('button',{name:'Next plate'}).tap();
  assert.equal(await mobileAtlas.locator('output').textContent(),'02 / Pine ridge');
  assert.equal(await mobileAtlas.locator('.turned').evaluate(el=>getComputedStyle(el).animationName),'none');

  await phone.goto(host+'/examples/survey-ticket/');
  const route=phone.locator('#route');
  const surveyCompass=phone.locator('ink-meridian-paper-compass');
  const surveyThread=phone.locator('ink-meridian-waypoint-thread');
  await surveyCompass.getByRole('slider').focus();
  await phone.keyboard.press('ArrowRight');
  assert.equal(await route.textContent(),'Bearing 001° · No stops selected');
  await surveyThread.locator('button[data-pin="ridge"]').tap();
  await surveyThread.locator('button[data-pin="harbour"]').tap();
  assert.equal(await route.textContent(),'Bearing 001° · Ridge → Harbour');
  await phone.evaluate(()=>{window.surveyEvents=0;document.addEventListener('meridian-change',()=>window.surveyEvents++)});
  await phone.getByRole('button',{name:'Clear survey ticket'}).tap();
  assert.equal(await route.textContent(),'Bearing 000° · No stops selected');
  assert.equal(await phone.evaluate(()=>window.surveyEvents),0);
  assert.equal(await phone.evaluate(()=>document.documentElement.scrollWidth),390);
  for(const slug of [...components,'umbrella']){
    await page.goto(host+'/test-install/'+slug);
    await page.waitForFunction(t=>customElements.get(t),tag(slug==='umbrella'?components[0]:slug));
    const registered=await page.evaluate(tags=>tags.filter(t=>customElements.get(t)),components.map(tag));
    assert.deepEqual(registered,slug==='umbrella'?components.map(tag):[tag(slug)],slug+' registered tags');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: eight desktop keyboard controls and eight independent 390px routes; real compass pointer commit, shortest-angle spring, touch cancellation and snap, atlas/reduced motion, tide follow-through, and nine verified cold offline install registrations.');
 }finally{
  await browser?.close();
  if(server)await new Promise(r=>server.close(r));
  await rm(installed,{recursive:true,force:true});
 }
})().catch(error=>{console.error(error);process.exitCode=1;});
