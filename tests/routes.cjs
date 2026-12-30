const assert = require('node:assert/strict');
const fs = require('node:fs');

// Angle, speed and launch tick within a shared orbit.
const runs = [
  [-35, 5.1, 0],
  [31, 5.1, 0],
  [-44, 5.1, 0],
  [37, 4, 264],
  [-52, 4, 328],
  [9, 4, 168],
  [34, 4, 25],
  [-43, 5.1, 424],
  [46, 3.2, 168],
  [-51, 4, 344],
  [-54, 3.2, 235],
  [44, 4, 128],
  [-41, 5.1, 28],
  [11, 3.2, 440],
  [58, 3.2, 272],
  [46, 5.1, 259],
  [41, 4, 358],
  [60, 5.1, 302],
  [-50, 5.1, 128],
  [45, 5.1, 376],
];
module.exports = runs;
if (require.main !== module) return;

const source = fs.readFileSync('index.html', 'utf8').split('<script>')[1].split('const el =')[0];
const { levels, forecast, launch, advance, predict, speeds, period, stepTime, at } =
  Function(source + ';return {levels,forecast,launch,advance,predict,speeds,period,stepTime,at}')();
// Each alternate must pass the other side of a planet or a gap in the rocks.
const alternatives = {
  5: [29, 4, 270, 400],
  7: [-47, 4, 175, 500],
  9: [1, 5.1, 220, 490],
  11: [30, 3.2, 16, 420],
  13: [30, 5.1, 282, 450],
};
function tryRoute(course, [a,v,t], split) {
  const ship = launch(a,v,t);
  let height;
  while (!ship.result) {
    advance(ship, course);
    if (height === undefined && ship.x >= split) height = ship.y;
  }
  return { ...ship, height };
}
let attempts = 0;
assert.equal(runs.length, levels.length);
for (const [i, course] of levels.entries()) {
  const [a, v, t] = runs[i];
  assert.ok(!i || forecast[i] < forecast[i - 1]);
  assert.equal(course.dynamic, i >= 3);
  assert.equal(at(course, 0), at(course, period));
  for (const { planets, rocks, dock } of course.frames) {
    const bodies = [...planets, ...rocks, [896, dock, course.dockRadius],
      ...(course.gates ?? []).map(([x,y])=>[x,y,course.relayRadius]),
      ...(course.tunnels ?? []).flatMap(([x,y,X,Y])=>[[x,y,30],[X,Y,30]]),
      ...(course.star ? [[...course.star,21]] : []), ...(course.cell ? [[...course.cell,21]] : []), ...(course.mine ? [course.mine] : [])];
    for (const [j, [x, y, r]] of bodies.entries()) {
      if (course.laser) {
        const [u,v,U,V] = course.laser;
        assert.ok(Math.hypot(Math.max(u-x,x-U,0),Math.max(v-y,y-V,0)) > r, 'Laser overlap on ' + course.name);
      }
      for (const [X, Y, R] of bodies.slice(j+1))
        assert.ok(Math.hypot(X-x,Y-y) >= r+R-1, 'Overlap on ' + course.name);
    }
    if (course.moon) {
      const [host, radius] = course.moon;
      const [x,y] = planets[host], [X,Y] = planets.at(-1);
      assert.ok(Math.abs(Math.hypot(x-X,y-Y) - radius) < 1e-6);
    }
  }
  const openings = new Set(), outcomes = new Set();
  let unstarred = false, defaultSpeedWins = false;
  for (const speed of course.variable ? speeds : [course.speed ?? 5.1]) {
    for (let angle = -60; angle <= 60; angle++) {
      let wins = 0;
      for (let phase = 0; phase < course.frames.length; phase++) {
        const probe = launch(angle, speed, phase);
        while (!probe.result) advance(probe, course);
        attempts++;
        outcomes.add(probe.result);
        if (probe.result === 'Docked') {
          wins++;
          if (speed === (course.speed ?? 5.1)) defaultSpeedWins = true;
          if (!probe.star) unstarred = true;
          openings.add(phase);
        }
      }
      if (course.dynamic) assert.ok(wins < period, 'Timing bypass on ' + course.name);
    }
  }
  assert.ok(defaultSpeedWins, 'No route at the initial speed on ' + course.name);
  // The two introductory comet flights allow a different shot at every phase.
  if (course.dynamic && ![5,7].includes(i+1)) assert.ok(openings.size < period, course.name);
  if (course.comet) {
    const alt = alternatives[i+1];
    const first = tryRoute(course, runs[i], alt[3]);
    const second = tryRoute(course, alt, alt[3]);
    assert.equal(second.result, 'Docked');
    assert.ok(!second.star && Math.abs(first.height - second.height) > 160, course.name);
    assert.equal(first.cell || second.cell, !!course.cell);
    assert.ok(outcomes.has('Hit comet'), course.name);
    // Keep the comet solid and remove only its pull. A winning shot must change.
    const inert = { ...course, frames: course.frames.map(frame => ({
      ...frame, planets: frame.planets.map(p => p === frame.comet ? [p[0],p[1],p[2],0] : p),
    })) };
    assert.ok([runs[i],alt].some(r=>tryRoute(inert,r,alt[3]).result !== 'Docked'), course.name);
  }
  if (course.holes) assert.ok(outcomes.has('Lost to gravity'), course.name);
  if (course.cost) assert.ok(openings.size < 85, 'Too many bonus openings on ' + course.name);
  assert.ok(unstarred, 'No route without the star on ' + course.name);
  if (course.mine) assert.ok(outcomes.has('Hit mine'), course.name);
  if (course.laser) assert.ok(outcomes.has('Hit laser'), course.name);
  for (let delay=-14; delay<=14; delay++) {
    const phase = (period + t + delay) % period;
    const probe = launch(a, v, phase);
    const preview = predict(probe, course, forecast[i]);
    assert.equal(probe.step, 0);
    assert.ok(!probe.star && !probe.cell);
    for (const [x,y,distance] of preview.points) {
      advance(probe, course);
      assert.equal(probe.x, x);
      assert.equal(probe.y, y);
      assert.ok(distance <= forecast[i]);
    }
    while (!probe.result) advance(probe, course);
    assert.equal(probe.result, 'Docked', course.name + ' offset ' + delay);
    assert.equal(probe.passed, course.gates?.length ?? 0);
    if (!delay) {
      assert.equal(probe.star, !!course.star, course.name);
      assert.equal(probe.jumps, course.tunnels?.length ?? 0);
      if (!course.comet) assert.equal(probe.cell, !!course.cell);
    }
    if (!delay) console.log(course.name, openings.size + '/' + course.frames.length, 'open ticks,', probe.step * stepTime, 'ms');
  }
}
console.log('PASS', attempts, 'launches,', runs.length * 29, 'forecast checks');
