# LowOrbit

Open [index.html](index.html) in a current desktop or mobile browser. The game, animated vector graphics and sound run offline in that file. No build or server is needed.

[Watch the rocket steer](screenshots/radar.mp4) · [See the phone layout](screenshots/portrait.jpg)

## Flying the rocket

Drag to aim, then press Space or choose Launch. The mint dots predict where gravity will take you if you coast. A red cross marks a collision within radar range. After a miss, the faint line shows the path you actually flew.

**Steer after launch.** Tap Left or Right to turn four degrees relative to the rocket’s heading. Hold to keep turning. Each turn costs one burn. When the counter reaches zero, gravity takes over for the rest of the flight.

1. **Flight 1** lets you practice with the full path visible. Aim for the amber station. You can fly through a planet’s thin outer rings.
2. **Flights 2 to 6** require steering. Cross the numbered rings in order, then dock. Watch for red debris from flight 5.
3. **Flights 7 to 12** let you set your launch speed. Slow launches curve more sharply. The forecast gets shorter and the targets shrink.
4. **Flights 13 to 15** add moving stations. The dashed line marks the station’s route. Its clock starts when you launch. Flight 13 has a fixed speed so you can practice the intercept.

![LowOrbit in flight](screenshots/flight-12.jpg)

## Controls

1. Before launch, use the arrow keys or the − and + buttons to adjust your angle by one degree. Press S or tap the speed to cycle through Slow, Cruise and Fast when available.
2. In flight, steer with the left and right arrows, A and D, or the two turn buttons. Press P or Space to pause and resume. Switching away from a live flight pauses it.
3. Press Space to advance after docking. You have three launches per flight. Retry refills them and keeps your last aim. Press R to start fresh.
4. Press M or tap the speaker for sound. Sound starts off. Press F for fullscreen where supported.

Docking unlocks the next flight. Choose a flight at the top left to replay it. Progress stays in this browser when local storage is available. If storage is blocked, unlocks last until you close or reload the page. Reduced motion stops the ambient animation and radar sweep. The rocket and moving stations still travel in real time.

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to check all 3,751 launch combinations without steering and three timed runs per flight.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route in real time, checks controls and saved progress, and refreshes the screenshots.

[First flight](screenshots/flight-1.jpg) · [Last signal](screenshots/flight-15.jpg) · [Five visual studies](concepts/styles.png) · [Original demo](preview.mp4)
