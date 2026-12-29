const assert = require('node:assert/strict');
const fs = require('node:fs');
const source = fs.readFileSync('index.html', 'utf8').split('<script>')[1].split('const el =')[0];
const { levels, flight, speeds, dockY } = Function(source + ';return {levels,flight,speeds,dockY}')();
let attempts = 0;
for (const course of levels) {
  const wins = [];
  const outcomes = new Set();
  assert.notEqual(flight(course.aim, course, course.speed ?? 5.1).result, 'Docked');
  for (const speed of course.variable ? speeds : [course.speed ?? 5.1]) {
    for (let angle = -60; angle <= 60; angle++) {
      const { result, crossings, path, approach } = flight(angle, course, speed);
      attempts++;
      outcomes.add(result);
      if (course.track) {
        const ranges = path.map(([x, y], i) => Math.hypot(x - 896, y - dockY(course, i)));
        assert.equal(approach, ranges.indexOf(Math.min(...ranges)));
        assert.equal(ranges[approach] <= 46, ['Docked', 'Missed relay'].includes(result));
      }
      if (result === 'Docked') {
        if (course.track) {
          assert.equal(approach, path.length - 1);
          assert.ok(Math.abs(dockY(course, approach) - course.dock) > 180);
          assert.ok(path.every(([x,y]) => Math.hypot(x - 896, y - course.dock) > 46));
        }
        assert.equal(crossings.length, course.gates?.length ?? 0);
        wins.push(speed);
      }
    }
  }
  assert.ok(wins.length, course.name);
  if (course.variable) assert.equal(new Set(wins).size, 1);
  if (course.rocks) assert.ok(outcomes.has('Hit debris'));
  console.log(course.name, wins.length, 'winning trajectories');
}
assert.equal(levels.length, 15);
console.log(attempts, 'trajectories checked');
