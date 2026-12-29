const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const runs = require('./routes.cjs');

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage();
    // Advance the actual game by hand so the two radars show the same instant.
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await page.goto(pathToFileURL('index.html').href);
    const sheet = await browser.newPage();
    async function compare(name, width, height, scenes) {
      await page.setViewportSize({width, height});
      const shots = [];
      for (const [flight, steps, phase] of scenes) {
        const [angle, speed, tick] = runs[flight - 1];
        for (const dots of [false, true]) {
          const status = await page.evaluate(([i,a,v,t,steps,dots]) => {
            level = completed = i;
            stars = new Set(Array.from({length: i}, (_, j) => j));
            reset();
            resize();
            sceneTime = t * stepTime;
            speed = v;
            angle.value = a;
            aim();
            if (lidar !== dots) el('style').click();
            if (steps) {
              action.click();
              for (let j = 0; j < (steps === 'dock' ? 380 : steps) && mode === 'flight'; j++) {
                sceneTime += stepTime;
                fly(stepTime);
              }
              if (mode === 'dock') sceneTime += 160;
              draw();
            }
            return mode;
          }, [flight-1,angle,speed,phase ?? tick,steps,dots]);
          assert.equal(status, steps === 'dock' ? 'dock' : steps ? 'flight' : 'aim');
          shots.push((await page.screenshot()).toString('base64'));
        }
      }
      await sheet.setViewportSize({width: width * 2, height: height * scenes.length});
      await sheet.setContent('<style>body{margin:0;display:grid;grid-template-columns:1fr 1fr}</style>' +
        shots.map(s => '<img src="data:image/png;base64,' + s + '">').join(''));
      await sheet.screenshot({path: 'screenshots/' + name + '.png'});
    }
    await compare('radars', 405, 720, [[1,0,96],[13,0,195]]);
    await compare('slingshot', 405, 720, [[9,165],[15,'dock']]);
    await compare('switchback', 1120, 700, [[12,148]]);
  } finally { await browser.close(); }
})();
