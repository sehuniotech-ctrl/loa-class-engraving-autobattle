const attackMeta = {
  normal: { name: "일반", color: "#d8d3c9" },
  physical: { name: "물리", color: "#df8d55" },
  magic: { name: "마법", color: "#67a6f7" },
  dark: { name: "어둠", color: "#9b7be0" },
  disease: { name: "질병", color: "#77c76f" },
  illusion: { name: "환각", color: "#d078d9" },
  fire: { name: "화염", color: "#e36d61" },
  holy: { name: "신성", color: "#e8d56b" },
  lightning: { name: "번개", color: "#6bd6cb" },
};

const classCatalog = [
  cls("berserker", "버서커", "전사", "버", "physical", ["광전사의 비기", "광기"], 9, 110, 0.72, 290),
  cls("destroyer", "디스트로이어", "전사", "디", "physical", ["분노의 망치", "중력 수련"], 13, 94, 1.18, 360),
  cls("gunlancer", "워로드", "전사", "워", "physical", ["고독한 기사", "전투 태세"], 8, 118, 0.86, 390),
  cls("paladin", "홀리나이트", "전사", "홀", "holy", ["심판자", "축복의 오라"], 7, 138, 0.88, 330),
  cls("slayer", "슬레이어", "전사", "슬", "physical", ["처단자", "포식자"], 10, 108, 0.78, 310),
  cls("valkyrie", "발키리", "전사", "발", "holy", ["빛의 기사", "해방자"], 8, 132, 0.82, 340),
  cls("wardancer", "배틀마스터", "무도가", "배", "physical", ["초심", "오의 강화"], 8, 112, 0.62, 285),
  cls("scrapper", "인파이터", "무도가", "인", "physical", ["극의: 체술", "충격 단련"], 10, 104, 0.78, 330),
  cls("soulfist", "기공사", "무도가", "기", "magic", ["세맥타통", "역천지체"], 9, 136, 0.9, 275),
  cls("glaivier", "창술사", "무도가", "창", "physical", ["절제", "절정"], 9, 120, 0.78, 300),
  cls("striker", "스트라이커", "무도가", "스", "lightning", ["오의난무", "일격필살"], 10, 108, 0.76, 292),
  cls("breaker", "브레이커", "무도가", "브", "physical", ["권왕파천무", "수라의 길"], 12, 106, 0.86, 350),
  cls("devilhunter", "데빌헌터", "헌터", "데", "physical", ["강화 무기", "핸드거너"], 9, 144, 0.72, 245),
  cls("blaster", "블래스터", "헌터", "블", "fire", ["화력 강화", "포격 강화"], 12, 150, 1.05, 310),
  cls("hawkeye", "호크아이", "헌터", "호", "physical", ["두 번째 동료", "죽음의 습격"], 8, 164, 0.78, 250),
  cls("scouter", "스카우터", "헌터", "카", "lightning", ["진화의 유산", "아르데타인의 기술"], 8, 150, 0.7, 270),
  cls("gunslinger", "건슬링어", "헌터", "건", "physical", ["피스메이커", "사냥의 시간"], 9, 154, 0.68, 240),
  cls("bard", "바드", "마법사", "바", "holy", ["진실된 용맹", "절실한 구원"], 7, 148, 0.84, 250),
  cls("summoner", "서머너", "마법사", "서", "magic", ["넘치는 교감", "상급 소환사"], 8, 152, 0.86, 255),
  cls("arcana", "아르카나", "마법사", "아", "magic", ["황제의 칙령", "황후의 은총"], 9, 138, 0.66, 235),
  cls("sorceress", "소서리스", "마법사", "소", "fire", ["점화", "환류"], 12, 156, 1.02, 235),
  cls("deathblade", "블레이드", "암살자", "레", "dark", ["잔재된 기운", "버스트"], 10, 110, 0.66, 270),
  cls("demonic", "데모닉", "암살자", "악", "dark", ["멈출 수 없는 충동", "완벽한 억제"], 9, 116, 0.74, 290),
  cls("reaper", "리퍼", "암살자", "리", "dark", ["달의 소리", "갈증"], 8, 104, 0.58, 235),
  cls("souleater", "소울이터", "암살자", "혼", "dark", ["만월의 집행자", "그믐의 경계"], 11, 128, 0.84, 275),
  cls("artist", "도화가", "스페셜리스트", "도", "holy", ["회귀", "만개"], 7, 142, 0.78, 255),
  cls("aeromancer", "기상술사", "스페셜리스트", "기", "magic", ["질풍노도", "이슬비"], 8, 140, 0.72, 260),
  cls("wildsoul", "환수사", "스페셜리스트", "환", "illusion", ["야성", "환수 각성"], 8, 138, 0.76, 270),
];

const classesById = Object.fromEntries(classCatalog.map((item) => [item.id, item]));

const supportClassIds = new Set(["paladin", "bard", "artist", "valkyrie"]);
const supportDpsEngravings = new Set(["심판자", "진실된 용맹", "만개", "빛의 기사"]);

const round2Hints = {
  gunlancer: "최고 체력(390) + 물리 공격. 광기형 약점(×1.3) — 오래 버티며 확실히 잡아.",
  berserker: "물리 공격 — 광기형 약점(×1.3).",
  slayer: "물리 공격 — 광기형 약점(×1.3).",
  destroyer: "물리 공격 — 광기형 약점(×1.3).",
  scrapper: "물리 공격 — 광기형 약점(×1.3).",
  breaker: "물리 공격 — 광기형 약점(×1.3).",
  wardancer: "물리 공격 — 광기형 약점(×1.3).",
  glaivier: "물리 공격 — 광기형 약점(×1.3).",
  wildsoul: "이미 있잖아! 환각은 야수형 약점(×1.3)이지만 광기형엔 저항(×0.7).",
};

const classHints = {
  wildsoul: "환각 공격 — 날쌘 야수의 약점. 피해 ×1.3.",
  destroyer: "물리 공격 — 날쌘 야수의 저항 타입. 피해 ×0.7.",
  breaker: "물리 공격 — 날쌘 야수의 저항 타입. 피해 ×0.7.",
  striker: "번개 공격 — 날쌘 야수의 저항 타입. 피해 ×0.7.",
  deathblade: "어둠 공격 — 날쌘 야수의 저항 타입. 피해 ×0.7.",
  scouter: "목표 포착으로 한 몬스터를 2초간 집중 공격하게 만듭니다.",
  arcana: "운명의 카드: 본인과 아군 1명의 피해를 +2 올려 마무리 딜을 만듭니다.",
};

const enemyTemplates = [
  enemy("armored", "강철형", "강", "#a7adb5", "physical", ["disease", "magic", "lightning"], ["physical", "normal"], 12, 130),
  enemy("spirit", "망령형", "령", "#b387f4", "dark", ["holy", "fire"], ["normal", "dark"], 8, 92),
  enemy("madness", "광기형", "광", "#d078d9", "illusion", ["physical", "disease"], ["illusion"], 9, 96),
  enemy("beast", "야수형", "수", "#df8d55", "physical", ["magic", "fire", "illusion"], ["disease"], 8, 104),
  enemy("tutorial_beast", "날쌘 야수", "야", "#c47a2a", "physical", ["illusion"], ["physical", "dark", "lightning"], 12, 160),
];

const board = {
  cols: 12,
  rows: 7,
  width: 960,
  height: 560,
  cell: 80,
};

const playerCells = [
  [2, 4],
  [3, 4],
  [4, 4],
  [5, 4],
  [6, 4],
  [7, 4],
  [8, 4],
  [9, 4],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [5, 5],
  [6, 5],
  [7, 5],
  [8, 5],
  [9, 5],
  [10, 5],
  [3, 6],
  [4, 6],
  [5, 6],
  [6, 6],
  [7, 6],
  [8, 6],
];

const enemyCells = [
  [3, 0],
  [4, 0],
  [5, 0],
  [6, 0],
  [7, 0],
  [8, 0],
  [2, 1],
  [3, 1],
  [4, 1],
  [5, 1],
  [6, 1],
  [7, 1],
  [8, 1],
  [9, 1],
  [3, 2],
  [4, 2],
  [5, 2],
  [6, 2],
  [7, 2],
  [8, 2],
];

const state = {
  round: 1,
  gold: 10,
  life: 20,
  kills: 0,
  phase: "prep",
  speed: 1,
  shop: [],
  units: [],
  enemies: [],
  projectiles: [],
  chosenEngravings: [],
  markedEnemyId: null,
  markTimer: 0,
  scouterMarkCooldown: 0,
  arcanaBuff: null,
  pendingFusion: null,
  combatElapsed: 0,
  speedTipShown: false,
  paused: false,
  shopSpotlight: null,
  onDetailClose: null,
  message: "필드에 세울 직업 캐릭터를 구매하세요. 전투 시작 시 몬스터 무리가 통째로 소환됩니다.",
};

