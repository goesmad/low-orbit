# LowOrbit

Open [index.html](index.html) in a current desktop or mobile browser. The game, vector graphics and sound run offline in that file. No build or server is needed.

[Watch three timed launches](screenshots/radar.mp4) · [See the phone layout](screenshots/portrait.jpg) · [Compare five animated radar styles](concepts/radar.html)

## Pick a launch window

Drag to aim, then press Space or choose Launch. **There’s no steering once the rocket leaves.** The mint dots predict the first part of the flight if you launch now. A red cross marks a collision within radar range.

1. In flights 1 to 3, use gravity to reach the amber station. Cross any numbered rings in order. The thin rings around planets are safe to cross.
2. In flights 4 to 6, watch for gaps between asteroids. A moving planet changes your arc as it passes.
3. In flights 7 to 12, try different launch speeds. Slower rockets turn more sharply under gravity. Moons pull on the rocket too, and hitting one ends the flight.
4. In flights 13 to 15, aim ahead of the station. Its dashed line shows where it travels.

Moving objects repeat their paths every 6.72 seconds. While you aim, the radar sweeps once per cycle. After a miss, the faint line shows the rocket’s last path. The short mark on the radar circle shows when you launched. Try leaving a little earlier or later on the next sweep.

![A rocket passing an orbiting moon](screenshots/flight-12.jpg)

## Controls

1. Drag to aim or use the arrow keys to adjust by one degree. On a phone, tap − or +.
2. Press S or tap the speed to cycle through Slow, Cruise and Fast when available.
3. Press Space to launch or advance after docking. You have three launches. Retry refills them and keeps your last aim. Press R to reset the flight and its clock.
4. Press P to pause the system. You can adjust your aim while paused and launch from that instant. Space also pauses or resumes a rocket in flight.
5. Press M or tap the speaker for sound. Sound starts off. Press F for fullscreen where supported.

Docking unlocks the next flight. Choose a flight at the top left to replay it. Progress stays in this browser when local storage is available. If storage is blocked, unlocks last until you close or reload the page. Reduced motion stops decorative animation. Objects that affect the flight still move.

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to test each angle and speed at every launch tick, compare predictions against real flights, and check that orbiting objects stay clear of each other.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route in real time, checks controls and saved progress, and refreshes the screenshots.

[First flight](screenshots/flight-1.jpg) · [Last signal](screenshots/flight-15.jpg) · [Original visual studies](concepts/styles.png) · [Original demo](preview.mp4)
