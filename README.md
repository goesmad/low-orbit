# LowOrbit

Open [index.html](index.html) in a desktop or mobile browser. The game, vector art and sound run offline in that file. No build or server is needed.

[Watch both radars in motion](screenshots/radar.mp4) · [Compare launches](screenshots/radars.png) · [See the slingshot and final dock](screenshots/slingshot.png)

## Two radars

Press **T** or tap the planet beside the fuel bars to switch at any time. Sunset scans across a grid of amber dots. Lidar sweeps around the largest planet, with pink markers for the station and flight path. Switching keeps your aim and the clock running. The controls stay inside a centered 9:16 area even on a wide screen.

![The same turn on flight 12 in Sunset and Lidar](screenshots/switchback.png)

## Pick a launch window

Drag to aim, then tap Launch or press Space. The dashed path shows where the probe would go if you launched now. A cross marks a collision within radar range. You see less of the path on each new flight. **Once you launch, gravity takes over.**

1. On flights 1 to 3, reach the station. Cross the numbered rings in order. You can fly through a planet’s thin decorative rings.
2. On flights 4 to 6, wait for a gap in the debris and watch how a moving planet bends your path. Cross a laser while it’s dashed. When the two marks meet, the beam fires again.
3. On flights 7 to 12, try different launch speeds. Slower probes turn more sharply. Watch for orbiting moons and mines. The solid circle around a mine expands and contracts. Stay outside it. The dotted circle shows its maximum reach.
4. On flights 13 to 15, aim ahead of the moving station. The arrow shows which way it’s going.

An orbit takes 6.72 seconds. Lasers and mines cycle twice per orbit. After a miss, the faint line shows your last path. On a moving course, a short white mark shows when you launched on the last sweep.

## Stars and fuel

1. Each flight has one optional star. Fly through it and dock on the same launch to keep it. A ★ beside the flight name marks a saved star. A hollow star on the map means you already have it.
2. A **+** restores one launch, even if you crash. Each fuel cell works once per set of three launches. Retry refills the launches, brings the cell back and keeps your aim.

## Controls

1. Drag to aim or use the arrow keys to adjust by one degree. On small screens, tap − or +.
2. Press S or tap the speed to cycle through Slow, Cruise and Fast when available.
3. Press Space to launch or advance after docking. Press R to restart the flight and reset its clock.
4. Press P to pause. You can adjust your aim while paused and launch from that instant. Space also pauses or resumes a probe in flight.
5. Press M or tap the speaker for sound. Sound starts off. Press F for fullscreen where supported.

Docking unlocks the next flight. Select a flight name to replay it. This browser saves your radar choice, stars and progress when local storage is available. If storage is blocked, they last until you close or reload the page. Reduced motion stops decorative animation. Objects that affect the flight still move.

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to test each angle and speed at every launch tick. It checks predictions, collisions and routes with and without stars.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route in real time, checks the HUD at 12 viewport sizes, tests saved progress and refreshes the individual screenshots.
3. Run `node tests/screens.cjs` with the same setup to capture matching moments in both styles.

[First flight](screenshots/flight-1.jpg) · [Phone layout](screenshots/portrait.jpg) · [Switchback](screenshots/flight-12.jpg) · [Last signal](screenshots/flight-15.jpg) · [Radar studies](concepts/radar.html) · [Original visual studies](concepts/styles.png) · [Original demo](preview.mp4)
