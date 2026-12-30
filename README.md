# LowOrbit

[**Play LowOrbit**](https://goesmad.cc/low-orbit/) · [Watch a flight](screenshots/binary-loop.mp4) · [Download the game](https://github.com/goesmad/low-orbit/releases/latest)

Aim once and let gravity do the rest. Reach 15 stations, collect stars, then take on five bonus flights through black holes and wormholes.

![The probe loops around a pair of black holes on Binary](screenshots/binary.png)

Open [index.html](index.html) in a desktop or mobile browser to play offline. The game, vector art and sound run in that file. No build or server is needed. The blue radar fills the screen. The controls stay inside a centered 9:16 area even on a wide display.

## Pick a launch window

Drag to aim, then tap Launch or press Space. The dotted path shows where the probe would go if you launched now. A cross marks a collision within radar range. You see less of the path on each new flight. **Once you launch, gravity takes over.**

1. On flights 1 to 3, reach the station. Cross the numbered rings in order. You can fly through a planet’s thin decorative rings.
2. On flights 4 to 6, watch for moving debris, a gold comet and a planet that shifts your course. Cross a laser while it’s dashed. When the two marks meet, the beam fires again.
3. On flights 7 to 12, try different launch speeds. Slower probes turn more sharply. Every flight has a solution at its starting speed. Watch for orbiting moons and mines. The solid circle around a mine expands and contracts. Stay outside it. The dotted circle shows its maximum reach.
4. On flights 13 to 15, aim ahead of the moving station. The arrow shows which way it’s going.

An orbit takes 6.72 seconds. Lasers and mines cycle twice per orbit. After a miss, the faint line shows your last path. On a moving course, a short white mark shows when you launched on the last sweep.

## Comets

On flights 05, 07, 09, 11 and 13, a passing gold comet pulls on the probe. Its tail shows where it’s been. You can fly through the tail, but hitting the core ends your run.

Try keeping the angle and speed fixed while you watch the comet move. A line that hits a planet now can swing past it a moment later. On flight 07 you can pass on either side of the large planet or thread the gap between the two.

![A comet passing the probe on flight 07](screenshots/comet.png)

## Stars and fuel

1. Each main flight has one optional star. Fly through it and dock on the same launch to keep it. A ★ beside the flight name marks a saved star. A hollow star on the map means you already have it.
2. A **+** restores one launch, even if you crash. Each fuel cell works once per set of three launches. Retry refills the launches, brings the cell back and keeps your aim.

## Bonus flights

Tap the star count to choose a bonus flight. You keep your stars when a flight unlocks. Replay a main flight to pick up a star you missed. Each one counts once.

| Stars | Flight | Challenge |
| --- | --- | --- |
| 3 | Redshift | Skim the black hole and intercept a moving station. |
| 6 | Return | Use a wormhole and loop back through the relays. |
| 9 | Binary | Swing around two black holes and cross your own trail. |
| 12 | Dogleg | Chain two jumps. The first turns you right and the second turns you left. |
| 15 | Eventide | Reverse direction, clear a laser and reach the station after a second jump. |

1. A black hole pulls much harder than a planet. Its glowing disk is safe to cross. Touch the dark core and the flight ends.
2. Enter each wormhole where the arrows point in. You emerge from the matching letter at the same speed. Use A before B. The launch hint tells you how each exit changes your direction.
3. Clear each bonus flight to earn its check mark. Bonus flights have their own progress and leave your main route unlocked.

[First black hole](screenshots/redshift.png) · [Final launch](screenshots/eventide.png) · [Second jump](screenshots/wormholes.png)

## Controls

1. Drag to aim or use the arrow keys to adjust by one degree. On small screens, tap − or +.
2. Press S or tap the speed to cycle through Slow, Cruise and Fast when available.
3. Press Space to launch or advance after docking. Press R to restart the flight and reset its clock.
4. Press P to pause. You can adjust your aim while paused and launch from that instant. Space also pauses or resumes a probe in flight.
5. Press M or tap the speaker for sound. Sound starts off. Press F for fullscreen where supported.

Docking unlocks the next flight. Select a flight name to replay it. This browser saves your stars and progress when local storage is available. If storage is blocked, they last until you close or reload the page. Reduced motion stops decorative animation. Objects that affect the flight still move.

## Checks

1. Run `node tests/routes.cjs` with Node.js 24 to test each angle and speed at every launch tick. It checks predictions, collisions and routes with and without stars.
2. Run `node tests/browser.cjs` with Playwright available to Node and Chrome installed. It flies every route in real time, checks the HUD at 12 viewport sizes, tests saved progress and refreshes the individual screenshots.
3. Run `node tests/screens.cjs` with the same setup to capture flight 07 and the bonus flights.

[First flight](screenshots/flight-1.jpg) · [Phone layout](screenshots/portrait.jpg) · [Switchback](screenshots/flight-12.jpg) · [Last signal](screenshots/flight-15.jpg) · [Radar studies](concepts/radar.html) · [Original visual studies](concepts/styles.png) · [Original demo](preview.mp4)