const canvas = document.querySelector("#battlefield");
const ctx = canvas.getContext("2d");
const shopEl = document.querySelector("#shop");
const rosterEl = document.querySelector("#roster");
const augmentsEl = document.querySelector("#augments");
const encounterPreviewEl = document.querySelector("#encounterPreview");
const synergySummaryEl = document.querySelector("#synergySummary");
const logEl = document.querySelector("#log");
const phaseTextEl = document.querySelector("#phaseText");
const roundEl = document.querySelector("#round");
const goldEl = document.querySelector("#gold");
const lifeEl = document.querySelector("#life");
const killsEl = document.querySelector("#kills");
const startRoundBtn = document.querySelector("#startRound");
const rerollBtn = document.querySelector("#rerollShop");
const speedBtn = document.querySelector("#speedToggle");
const choiceOverlay = document.querySelector("#choiceOverlay");
const choiceTitle = document.querySelector("#choiceTitle");
const choiceCards = document.querySelector("#choiceCards");
const detailOverlay = document.querySelector("#detailOverlay");
const detailContent = document.querySelector("#detailContent");

document.querySelector("#detailClose").addEventListener("click", closeDetailOverlay);
detailOverlay.addEventListener("click", (e) => { if (e.target === detailOverlay) closeDetailOverlay(); });

let lastTime = performance.now();
let nextUnitInstanceId = 1;
let nextEnemyId = 1;

function cls(id, name, archetype, mark, attack, engravings, damage, range, cooldown, hp) {
  return { id, name, archetype, mark, attack, engravings, damage, range, cooldown, hp, portrait: `images/portraits/${id}.png` };
}

function enemy(id, name, mark, color, attack, weaknesses, resists, damage, hp) {
  return { id, name, mark, color, attack, weaknesses, resists, damage, hp };
}

function init() {
  resizeCanvas();
  generateShop();
  render();
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  board.width = rect.width;
  board.height = rect.height;
  board.cell = Math.min(board.width / board.cols, board.height / board.rows);
  state.units.forEach(syncUnitPosition);
  state.enemies.forEach(syncEnemyPosition);
}

function getClass(id) {
  return classesById[id];
}

function generateShop() {
  if (state.round === 1) {
    state.shop = tutorialShop();
    return;
  }
  if (state.round === 2) {
    state.shop = tutorial2Shop();
    return;
  }
  state.shop = Array.from({ length: 10 }, (_, index) => {
    const directEngraved = state.round >= 6 && Math.random() < directEngravedChance();
    const classId = rollClassId();
    return {
      slotId: `${state.round}-${index}-${Math.random().toString(16).slice(2)}`,
      classId,
      engraving: directEngraved ? randomEngraving(classId) : null,
      bought: false,
    };
  });
}

function tutorialShop() {
  const classIds = ["destroyer", "breaker", "striker", "wildsoul", "deathblade"];
  return classIds.map((classId, index) => ({
    slotId: `${state.round}-tutorial-${index}`,
    classId,
    engraving: null,
    bought: false,
  }));
}

function tutorial2Shop() {
  const guaranteed = "gunlancer";
  const pool = classCatalog.filter(c => c.id !== guaranteed).sort(() => Math.random() - 0.5).slice(0, 9);
  const all = [{ classId: guaranteed }, ...pool.map(c => ({ classId: c.id }))].sort(() => Math.random() - 0.5);
  return all.map((item, index) => ({
    slotId: `2-t2-${index}-${Math.random().toString(16).slice(2)}`,
    classId: item.classId,
    engraving: null,
    bought: false,
  }));
}

function directEngravedChance() {
  if (state.round >= 16) return 0.36;
  if (state.round >= 11) return 0.25;
  return 0.14;
}

function rollClassId() {
  const weighted = [];
  for (const klass of classCatalog) {
    let weight = 5;
    if (state.chosenEngravings.some((item) => item.classId === klass.id)) weight += 4;
    for (let i = 0; i < weight; i += 1) weighted.push(klass.id);
  }
  return weighted[Math.floor(Math.random() * weighted.length)];
}

function randomEngraving(classId) {
  const klass = getClass(classId);
  return klass.engravings[Math.floor(Math.random() * klass.engravings.length)];
}

function buyShopUnit(slotId) {
  const slot = state.shop.find((item) => item.slotId === slotId);
  if (!slot || slot.bought) return;
  if (state.phase === "combat") return;
  if (state.round === 1 && state.units.length >= 1) {
    toast("튜토리얼 1라운드는 1명만 선택할 수 있어. 전투 시작을 눌러봐.");
    return;
  }
  if (state.round === 2 && state.units.length >= 2) {
    toast("2라운드는 1명만 추가로 구매할 수 있어. 전투 시작을 눌러봐.");
    return;
  }
  const cost = unitCost(slot);
  const klass = getClass(slot.classId);
  if (state.gold < cost) {
    toast(`${klass.name} 구매에는 ${cost}골드가 필요합니다.`);
    return;
  }
  const cell = firstFreeCell();
  if (!cell) {
    toast("아군 진영이 가득 찼습니다. 같은 직업 3명을 합쳐 공간을 만들어야 합니다.");
    return;
  }
  state.gold -= cost;
  slot.bought = true;
  addUnit(slot.classId, cell, slot.engraving);
  if (state.shopSpotlight && slot.classId === state.shopSpotlight) hideShopSpotlight();
  toast(slot.engraving ? `${klass.name}(${slot.engraving}) 배치 완료.` : `${klass.name} 배치 완료.`);
  render();
}

function unitCost(slot) {
  return slot.engraving ? 20 : 10;
}

function addUnit(classId, cell, engraving = null) {
  const klass = getClass(classId);
  const stats = unitStats({ classId, engraving });
  const unit = {
    instanceId: nextUnitInstanceId,
    classId,
    engraving,
    col: cell[0],
    row: cell[1],
    cooldown: 0,
    hp: stats.maxHp,
    maxHp: stats.maxHp,
  };
  nextUnitInstanceId += 1;
  syncUnitPosition(unit);
  state.units.push(unit);
}

function syncUnitPosition(unit) {
  unit.homeX = (unit.col + 0.5) * board.cell;
  unit.homeY = (unit.row + 0.52) * board.cell;
  unit.x ??= unit.homeX;
  unit.y ??= unit.homeY;
}

function syncEnemyPosition(enemyUnit) {
  enemyUnit.homeX = (enemyUnit.col + 0.5) * board.cell;
  enemyUnit.homeY = (enemyUnit.row + 0.48) * board.cell;
  enemyUnit.x ??= enemyUnit.homeX;
  enemyUnit.y ??= enemyUnit.homeY;
}

function firstFreeCell() {
  const occupied = new Set(state.units.map((unit) => `${unit.col},${unit.row}`));
  return playerCells.find(([col, row]) => !occupied.has(`${col},${row}`));
}

function rerollShop() {
  if (state.gold < 8) {
    toast("리롤에는 8골드가 필요합니다.");
    return;
  }
  state.gold -= 8;
  generateShop();
  toast("이번 라운드의 직업 캐릭터 10명을 다시 불러왔습니다.");
  render();
}

function startRound() {
  if (state.phase === "combat") return;
  if (state.shopSpotlight) {
    toast("강조된 직업을 먼저 구매해봐.");
    return;
  }
  if (state.units.length === 0) {
    toast("전투를 시작하려면 최소 1명의 직업 캐릭터가 필요합니다.");
    return;
  }
  state.phase = "combat";
  state.combatElapsed = 0;
  state.paused = false;
  document.querySelector(".game-layout").classList.add("combat-active");
  reviveAndResetUnits();
  applyRoundStartClassSkills();
  spawnEncounter();
  toast(`${state.round}라운드 전투 시작. 몬스터 무리가 한꺼번에 소환되었습니다.`);
  render();
}

function spawnEncounter() {
  state.enemies = [];
  const lineup = expandEncounterPlan(getEncounterPlan(state.round));
  for (let i = 0; i < lineup.length; i += 1) {
    const item = lineup[i];
    const template = getEnemyTemplate(item.id);
    const boss = item.boss;
    const hp = template.hp + item.hpScale;
    const damage = template.damage + item.damageScale;
    const [col, row] = enemyCells[i];
    const enemyUnit = {
      id: nextEnemyId,
      template,
      col,
      row,
      hp,
      maxHp: hp,
      damage,
      range: boss ? 112 : 92,
      cooldown: 0.9,
      attackTimer: 0.3 + i * 0.04,
      moveSpeed: boss ? 52 : 68,
      boss,
      slowTimer: 0,
    };
    nextEnemyId += 1;
    syncEnemyPosition(enemyUnit);
    state.enemies.push(enemyUnit);
  }
}

function getEncounterPlan(round) {
  if (round === 1) {
    return [{ id: "tutorial_beast", count: 1, hpScale: 80, damageScale: 0, boss: false }];
  }
  if (round === 2) {
    return [
      { id: "madness", count: 2, hpScale: 20, damageScale: 5, boss: false },
      { id: "beast",   count: 1, hpScale: 15, damageScale: 4, boss: false },
    ];
  }

  const count = Math.min(4 + Math.floor(round * 1.15), enemyCells.length);
  const groups = new Map();
  for (let i = 0; i < count; i += 1) {
    const template = enemyTemplates[(round + i) % enemyTemplates.length];
    const boss = round % 5 === 0 && i === count - 1;
    const key = `${template.id}:${boss ? "boss" : "normal"}`;
    const current = groups.get(key) || {
      id: template.id,
      count: 0,
      hpScale: 1 + Math.floor(round / 3) + (boss ? 4 : 0),
      damageScale: 1 + Math.floor(round / 4) + (boss ? 2 : 0),
      boss,
    };
    current.count += 1;
    groups.set(key, current);
  }
  return Array.from(groups.values());
}

