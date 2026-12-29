# LowOrbit

Open [index.html](index.html) in a current desktop or mobile browser. Everything runs offline in one file. No build or server is needed.

Drag across the sky or use the arrow keys to aim. The dots show the exact flight path. When they turn green, press Space or choose Launch. You get three launches per flight. Press R to restart and F to toggle fullscreen in browsers that support it.

1. Flights 1 to 3 keep the original slingshots. Swing past the planets and reach the green station ring.
2. Flights 4 to 6 add numbered relays. Cross them in order before docking. Avoid the red rocks.
3. Flights 7 to 12 let you change speed. Click the speed or press S to cycle through Slow, Cruise and Fast. A slower probe bends farther around a planet.

Docking unlocks the next flight. Use the flight name at the top left to replay any unlocked route. Progress stays in this browser when local storage is available. If storage is blocked, unlocks last until you close or reload the page.

![LowOrbit first flight](screenshots/flight-1.jpg)

[Five visual studies](concepts/styles.png) · [Final flight with solution](screenshots/flight-12.jpg) · [Original demo clip](preview.mp4)

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to check all 2,904 launch combinations.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route, checks controls and saved progress, and refreshes the screenshots.
