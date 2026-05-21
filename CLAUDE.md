# 로아 직업각인 오토배틀 — Claude Code 컨텍스트

## 응답 언어
항상 **한글**로 답변. 코드 내 변수명·주석은 제외.

## 프로젝트 개요
로스트아크 팬게임 프로토타입. 매 라운드 상점에서 직업 캐릭터를 구매해 필드에 배치하고, 오토체스 방식으로 몬스터 무리와 자동 전투.

## 기술 스택
- **순수 HTML/CSS/JS**, 빌드 시스템 없음
- `index.html` 파일을 브라우저에서 바로 열면 실행
- Canvas 2D API로 전투 렌더링

## 파일 구조
```
index.html   — 게임 레이아웃 (3개 오버레이 포함)
styles.css   — 전체 스타일 (다크 테마, CSS 변수)
game.js      — 게임 전체 로직 (~1850줄)
README.md    — 기능 목록 및 플레이 흐름
GAME_DESIGN.md — 설계 문서
```

## 레이아웃 구조 (game-layout CSS grid)
```
[battle-wrap  1fr ] [roster-panel 260-310px]
[shop-panel   1fr ] [                      ]
```
- `battle-wrap`: 캔버스 + 툴바 + 전투 로그. `overflow: visible` (combat-info-panel이 오른쪽으로 돌출)
- `shop-panel`: 하단 가로 배치, 5열 카드 그리드
- `roster-panel`: 우측 고정, 두 행에 걸쳐 span

## Canvas 좌표계
- `resizeCanvas()`: CSS px 기준으로 `board.width/height/cell` 재계산 (DPR 처리 포함)
- 모든 유닛 좌표(`unit.x`, `enemy.x`)는 **CSS px 기준**
- 클릭 감지: `e.clientX - rect.left` (스케일링 없음)

## 핵심 게임 상태 (`state` 객체)
```js
{ round, gold, life, kills, phase, speed,
  shop[], units[], enemies[], projectiles[],
  chosenEngravings[], markedEnemyId, markTimer,
  arcanaBuff, pendingFusion, combatElapsed,
  paused, shopSpotlight, onDetailClose, message }
```

## 핵심 함수
| 함수 | 역할 |
|------|------|
| `renderShop()` | 상점 카드 렌더 (div 구조: `.unit-card-main` + `.unit-buy-btn`) |
| `renderRoster()` | 보유 기물 목록 |
| `renderSynergySummary()` | 시너지 문양(glyph) 렌더 |
| `computeTeamSynergy()` | 시너지 계산 (직업다양성, 직업군, 공격타입) |
| `computeSupportBuff()` | 서포터 버프 계산 (딜러 3명에 ×1.4/서포터 수) |
| `updateFighters(dt)` | 매 프레임 유닛·몬스터 이동·공격 처리 |
| `damageMultiplier()` | 약점 ×1.3, 저항 ×0.7 |
| `finishRound()` / `loseRound()` | 라운드 종료 처리 |
| `showCharDetail(classId)` | 캐릭터 상세 오버레이 |
| `showMonsterDetail(template, group)` | 몬스터 상세 오버레이 |
| `showTutorial2Intro()` | 2라운드 시작 전 상성 안내 |
| `closeDetailOverlay()` | 상세 오버레이 닫기 + `onDetailClose` 콜백 |

## 상점 카드 구조 (중요)
카드는 `<button>` 이 아닌 `<div class="unit-card">`
- `.unit-card-main` (클릭 → 상세보기)
- `.unit-buy-btn` (클릭 → 즉시 구매)
→ `[data-class-id]` 속성이 스포트라이트 위치 계산에 사용됨 (`positionShopArrow`)

## 서포터 시스템
- 서포터: `paladin, bard, artist, valkyrie`
- 딜러 특화 각인: `심판자, 진실된 용맹, 만개, 빛의 기사`
- `computeSupportBuff()`: 서포터가 있으면 instanceId 순 딜러 3명에게 `stats.damage *= (1 + supports.length * 0.4)`

## 상성 시스템
- 약점 타입: ×1.3 피해
- 저항 타입: ×0.7 피해
- 일반: ×1.0

## 튜토리얼 구조
- **1라운드**: 날쌘 야수 1마리 (환각 약점, 물리·어둠·번개 저항)
  - 승리: `showTutorial1Result(true)` → `showTutorial2Intro()`
  - 패배: `showTutorial1FailSpotlight()` → 환수사 스포트라이트
- **2라운드**: 광기형 ×2 + 야수형 ×1, 시작 전 상성 안내 오버레이

## 시너지 문양 (synergy glyphs)
`#synergySummary` 안에 `.synergy-glyph-row` 생성
- 각 문양: hover → 툴팁 표시, click → 고정(pin) 토글
- 활성: `sg-active` 클래스 (금색), 고정: `sg-pinned` 클래스 (주황색)

## CSS 주요 클래스
- `.section-collapsed`: `display: none !important` (collapse 토글)
- `.combat-active`: 전투 중 상태 (shop `display:none`, roster `visibility:hidden`)
- `.synergy-glyph`, `.synergy-tip`, `.sg-visible`, `.sg-pinned`
- `.unit-card-main`, `.unit-buy-btn`
- `.combat-info-panel`: 전투 중 몬스터 클릭 시 battle-wrap 오른쪽에 표시

## 다음 설계 후보
- 전투 전 캐릭터 위치 이동/교체
- 직업군 시너지 강화
- 직업각인별 전용 공격 패턴
- 각인 2단계 강화 (같은 각인 3명 합성)
- 아크 패시브/아크그리드
- 몬스터 진형과 보스 기믹
- 잠금 슬롯 / 일부 슬롯 리롤