function expandEncounterPlan(plan) {
  const lineup = [];
  for (const group of plan) {
    for (let i = 0; i < group.count; i += 1) {
      lineup.push(group);
    }
  }
  return lineup.slice(0, enemyCells.length);
}

function getEnemyTemplate(id) {
  return enemyTemplates.find((template) => template.id === id);
}

function finishRound() {
  hideCombatMonsterInfo();
  const justFinishedTutorial = state.round === 1;
  const reward = 20 + state.round * 6;
  state.gold += reward;
  state.round += 1;
  state.phase = "prep";
  document.querySelector(".game-layout").classList.remove("combat-active");
  state.enemies = [];
  state.projectiles = [];
  state.markedEnemyId = null;
  state.markTimer = 0;
  state.scouterMarkCooldown = 0;
  reviveAndResetUnits();
  generateShop();
  toast(`라운드 승리. 보상 ${reward}골드 획득. 새 직업 캐릭터 10명이 등장했습니다.`);
  render();
  if (justFinishedTutorial) showTutorial1Result(true);
}

function loseRound() {
  hideCombatMonsterInfo();
  const isTutorial = state.round === 1;
  const damage = Math.min(8, 2 + Math.floor(state.round / 3));
  state.life -= damage;
  state.phase = "prep";
  document.querySelector(".game-layout").classList.remove("combat-active");
  state.enemies = [];
  state.projectiles = [];
  state.markedEnemyId = null;
  state.markTimer = 0;
  state.scouterMarkCooldown = 0;
  reviveAndResetUnits();
  generateShop();
  if (state.life <= 0) {
    resetGame();
    return;
  }
  toast(`라운드 패배. 생명 ${damage} 감소. 진영을 보강하고 다시 도전하세요.`);
  render();
  if (isTutorial) showTutorial1FailSpotlight();
}

function reviveAndResetUnits() {
  for (const unit of state.units) {
    const stats = unitStats(unit);
    unit.maxHp = stats.maxHp;
    unit.hp = unit.maxHp;
    unit.cooldown = 0;
    unit.hitCount = 0;
    unit.skillDamageBonus = 0;
    unit.x = unit.homeX;
    unit.y = unit.homeY;
  }
  state.arcanaBuff = null;
}

function applyRoundStartClassSkills() {
  applyArcanaFateCard();
}

function applyArcanaFateCard() {
  const arcana = state.units.find((unit) => unit.classId === "arcana" && unit.hp > 0);
  if (!arcana) return;
  const ally = state.units
    .filter((unit) => unit !== arcana && unit.hp > 0)
    .sort((a, b) => unitStats(b).damage - unitStats(a).damage)[0];
  arcana.skillDamageBonus += 2;
  if (ally) ally.skillDamageBonus += 2;
  state.arcanaBuff = {
    arcanaId: arcana.instanceId,
    allyId: ally ? ally.instanceId : null,
  };
  toast(ally ? "아르카나가 운명의 카드로 본인과 아군 1명의 피해를 +2 올렸습니다." : "아르카나가 운명의 카드로 본인 피해를 +2 올렸습니다.");
}

function fuseClass(classId) {
  const baseUnits = state.units.filter((unit) => unit.classId === classId && !unit.engraving);
  if (baseUnits.length < 3) {
    toast("직업각인을 선택하려면 각인 없는 같은 직업 3명이 필요합니다.");
    return;
  }
  const klass = getClass(classId);
  state.pendingFusion = {
    classId,
    keepCell: [baseUnits[0].col, baseUnits[0].row],
    removeIds: baseUnits.slice(0, 3).map((unit) => unit.instanceId),
  };
  openEngravingModal(klass);
}

function openEngravingModal(klass) {
  choiceTitle.textContent = `${klass.name} 직업각인 선택`;
  choiceCards.innerHTML = "";
  if (state.round === 1) {
    const warning = document.createElement("div");
    warning.className = "fusion-warning";
    warning.textContent = "튜토리얼 팁: 3명을 합치면 필드 머릿수가 줄어 당장 약해질 수 있습니다. 1라운드 클리어가 먼저라면 합성을 미루는 선택도 좋습니다.";
    choiceCards.appendChild(warning);
  }
  for (const engraving of klass.engravings) {
    const attack = engravingAttack(klass, engraving);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    button.style.setProperty("--choice-color", attackMeta[attack].color);
    const artworkSrc = `images/artwork/${klass.id}_${engraving.replace(/\s+/g, "_")}.png`;
    button.innerHTML = `
      <div class="choice-artwork-wrap">
        <img class="choice-artwork" src="${artworkSrc}" alt="${engraving}" onerror="this.classList.add('img-hidden')">
        <div class="choice-artwork-fallback"></div>
      </div>
      <div class="choice-card-body">
        <span class="tag">${klass.name}</span>
        <strong>${engraving}</strong>
        <p>${engravingDescription(klass, engraving)}</p>
        <span class="tag">${attackMeta[attack].name} 공격 강화</span>
      </div>
    `;
    button.addEventListener("click", () => chooseEngraving(engraving));
    choiceCards.appendChild(button);
  }
  choiceOverlay.classList.remove("hidden");
}

function chooseEngraving(engraving) {
  if (!state.pendingFusion) return;
  const pending = state.pendingFusion;
  state.units = state.units.filter((unit) => !pending.removeIds.includes(unit.instanceId));
  addUnit(pending.classId, pending.keepCell, engraving);
  if (!state.chosenEngravings.some((item) => item.classId === pending.classId && item.engraving === engraving)) {
    state.chosenEngravings.push({ classId: pending.classId, engraving });
  }
  state.pendingFusion = null;
  choiceOverlay.classList.add("hidden");
  toast(`${getClass(pending.classId).name}이 ${engraving} 각인을 선택했습니다.`);
  render();
}

function engravingDescription(klass, engraving) {
  if (engraving.includes("축복") || engraving.includes("구원") || engraving.includes("만개") || engraving.includes("해방자")) {
    return "지원형 직업각인입니다. 공격 속도와 사거리를 안정적으로 보정합니다.";
  }
  if (engraving.includes("포격") || engraving.includes("중력") || engraving.includes("점화") || engraving.includes("버스트")) {
    return "폭발형 직업각인입니다. 공격 간격은 길지만 한 방 피해와 범위 피해가 커집니다.";
  }
  if (engraving.includes("광기") || engraving.includes("갈증") || engraving.includes("환류") || engraving.includes("포식자")) {
    return "속도형 직업각인입니다. 빠른 공격으로 근접 난전을 압박합니다.";
  }
  return `${klass.archetype} 계열의 핵심 직업각인입니다. ${attackMeta[klass.attack].name} 피해를 강화합니다.`;
}

function engravingAttack(klass, engraving) {
  if (engraving.includes("축복") || engraving.includes("구원") || engraving.includes("만개") || engraving.includes("해방자")) return "holy";
  if (engraving.includes("점화") || engraving.includes("화력") || engraving.includes("포격")) return "fire";
  if (engraving.includes("충동") || engraving.includes("만월") || engraving.includes("그믐") || engraving.includes("달의")) return "dark";
  if (engraving.includes("이슬비") || engraving.includes("질풍") || engraving.includes("세맥") || engraving.includes("오의")) return "magic";
  if (engraving.includes("야성") || engraving.includes("환수")) return "illusion";
  return klass.attack;
}

function unitStats(fieldUnit) {
  const klass = getClass(fieldUnit.classId);
  const attack = effectiveAttack(fieldUnit);
  let damage = klass.damage;
  let range = klass.range;
  let cooldown = klass.cooldown;
  let maxHp = klass.hp;
  let splash = 0;
  let slow = 0;
  let weaknessBonus = 0;
  if (fieldUnit.engraving) {
    damage += 5;
    maxHp += 120;
    weaknessBonus = 1;
    if (fieldUnit.engraving.includes("축복") || fieldUnit.engraving.includes("구원") || fieldUnit.engraving.includes("만개") || fieldUnit.engraving.includes("해방자")) {
      range += 18;
      cooldown *= 0.86;
      maxHp += 30;
    }
    if (fieldUnit.engraving.includes("포격") || fieldUnit.engraving.includes("중력") || fieldUnit.engraving.includes("점화") || fieldUnit.engraving.includes("버스트")) {
      damage += 3;
      cooldown *= 1.16;
      splash = 46;
    }
    if (fieldUnit.engraving.includes("광기") || fieldUnit.engraving.includes("갈증") || fieldUnit.engraving.includes("환류") || fieldUnit.engraving.includes("포식자")) {
      cooldown *= 0.74;
    }
    if (attack === "illusion") slow = 1.15;
  }
  return { attack, damage, range, cooldown, maxHp, splash, slow, weaknessBonus };
}

