const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({viewport: {width: 1280, height: 800}});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(pathToFileURL('index.html').href);
    const action = page.locator('#action');
    const select = page.locator('#count');
    const key = k => page.keyboard.press(k);
    const aim = async a => {
      await page.locator('#angle').fill(String(a));
      await page.locator('#angle').blur();
    };
    const mode = expected => page.waitForFunction(m => mode === m, expected);
    assert.equal(await select.locator('option:disabled').count(), 14);
    await page.click('#sound');
    await page.waitForFunction(() => audio.state === 'running');
    await key('m');
    assert.equal(await page.getAttribute('#sound','aria-pressed'),'false');
    await page.mouse.move(260, 440);
    await page.mouse.down();
    await page.mouse.move(320, 330);
    await page.mouse.up();
    assert.notEqual(await page.inputValue('#angle'), '-39');
    await page.click('#reset');
    await key('ArrowRight');
    assert.equal(await page.inputValue('#angle'), '-38');
    await page.click('#screen');
    await page.waitForFunction(() => document.fullscreenElement !== null);
    await key('f');
    await page.waitForFunction(() => document.fullscreenElement === null);
    await aim(0);
    await action.click();
    await key('r');
    await mode('aim');
    page.setDefaultTimeout(18000);
    await page.emulateMedia({reducedMotion:'reduce'});
    await aim(0);
    for (let i = 0; i < 3; i++) {
      await action.click();
      await mode(i === 2 ? 'empty' : 'aim');
    }
    await action.click();
    assert.equal(await page.locator('.spent').count(), 0);
    const runs = require('./routes.cjs');
    for (const [i, [a,v,...holds]] of runs.entries()) {
      assert.equal(await select.inputValue(), String(i));
      if (i===6 || i===12) {
        await page.reload();
        assert.equal(await select.inputValue(), String(i));
        await key('s');
      }
      for (let j=0; j<3 && await page.evaluate(()=>speed)!==v; j++) await page.click('#speed');
      await aim(a);
      assert.ok(!/target|lock/i.test(await page.textContent('#message')));
      await page.emulateMedia({reducedMotion: i===2 ? 'reduce' : 'no-preference'});
      if (i === 0) await page.screenshot({path:'screenshots/flight-1.jpg',quality:96});
      if (i === 8) {
        for (const [width,height] of [[320,568],[568,320],[390,844],[844,390]]) {
          await page.setViewportSize({width,height});
          await page.waitForTimeout(120);
          if (width===320) {
            await page.click('#minus');
            assert.equal(await page.inputValue('#angle'),'42');
            await page.click('#plus');
            assert.equal(await page.inputValue('#angle'),'43');
          }
          assert.ok(await page.evaluate(()=>[...document.querySelectorAll('button,select,input,output,p')].every(e=>{
            const r = e.getBoundingClientRect();
            return r.left>=0 && r.right<=innerWidth+1 && r.top>=0 && r.bottom<=innerHeight+1;
          })));
        }
        await page.setViewportSize({width:390,height:844});
      }
      if (i===0) await key('Space');
      else await action.click();
      await mode('flight');
      if (i===0) {
        await key('p');
        const step = await page.evaluate(()=>ship.step);
        await page.waitForTimeout(230);
        assert.equal(await page.evaluate(()=>ship.step), step);
        await page.click('#pause');
      }
      if (i===8) {
        await page.waitForFunction(()=>ship.step>=36);
        await page.screenshot({path:'screenshots/portrait.jpg', quality:96});
      }
      for (const [at, signed] of holds) {
        const direction = signed < 0 ? 'ArrowLeft' : 'ArrowRight';
        const before = await page.evaluate(()=>ship.burns);
        const box = await page.locator(signed < 0 ? '#left' : '#right').boundingBox();
        const pointer = i === 1 || i === 2;
        if (pointer) await page.mouse.move(box.x + box.width/2, box.y + box.height/2);
        await page.waitForFunction(n=>ship.step>=n,at);
        if (pointer) await page.mouse.down();
        else await page.keyboard.down(direction);
        await page.waitForFunction(n=>ship.burns<=n,before - Math.abs(signed));
        if (pointer) await page.mouse.up();
        else await page.keyboard.up(direction);
        if ((i===11 || i===14) && at===holds[0][0]) {
          await page.screenshot({path:'screenshots/flight-'+(i+1)+'.jpg',quality:96});
        }
      }
      await page.waitForFunction(()=>mode!=='flight');
      assert.equal(await page.evaluate(()=>mode),'dock','Flight '+(i+1)+' '+await page.textContent('#message'));
      if (i===14) assert.equal(await page.textContent('#message'), 'All 15 stations reached.');
      console.log('Docked',i+1);
      if (i===8) await page.setViewportSize({width:1280,height:800});
      await action.click();
    }
    assert.equal(await select.inputValue(),'0');
    await select.selectOption('4');
    await page.reload();
    assert.equal(await select.inputValue(),'14');
    assert.equal(await select.locator('option:disabled').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS');
  } finally { await browser.close(); }
})();
