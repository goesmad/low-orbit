const assert = require('node:assert/strict');
const fs = require('node:fs');

// Each run specifies launch angle, speed and holds as [physics step, signed burns].
const runs = [
  [-35, 5.1],
  [29, 5.1, [83,-4]],
  [-44, 5.1, [79,6]],
  [35, 4, [100,6]],
  [-52, 4, [100,4]],
  [10, 4, [119,7]],
  [55, 4, [127,6]],
  [-43, 5.1, [47,-6], [78,10]],
  [43, 3.2, [65,-7], [101,10]],
  [-56, 4, [68,6], [110,-9]],
  [46, 3.2, [70,-5], [130,8]],
  [44, 4, [99,-3], [141,6], [194,-2]],
  [-39, 5.1, [78,6]],
  [2, 5.1, [45,-6], [78,8]],
  [56, 3.2, [80,4], [114,-8], [153,7]],
];
module.exports = runs;
if (require.main !== module) return;

const source = fs.readFileSync('index.html', 'utf8').split('<script>')[1].split('const el =')[0];
const { levels, forecast, launch, burn, advance, predict, speeds, dockY } =
  Function(source + ';return {levels,forecast,launch,burn,advance,predict,speeds,dockY}')();
let attempts = 0;
assert.equal(runs.length, levels.length);
for (const [i, course] of levels.entries()) {
  assert.ok(!i || forecast[i] < forecast[i - 1]);
  const outcomes = new Set();
  for (const speed of course.variable ? speeds : [course.speed ?? 5.1]) {
    for (let angle = -60; angle <= 60; angle++) {
      const probe = launch(angle, speed, course);
      const preview = predict(probe, course, forecast[i]);
      assert.equal(probe.step, 0);
      assert.ok(preview.points.every(p => p[2] <= forecast[i]));
      while (!probe.result) advance(probe, course);
      assert.equal(preview.result, probe.step === preview.points.length ? probe.result : '');
      attempts++;
      outcomes.add(probe.result);
    }
  }
  assert.equal(outcomes.has('Docked'), i === 0, 'Coasting on ' + course.name);
  const [angle, speed, ...holds] = runs[i];
  for (const delay of [-2, 0, 2]) {
    const probe = launch(angle, speed, course);
    while (!probe.result) {
      for (const [at, count] of holds) {
        const age = probe.step - at - delay;
        if (age === 0 || (age >= 5 && (age - 5) % 3 === 0 && age <= 5 + 3 * (Math.abs(count) - 2))) {
          assert.ok(burn(probe, Math.sign(count)));
        }
      }
      advance(probe, course);
    }
    assert.equal(probe.result, 'Docked', course.name + ' offset ' + delay);
    assert.equal(probe.passed, course.gates?.length ?? 0);
    assert.ok(Math.hypot(probe.x - 896, probe.y - dockY(course, probe.step)) <= course.dockRadius);
    if (!delay) console.log(course.name, course.burns - probe.burns, 'burns,', probe.step, 'steps');
  }
  const empty = launch(angle, speed, course);
  for (let n = 0; n < course.burns; n++) assert.ok(burn(empty, 1));
  assert.equal(burn(empty, 1), false);
}
console.log('PASS', attempts, 'coasting trajectories and', levels.length * 3, 'timed runs');
