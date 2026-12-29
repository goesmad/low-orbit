# LowOrbit

Open [index.html](index.html) in a current desktop or mobile browser. The game, radar display and sound run offline in that file. No build or server is needed.

[Watch three flights](screenshots/radar.mp4) · [See the phone layout](screenshots/portrait.jpg)

## Flying the probe

Drag across the radar to aim. The mint dots predict your path. When the dots turn amber, press Space or choose Launch. A red cross marks a collision.

1. **Flights 1 to 3** teach the slingshot. Let gravity bend the path into the station ring. You can fly through a planet’s thin outer rings.
2. **Flights 4 to 6** add relays and debris. Pass through the numbered rings in order. Each ring turns solid when the path crosses it. Avoid the striped red rocks.
3. **Flights 7 to 12** let you adjust your speed. Slower launches curve more sharply.
4. **Flights 13 to 15** have moving stations. The crosshair predicts the station’s position when the probe comes closest. The station starts moving at launch, so take your time. The last two flights also let you change speed.

![A slingshot around a ringed planet on the radar](screenshots/flight-1.jpg)

## Controls

1. Drag to aim or use the arrow keys to adjust by one degree. On a phone, tap − or + for the same adjustment.
2. Press S or tap the speed to cycle through Slow, Cruise and Fast when available.
3. Press Space to launch or advance. Each flight gives you three launches. Press R to restart.
4. Press M or tap the speaker for sound. Sound starts off. Press F for fullscreen where supported.

Docking unlocks the next flight. Choose a flight at the top left to replay it. Progress stays in this browser when local storage is available. If storage is blocked, unlocks last until you close or reload the page. Reduced motion skips the radar sweep and shows the flight result immediately.

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to check all 3,751 launch combinations, including the moving stations’ positions at closest approach.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route, checks controls and saved progress, and refreshes the screenshots.

[Flight 12 solution](screenshots/flight-12.jpg) · [Flight 15 solution](screenshots/flight-15.jpg) · [Five visual studies](concepts/styles.png) · [Original demo](preview.mp4)