function effectiveAttack(fieldUnit) {
  const klass = getClass(fieldUnit.classId);
  return fieldUnit.engraving ? engravingAttack(klass, fieldUnit.engraving) : klass.attack;
}

function toggleSpeed() {
  if (state.round === 1 && state.phase === "combat" && !state.speedTipShown) return;
  state.speed = state.speed === 1 ? 2 : 1;
  speedBtn.textContent = `${state.speed}x`;
  if (state.paused && state.speedTipShown && state.speed === 2) {
    hideSpeedSpotlight();
    state.paused = false;
  }
}

function showTutorial1FailSpotlight() {
  state.units = [];
  state.gold = 10;
  state.shopSpotlight = null;
  render();

  const dim = document.createElement("div");
  dim.id = "shopSpotlightDim";
  dim.className = "speed-dim";
  document.body.appendChild(dim);

  encounterPreviewEl.classList.add("panel-highlight");

  const encArrow = document.createElement("div");
  encArrow.id = "encSpotlightArrow";
  encArrow.className = "speed-arrow speed-arrow--info";
  encArrow.innerHTML =
    '<span class="speed-arrow-icon">▲</span>' +
    '<span class="speed-arrow-label">날쌘 야수! 이걸 봤어야 해</span>' +
    '<span class="speed-arrow-desc">우클릭 → 상세보기 · 카드 닫으면 다음</span>';
  document.body.appendChild(encArrow);
  positionEncArrow();
  window.addEventListener("resize", positionEncArrow);

  state.onDetailClose = _failSpotlightAdvance;
}

function _failSpotlightAdvance() {
  if (!document.getElementById("encSpotlightArrow")) return;

  encounterPreviewEl.classList.remove("panel-highlight");
  const encArrow = document.getElementById("encSpotlightArrow");
  if (encArrow) encArrow.remove();
  window.removeEventListener("resize", positionEncArrow);

  state.shopSpotlight = "wildsoul";
  render();

  const dim = document.getElementById("shopSpotlightDim");
  if (dim) dim.addEventListener("click", hideShopSpotlight, { once: true });

  const shopArrow = document.createElement("div");
  shopArrow.id = "shopSpotlightArrow";
  shopArrow.className = "speed-arrow";
  shopArrow.innerHTML =
    '<span class="speed-arrow-icon">▲</span>' +
    '<span class="speed-arrow-label">이게 정답!</span>' +
    '<span class="speed-arrow-desc">우클릭 → 상세보기 · 왼클릭 → 구매</span>';
  document.body.appendChild(shopArrow);
  positionShopArrow();
  window.addEventListener("resize", positionShopArrow);
}

function showShopSpotlight(classId) {
  state.shopSpotlight = classId;
  render();

  const dim = document.createElement("div");
  dim.id = "shopSpotlightDim";
  dim.className = "speed-dim";
  document.body.appendChild(dim);

  document.querySelector(".shop-panel").classList.add("panel-elevated");

  const arrow = document.createElement("div");
  arrow.id = "shopSpotlightArrow";
  arrow.className = "speed-arrow";
  arrow.innerHTML =
    '<span class="speed-arrow-icon">▲</span>' +
    '<span class="speed-arrow-label">환수사를 골라봐!</span>' +
    '<span class="speed-arrow-desc">환각 공격 — 야수형 약점</span>';
  document.body.appendChild(arrow);

  positionShopArrow();
  window.addEventListener("resize", positionShopArrow);
}

function hideShopSpotlight() {
  state.shopSpotlight = null;
  const dim = document.getElementById("shopSpotlightDim");
  if (dim) dim.remove();
  const shopArrow = document.getElementById("shopSpotlightArrow");
  if (shopArrow) shopArrow.remove();
  const encArrow = document.getElementById("encSpotlightArrow");
  if (encArrow) encArrow.remove();
  encounterPreviewEl.classList.remove("panel-highlight");
  document.querySelector(".shop-panel").classList.remove("panel-elevated");
  document.querySelector(".roster-panel").classList.remove("panel-elevated");
  window.removeEventListener("resize", positionShopArrow);
  window.removeEventListener("resize", positionEncArrow);
}

function positionEncArrow() {
  const arrow = document.getElementById("encSpotlightArrow");
  if (!arrow) return;
  const rect = encounterPreviewEl.getBoundingClientRect();
  arrow.style.left = `${rect.left + rect.width / 2}px`;
  arrow.style.top = `${rect.bottom + 6}px`;
}


function positionShopArrow() {
  const arrow = document.getElementById("shopSpotlightArrow");
  const btn = document.querySelector(`#shop [data-class-id="${state.shopSpotlight}"]`);
  if (!arrow || !btn) return;
  const rect = btn.getBoundingClientRect();
  arrow.style.left = `${rect.left + rect.width / 2}px`;
  arrow.style.top = `${rect.bottom + 6}px`;
}

function showSpeedSpotlight() {
  const dim = document.createElement("div");
  dim.id = "speedDim";
  dim.className = "speed-dim";
  document.body.appendChild(dim);

  const centerMsg = document.createElement("div");
  centerMsg.id = "speedCenterMsg";
  centerMsg.className = "speed-center-msg";
  centerMsg.innerHTML = '<p class="speed-center-main">게임 진행이 느리지?</p><p class="speed-center-hint">클릭해서 다음</p>';
  document.body.appendChild(centerMsg);

  speedBtn.classList.add("btn-spotlight");

  const arrow = document.createElement("div");
  arrow.id = "speedArrow";
  arrow.className = "speed-arrow";
  arrow.innerHTML = '<span class="speed-arrow-icon">▲</span><span class="speed-arrow-label">2x로 바꿔봐!</span>';
  document.body.appendChild(arrow);

  positionSpeedArrow();
  window.addEventListener("resize", positionSpeedArrow);
}

function hideSpeedSpotlight() {
  const dim = document.getElementById("speedDim");
  if (dim) dim.remove();
  const centerMsg = document.getElementById("speedCenterMsg");
  if (centerMsg) centerMsg.remove();
  speedBtn.classList.remove("btn-spotlight");
  const arrow = document.getElementById("speedArrow");
  if (arrow) arrow.remove();
  window.removeEventListener("resize", positionSpeedArrow);
}

function positionSpeedArrow() {
  const arrow = document.getElementById("speedArrow");
  if (!arrow) return;
  const rect = speedBtn.getBoundingClientRect();
  arrow.style.left = `${rect.left + rect.width / 2}px`;
  arrow.style.top = `${rect.bottom + 6}px`;
}

