// 자리 뽑기 규칙: ① 배려석 고정 → ② 지난번 뒤 2줄은 앞쪽 절반에서 → ③ 나머지 무작위. 짝 금지는 어기면 다시 뽑는다.
// 결과: seats[자리번호] = 학생 번호 또는 null. 자리번호 0은 칠판 쪽 첫 줄 맨 왼쪽.
function drawSeats({ rows, cols, students, lastSeats = {}, fixed = {}, banned = [] }, rand = Math.random) {
  const total = rows * cols;
  if (students.length > total) throw new Error("자리보다 학생이 많습니다.");
  const frontEnd = Math.ceil(rows / 2) * cols; // 이 번호보다 작은 자리가 '앞쪽 절반'
  const backStart = (rows - 2) * cols; // 이 번호부터가 '뒤 2줄'
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const partner = (i) => { const c = i % cols, p = c ^ 1; return p < cols ? i - c + p : -1; };
  const wasBack = (no) => lastSeats[no] >= backStart;

  for (let attempt = 0; attempt < 500; attempt++) {
    const seats = Array(total).fill(null);
    for (const [no, i] of Object.entries(fixed)) seats[i] = Number(no);
    const rest = students.map((s) => s.no).filter((no) => !(no in fixed));
    const back = rest.filter(wasBack).sort(() => rand() - 0.5); // 앞자리가 모자랄 때 누가 밀릴지도 무작위
    const others = rest.filter((no) => !wasBack(no));
    for (const no of [...back, ...others]) {
      const free = seats.flatMap((s, i) => (s === null ? [i] : []));
      const front = free.filter((i) => i < frontEnd);
      seats[pick(wasBack(no) && front.length ? front : free)] = no;
    }
    const broken = banned.some(([a, b]) => { const i = seats.indexOf(a); return i >= 0 && partner(i) === seats.indexOf(b); });
    if (!broken) return seats;
  }
  throw new Error("짝 금지 조건을 지키는 배치를 찾지 못했습니다. 설정을 확인해 주세요.");
}

if (typeof module !== "undefined") module.exports = { drawSeats };
