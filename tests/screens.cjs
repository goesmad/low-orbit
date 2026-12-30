const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const runs = require('./routes.cjs');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage();
    // Advance the actual game by hand for repeatable screenshots.
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await page.goto(pathToFileURL('index.html').href);
    for (const [flight, steps, width, height, file] of [
      [7, 92, 1280, 800, 'comet'],
      [16, 0, 1280, 800, 'redshift'],
      [18, 262, 1280, 800, 'binary'],
      [20, 0, 405, 720, 'eventide'],
      [20, 207, 405, 720, 'wormholes'],
    ]) {
      await page.setViewportSize({width, height});
      const mode = await page.evaluate(([i,[a,v,t],steps]) => {
        completed = Math.min(i, campaignLength);
        for (let j = 0; j < completed; j++) stars.add(j);
        level = i;
        reset();
        resize();
        sceneTime = t * stepTime;
        speed = v;
        if (steps) angle.value = a;
        aim();
        if (steps) {
          action.click();
          for (let j = 0; j < steps && mode === 'flight'; j++) {
            sceneTime += stepTime;
            fly(stepTime);
          }
          draw();
        }
        return mode;
      }, [flight - 1, runs[flight - 1], steps]);
      assert.equal(mode, steps ? 'flight' : 'aim');
      await page.screenshot({path: 'screenshots/' + file + '.png'});
    }
  } finally { await browser.close(); }
})();