function loop(now) {
  const rawDt = Math.min((now - lastTime) / 1000, 0.05);
  const dt = rawDt * state.speed;
  lastTime = now;
  if (state.phase === "combat" && !state.paused) {
    state.combatElapsed += rawDt;
  }
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

function update(dt) {
  if (state.phase !== "combat" || state.pendingFusion || state.paused) return;

  if (state.round === 1 && !state.speedTipShown && state.speed === 1 && state.combatElapsed >= 8) {
    state.speedTipShown = true;
    state.paused = true;
    showSpeedSpotlight();
    return;
  }

  updateRoundTimers(dt);
  updateFighters(dt);
  updateProjectiles(dt);
  removeDeadEnemies();
  if (state.enemies.length === 0) finishRound();
  else if (!state.units.some((unit) => unit.hp > 0)) loseRound();
}


function updateRoundTimers(dt) {
  if (state.markTimer > 0) {
    state.markTimer -= dt;
    if (state.markTimer <= 0) state.markedEnemyId = null;
  }
  if (state.scouterMarkCooldown > 0) {
    state.scouterMarkCooldown -= dt;
  }
}

function updateFighters(dt) {
  const synergy = computeTeamSynergy();
  const suppBuff = computeSupportBuff();
  for (const unit of state.units) {
    if (unit.hp <= 0) continue;
    const stats = unitStats(unit);
    applyTeamSynergy(stats, synergy);
    applyPersonalSkillBonus(stats, unit);
    if (suppBuff.buffedIds.has(unit.instanceId)) {
      stats.damage = Math.round(stats.damage * (1 + suppBuff.mult));
    }
    if (unit.classId === "scouter") applyScouterMark(unit);
    updateActor(unit, stats, state.enemies, dt, "enemy");
  }
  for (const monster of state.enemies) {
    if (monster.hp <= 0) continue;
    if (monster.slowTimer > 0) monster.slowTimer -= dt;
    const stats = {
      attack: monster.template.attack,
      damage: monster.damage,
      range: monster.range,
      cooldown: monster.cooldown,
      splash: monster.boss ? 36 : 0,
      slow: 0,
      weaknessBonus: 0,
      critStep: 0,
      armorBreak: 0,
      moveSpeed: monster.moveSpeed * (monster.slowTimer > 0 ? 0.55 : 1),
    };
    updateActor(monster, stats, state.units.filter((unit) => unit.hp > 0), dt, "player");
  }
}

function applyScouterMark(unit) {
  if (state.markTimer > 0 || state.scouterMarkCooldown > 0) return;
  const target = nearestTarget(unit, state.enemies);
  if (!target) return;
  state.markedEnemyId = target.id;
  state.markTimer = 2;
  state.scouterMarkCooldown = 7;
  toast("스카우터가 목표 포착을 사용했습니다. 2초간 한 몬스터를 집중 공격합니다.");
}

function computeTeamSynergy() {
  const units = state.units.filter((unit) => unit.hp > 0 || state.phase === "prep");
  const classSet = new Set(units.map((unit) => unit.classId));
  const archetypeSet = new Set(units.map((unit) => getClass(unit.classId).archetype));
  const attackSet = new Set(units.map((unit) => effectiveAttack(unit)));
  return {
    unitCount: units.length,
    uniqueClassCount: classSet.size,
    duplicateCount: Math.max(0, units.length - classSet.size),
    attackBonus: Math.max(0, classSet.size - 1),
    critStep: archetypeSet.size >= 2 ? 4 : 0,
    armorBreak: attackSet.size >= 2 ? 1 : 0,
  };
}

function applyTeamSynergy(stats, synergy) {
  stats.damage += synergy.attackBonus;
  stats.critStep = synergy.critStep;
  stats.armorBreak = synergy.armorBreak;
}

function applyPersonalSkillBonus(stats, unit) {
  stats.damage += unit.skillDamageBonus || 0;
}

function isEffectiveDealer(unit) {
  if (!supportClassIds.has(unit.classId)) return true;
  return Boolean(unit.engraving && supportDpsEngravings.has(unit.engraving));
}

function computeSupportBuff() {
  const supports = state.units.filter(u =>
    u.hp > 0 && supportClassIds.has(u.classId) && !isEffectiveDealer(u)
  );
  if (supports.length === 0) return { buffedIds: new Set(), mult: 0 };
  const dealers = state.units
    .filter(u => u.hp > 0 && isEffectiveDealer(u))
    .sort((a, b) => a.instanceId - b.instanceId)
    .slice(0, 3);
  return {
    buffedIds: new Set(dealers.map(u => u.instanceId)),
    mult: supports.length * 0.4,
  };
}

function updateActor(actor, stats, targets, dt, targetTeam) {
  const target = chooseTarget(actor, targets, targetTeam);
  if (!target) return;
  const distance = Math.hypot(target.x - actor.x, target.y - actor.y);
  const moveSpeed = stats.moveSpeed || 74;
  if (distance > stats.range) {
    actor.x += ((target.x - actor.x) / distance) * moveSpeed * dt;
    actor.y += ((target.y - actor.y) / distance) * moveSpeed * dt;
    return;
  }
  actor.attackTimer = (actor.attackTimer || 0) - dt;
  if (actor.attackTimer > 0) return;
  state.projectiles.push({
    x: actor.x,
    y: actor.y - board.cell * 0.12,
    targetTeam,
    targetId: target.instanceId || target.id,
    attack: stats.attack,
    color: attackMeta[stats.attack].color,
      damage: stats.damage,
      splash: stats.splash,
      slow: stats.slow,
      weaknessBonus: stats.weaknessBonus,
      critStep: stats.critStep || 0,
      armorBreak: stats.armorBreak || 0,
      sourceId: actor.instanceId || actor.id,
      speed: 620,
    });
  actor.attackTimer = stats.cooldown;
}

function chooseTarget(actor, targets, targetTeam) {
  if (targetTeam === "enemy" && state.markedEnemyId && state.markTimer > 0) {
    const marked = targets.find((target) => target.id === state.markedEnemyId && target.hp > 0);
    if (marked) return marked;
  }
  return nearestTarget(actor, targets);
}

function nearestTarget(actor, targets) {
  let best = null;
  let bestDistance = Infinity;
  for (const target of targets) {
    if (target.hp <= 0) continue;
    const distance = Math.hypot(target.x - actor.x, target.y - actor.y);
    if (distance < bestDistance) {
      best = target;
      bestDistance = distance;
    }
  }
  return best;
}

function updateProjectiles(dt) {
  for (let i = state.projectiles.length - 1; i >= 0; i -= 1) {
    const projectile = state.projectiles[i];
    const target = findProjectileTarget(projectile);
    if (!target || target.hp <= 0) {
      state.projectiles.splice(i, 1);
      continue;
    }
    const dx = target.x - projectile.x;
    const dy = target.y - projectile.y;
    const distance = Math.hypot(dx, dy);
    const step = projectile.speed * dt;
    if (distance <= step) {
      hitTarget(target, projectile);
      state.projectiles.splice(i, 1);
    } else {
      projectile.x += (dx / distance) * step;
      projectile.y += (dy / distance) * step;
    }
  }
}

function findProjectileTarget(projectile) {
  if (projectile.targetTeam === "enemy") {
    return state.enemies.find((enemyUnit) => enemyUnit.id === projectile.targetId);
  }
  return state.units.find((unit) => unit.instanceId === projectile.targetId);
}

function hitTarget(target, projectile) {
  const mult = projectile.targetTeam === "enemy" ? damageMultiplier(target, projectile) : 1;
  const flat = projectile.targetTeam === "enemy" ? (projectile.armorBreak || 0) : 0;
  const critBonus = projectile.targetTeam === "enemy" ? consumeCritBonus(projectile) : 0;
  target.hp -= Math.max(1, Math.round(projectile.damage * mult) + flat + critBonus);
  if (projectile.targetTeam === "enemy" && projectile.slow) {
    target.slowTimer = Math.max(target.slowTimer, projectile.slow);
  }
  if (projectile.splash) {
    const group = projectile.targetTeam === "enemy" ? state.enemies : state.units;
    for (const other of group) {
      if (other === target || other.hp <= 0) continue;
      if (Math.hypot(other.x - target.x, other.y - target.y) <= projectile.splash) {
        const splashMult = projectile.targetTeam === "enemy" ? damageMultiplier(other, projectile) : 1;
        other.hp -= Math.max(1, Math.floor((Math.round(projectile.damage * splashMult) + flat) / 2));
      }
    }
  }
}

function damageMultiplier(enemyUnit, projectile) {
  if (enemyUnit.template.weaknesses.includes(projectile.attack))
    return 1.3 + (projectile.weaknessBonus || 0) * 0.1;
  if (enemyUnit.template.resists.includes(projectile.attack)) return 0.7;
  return 1.0;
}

function hasTutorialWildsoul() {
  if (state.round !== 1) return true;
  const activeClassIds = new Set(
    state.units.filter((unit) => state.phase === "prep" || unit.hp > 0).map((unit) => unit.classId),
  );
  return activeClassIds.has("wildsoul");
}

function tutorialMissingText() {
  return hasTutorialWildsoul() ? "조건 충족" : "부족: 환수사";
}

function consumeCritBonus(projectile) {
  if (!projectile.critStep) return 0;
  const source = state.units.find((unit) => unit.instanceId === projectile.sourceId);
  if (!source) return 0;
  source.hitCount = (source.hitCount || 0) + 1;
  return source.hitCount % projectile.critStep === 0 ? 3 : 0;
}

function removeDeadEnemies() {
  for (let i = state.enemies.length - 1; i >= 0; i -= 1) {
    if (state.enemies[i].hp > 0) continue;
    const enemyUnit = state.enemies[i];
    state.enemies.splice(i, 1);
    state.kills += 1;
    state.gold += enemyUnit.boss ? 35 : 7;
    renderStats();
  }
}

function resetGame() {
  state.round = 1;
  state.gold = 10;
  state.life = 20;
  state.kills = 0;
  state.phase = "prep";
  state.shop = [];
  state.units = [];
  state.enemies = [];
  state.projectiles = [];
  state.chosenEngravings = [];
  state.markedEnemyId = null;
  state.markTimer = 0;
  state.scouterMarkCooldown = 0;
  state.pendingFusion = null;
  state.combatElapsed = 0;
  state.speedTipShown = false;
  state.paused = false;
  state.shopSpotlight = null;
  hideShopSpotlight();
  generateShop();
  toast("생명이 모두 소진되어 1라운드로 돌아갑니다.");
  render();
}

function draw() {
  ctx.clearRect(0, 0, board.width, board.height);
  drawBoard();
  drawSlots();
  if (state.phase === "prep") drawEnemyPreview();
  drawUnits();
  drawEnemies();
  drawProjectiles();
}

function drawEnemyPreview() {
  const lineup = expandEncounterPlan(getEncounterPlan(state.round));
  for (let i = 0; i < Math.min(lineup.length, enemyCells.length); i++) {
    const group = lineup[i];
    const template = getEnemyTemplate(group.id);
    const [col, row] = enemyCells[i];
    const x = (col + 0.5) * board.cell;
    const y = (row + 0.48) * board.cell;
    const scale = board.cell / 80;
    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = template.color;
    ctx.strokeStyle = "#201313";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -8, group.boss ? 25 : 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#111";
    ctx.font = "800 12px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(group.boss ? "B" : template.mark, 0, -7);
    ctx.restore();
  }
}

function drawBoard() {
  ctx.fillStyle = "#151b20";
  ctx.fillRect(0, 0, board.width, board.height);
  for (let col = 0; col < board.cols; col += 1) {
    for (let row = 0; row < board.rows; row += 1) {
      const x = col * board.cell;
      const y = row * board.cell;
      ctx.fillStyle = row < 3 ? "#211f2b" : row > 3 ? "#1a2524" : "#1b232a";
      if ((col + row) % 2 === 0) ctx.fillStyle = row < 3 ? "#242333" : row > 3 ? "#1d2a29" : "#1d2630";
      ctx.fillRect(x, y, board.cell, board.cell);
      ctx.strokeStyle = "rgba(255,255,255,0.052)";
      ctx.strokeRect(x, y, board.cell, board.cell);
    }
  }
  ctx.fillStyle = "rgba(232,184,79,0.16)";
  ctx.fillRect(0, board.cell * 3, board.width, 2);
  ctx.fillStyle = "rgba(244,241,233,0.7)";
  ctx.font = `800 ${Math.max(11, board.cell * 0.14)}px Segoe UI, sans-serif`;
  ctx.fillText("MONSTER SIDE", board.cell * 0.7, board.cell * 0.45);
  ctx.fillText("PLAYER SIDE", board.cell * 0.7, board.cell * 6.65);
}

function drawSlots() {
  const occupied = new Set(state.units.map((unit) => `${unit.col},${unit.row}`));
  for (const [col, row] of playerCells) {
    if (occupied.has(`${col},${row}`)) continue;
    const x = (col + 0.5) * board.cell;
    const y = (row + 0.54) * board.cell;
    const size = board.cell * 0.5;
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
    ctx.strokeRect(x - size / 2, y - size / 2, size, size);
  }
}

function drawUnits() {
  for (const unit of state.units) {
    if (unit.hp <= 0) continue;
    const klass = getClass(unit.classId);
    const stats = unitStats(unit);
    drawStandingCharacter(unit.x, unit.y, klass.mark, attackMeta[stats.attack].color, Boolean(unit.engraving), unit.hp / unit.maxHp, supportClassIds.has(unit.classId));
  }
}

function drawEnemies() {
  for (const enemyUnit of state.enemies) {
    drawMonster(enemyUnit);
  }
}

function drawStandingCharacter(x, y, mark, color, engraved, hpRatio, isSupport) {
  const scale = board.cell / 80;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(0,0,0,0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 24, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = engraved ? "#f4f1e9" : "#10151a";
  ctx.lineWidth = 3;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-14, -8, 28, 34, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#f0c8a4";
  ctx.beginPath();
  ctx.arc(0, -22, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-11, 2);
  ctx.lineTo(-24, 16);
  ctx.moveTo(11, 2);
  ctx.lineTo(24, -8);
  ctx.moveTo(-6, 25);
  ctx.lineTo(-12, 38);
  ctx.moveTo(6, 25);
  ctx.lineTo(13, 38);
  ctx.stroke();

  ctx.strokeStyle = "#f4f1e9";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(23, -10);
  ctx.lineTo(35, -24);
  ctx.stroke();

  ctx.fillStyle = "#10151a";
  ctx.font = "800 12px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(mark, 0, 8);
  if (engraved) {
    ctx.fillStyle = "#e8b84f";
    ctx.font = "800 10px Segoe UI, sans-serif";
    ctx.fillText("각", 0, -40);
  }
  if (isSupport) {
    ctx.strokeStyle = "#e8d56b";
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.55;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 8, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  drawHpBar(-24, 45, 48, hpRatio);
  ctx.restore();
}

function drawMonster(enemyUnit) {
  const scale = board.cell / 80;
  ctx.save();
  ctx.translate(enemyUnit.x, enemyUnit.y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(0,0,0,0.32)";
  ctx.beginPath();
  ctx.ellipse(0, 23, enemyUnit.boss ? 28 : 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = enemyUnit.boss ? "#e36d61" : enemyUnit.template.color;
  ctx.strokeStyle = "#201313";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -8, enemyUnit.boss ? 25 : 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.font = "800 12px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(enemyUnit.boss ? "B" : enemyUnit.template.mark, 0, -7);
  if (state.markedEnemyId === enemyUnit.id && state.markTimer > 0) {
    ctx.strokeStyle = "#e8d56b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -8, enemyUnit.boss ? 32 : 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#e8d56b";
    ctx.font = "800 9px Segoe UI, sans-serif";
    ctx.fillText("LOCK", 0, -38);
  }
  drawHpBar(-26, 27, 52, enemyUnit.hp / enemyUnit.maxHp);
  ctx.restore();
}

function drawHpBar(x, y, width, ratio) {
  ctx.fillStyle = "#2b1111";
  ctx.fillRect(x, y, width, 5);
  ctx.fillStyle = ratio > 0.45 ? "#5dc69b" : "#e8b84f";
  ctx.fillRect(x, y, width * Math.max(ratio, 0), 5);
}

function drawProjectiles() {
  for (const projectile of state.projectiles) {
    ctx.fillStyle = projectile.color;
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function render() {
  renderStats();
  renderShopMeta();
  renderShop();
  renderRoster();
  renderEncounterPreview();
  renderSynergySummary();
  renderEngravings();
  logEl.textContent = state.message;
  startRoundBtn.disabled = state.phase === "combat";
  rerollBtn.disabled = state.gold < 8 || state.phase === "combat" || state.round === 1;
  phaseTextEl.textContent = state.phase === "combat" ? "전투 중" : "준비 단계";
}

function renderSynergySummary() {
  const synergy = computeTeamSynergy();
  synergySummaryEl.innerHTML = "";
  const row = document.createElement("div");
  row.className = "synergy-glyph-row";

  const items = [];
  if (state.round === 1) {
    const met = hasTutorialWildsoul();
    items.push({
      symbol: "★",
      label: "튜토리얼",
      active: met,
      tip: `날쌘 야수 1마리.\n환각에 약함(×1.3) · 물리·어둠·번개 저항(×0.7).\n환수사만 약점을 찌를 수 있어.\n현재: ${met ? "✔ 환수사 배치됨" : "✘ 환수사가 없어"}`,
    });
  }
  items.push({
    symbol: "⚔",
    label: "직업 다양성",
    active: synergy.uniqueClassCount > 1,
    tip: `서로 다른 직업 1종마다 팀 공격력 +1.\n현재 ${synergy.uniqueClassCount}종 → 공격력 +${synergy.attackBonus}.\n중복 직업 ${synergy.duplicateCount}명은 이 보너스를 늘리지 않아.`,
  });
  items.push({
    symbol: "⚡",
    label: "직업군 조합",
    active: synergy.critStep > 0,
    tip: synergy.critStep > 0
      ? "직업군 2종 이상 배치됨.\n4번째 공격마다 피해 +3 활성화."
      : "직업군이 2종 이상이면\n4번째 공격마다 피해 +3이 켜져.\n지금은 직업군이 한 종류뿐이야.",
  });
  items.push({
    symbol: "◈",
    label: "공격 타입 조합",
    active: synergy.armorBreak > 0,
    tip: synergy.armorBreak > 0
      ? "공격 타입 2종 이상 배치됨.\n모든 공격 피해 +1 활성화."
      : "공격 타입이 2종 이상이면\n모든 공격 피해 +1이 켜져.\n지금은 공격 타입이 한 종류뿐이야.",
  });

  for (const item of items) {
    const btn = document.createElement("button");
    btn.className = "synergy-glyph" + (item.active ? " sg-active" : "");
    btn.type = "button";

    const symbol = document.createElement("span");
    symbol.className = "sg-symbol";
    symbol.textContent = item.symbol;

    const tip = document.createElement("div");
    tip.className = "synergy-tip";
    const tipTitle = document.createElement("strong");
    tipTitle.className = "sg-tip-title";
    tipTitle.textContent = item.label;
    const tipBody = document.createElement("p");
    tipBody.className = "sg-tip-body";
    tipBody.textContent = item.tip;
    tip.appendChild(tipTitle);
    tip.appendChild(tipBody);

    btn.appendChild(symbol);
    btn.appendChild(tip);

    btn.addEventListener("mouseenter", () => {
      tip.classList.add("sg-visible");
    });
    btn.addEventListener("mouseleave", () => {
      if (!btn.classList.contains("sg-pinned")) {
        tip.classList.remove("sg-visible");
      }
    });
    btn.addEventListener("click", () => {
      const wasPinned = btn.classList.contains("sg-pinned");
      btn.classList.toggle("sg-pinned");
      if (wasPinned) {
        tip.classList.remove("sg-visible");
      } else {
        tip.classList.add("sg-visible");
      }
    });

    row.appendChild(btn);
  }

  synergySummaryEl.appendChild(row);
}

function renderEncounterPreview() {
  const titleEl = document.getElementById("encounterPreviewTitle");
  if (titleEl) titleEl.textContent = state.round === 1 ? "이번 상대" : "다음 몬스터";
  encounterPreviewEl.innerHTML = "";
  const plan = getEncounterPlan(state.round);
  for (const group of plan) {
    const template = getEnemyTemplate(group.id);
    const atkMeta = attackMeta[template.attack];
    const displayHp = template.hp + group.hpScale;
    const displayDmg = template.damage + group.damageScale;
    const article = document.createElement("div");
    article.className = "monster-preview";
    article.style.setProperty("--unit-color", template.color);
    article.innerHTML = `
      <span class="unit-icon">${group.boss ? "B" : template.mark}</span>
      <div>
        <strong>${template.name}${group.boss ? " 보스" : ""} ×${group.count}</strong>
        <div class="monster-stats">
          <span class="detail-num-item"><span class="detail-num-icon">⚔</span>
            <span class="type-badge atk-badge" style="--tc:${atkMeta.color}">${atkMeta.name}</span>
            <span class="mstat-num">${displayDmg}</span>
          </span>
          <span class="detail-num-item"><span class="detail-num-icon">♥</span><span class="mstat-num">${displayHp}</span></span>
          <span class="type-badge def-badge">상성</span>
        </div>
      </div>
    `;
    article.querySelector(".atk-badge").dataset.tooltip = `${atkMeta.name} 공격 타입`;
    article.querySelector(".def-badge").dataset.tooltip = buildDefenseTooltip(template);
    article.style.cursor = "pointer";
    article.addEventListener("click", () => showMonsterDetail(template, group));
    encounterPreviewEl.appendChild(article);
  }
}

function buildDefenseTooltip(template) {
  const allTypes = Object.keys(attackMeta);
  const tiers = [
    { label: "강한 약점 (×1.3)", types: template.weaknesses },
    { label: "보통", types: allTypes.filter(t => !template.weaknesses.includes(t) && !template.resists.includes(t)) },
    { label: "강한 저항 (×0.7)", types: template.resists },
  ];
  return tiers
    .filter(tier => tier.types.length > 0)
    .map(tier => `${tier.label}: ${tier.types.map(t => attackMeta[t].name).join(" · ")}`)
    .join("\n");
}

function formatTypes(types) {
  return types.map((type) => attackMeta[type].name).join(", ");
}

function showCharDetail(classId) {
  const klass = getClass(classId);
  const atkMeta = attackMeta[klass.attack];
  const hint = classHints[classId];
  const rangeTxt = klass.range < 100 ? "근거리" : klass.range < 140 ? "중거리" : "원거리";
  detailContent.innerHTML = `
    <div class="detail-header">
      <span class="detail-icon" style="--unit-color:${atkMeta.color}">${klass.mark}</span>
      <div>
        <h3 class="detail-name">${klass.name}</h3>
        <p class="detail-sub">${klass.archetype}</p>
      </div>
    </div>
    <div class="detail-stats monster-stats">
      <span class="stat-label">공격</span>
      <span class="stat-value"><span class="type-badge" style="--tc:${atkMeta.color}">${atkMeta.name}</span></span>
      <span class="stat-label">피해</span>
      <span class="stat-value">${klass.damage}</span>
      <span class="stat-label">HP</span>
      <span class="stat-value">${klass.hp}</span>
      <span class="stat-label">사거리</span>
      <span class="stat-value">${rangeTxt}</span>
      <span class="stat-label">공속</span>
      <span class="stat-value">${klass.cooldown}s</span>
    </div>
    <div class="detail-section">
      <p class="detail-section-title">직업각인</p>
      <div class="detail-engravings">
        ${klass.engravings.map(e => `<span class="engraving-tag">${e}</span>`).join("")}
      </div>
    </div>
    ${hint ? `<p class="detail-hint">${hint}</p>` : ""}
  `;
  detailOverlay.classList.remove("hidden");
}

function showMonsterDetail(template, group) {
  const atkMeta = attackMeta[template.attack];
  const displayHp = template.hp + group.hpScale;
  const displayDmg = template.damage + group.damageScale;
  const allTypes = Object.keys(attackMeta);
  const tiers = [
    { label: "강한 약점", bonus: "×1.3", cls: "tier-weak-strong", types: template.weaknesses },
    { label: "보통", bonus: "×1.0", cls: "tier-normal", types: allTypes.filter(t => !template.weaknesses.includes(t) && !template.resists.includes(t)) },
    { label: "강한 저항", bonus: "×0.7", cls: "tier-resist-strong", types: template.resists },
  ];
  const tierRows = tiers
    .filter(t => t.types.length > 0)
    .map(t => `
      <div class="tier-row">
        <span class="tier-label ${t.cls}">${t.label} <em class="tier-bonus">${t.bonus}</em></span>
        <span class="tier-types">${t.types.map(tp => attackMeta[tp].name).join(" · ")}</span>
      </div>`)
    .join("");
  detailContent.innerHTML = `
    <div class="detail-header">
      <span class="detail-icon" style="--unit-color:${template.color}">${template.mark}</span>
      <div>
        <h3 class="detail-name">${template.name}</h3>
        <p class="detail-sub">몬스터${group.boss ? " 보스" : ""} ×${group.count}</p>
      </div>
    </div>
    <div class="detail-nums">
      <span class="detail-num-item"><span class="detail-num-icon">⚔</span><span class="detail-num-val">${displayDmg}</span></span>
      <span class="detail-num-item"><span class="detail-num-icon">♥</span><span class="detail-num-val">${displayHp}</span></span>
      <span class="type-badge" style="--tc:${atkMeta.color}">${atkMeta.name}</span>
    </div>
    <div class="detail-section">
      <p class="detail-section-title">상성</p>
      <div class="detail-tiers">${tierRows}</div>
    </div>
  `;
  detailOverlay.classList.remove("hidden");
}

function closeDetailOverlay() {
  detailOverlay.classList.add("hidden");
  if (state.onDetailClose) {
    const cb = state.onDetailClose;
    state.onDetailClose = null;
    cb();
  }
}

function showCombatMonsterInfo(enemy) {
  const panel = document.getElementById("combatInfoPanel");
  if (!panel) return;
  const template = enemy.template;
  const atkMeta = attackMeta[template.attack];
  const tiers = [
    { label: "약점", bonus: "×1.3", cls: "tier-weak-strong", types: template.weaknesses },
    { label: "저항", bonus: "×0.7", cls: "tier-resist-strong", types: template.resists },
  ].filter(t => t.types.length > 0);
  panel.innerHTML = `
    <div class="cip-header">
      <span class="cip-icon" style="--unit-color:${template.color}">${template.mark}</span>
      <div>
        <p class="cip-name">${template.name}</p>
        <p class="cip-hp">HP ${enemy.hp} / ${enemy.maxHp}</p>
      </div>
    </div>
    <div class="cip-nums">
      <span class="detail-num-item"><span class="detail-num-icon">⚔</span><span class="detail-num-val">${enemy.damage}</span></span>
      <span class="type-badge" style="--tc:${atkMeta.color}">${atkMeta.name}</span>
    </div>
    <div class="cip-tiers">
      ${tiers.map(t => `<div class="cip-tier-row">
        <span class="tier-label ${t.cls}">${t.label} <em class="tier-bonus">${t.bonus}</em></span>
        <span class="tier-types">${t.types.map(tp => attackMeta[tp].name).join(" · ")}</span>
      </div>`).join("")}
    </div>
  `;
  panel.classList.remove("hidden");
}

function hideCombatMonsterInfo() {
  const panel = document.getElementById("combatInfoPanel");
  if (panel) panel.classList.add("hidden");
}

function encounterAdvice(template) {
  if (state.round === 1 && template.id === "tutorial_beast") {
    return "5명 중 딱 1명만 약점을 찌를 수 있어. 환각 공격이 약점(+4), 물리·어둠·번개는 저항(-4).";
  }
  return `추천 공격: ${formatTypes(template.weaknesses)}`;
}

function renderStats() {
  roundEl.textContent = state.round;
  goldEl.textContent = state.gold;
  lifeEl.textContent = state.life;
  killsEl.textContent = state.kills;
}

function renderShop() {
  shopEl.innerHTML = "";
  for (const slot of state.shop) {
    const klass = getClass(slot.classId);
    const attack = slot.engraving ? engravingAttack(klass, slot.engraving) : klass.attack;
    const meta = attackMeta[attack];
    const cost = unitCost(slot);
    const tutorial1Full = state.round === 1 && state.units.length >= 1 && !slot.bought;
    const tutorial2Full = state.round === 2 && state.units.length >= 2 && !slot.bought;
    const isUnavailable = slot.bought || state.gold < cost || state.phase === "combat" || tutorial1Full || tutorial2Full;

    const card = document.createElement("div");
    card.className = `unit-card${slot.bought ? " bought" : ""}${isUnavailable ? " unavailable" : ""}`;
    card.style.setProperty("--unit-color", meta.color);
    card.dataset.classId = slot.classId;
    if (state.shopSpotlight === slot.classId) card.classList.add("btn-spotlight");

    const main = document.createElement("div");
    main.className = "unit-card-main";
    main.innerHTML = `
      <div class="unit-portrait-wrap">
        <img class="unit-portrait" src="${klass.portrait}" alt="${klass.name}" onerror="this.classList.add('img-hidden')">
        <div class="unit-portrait-fallback">${klass.mark}</div>
      </div>
      <div class="unit-card-footer">
        <strong>${klass.name}</strong>
        <small>${supportClassIds.has(slot.classId) ? '<span class="role-badge role-support">서포터</span> ' : ""}${meta.name} 공격${slot.engraving ? ` · ${slot.engraving}` : ""}</small>
      </div>
    `;
    if (state.round === 1 && classHints[slot.classId]) main.dataset.tooltip = classHints[slot.classId];
    if (state.round === 2 && round2Hints[slot.classId]) main.dataset.tooltip = round2Hints[slot.classId];
    main.addEventListener("click", () => showCharDetail(slot.classId));

    const buyBtn = document.createElement("button");
    buyBtn.type = "button";
    buyBtn.className = "unit-buy-btn";
    buyBtn.disabled = isUnavailable;
    buyBtn.textContent = slot.bought ? "✓ 배치됨" : `구매 ${cost}G`;
    buyBtn.addEventListener("click", () => buyShopUnit(slot.slotId));

    card.appendChild(main);
    card.appendChild(buyBtn);
    shopEl.appendChild(card);
  }
}

function renderRoster() {
  rosterEl.innerHTML = "";
  if (state.units.length === 0) {
    rosterEl.innerHTML = '<div class="empty">아직 필드에 선 캐릭터가 없습니다.</div>';
    return;
  }
  const groups = Object.values(
    state.units.reduce((acc, unit) => {
      const key = `${unit.classId}:${unit.engraving || "base"}`;
      acc[key] ||= { classId: unit.classId, engraving: unit.engraving, count: 0 };
      acc[key].count += 1;
      return acc;
    }, {}),
  ).sort((a, b) => getClass(a.classId).name.localeCompare(getClass(b.classId).name) || String(a.engraving).localeCompare(String(b.engraving)));

  for (const group of groups) {
    const klass = getClass(group.classId);
    const attack = group.engraving ? engravingAttack(klass, group.engraving) : klass.attack;
    const meta = attackMeta[attack];
    const canFuse = !group.engraving && group.count >= 3 && state.phase !== "combat";
    const row = document.createElement("div");
    row.className = "roster-row";
    row.style.setProperty("--unit-color", meta.color);
    const isSupport = supportClassIds.has(group.classId);
    const isDpsEngraving = group.engraving && supportDpsEngravings.has(group.engraving);
    const roleBadge = isSupport
      ? `<span class="role-badge ${isDpsEngraving ? "role-dps" : "role-support"}">${isDpsEngraving ? "딜러특화" : "서포터"}</span>`
      : "";
    row.innerHTML = `
      <span class="unit-icon">${klass.mark}</span>
      <span>
        <strong>${klass.name} x${group.count} ${roleBadge}</strong>
        <small>${group.engraving ? `${group.engraving} · ` : "각인 없음 · "}${meta.name} 공격</small>
      </span>
    `;
    const action = document.createElement("button");
    action.type = "button";
    action.className = "mini-btn";
    action.disabled = !canFuse;
    action.textContent = canFuse ? "각인 선택" : "대기";
    action.addEventListener("click", () => fuseClass(group.classId));
    row.appendChild(action);
    row.style.cursor = "pointer";
    row.addEventListener("click", (e) => {
      if (e.target.closest(".mini-btn")) return;
      showCharDetail(group.classId);
    });
    rosterEl.appendChild(row);
  }
}

function renderEngravings() {
  augmentsEl.innerHTML = "";
  if (state.chosenEngravings.length === 0) {
    augmentsEl.innerHTML = '<span class="tag">선택한 직업각인 없음</span>';
    return;
  }
  for (const item of state.chosenEngravings) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = `${getClass(item.classId).name}: ${item.engraving}`;
    augmentsEl.appendChild(span);
  }
}

function toast(message) {
  state.message = message;
  logEl.textContent = message;
}

function renderShopMeta() {
  const title = document.getElementById("shopTitle");
  const desc = document.getElementById("shopDesc");
  if (state.round === 1) {
    title.textContent = "5명 중 1명을 골라봐!";
    desc.textContent = "5명 중 1명만 골라. 야수형을 이길 수 있는 직업이 하나 있어.";
  } else if (state.round === 2) {
    title.textContent = "1명 추가 — 체력 높고 물리 공격 유리한 유닛";
    desc.textContent = "광기형 ×2 + 야수형 ×1. 광기형은 물리 약점, 환수사는 야수형 담당.";
  } else {
    title.textContent = `${state.round}라운드 직업 10명`;
    desc.textContent = "준비 단계마다 필드에 세울 직업 캐릭터가 새로 등장합니다.";
  }
}

function showTutorial1Result(won) {
  const overlay = document.getElementById("tutorial1Result");
  if (!overlay) return;
  const verdict = document.getElementById("tutorial1Verdict");
  const explain = document.getElementById("tutorial1Explain");
  const hasWildsoul = state.units.some((u) => u.classId === "wildsoul");

  verdict.textContent = "CLEAR!";
  verdict.className = "tutorial-clear-text";
  if (hasWildsoul) {
    explain.textContent =
      "환수사의 환각 공격이 날쌘 야수를 제압했어.\n\n" +
      "약점 타입으로 공격하면 피해 ×1.3, 저항 타입이면 ×0.7.\n" +
      "이 상성을 이해하면 앞으로의 라운드도 유리하게 풀 수 있어.";
  } else {
    explain.textContent =
      "환수사 없이 클리어했어! 아슬아슬했지?\n\n" +
      "날쌘 야수는 물리·어둠·번개에 저항(×0.7)이 있어서 그 직업들은 딜이 절반으로 깎였어.\n" +
      "다음엔 약점 타입(×1.3)을 맞추면 훨씬 여유롭게 이길 수 있어.";
  }
  overlay.classList.remove("hidden");
}

startRoundBtn.addEventListener("click", startRound);
rerollBtn.addEventListener("click", rerollShop);
speedBtn.addEventListener("click", toggleSpeed);
window.addEventListener("resize", resizeCanvas);
canvas.addEventListener("click", (e) => {
  if (state.phase !== "combat") return;
  const rect = canvas.getBoundingClientRect();
  const cx = e.clientX - rect.left;
  const cy = e.clientY - rect.top;
  const hitR = board.cell * 0.38;
  for (const enemy of state.enemies) {
    if (enemy.hp <= 0) continue;
    if (Math.hypot(cx - enemy.x, cy - enemy.y) <= hitR) {
      showCombatMonsterInfo(enemy);
      return;
    }
  }
  hideCombatMonsterInfo();
});
document.querySelectorAll(".collapse-header").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    const nowCollapsed = target.classList.toggle("section-collapsed");
    btn.querySelector(".collapse-arrow").textContent = nowCollapsed ? "▾" : "▴";
  });
});
document.getElementById("tutorial1Close").addEventListener("click", () => {
  document.getElementById("tutorial1Result").classList.add("hidden");
  if (state.round === 2) showTutorial2Intro();
});

document.getElementById("tutorial2Start").addEventListener("click", () => {
  document.getElementById("tutorial2Intro").classList.add("hidden");
});

function showTutorial2Intro() {
  const overlay = document.getElementById("tutorial2Intro");
  if (!overlay) return;
  const bodyEl = document.getElementById("tutorial2Body");
  const plan = getEncounterPlan(2);

  const ruleHtml = `
    <div class="tut2-section">
      <h3>상성 법칙</h3>
      <div class="tut2-rule">
        <span class="tut2-mult good">×1.3</span>약점 타입으로 공격하면 유리
      </div>
      <div class="tut2-rule">
        <span class="tut2-mult bad">×0.7</span>저항 타입으로 공격하면 불리
      </div>
      <p class="tut2-hint">오른쪽 "다음 몬스터"에서 매 라운드 상성을 미리 확인해</p>
    </div>`;

  let enemyHtml = '<div class="tut2-section"><h3>이번 상대</h3>';
  for (const group of plan) {
    const tmpl = getEnemyTemplate(group.id);
    const weakNames = tmpl.weaknesses
      .map((t) => `<span class="tut2-atk" style="color:${attackMeta[t].color}">${attackMeta[t].name}</span>`)
      .join(" ");
    const resistNames = tmpl.resists
      .map((t) => `<span class="tut2-atk" style="color:${attackMeta[t].color}">${attackMeta[t].name}</span>`)
      .join(" ");
    enemyHtml += `
      <div class="tut2-enemy">
        <span class="unit-icon" style="background:${tmpl.color};color:#11161b">${tmpl.mark}</span>
        <div class="tut2-enemy-info">
          <strong>${tmpl.name} ×${group.count}</strong>
          <div class="tut2-type-row">
            <span class="tut2-label weak-label">약점(×1.3)</span>${weakNames}
          </div>
          <div class="tut2-type-row">
            <span class="tut2-label resist-label">저항(×0.7)</span>${resistNames}
          </div>
        </div>
      </div>`;
  }
  enemyHtml += "</div>";

  bodyEl.innerHTML = ruleHtml + enemyHtml;
  overlay.classList.remove("hidden");
}

init();
