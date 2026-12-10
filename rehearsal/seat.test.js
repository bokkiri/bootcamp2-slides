// 실행: node seat.test.js
const assert = require("assert");
const { drawSeats } = require("./seat.js");

const rows = 5, cols = 6;
const students = Array.from({ length: 28 }, (_, i) => ({ no: i + 1 }));
const lastSeats = { 1: 29, 2: 18, 3: 17, 4: 0 }; // 1·2번은 지난번 뒤 2줄, 3·4번은 아님
const fixed = { 5: 0 }; // 5번은 첫 줄 맨 왼쪽 고정
const banned = [[6, 7]];

for (let run = 0; run < 2000; run++) {
  const seats = drawSeats({ rows, cols, students, lastSeats, fixed, banned });
  const placed = seats.filter((s) => s !== null).sort((a, b) => a - b);
  assert.deepStrictEqual(placed, students.map((s) => s.no), "모든 학생이 한 번씩 앉아야 함");
  assert.strictEqual(seats[0], 5, "배려석 고정");
  assert.ok(seats.indexOf(1) < 18 && seats.indexOf(2) < 18, "지난번 뒤 2줄 → 앞쪽 절반");
  const i6 = seats.indexOf(6), i7 = seats.indexOf(7);
  assert.ok(Math.floor(i6 / 2) !== Math.floor(i7 / 2), "짝 금지");
}
assert.throws(() => drawSeats({ rows: 1, cols: 2, students: [{ no: 1 }, { no: 2 }], banned: [[1, 2]] }), /짝 금지/);
// 실제 roster.js 값으로도 뽑아 본다
const ROSTER = new Function(require("fs").readFileSync(__dirname + "/roster.js", "utf8") + "; return ROSTER;")();
for (let run = 0; run < 500; run++) {
  const seats = drawSeats(ROSTER);
  for (const [no, i] of Object.entries(ROSTER.fixed)) assert.strictEqual(seats[i], Number(no), "roster 배려석");
  for (const [a, b] of ROSTER.banned) assert.ok(Math.floor(seats.indexOf(a) / 2) !== Math.floor(seats.indexOf(b) / 2), "roster 짝 금지");
}
console.log("모든 검사 통과");
