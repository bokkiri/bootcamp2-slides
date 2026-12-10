# 클로드 코드 2차 부트캠프: 스킬·PRD·MCP

**슬라이드 바로 보기:** https://bokkiri.github.io/bootcamp2-slides/ (핸드폰은 가로로 돌려서, 탭하거나 옆으로 밀어 넘기기)

저녁 90분 대면 강의 슬라이드 31장. 기준 문서는 `PRD.md`.

## 다른 노트북에서 강의할 때

1. 받기: `gh repo clone bokkiri/bootcamp2-slides` (또는 GitHub에서 Code → Download ZIP)
2. 슬라이드: `클로드코드_2차부트캠프.html`을 더블클릭. 그림·캡처·글꼴이 모두 들어 있어 인터넷 없이도 열립니다. 치트시트는 `치트시트_2차부트캠프.html`
3. 시연용 스킬: `skills/`의 세 폴더(grilling, llm-council, ponytail)를 그 노트북의 `.claude\skills\` 안에 복사 (출처는 `skills/README.md`). 또는 12번 슬라이드 설치 문장 그대로
4. MCP 시연: Claude 앱 설정 → 커넥터에서 Google Sheets 연결, 「가상 학급 명단」 시트가 그 계정 드라이브에 있는지 확인 (없으면 `가상_학급_명단.csv`를 올리기)
5. Aside(28번): 보여 주기만 하면 설치 불필요. 시연하려면 aside.com에서 설치 후 28번 문장
6. 리허설 결과: `rehearsal/`에 그릴미가 만든 `PRD.md`와 첫 화면 앱이 있습니다. 라이브가 막히면 이 폴더를 열어 이어 가기

## 보기

`index.html`을 브라우저로 엽니다. (그림이 안 보이면 `클로드코드_2차부트캠프.html` 배포본을 여세요)

- `→` / `Space` 다음, `←` 이전, `F` 전체화면
- `B` 라이브 시연 슬라이드(12·20·25·27)에서 백업 캡처 보기/숨기기
- 복사 버튼은 클릭해도 슬라이드가 넘어가지 않습니다

## 직접 넣을 캡처 (`captures/`)

없으면 점선 빈 자리로 보입니다. 넣은 뒤 `python package.py`.

| 파일 | 슬라이드 | 내용 |
|---|---|---|
| `screen-overview.png` | 4 | Code 탭 전체 화면 (넣음, 다른 세션 제목은 흐리게 처리) |
| `screen-folder.png` | 5 | 전체 화면에서 잘라 냄 (넣음) |
| `screen-input.png` | 6 | 전체 화면에서 잘라 냄 (넣음) |
| `council-result.png` | 16 | 리허설에서 캡처 (넣음) |
| `backup-install.png` | 12 (B) | 리허설에서 캡처 (넣음) |
| `backup-grill.png` | 20 (B) | 리허설에서 캡처 (넣음) |
| `backup-ponytail.png` | 25 (B) | 리허설에서 캡처 (넣음) |
| `backup-mcp.png` | 27 (B) | 리허설에서 캡처 (넣음) |

슬라이드 4의 노란 번호 ①~⑤ 위치는 `index.html`의 `.mark` 요소 `--x`, `--y` 값(%)으로 캡처에 맞게 옮깁니다. 캡처가 없으면 번호도 숨겨집니다.

캡처 전 주의: 사이드바의 다른 세션 제목에 학생 이름 등 개인정보가 없는지 확인.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html`, `style.css` | 슬라이드 |
| `cheatsheet.html` | 제작 순서대로 정리한 복사용 치트시트 |
| `assets/` | 코덱스 일러스트(JPG, 원본 PNG는 `original/`), Pretendard 글꼴 |
| `가상_학급_명단.csv` | MCP 시연용 가상 명단 30명 (구글 드라이브에 「가상 학급 명단」 시트로도 올림) |
| `package.py` | 단일 HTML 배포본 2개 생성 |
| `클로드코드_2차부트캠프.html`, `치트시트_2차부트캠프.html` | 배포본 (강의 당일 이것만 열면 됨) |
| `skills/` | 시연에 쓰는 스킬 3개 사본과 출처 |
| `rehearsal/` | 12-10 리허설 결과 (카운슬→그릴미 PRD→포니테일 첫 화면→시트 명단) |
| `슬라이드_모아보기_*.jpg` | 31장 한눈에 보기 |
