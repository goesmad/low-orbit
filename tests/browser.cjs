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
    const bonuses = page.locator('#stars');
    assert.equal(await select.locator('option:disabled').count(), 19);
    assert.equal(await bonuses.locator('option:disabled').count(), 5);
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
    for (const [i, [a,v,phase]] of runs.entries()) {
      assert.equal(await select.inputValue(), String(i));
      if (i===6 || i===12) {
        const saved = await page.evaluate(()=>[...stars]);
        await page.reload();
        assert.equal(await select.inputValue(), String(i));
        assert.deepEqual(await page.evaluate(()=>[...stars]),saved);
        if (i===6) {
          assert.equal(await page.textContent('#speed'),'Cruise');
          await key('s');
          assert.equal(await page.textContent('#speed'),'Fast');
          await page.click('#reset');
          assert.equal(await page.textContent('#speed'),'Cruise');
        }
      }
      for (let j=0; j<3 && await page.evaluate(()=>speed)!==v; j++) await page.click('#speed');
      await aim(a);
      assert.doesNotMatch(await page.textContent('#message'), /\b(target|lock|locked)\b/i);
      await page.emulateMedia({reducedMotion: i===5 ? 'reduce' : 'no-preference'});
      if (i === 0) await page.screenshot({path:'screenshots/flight-1.jpg',quality:96});
      if (i === 8) {
        for (const [width,height] of [[320,568],[568,320],[390,844],[844,390],[1280,800],[1920,1080],[1080,1920],[360,780],[412,915],[768,1024],[2560,720],[375,667]]) {
          await page.setViewportSize({width,height});
          await page.waitForTimeout(120);
          if (width===320) {
            await page.click('#minus');
            assert.equal(await page.inputValue('#angle'), String(a-1));
            await page.click('#plus');
            assert.equal(await page.inputValue('#angle'), String(a));
          }
          const outside = await page.evaluate(() => {
            const halfW = Math.min(innerWidth, innerHeight*9/16)/2, halfH = halfW*16/9;
            return [...document.querySelectorAll('.hud *:not(svg *)')].filter(e => {
              const r = e.getBoundingClientRect();
              if (!r.width || !r.height) return false;
              return r.left < innerWidth/2-halfW-1 || r.right > innerWidth/2+halfW+1 ||
                     r.top < innerHeight/2-halfH-1 || r.bottom > innerHeight/2+halfH+1;
            }).map(e=>e.id || e.tagName);
          });
          assert.deepEqual(outside, [], 'Outside 9:16 at ' + width + 'x' + height);
        }
        await page.setViewportSize({width:390,height:844});
      }
      if (i === 3) {
        await key('p');
        const stopped = await page.evaluate(()=>ship.phase);
        await page.waitForTimeout(140);
        assert.equal(await page.evaluate(()=>ship.phase),stopped);
        await key('p');
        await page.waitForFunction(()=>ship.phase >= 116 && ship.phase <= 125);
        await action.click();
        await mode('aim');
        assert.match(await page.textContent('#message'), /Hit debris. Launch refunded/);
        assert.equal(await page.evaluate(()=>fuel),3);
        assert.equal(await page.evaluate(()=>cellUsed),true);
        assert.equal(await page.evaluate(()=>stars.has(level)),false);
      }
      if (i>=3) {
        if (i===6) {
          await aim(-47);
          await page.waitForFunction(()=>ship.phase>=170 && ship.phase<=180);
          await action.click();
          await mode('dock');
          assert.equal(await page.evaluate(()=>ship.star),false);
          await page.click('#reset');
          await aim(a);
        }
        await page.waitForFunction(t=>ship.phase>=t-5 && ship.phase<=t+2, phase);
      }
      if (i===0) await key('Space');
      else await action.click();
      await mode('flight');
      if (i===0) {
        await key('p');
        const step = await page.evaluate(()=>ship.step);
        await key('ArrowRight');
        await key('s');
        assert.equal(await page.inputValue('#angle'), String(a));
        await page.waitForTimeout(230);
        assert.equal(await page.evaluate(()=>ship.step), step);
        await page.click('#pause');
      }
      if (i===8) {
        await page.waitForFunction(()=>ship.step>=36);
        await page.screenshot({path:'screenshots/portrait.jpg', quality:96});
      }
      if (i===11 || i===14) {
        await page.waitForFunction(()=>ship.step>=84);
        await page.screenshot({path:'screenshots/flight-'+(i+1)+'.jpg',quality:96});
      }
      await page.waitForFunction(()=>mode!=='flight');
      assert.equal(await page.evaluate(()=>mode),'dock','Flight '+(i+1)+' '+await page.textContent('#message'));
      if (i < 15) {
        assert.equal(await page.evaluate(()=>stars.size),i+1);
        assert.equal(await bonuses.locator('option:disabled').count(),5-Math.floor((i+1)/3));
        if ((i+1)%3 === 0) assert.match(await page.textContent('#message'), /unlocked/);
      } else {
        assert.equal(await page.evaluate(()=>cleared.size),i-14);
        assert.equal(await page.evaluate(()=>stars.size),15);
        assert.equal(await page.evaluate(()=>trail.filter(p=>p[2]).length),await page.evaluate(()=>ship.jumps));
      }
      assert.equal(await page.evaluate(()=>stars.has(level) === ship.star),true);
      console.log('Docked',i+1);
      if (i===8) await page.setViewportSize({width:1280,height:800});
      if (i===2) {
        await page.click('#extra');
        assert.equal(await select.inputValue(),'15');
        await page.reload();
        assert.equal(await select.inputValue(),'3');
      } else if (i===14) await bonuses.selectOption('15');
      else if (i>=15 && i<19) await page.click('#extra');
      else {
        if (i===19) assert.match(await page.textContent('#message'), /All 20 flights complete/);
        await action.click();
      }
    }
    assert.equal(await select.inputValue(),'0');
    await select.selectOption('4');
    await page.reload();
    assert.equal(await select.inputValue(),'14');
    assert.equal(await select.locator('option:disabled').count(),0);
    assert.equal(await page.evaluate(()=>cleared.size),5);
    assert.equal(await page.evaluate(()=>stars.size),15);
    assert.deepEqual(errors,[]);
    console.log('PASS');
  } finally { await browser.close(); }
})();
