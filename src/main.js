const COLS = 12;
const ROWS = 8;
const EMP_INTERVAL = 4;
const EMP_DISABLE_TURNS = 2;
const NODE_LAYOUT = [
  { id: "SOL-01", x: 2, y: 3 },
  { id: "SOL-02", x: 5, y: 4 },
  { id: "SOL-03", x: 9, y: 4 },
  { id: "SOL-04", x: 10, y: 6 },
];
const NODE_LINKS = [
  ["SOL-01", "SOL-02"],
  ["SOL-02", "SOL-03"],
  ["SOL-03", "SOL-04"],
  ["SOL-04", "SOL-01"],
];
const DELUGE_NODE_LAYOUT = [
  ...NODE_LAYOUT,
  { id: "SOL-05", x: 2, y: 1 },
  { id: "SOL-06", x: 7, y: 2 },
];
const DELUGE_NODE_LINKS = [
  ...NODE_LINKS,
  ["SOL-05", "SOL-01"],
  ["SOL-05", "SOL-06"],
  ["SOL-06", "SOL-03"],
];
const SILT_GATE_LAYOUT = [
  { id: "SILT-01", x: 3, y: 5 },
  { id: "SILT-02", x: 5, y: 4 },
  { id: "SILT-03", x: 8, y: 4 },
  { id: "SILT-04", x: 10, y: 6 },
];
const RELAY_LAYOUT = [{ x: 5, y: 2 }, { x: 7, y: 5 }];
const ALTERNATE_PATHS = [
  { gateId: "LOCK-04", points: [[.5, 2.5], [2.4, 1.2], [4.2, 1.5], [6.5, 2.5], [9.1, 1.2], [11.5, 2.5]] },
  { gateId: "LOCK-05", points: [[.5, 5.5], [2.4, 6.7], [5.5, 6.5], [8.7, 5.7], [11.5, 6.5]] },
];
const LEVEL_CONFIGS = {
  beginner: {
    operation: "TRAINING / 01",
    title: "THE QUIET CROSSING",
    mission: "Quiet crossing training",
    description: "Open the locks and guide your fleet through calm waters, steering around silted floodgates. Take your time.",
    intel: "No hostiles detected. Practice solenoid timing, movement, and relay control at your own pace; route around silted floodgates.",
    sector: "INNER AQUEDUCT",
    threat: "CALM",
    bottomHint: "Route around silted gates; nodes can be repositioned.",
    mapName: "CALM CURRENT",
    energy: 120,
    completionReward: 500,
    objectiveTimeMs: 15 * 60 * 1000,
    obstacles: ["4,5", "6,1"],
    siltGates: [SILT_GATE_LAYOUT[0], SILT_GATE_LAYOUT[3]],
    relays: RELAY_LAYOUT,
    nodes: NODE_LAYOUT,
    gates: [
      { id: "LOCK-01", x: 4, y: 1, sequence: ["SOL-01"], beatMs: 1200, assisted: true },
      { id: "LOCK-02", x: 7, y: 4, sequence: ["SOL-02", "SOL-03"], beatMs: 1200, assisted: true },
      { id: "LOCK-03", x: 8, y: 3, sequence: ["SOL-03", "SOL-04"], beatMs: 1200, assisted: true },
    ],
    units: [
      { id: "aegis", name: "AEGIS", className: "STRIKE FRIGATE", side: "player", x: 1, y: 2, hp: 3, maxHp: 3, move: 3, glyph: "◇" },
      { id: "vanta", name: "VANTA", className: "GHOST CORVETTE", side: "player", x: 1, y: 4, hp: 3, maxHp: 3, move: 3, glyph: "△" },
      { id: "nyx", name: "NYX", className: "SCOUT DESTROYER", side: "player", x: 2, y: 6, hp: 2, maxHp: 3, move: 3, glyph: "✧" },
    ],
    events: [
      ["Guided training started.", "", "Three simple locks lead to the signal relays."],
      ["Aqueduct is calm.", "", "No hostiles detected."],
    ],
  },
  tactical: {
    operation: "OPERATION 042",
    title: "THE LAST SIGNAL",
    mission: "Ghosts in the machine",
    description: "Claim both signal relays. Leave no ship behind.",
    intel: "Hostiles guard the relays. Connected solenoids illuminate two optional bypasses; one bypass uses a synchronized dual-node lock. Silt and EMP still disrupt routes and nodes.",
    sector: "V-09 / OUTER RIM",
    threat: "ELEVATED",
    bottomHint: "Follow linked nodes to optional bypasses; sync both pins on the same beat.",
    mapName: "BRAIDED REACH",
    energy: 120,
    completionReward: 1000,
    objectiveTimeMs: 10 * 60 * 1000,
    empInterval: EMP_INTERVAL,
    obstacles: ["4,5", "5,5", "6,1", "9,6", "2,6"],
    siltGates: SILT_GATE_LAYOUT,
    relays: RELAY_LAYOUT,
    nodes: NODE_LAYOUT,
    gates: [
      { id: "LOCK-01", x: 4, y: 1, sequence: ["SOL-01", "SOL-03"], beatMs: 800 },
      { id: "LOCK-02", x: 7, y: 4, sequence: ["SOL-02", "SOL-04", "SOL-01"], beatMs: 680 },
      { id: "LOCK-03", x: 8, y: 3, sequence: ["SOL-04", "SOL-03", "SOL-02"], beatMs: 600 },
      { id: "LOCK-04", x: 6, y: 2, sequence: ["SOL-01"], beatMs: 800, optional: true },
      { id: "LOCK-05", x: 5, y: 6, sequence: [], syncPair: ["SOL-02", "SOL-03"], beatMs: 900, optional: true },
    ],
    alternatePaths: ALTERNATE_PATHS,
    units: [
      { id: "aegis", name: "AEGIS", className: "STRIKE FRIGATE", side: "player", x: 1, y: 2, hp: 3, maxHp: 3, move: 3, glyph: "◇" },
      { id: "vanta", name: "VANTA", className: "GHOST CORVETTE", side: "player", x: 1, y: 4, hp: 3, maxHp: 3, move: 3, glyph: "△" },
      { id: "nyx", name: "NYX", className: "SCOUT DESTROYER", side: "player", x: 2, y: 6, hp: 2, maxHp: 3, move: 3, glyph: "✧" },
      { id: "warden", name: "WARDEN", className: "HOSTILE CRUISER", side: "enemy", x: 9, y: 1, hp: 3, maxHp: 3, move: 2, glyph: "◆" },
      { id: "drone", name: "DRONE-7", className: "AUTONOMOUS HUNTER", side: "enemy", x: 10, y: 4, hp: 2, maxHp: 2, move: 2, glyph: "▽" },
      { id: "sentinel", name: "SENTINEL", className: "SIEGE DESTROYER", side: "enemy", x: 9, y: 6, hp: 3, maxHp: 3, move: 2, glyph: "◈" },
    ],
    events: [
      ["Task force deployed.", "", "Awaiting your orders."],
      ["Enemy signatures detected.", "enemy", "Three hostile ships."],
      ["Solenoid network online.", "", "Optional bypasses include a synchronized dual-node lock."],
    ],
  },
  deluge: {
    operation: "OPERATION 043",
    title: "THE DROWNED CIRCUIT",
    mission: "Survive the surge",
    description: "Secure both relays while cycling floodgates cut off routes and the EMP hunts your last-used solenoid.",
    intel: "Four hostiles defend the relays. Six linked solenoids power five locks. Floodgates warn one turn before surging; active gates block movement and damage ships caught on their tiles. EMP discharges every three turns.",
    sector: "V-10 / FLOOD BASIN",
    threat: "CRITICAL",
    bottomHint: "Clear marked floodgate tiles before each surge; watch EMP warnings.",
    mapName: "DROWNED CIRCUIT",
    energy: 120,
    completionReward: 1500,
    objectiveTimeMs: 8 * 60 * 1000,
    empInterval: 3,
    obstacles: ["4,5", "5,5", "6,1", "9,6", "2,6"],
    siltGates: SILT_GATE_LAYOUT,
    surgeGates: [{ x: 3, y: 0 }, { x: 6, y: 3 }, { x: 8, y: 6 }],
    relays: RELAY_LAYOUT,
    nodes: DELUGE_NODE_LAYOUT,
    nodeLinks: DELUGE_NODE_LINKS,
    gates: [
      { id: "LOCK-01", x: 4, y: 1, sequence: ["SOL-01", "SOL-05", "SOL-03"], beatMs: 680 },
      { id: "LOCK-02", x: 7, y: 4, sequence: ["SOL-02", "SOL-04", "SOL-06"], beatMs: 580 },
      { id: "LOCK-03", x: 8, y: 3, sequence: ["SOL-04", "SOL-03", "SOL-02"], beatMs: 520 },
      { id: "LOCK-04", x: 6, y: 2, sequence: ["SOL-05", "SOL-06"], beatMs: 650, optional: true },
      { id: "LOCK-05", x: 5, y: 6, sequence: [], syncPair: ["SOL-02", "SOL-03"], beatMs: 750, optional: true },
    ],
    alternatePaths: ALTERNATE_PATHS,
    units: [
      { id: "aegis", name: "AEGIS", className: "STRIKE FRIGATE", side: "player", x: 1, y: 2, hp: 3, maxHp: 3, move: 3, glyph: "◇" },
      { id: "vanta", name: "VANTA", className: "GHOST CORVETTE", side: "player", x: 1, y: 4, hp: 3, maxHp: 3, move: 3, glyph: "△" },
      { id: "nyx", name: "NYX", className: "SCOUT DESTROYER", side: "player", x: 2, y: 6, hp: 2, maxHp: 3, move: 3, glyph: "✧" },
      { id: "warden", name: "WARDEN", className: "HOSTILE CRUISER", side: "enemy", x: 9, y: 1, hp: 3, maxHp: 3, move: 2, glyph: "◆" },
      { id: "drone", name: "DRONE-7", className: "AUTONOMOUS HUNTER", side: "enemy", x: 10, y: 4, hp: 2, maxHp: 2, move: 2, glyph: "▽" },
      { id: "sentinel", name: "SENTINEL", className: "SIEGE DESTROYER", side: "enemy", x: 9, y: 6, hp: 3, maxHp: 3, move: 2, glyph: "◈" },
      { id: "breaker", name: "BREAKER", className: "FLOOD PATROL", side: "enemy", x: 11, y: 2, hp: 3, maxHp: 3, move: 2, glyph: "⬖" },
    ],
    events: [
      ["Task force deployed.", "", "Floodgates are primed; clear marked tiles before the surge."],
      ["Enemy signatures detected.", "enemy", "Four hostile ships."],
      ["EMP interference detected.", "enemy", "Discharge cadence: every three turns."],
    ],
  },
};
const LEVEL_PALETTES = {
  beginner: {
    background: "#081511",
    star: "#8ecfb178",
    faintStar: "#83b7a536",
    tileA: "#111e19",
    tileB: "#101b18",
    grid: "rgba(143, 208, 173, .12)",
    waterEdge: "#07130f",
    waterShadow: "#388c7050",
    water: ["#286d5d", "#4b9a7d", "#286d5d"],
    waterRipple: "rgba(173, 226, 197, .2)",
    waterShine: "rgba(172, 232, 201, .38)",
    flowSpeed: 76,
    node: "#a0e5c1",
  },
  tactical: {
    background: "#090d16",
    star: "#9de8ed70",
    faintStar: "#7786a236",
    tileA: "#111824",
    tileB: "#101621",
    grid: "rgba(120, 163, 183, .12)",
    waterEdge: "#07131e",
    waterShadow: "#239bd4",
    water: ["#115376", "#247aa2", "#14536f"],
    waterRipple: "rgba(83, 200, 229, .22)",
    waterShine: "rgba(190, 245, 251, .78)",
    flowSpeed: 42,
    node: "#62e6f3",
  },
  deluge: {
    background: "#100b18",
    star: "#f0a8e670",
    faintStar: "#8a719c36",
    tileA: "#1a1422",
    tileB: "#17121f",
    grid: "rgba(196, 126, 191, .14)",
    waterEdge: "#160c24",
    waterShadow: "#a83ee0",
    water: ["#542477", "#9d3f9f", "#51246f"],
    waterRipple: "rgba(223, 125, 216, .24)",
    waterShine: "rgba(255, 190, 245, .76)",
    flowSpeed: 30,
    node: "#f18be5",
  },
};
let currentLevelId = "beginner";
const RELAYS = [];
const LOCK_GATES = [];
const SILT_GATES = [];
const SURGE_GATES = [];
const FLOW_NODES = [];
const networkPulses = [];
const obstacles = new Set();
const units = [];

const canvas = document.querySelector("#battle-map");
const ctx = canvas.getContext("2d");
const levelMenu = document.querySelector("#level-menu");
const levelMenuClose = document.querySelector("#close-level-menu");
const resultDialog = document.querySelector("#mission-result");
const nodeControls = document.querySelector("#map-node-controls");
const gateControls = document.querySelector("#map-gate-controls");
const selectedShip = document.querySelector("#selected-ship");
const fleetList = document.querySelector("#fleet-list");
const eventList = document.querySelector("#event-list");
const modeLabel = document.querySelector("#mode-label");
const coordsLabel = document.querySelector("#cursor-coords");
let selectedId = "aegis";
let selectedGateId = "LOCK-01";
let mode = "move";
let turn = 1;
let phase = "player";
let gameOver = false;
let missionOutcome = null;
let missionOutcomeReason = "";
let missionEndedAt = 0;
let objectiveStartedAt = 0;
let objectiveDeadline = 0;
let objectivePausedAt = 0;
let energy = 120;
let missionScore = 0;
let pulseAttempts = 0;
let accuratePulseAttempts = 0;
let completionRewardEarned = false;
let combo = 0;
let bestCombo = 0;
let lastTiming = null;
let tutorialVisible = true;
let tutorialStageKey = "";
let tutorialHintIndex = 0;
let lastActivatedNodeId = null;
let empWarningActive = false;
let nodeDrag = null;
let suppressNodeClick = false;
let cellSize = 0;
let mapX = 0;
let mapY = 0;
let toastTimer;
let menuCloseTimer;
let missionTransitionTimer;
let enemyTurnTimer;
let hasStartedGame = false;
let animationTime = 0;
let soundMuted = false;
let audioContext = null;
let glowEffectTimer = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const rhythmOrigin = performance.now();

function getAudioContext() {
  if (soundMuted) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioContext) audioContext = new AudioCtx();
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
  return audioContext;
}

function playTone(ctx, { type = "sine", freq, endFreq = freq, start = 0, duration = 0.2, gain = 0.12 }) {
  const t0 = ctx.currentTime + start;
  const t1 = t0 + duration;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t1);
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.exponentialRampToValueAtTime(gain, t0 + Math.min(0.02, duration * 0.2));
  env.gain.exponentialRampToValueAtTime(0.0001, t1);
  osc.connect(env);
  env.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t1 + 0.02);
}

function playNoiseBurst(ctx, { duration = 0.28, gain = 0.1, freq = 600 }) {
  const sampleCount = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(freq, ctx.currentTime);
  filter.Q.setValueAtTime(1.5, ctx.currentTime);
  const env = ctx.createGain();
  env.gain.setValueAtTime(gain, ctx.currentTime);
  env.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  source.connect(filter);
  filter.connect(env);
  env.connect(ctx.destination);
  source.start();
}

function playSfx(kind) {
  const audioCtx = getAudioContext();
  if (!audioCtx) return;
  if (kind === "pulse") {
    playTone(audioCtx, { type: "triangle", freq: 260, endFreq: 720, duration: 0.22, gain: 0.13 });
    playTone(audioCtx, { type: "sine", freq: 520, endFreq: 1040, start: 0.03, duration: 0.24, gain: 0.08 });
  } else if (kind === "emp") {
    playTone(audioCtx, { type: "sawtooth", freq: 420, endFreq: 55, duration: 0.42, gain: 0.1 });
    playTone(audioCtx, { type: "square", freq: 180, endFreq: 38, start: 0.05, duration: 0.36, gain: 0.06 });
    playNoiseBurst(audioCtx, { duration: 0.35, gain: 0.12, freq: 900 });
  } else if (kind === "unlock") {
    playTone(audioCtx, { type: "triangle", freq: 523.25, duration: 0.16, gain: 0.11 });
    playTone(audioCtx, { type: "triangle", freq: 659.25, start: 0.09, duration: 0.18, gain: 0.11 });
    playTone(audioCtx, { type: "sine", freq: 783.99, start: 0.18, duration: 0.32, gain: 0.12 });
  } else if (kind === "win") {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      playTone(audioCtx, { type: "triangle", freq, start: i * 0.11, duration: i === 3 ? 0.55 : 0.22, gain: 0.12 });
    });
  } else if (kind === "lose") {
    [329.63, 277.18, 220].forEach((freq, i) => {
      playTone(audioCtx, { type: "sawtooth", freq, endFreq: freq * 0.96, start: i * 0.16, duration: i === 2 ? 0.5 : 0.26, gain: 0.08 });
    });
  }
}

function triggerGlowEffect(kind) {
  const wrap = document.querySelector(".canvas-wrap");
  if (!wrap || reducedMotion.matches) return;
  const classes = ["fx-pulse", "fx-emp", "fx-unlock", "fx-win", "fx-lose"];
  wrap.classList.remove(...classes);
  void wrap.offsetWidth;
  wrap.classList.add(`fx-${kind}`);
  clearTimeout(glowEffectTimer);
  const duration = kind === "win" || kind === "lose" ? 1100 : kind === "emp" ? 750 : 580;
  glowEffectTimer = setTimeout(() => wrap.classList.remove(`fx-${kind}`), duration);
}

const selectedUnit = () => units.find((unit) => unit.id === selectedId && unit.hp > 0);
const livingUnits = (side) => units.filter((unit) => unit.side === side && unit.hp > 0);
const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const shipAt = (x, y) => units.find((unit) => unit.hp > 0 && unit.x === x && unit.y === y);
const relayAt = (x, y) => RELAYS.find((relay) => relay.x === x && relay.y === y);
const selectedGate = () => LOCK_GATES.find((gate) => gate.id === selectedGateId);
const gatePinSteps = (gate) => [...gate.sequence, ...(gate.syncPair ? [gate.syncPair] : [])];
const nodeIsSilted = (node) => SILT_GATES.some((gate) => gate.x === node.x && gate.y === node.y);
const levelNodeLinks = () => LEVEL_CONFIGS[currentLevelId].nodeLinks ?? NODE_LINKS;

function updateSurgeStatus() {
  const status = document.querySelector("#surge-status");
  if (!status) return;
  status.hidden = SURGE_GATES.length === 0;
  if (!SURGE_GATES.length) return;
  const active = SURGE_GATES.some((gate) => gate.active);
  status.textContent = active ? "FLOOD ACTIVE" : "SURGE NEXT TURN";
  status.classList.toggle("surge-active", active);
}

function updateScoreDisplay() {
  const config = LEVEL_CONFIGS[currentLevelId];
  document.querySelector("#mission-score").textContent = missionScore.toLocaleString();
  document.querySelector("#mission-combo").textContent = `×${combo}`;
  document.querySelector("#pulse-accuracy").textContent = pulseAttempts
    ? `${Math.round((accuratePulseAttempts / pulseAttempts) * 100)}%`
    : "—";
  document.querySelector("#pulse-accuracy-count").textContent = `${accuratePulseAttempts} / ${pulseAttempts} IN WINDOW`;
  const reward = document.querySelector("#completion-reward");
  reward.textContent = completionRewardEarned
    ? `EARNED +${config.completionReward.toLocaleString()}`
    : `CLEAR +${config.completionReward.toLocaleString()}`;
  reward.classList.toggle("reward-earned", completionRewardEarned);
  const hudScore = document.querySelector("#hud-score");
  const hudCombo = document.querySelector("#hud-combo");
  if (hudScore) hudScore.textContent = missionScore.toLocaleString();
  if (hudCombo) hudCombo.textContent = `×${combo}`;
}

function getObjectiveRemainingMs() {
  const config = LEVEL_CONFIGS[currentLevelId];
  if (!objectiveStartedAt) return config.objectiveTimeMs;
  const referenceTime = objectivePausedAt || (missionEndedAt || performance.now());
  return Math.max(0, objectiveDeadline - referenceTime);
}

function formatClock(milliseconds, roundUp = true) {
  const seconds = Math.max(0, roundUp ? Math.ceil(milliseconds / 1000) : Math.floor(milliseconds / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function renderObjectiveTimer() {
  const remaining = getObjectiveRemainingMs();
  const timer = document.querySelector("#objective-timer");
  timer.textContent = formatClock(remaining);
  timer.dateTime = `PT${Math.ceil(remaining / 1000)}S`;
  const display = document.querySelector(".objective-timer");
  display.classList.toggle("timer-warning", remaining <= 60_000);
  display.classList.toggle("timer-critical", remaining <= 15_000);
  const hudTimer = document.querySelector("#hud-timer");
  const hudTimerBar = document.querySelector("#hud-timer-bar");
  const hudTimerCard = document.querySelector("#hud-timer-card");
  if (hudTimer) hudTimer.textContent = formatClock(remaining);
  if (hudTimerBar) {
    const pct = Math.max(0, Math.min(100, (remaining / LEVEL_CONFIGS[currentLevelId].objectiveTimeMs) * 100));
    hudTimerBar.style.width = `${pct}%`;
  }
  if (hudTimerCard) {
    hudTimerCard.classList.toggle("timer-warning", remaining <= 60_000);
    hudTimerCard.classList.toggle("timer-critical", remaining <= 15_000);
  }
  return remaining;
}

function startObjectiveTimer() {
  if (objectiveStartedAt) return;
  const now = performance.now();
  objectiveStartedAt = now;
  objectiveDeadline = now + LEVEL_CONFIGS[currentLevelId].objectiveTimeMs;
  objectivePausedAt = levelMenu.open ? now : 0;
  renderObjectiveTimer();
}

function pauseObjectiveTimer() {
  if (objectiveStartedAt && !objectivePausedAt && !gameOver) objectivePausedAt = performance.now();
}

function resumeObjectiveTimer() {
  if (!objectivePausedAt || gameOver) return;
  objectiveDeadline += performance.now() - objectivePausedAt;
  objectivePausedAt = 0;
  renderObjectiveTimer();
}

function checkObjectiveTimeout() {
  const remaining = renderObjectiveTimer();
  if (!objectiveStartedAt || remaining > 0 || gameOver) return false;
  gameOver = true;
  missionOutcome = "lose";
  missionOutcomeReason = "Objective time expired.";
  missionEndedAt = performance.now();
  addEvent("Objective timer expired.", "enemy", "The fleet ran out of time to secure both relays.");
  showToast("MISSION FAILED — OBJECTIVE TIME EXPIRED");
  playSfx("lose");
  triggerGlowEffect("lose");
  return true;
}

function showMissionResult() {
  if (!gameOver || !missionOutcome || resultDialog.open) return;
  const config = LEVEL_CONFIGS[currentLevelId];
  document.querySelector("#result-kicker").textContent = missionOutcome === "win"
    ? "OBJECTIVE SECURED"
    : missionOutcomeReason === "Objective time expired." ? "TIME EXPIRED" : "FLEET LOST";
  document.querySelector("#result-title").textContent = missionOutcome === "win" ? "MISSION COMPLETE" : "MISSION FAILED";
  document.querySelector("#result-copy").textContent = missionOutcomeReason;
  document.querySelector("#result-score").textContent = missionScore.toLocaleString();
  document.querySelector("#result-time").textContent = formatClock(config.objectiveTimeMs - getObjectiveRemainingMs(), false);
  resultDialog.dataset.outcome = missionOutcome;
  resultDialog.showModal();
}

function trackPulseAccuracy(timing) {
  pulseAttempts += 1;
  if (timing.rating === "PERFECT" || timing.rating === "GOOD") accuratePulseAttempts += 1;
}

function awardTimingScore(timing, streak) {
  const basePoints = timing.rating === "PERFECT" ? 100 : 60;
  const comboBonus = Math.min(Math.max(0, streak - 1), 10) * 20;
  const points = basePoints + comboBonus;
  missionScore += points;
  return points;
}

function setSurgePhase(active) {
  let enteringSurge = false;
  for (const gate of SURGE_GATES) {
    if (active && !gate.active) enteringSurge = true;
    gate.active = active;
    const key = `${gate.x},${gate.y}`;
    if (active) obstacles.add(key);
    else obstacles.delete(key);
  }
  updateSurgeStatus();
  if (!enteringSurge) return;

  addEvent("Floodgate surge active.", "enemy", "Marked tiles blocked; ships caught take 1 hull damage.");
  for (const unit of units) {
    if (unit.hp > 0 && SURGE_GATES.some((gate) => gate.x === unit.x && gate.y === unit.y)) {
      unit.hp = Math.max(0, unit.hp - 1);
      addEvent(`${unit.name} caught in the surge.`, unit.side === "enemy" ? "enemy" : "", unit.hp === 0 ? "Ship lost." : `${unit.hp} hull remaining.`);
      if (unit.hp === 0 && selectedId === unit.id) selectedId = livingUnits("player").find((ship) => ship.id !== unit.id)?.id ?? null;
    }
  }
  showToast("FLOODGATES SURGING — ROUTES BLOCKED");
}

function resetLevelState(levelId) {
  const config = LEVEL_CONFIGS[levelId];
  if (!config) return false;
  clearTimeout(enemyTurnTimer);
  enemyTurnTimer = undefined;
  clearTimeout(glowEffectTimer);
  glowEffectTimer = null;
  document.querySelector(".canvas-wrap")?.classList.remove("fx-pulse", "fx-emp", "fx-unlock", "fx-win", "fx-lose");
  canvas.style.cursor = "crosshair";
  currentLevelId = levelId;
  RELAYS.splice(0, RELAYS.length, ...config.relays.map((relay) => ({ ...relay, owner: null })));
  LOCK_GATES.splice(0, LOCK_GATES.length, ...config.gates.map((gate) => ({
    ...gate,
    sequence: [...gate.sequence],
    syncPair: gate.syncPair ? [...gate.syncPair] : null,
    rhythmOrigin: performance.now(),
    lastInputBeat: -1,
    progress: 0,
    syncInput: null,
    unlocked: false,
    unlockedAt: 0,
  })));
  SILT_GATES.splice(0, SILT_GATES.length, ...config.siltGates.map((gate) => ({ ...gate })));
  SURGE_GATES.splice(0, SURGE_GATES.length, ...(config.surgeGates ?? []).map((gate) => ({ ...gate, active: false })));
  FLOW_NODES.splice(0, FLOW_NODES.length, ...config.nodes.map((node) => ({
    ...node,
    active: false,
    activatedAt: 0,
    pulseAt: 0,
    cooldownTurns: 0,
    empDisabledTurns: 0,
  })));
  units.splice(0, units.length, ...config.units.map((unit) => ({
    ...unit,
    moved: false,
    attacked: false,
    guarded: false,
    stunned: false,
  })));
  obstacles.clear();
  for (const position of [...config.obstacles, ...LOCK_GATES.map((gate) => `${gate.x},${gate.y}`), ...SILT_GATES.map((gate) => `${gate.x},${gate.y}`)]) {
    obstacles.add(position);
  }
  selectedId = units.find((unit) => unit.side === "player")?.id ?? null;
  selectedGateId = LOCK_GATES[0]?.id ?? null;
  mode = "move";
  turn = 1;
  phase = "player";
  gameOver = false;
  missionOutcome = null;
  missionOutcomeReason = "";
  missionEndedAt = 0;
  objectiveStartedAt = 0;
  objectiveDeadline = 0;
  objectivePausedAt = 0;
  energy = config.energy;
  missionScore = 0;
  pulseAttempts = 0;
  accuratePulseAttempts = 0;
  completionRewardEarned = false;
  combo = 0;
  bestCombo = 0;
  lastTiming = null;
  tutorialVisible = true;
  tutorialStageKey = "";
  tutorialHintIndex = 0;
  lastActivatedNodeId = null;
  empWarningActive = false;
  networkPulses.splice(0, networkPulses.length);
  nodeDrag = null;
  suppressNodeClick = false;
  return true;
}

function addEvent(message, type = "", detail = "") {
  const item = document.createElement("div");
  item.className = `event-item ${type}`;
  const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  item.innerHTML = `<time>${timestamp}</time><span>${message}${detail ? ` <b>${detail}</b>` : ""}</span>`;
  eventList.prepend(item);
  while (eventList.children.length > 5) eventList.lastElementChild.remove();
}

function showToast(message) {
  const toast = document.querySelector("#map-toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function updateLevelPresentation() {
  const config = LEVEL_CONFIGS[currentLevelId];
  document.body.dataset.level = currentLevelId;
  document.querySelector("#operation-label").textContent = config.operation;
  document.querySelector("#mission-title").textContent = config.title;
  document.querySelector("#mission-name").textContent = config.mission;
  document.querySelector("#mission-description").textContent = config.description;
  document.querySelector("#intel-copy").textContent = config.intel;
  document.querySelector("#sector-label").textContent = config.sector;
  document.querySelector("#threat-level").textContent = config.threat;
  document.querySelector("#bottom-hint-copy").textContent = config.bottomHint;
  document.querySelector("#map-region-name").innerHTML = `${config.mapName} <span class="map-divider">/</span> 12 × 08`;
  canvas.setAttribute("aria-label", currentLevelId === "beginner"
    ? "Calm aqueduct training map with glowing, repositionable solenoid nodes, silted floodgates, and simple pin-lock gates."
    : currentLevelId === "deluge"
      ? "Deluge challenge map with six interconnected glowing solenoid nodes, hostile ships, silted floodgates, and timed flood surges that block and damage ships."
      : "Braided aqueduct tactical map with interconnected glowing nodes, two optional alternate aqueduct paths, silted floodgates, and a synchronized two-node gate challenge.");
  document.querySelector(".pinlock-rhythm").setAttribute("aria-label", currentLevelId === "beginner"
    ? "Beginner rhythm meter with a slow beat and a generous timing window. Tap one correct solenoid pin on each beat."
    : "Tap one correct solenoid pin on each consecutive beat to build a combo.");
  document.querySelectorAll(".level-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.level === currentLevelId));
  });
  document.querySelectorAll(".level-choice").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.levelChoice === currentLevelId));
  });
  document.querySelector("#intel-card").hidden = currentLevelId === "beginner";
  document.querySelector("#guide-toggle").hidden = currentLevelId !== "beginner";
  updateSurgeStatus();
}

function nodePlacementIsOpen(node, x, y) {
  const key = `${x},${y}`;
  return x >= 0 && x < COLS && y >= 0 && y < ROWS
    && !obstacles.has(key)
    && !shipAt(x, y)
    && !relayAt(x, y)
    && !LOCK_GATES.some((gate) => gate.x === x && gate.y === y)
    && !FLOW_NODES.some((other) => other.id !== node.id && other.x === x && other.y === y);
}

function beginNodeDrag(nodeId, button, event) {
  const node = FLOW_NODES.find((item) => item.id === nodeId);
  if (!event.isPrimary || event.button !== 0 || !node || button.disabled || phase !== "player" || gameOver) return;
  nodeDrag = {
    nodeId,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    originX: node.x,
    originY: node.y,
    dragging: false,
  };
  button.setPointerCapture(event.pointerId);
}

function moveNodeDrag(event) {
  if (!nodeDrag || event.pointerId !== nodeDrag.pointerId) return;
  if (!nodeDrag.dragging && Math.hypot(event.clientX - nodeDrag.startX, event.clientY - nodeDrag.startY) < 7) return;
  nodeDrag.dragging = true;
  event.currentTarget.classList.add("dragging");
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left - mapX) / cellSize);
  const y = Math.floor((event.clientY - rect.top - mapY) / cellSize);
  const node = FLOW_NODES.find((item) => item.id === nodeDrag.nodeId);
  if (!node || !nodePlacementIsOpen(node, x, y) || (node.x === x && node.y === y)) return;
  node.x = x;
  node.y = y;
  updateNodeControls();
  drawMap();
}

function finishNodeDrag(event) {
  if (!nodeDrag || event.pointerId !== nodeDrag.pointerId) return;
  const drag = nodeDrag;
  nodeDrag = null;
  event.currentTarget.classList.remove("dragging");
  if (!drag.dragging) return;
  suppressNodeClick = true;
  setTimeout(() => { suppressNodeClick = false; }, 0);
  const node = FLOW_NODES.find((item) => item.id === drag.nodeId);
  if (!node) return;
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left - mapX) / cellSize);
  const y = Math.floor((event.clientY - rect.top - mapY) / cellSize);
  if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return showToast("Drop the node on an open map tile.");
  if (!nodePlacementIsOpen(node, x, y)) return showToast("Blocked or occupied tile — node kept at its last clear position.");
  if (node.x !== drag.originX || node.y !== drag.originY) {
    const grid = `${String.fromCharCode(65 + node.y)}-${String(node.x + 1).padStart(2, "0")}`;
    addEvent(`${node.id} solenoid repositioned.`, "", `Grid ${grid}.`);
    showToast(`${node.id} repositioned to ${grid}.`);
    updateInterface();
  }
}

function cancelNodeDrag(event) {
  if (!nodeDrag || event.pointerId !== nodeDrag.pointerId) return;
  const drag = nodeDrag;
  nodeDrag = null;
  event.currentTarget.classList.remove("dragging");
  if (!drag.dragging) return;
  const node = FLOW_NODES.find((item) => item.id === drag.nodeId);
  if (node) {
    node.x = drag.originX;
    node.y = drag.originY;
  }
  updateInterface();
}

function moveNodeByKey(nodeId, event) {
  const offsets = {
    ArrowUp: [0, -1],
    ArrowRight: [1, 0],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
  };
  const offset = offsets[event.key];
  if (!offset) return;
  event.preventDefault();
  const node = FLOW_NODES.find((item) => item.id === nodeId);
  if (!node || phase !== "player" || gameOver || node.empDisabledTurns > 0) return;
  const x = node.x + offset[0];
  const y = node.y + offset[1];
  if (!nodePlacementIsOpen(node, x, y)) return showToast("Node cannot be placed on blocked or occupied terrain.");
  node.x = x;
  node.y = y;
  const grid = `${String.fromCharCode(65 + y)}-${String(x + 1).padStart(2, "0")}`;
  addEvent(`${node.id} solenoid repositioned.`, "", `Grid ${grid}.`);
  showToast(`${node.id} repositioned to ${grid}.`);
  updateInterface();
}

function createNodeControls() {
  nodeControls.replaceChildren();
  for (const node of FLOW_NODES) {
    const button = document.createElement("button");
    button.className = "map-node-target";
    button.type = "button";
    button.dataset.node = node.id;
    const cooldown = document.createElement("span");
    cooldown.className = "node-cooldown";
    button.append(cooldown);
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (suppressNodeClick) {
        suppressNodeClick = false;
        return;
      }
      activateNode(node.id);
    });
    button.addEventListener("pointerdown", (event) => beginNodeDrag(node.id, button, event));
    button.addEventListener("pointermove", moveNodeDrag);
    button.addEventListener("pointerup", finishNodeDrag);
    button.addEventListener("pointercancel", cancelNodeDrag);
    button.addEventListener("lostpointercapture", cancelNodeDrag);
    button.addEventListener("keydown", (event) => moveNodeByKey(node.id, event));
    nodeControls.append(button);
  }
  updateNodeControls();
}

function updateNodeControls() {
  const activeNodes = FLOW_NODES.filter((node) => node.active && node.empDisabledTurns === 0).length;
  document.querySelector("#active-node-count").textContent = `${activeNodes} / ${FLOW_NODES.length}`;
  const gate = selectedGate();
  for (const node of FLOW_NODES) {
    const button = nodeControls.querySelector(`[data-node="${node.id}"]`);
    if (!button) continue;
    button.style.left = `${((mapX + (node.x + .5) * cellSize) / canvas.clientWidth) * 100}%`;
    button.style.top = `${((mapY + (node.y + .5) * cellSize) / canvas.clientHeight) * 100}%`;
    const empDisabled = node.empDisabledTurns > 0;
    const silted = SILT_GATES.some((siltGate) => siltGate.x === node.x && siltGate.y === node.y);
    const empWarning = empWarningActive && node.id === lastActivatedNodeId;
    button.disabled = phase !== "player" || gameOver || empDisabled;
    button.classList.toggle("cooling", node.cooldownTurns > 0);
    button.classList.toggle("emp-warning", empWarning);
    button.classList.toggle("emp-disabled", empDisabled);
    button.classList.toggle("silt-blocked", silted);
    button.querySelector(".node-cooldown").textContent = empDisabled ? `EMP ${node.empDisabledTurns}T` : silted ? "SILT" : node.cooldownTurns > 0 ? `${node.cooldownTurns}T` : "";
    button.setAttribute("aria-pressed", String(node.active));
    const pulseStatus = empDisabled ? "pulse and pin input unavailable" : silted ? "pulse and pin input unavailable until repositioned" : node.cooldownTurns > 0 ? `magnetic pulse cooling for ${node.cooldownTurns} turn(s)` : "magnetic pulse ready";
    const empStatus = empDisabled ? `disabled by EMP for ${node.empDisabledTurns} turn(s)` : empWarning ? "EMP warning, discharge expected next turn" : "";
    button.setAttribute("aria-label", `${node.id} solenoid node, ${empDisabled ? "temporarily offline" : silted ? "buried by silt" : node.active ? "online" : "inactive"}, ${pulseStatus}${empStatus ? `, ${empStatus}` : ""}${gate && !gate.unlocked ? `. Submit pin for ${gate.id}` : ""}${silted ? ". Move to a clear tile before activating." : node.active ? "." : ". First activation routes 25 energy to the fleet."} Drag to reposition, or use arrow keys.${silted ? "" : " Enter activates."}`);
    button.title = `${node.id} — ${empStatus || pulseStatus}. Drag or use arrow keys to reposition.${silted ? " Move to a clear tile before activating." : " Enter or click to activate."}${gate && !gate.unlocked ? ` Pin for ${gate.id}.` : ""}`;
  }
}

function createGateControls() {
  gateControls.replaceChildren();
  for (const gate of LOCK_GATES) {
    const button = document.createElement("button");
    button.className = "map-gate-target";
    button.type = "button";
    button.dataset.gate = gate.id;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      handleGateTarget(gate.id);
    });
    gateControls.append(button);
  }
  updateGateControls();
}

function updateGateControls() {
  const unlockedCount = LOCK_GATES.filter((gate) => gate.unlocked).length;
  document.querySelector("#open-gate-count").textContent = `${unlockedCount} / ${LOCK_GATES.length} OPEN`;
  const gate = selectedGate();
  const sequence = document.querySelector("#gate-sequence");
  if (!gate) {
    document.querySelector("#selected-gate-label").textContent = "ALL CLEAR";
    sequence.textContent = "ALL PIN LOCKS RELEASED";
    return;
  }

  document.querySelector("#selected-gate-label").textContent = gate.id;
  document.querySelector("#gate-tempo").textContent = `${Math.round(60000 / gate.beatMs)} BPM`;
  const pinRule = document.querySelector(".pinlock-rule");
  pinRule.textContent = gate.syncPair ? "SYNC 2 / BEAT" : "1 PIN / BEAT";
  pinRule.classList.toggle("sync-mode", Boolean(gate.syncPair));
  document.querySelector(".pinlock-rhythm").setAttribute("aria-label", gate.syncPair
    ? `Activate linked nodes ${gate.syncPair.join(" and ")} during the same beat window.`
    : currentLevelId === "beginner"
      ? "Beginner rhythm meter with a slow beat and a generous timing window. Tap one correct solenoid pin on each beat."
      : "Tap one correct solenoid pin on each consecutive beat to build a combo.");
  if (!gate.unlocked) {
    document.querySelector(".pinlock-rhythm").dataset.beatIndex = getBeatTiming(gate, performance.now()).beatIndex;
  }
  const steps = gatePinSteps(gate);
  const timing = getBeatTiming(gate, performance.now());
  const pendingSync = gate.syncInput?.beatIndex === timing.beatIndex ? gate.syncInput.nodeId : null;
  const state = gate.unlocked
    ? "OPEN — AQUEDUCT PASSAGE CLEAR"
    : `PIN ORDER ${steps.map((step, index) => {
      if (Array.isArray(step)) {
        const accepted = index < gate.progress;
        const pending = index === gate.progress && pendingSync;
        return `<b class="pin-sync ${accepted ? "pin-accepted" : pending ? "pin-sync-pending" : ""}">SYNC ${step.join(" + ")}</b>`;
      }
      return `<b class="${index < gate.progress ? "pin-accepted" : ""}">${step}</b>`;
    }).join('<i class="pin-arrow">›</i>')}`;
  const progressText = pendingSync ? `SYNC 1/2 · ${pendingSync} LOCKED` : `${gate.progress} / ${steps.length} ${gate.syncPair ? "STEPS" : "PINS"}`;
  sequence.innerHTML = `<span>${state}</span>${!gate.unlocked ? `<small>${progressText}</small>` : ""}`;
  for (const item of LOCK_GATES) {
    const button = gateControls.querySelector(`[data-gate="${item.id}"]`);
    if (!button) continue;
    button.style.left = `${((mapX + (item.x + .5) * cellSize) / canvas.clientWidth) * 100}%`;
    button.style.top = `${((mapY + (item.y + .5) * cellSize) / canvas.clientHeight) * 100}%`;
    button.hidden = item.unlocked;
    button.disabled = phase !== "player" || gameOver;
    button.setAttribute("aria-pressed", String(item.id === selectedGateId));
    const syncDescription = item.syncPair ? ` Synchronized pins ${item.syncPair.join(" and ")} must land on the same beat.` : "";
    const optionalDescription = item.optional ? " optional bypass" : "";
    button.setAttribute("aria-label", `${item.id}${optionalDescription}, ${item.unlocked ? "open" : "closed"}${item.id === selectedGateId ? ", selected" : ". Select to view its solenoid pin order."}${syncDescription}`);
    button.title = `${item.id} — ${item.optional ? "optional bypass; " : ""}${item.unlocked ? "open" : "select pin sequence"}`;
  }
}

function getBeatTiming(gate, time) {
  const elapsed = Math.max(0, time - (gate.rhythmOrigin || rhythmOrigin));
  const beatIndex = Math.floor(elapsed / gate.beatMs);
  const phase = (elapsed % gate.beatMs) / gate.beatMs;
  const offset = Math.abs(phase - .5) * gate.beatMs;
  const perfectWindow = gate.assisted ? gate.beatMs * .18 : Math.max(55, gate.beatMs * .1);
  const goodWindow = gate.assisted ? gate.beatMs * .4 : Math.max(130, gate.beatMs * .23);
  const rating = offset <= perfectWindow ? "PERFECT" : offset <= goodWindow ? "GOOD" : phase < .5 ? "EARLY" : "LATE";
  return { beatIndex, phase, offset, perfectWindow, goodWindow, rating };
}

function updateGateBeat(time) {
  const gate = selectedGate();
  const rhythm = document.querySelector(".pinlock-rhythm");
  const status = document.querySelector("#beat-status");
  const progress = document.querySelector("#beat-progress");
  const needle = document.querySelector("#beat-needle");
  const consolePanel = document.querySelector(".pinlock-console");
  const comboValueEl = document.querySelector("#combo-value");
  const bestComboEl = document.querySelector("#best-combo");
  const comboText = `×${combo}`;
  const bestText = `BEST ${bestCombo}`;
  if (comboValueEl && comboValueEl.textContent !== comboText) comboValueEl.textContent = comboText;
  if (bestComboEl && bestComboEl.textContent !== bestText) bestComboEl.textContent = bestText;

  if (!gate || LOCK_GATES.every((item) => item.unlocked)) {
    status.textContent = "ALL GATES OPEN";
    progress.style.width = "0%";
    needle.style.left = "0%";
    consolePanel.classList.remove("perfect-window", "good-window");
    return;
  }
  if (phase !== "player") {
    status.textContent = "HOSTILE PHASE";
    consolePanel.classList.remove("perfect-window", "good-window");
    return;
  }
  if (gate.unlocked) {
    status.textContent = "GATE RELEASED";
    consolePanel.classList.remove("perfect-window", "good-window");
    return;
  }

  const timing = getBeatTiming(gate, time);
  rhythm.dataset.beatIndex = timing.beatIndex;
  const percent = timing.phase * 100;
  const inPerfectWindow = timing.offset <= timing.perfectWindow;
  const inGoodWindow = timing.offset <= timing.goodWindow;
  progress.style.width = `${percent}%`;
  needle.style.left = `${percent}%`;
  consolePanel.classList.toggle("perfect-window", inPerfectWindow);
  consolePanel.classList.toggle("good-window", inGoodWindow && !inPerfectWindow);
  if (lastTiming && time - lastTiming.at < 800) {
    status.textContent = lastTiming.label;
  } else if (inPerfectWindow) {
    status.textContent = "PERFECT NOW";
  } else if (inGoodWindow) {
    status.textContent = "GOOD WINDOW";
  } else {
    status.textContent = timing.phase < .5 ? "BEAT APPROACHING" : "WAIT FOR BEAT";
  }
}

function selectGate(id) {
  const gate = LOCK_GATES.find((item) => item.id === id);
  if (!gate) return;
  if (!gate.rhythmOrigin) gate.rhythmOrigin = performance.now();
  selectedGateId = gate.id;
  updateGateControls();
  updateNodeControls();
  drawMap();
  showToast(gate.unlocked ? `${gate.id} is open — passage clear.` : `${gate.id} selected — enter its pin sequence.`);
}

function activateNode(id) {
  const node = FLOW_NODES.find((item) => item.id === id);
  if (!node) return;
  if (node.empDisabledTurns > 0) return showToast(`${node.id} disabled by EMP — ${node.empDisabledTurns} turn(s) remaining.`);
  if (SILT_GATES.some((gate) => gate.x === node.x && gate.y === node.y)) return showToast(`${node.id} is buried by silt — reposition it onto a clear tile first.`);
  if (phase !== "player" || gameOver) return showToast("Solenoid nodes can only be activated on your turn.");

  const now = performance.now();
  lastActivatedNodeId = node.id;
  const firstActivation = !node.active;
  const pulseReady = node.cooldownTurns === 0;
  let stunnedCount = 0;
  if (firstActivation) {
    node.active = true;
    energy += 25;
    missionScore += 25;
    addEvent(`${node.id} solenoid activated.`, "", "+25 energy routed; +25 score.");
  }
  if (firstActivation) node.activatedAt = now;
  if (pulseReady) {
    node.pulseAt = now;
    node.cooldownTurns = 2;
    playSfx("pulse");
    triggerGlowEffect("pulse");
    for (const enemy of livingUnits("enemy")) {
      if (distance(node, enemy) <= 2) {
        enemy.stunned = true;
        stunnedCount += 1;
      }
    }
    const pulseScore = stunnedCount * 40;
    missionScore += pulseScore;
    addEvent(`${node.id} magnetic pulse discharged.`, "", stunnedCount
      ? `${stunnedCount} nearby hostile${stunnedCount === 1 ? "" : "s"} stunned; +${pulseScore} score.`
      : "No hostiles in pulse radius.");
  } else {
    addEvent(`${node.id} pin signal routed.`, "", `Magnetic coil cooling for ${node.cooldownTurns} turn${node.cooldownTurns === 1 ? "" : "s"}.`);
  }
  sendLinkedSignal(node.id, now);
  const pulseResult = pulseReady
    ? (stunnedCount ? `${stunnedCount} HOSTILES STUNNED` : "MAG PULSE DISCHARGED")
    : `COIL COOLING ${node.cooldownTurns}T`;
  const gate = selectedGate();
  if (gate && !gate.unlocked) {
    registerPin(gate, node.id, now);
  } else {
    const scoreText = firstActivation || (pulseReady && stunnedCount) ? ` · +${(firstActivation ? 25 : 0) + (pulseReady ? stunnedCount * 40 : 0)} SCORE` : "";
    showToast(`${node.id} ${firstActivation ? "ONLINE — +25 ENERGY" : "SOLENOID PULSED"} · ${pulseResult}${scoreText}`);
  }
  updateInterface();
}

function sendLinkedSignal(nodeId, now) {
  networkPulses.splice(0, networkPulses.length, ...networkPulses.filter((pulse) => now - pulse.at < 700));
  for (const [fromId, toId] of levelNodeLinks()) {
    const linkedId = fromId === nodeId ? toId : toId === nodeId ? fromId : null;
    const linkedNode = FLOW_NODES.find((node) => node.id === linkedId);
    if (linkedNode?.active && linkedNode.empDisabledTurns === 0 && !nodeIsSilted(linkedNode)) {
      networkPulses.push({ fromId: nodeId, toId: linkedId, at: now });
    }
  }
}

function registerPin(gate, nodeId, now) {
  const timing = getBeatTiming(gate, now);
  trackPulseAccuracy(timing);
  const steps = gatePinSteps(gate);
  const expected = steps[gate.progress];
  if (Array.isArray(expected)) return registerSynchronizedPin(gate, expected, nodeId, timing, now);

  if (gate.lastInputBeat === timing.beatIndex) {
    gate.progress = 0;
    combo = 0;
    lastTiming = { label: "ONE PIN / BEAT", at: now };
    addEvent(`${gate.id} pin rejected.`, "enemy", "One pin per beat — combo reset.");
    showToast("ONE PIN PER BEAT — WAIT FOR NEXT HIT");
    return;
  }
  if (combo > 0 && gate.lastInputBeat >= 0 && timing.beatIndex > gate.lastInputBeat + 1) {
    gate.progress = 0;
    combo = 0;
    addEvent("Rhythm chain broken.", "enemy", "A beat was missed — combo reset.");
  }
  gate.lastInputBeat = timing.beatIndex;

  if (timing.rating === "EARLY" || timing.rating === "LATE") {
    gate.progress = 0;
    combo = 0;
    lastTiming = { label: `${timing.rating} — COMBO RESET`, at: now };
    addEvent(`${gate.id} missed the beat.`, "enemy", `${timing.rating.toLowerCase()} pin — sequence reset.`);
    showToast(`${timing.rating} — SEQUENCE AND COMBO RESET`);
    return;
  }

  if (expected !== nodeId) {
    const restarted = typeof steps[0] === "string" && nodeId === steps[0];
    gate.progress = restarted ? 1 : 0;
    gate.syncInput = null;
    combo = restarted ? 1 : 0;
    const scoreAward = restarted ? awardTimingScore(timing, combo) : null;
    bestCombo = Math.max(bestCombo, combo);
    lastTiming = { label: restarted ? `${timing.rating} — RESTART ×1` : "WRONG PIN — COMBO RESET", at: now };
    addEvent(restarted ? `${gate.id} sequence restarted.` : `${gate.id} rejected ${nodeId}.`, restarted ? "" : "enemy", restarted ? `${nodeId} accepted as pin 1. +${scoreAward} score.` : "Pin sequence and combo reset.");
    showToast(restarted ? `${timing.rating} — SEQUENCE RESTARTED ×1 · +${scoreAward} SCORE` : "WRONG PIN — SEQUENCE AND COMBO RESET");
    return;
  }

  completePinStep(gate, nodeId, timing, now);
}

function registerSynchronizedPin(gate, pair, nodeId, timing, now) {
  if (gate.syncInput && gate.syncInput.beatIndex !== timing.beatIndex) {
    gate.progress = 0;
    gate.syncInput = null;
    gate.lastInputBeat = -1;
    combo = 0;
    lastTiming = { label: "SYNC MISSED — COMBO RESET", at: now };
    addEvent(`${gate.id} synchronization window missed.`, "enemy", "Both linked nodes must register on one beat.");
    showToast("SYNC MISSED — RETRY BOTH NODES ON ONE BEAT");
    return;
  }
  if (timing.rating === "EARLY" || timing.rating === "LATE") {
    gate.progress = 0;
    gate.syncInput = null;
    gate.lastInputBeat = timing.beatIndex;
    combo = 0;
    lastTiming = { label: `${timing.rating} — SYNC RESET`, at: now };
    addEvent(`${gate.id} synchronized pin missed.`, "enemy", `${timing.rating.toLowerCase()} pulse — sync reset.`);
    showToast(`${timing.rating} — SYNCHRONIZED PINS RESET`);
    return;
  }
  if (!pair.includes(nodeId)) {
    gate.progress = 0;
    gate.syncInput = null;
    gate.lastInputBeat = timing.beatIndex;
    combo = 0;
    lastTiming = { label: "WRONG SYNC NODE — RESET", at: now };
    addEvent(`${gate.id} rejected ${nodeId}.`, "enemy", "Use both linked nodes shown in the sync lock.");
    showToast("WRONG NODE — SYNCHRONIZED GATE RESET");
    return;
  }
  if (gate.syncInput?.nodeId === nodeId) {
    gate.progress = 0;
    gate.syncInput = null;
    gate.lastInputBeat = timing.beatIndex;
    combo = 0;
    lastTiming = { label: "DUPLICATE SYNC NODE — RESET", at: now };
    addEvent(`${gate.id} synchronization rejected.`, "enemy", "The second pulse must come from the other linked node.");
    showToast("USE THE OTHER LINKED NODE — SYNC RESET");
    return;
  }
  if (!gate.syncInput) {
    if (combo > 0 && gate.lastInputBeat >= 0 && timing.beatIndex > gate.lastInputBeat + 1) {
      combo = 0;
      addEvent("Rhythm chain broken.", "enemy", "A beat was missed — combo reset.");
    }
    gate.syncInput = { nodeId, beatIndex: timing.beatIndex };
    gate.lastInputBeat = timing.beatIndex;
    combo += 1;
    bestCombo = Math.max(bestCombo, combo);
    const scoreAward = awardTimingScore(timing, combo);
    const nextNodeId = pair.find((id) => id !== nodeId);
    lastTiming = { label: "SYNC 1/2 — HIT OTHER NODE", at: now };
    addEvent(`${gate.id} first linked pin accepted.`, "", `${nodeId} held — ${nextNodeId} must hit this beat. +${scoreAward} score.`);
    showToast(`SYNC 1/2 — HIT ${nextNodeId} · +${scoreAward} SCORE`);
    return;
  }

  gate.syncInput = null;
  gate.lastInputBeat = timing.beatIndex;
  completePinStep(gate, pair.join(" + "), timing, now, true);
}

function completePinStep(gate, nodeLabel, timing, now, synchronized = false) {
  gate.progress += 1;
  combo += 1;
  bestCombo = Math.max(bestCombo, combo);
  const scoreAward = awardTimingScore(timing, combo);
  lastTiming = { label: `${timing.rating}${synchronized ? " SYNC" : " HIT"} — COMBO ×${combo}`, at: now };
  const steps = gatePinSteps(gate);
  if (gate.progress === steps.length) {
    gate.unlocked = true;
    gate.unlockedAt = now;
    obstacles.delete(`${gate.x},${gate.y}`);
    playSfx("unlock");
    triggerGlowEffect("unlock");
    addEvent(`${gate.id} pin lock released.`, "", `${timing.rating}${synchronized ? " synchronized" : ""} combo ×${combo}. +${scoreAward} score. Aqueduct passage unlocked.`);
    showToast(synchronized ? `${gate.id} SYNCHRONIZED — +${scoreAward} SCORE!` : `${gate.id} UNLOCKED — +${scoreAward} SCORE!`);
    const nextGate = LOCK_GATES.find((item) => !item.unlocked && !item.optional);
    selectedGateId = nextGate?.id ?? gate.id;
    if (nextGate) nextGate.rhythmOrigin = now;
  } else {
    addEvent(`${nodeLabel} pin accepted.`, "", `${timing.rating} — combo ×${combo}. +${scoreAward} score. ${gate.progress} / ${steps.length} pins.`);
    showToast(`${timing.rating} — COMBO ×${combo} · +${scoreAward} SCORE`);
  }
}

function handleGateTarget(id) {
  const gate = LOCK_GATES.find((item) => item.id === id);
  if (!gate) return;
  const occupant = shipAt(gate.x, gate.y);
  if (occupant?.side === "player") {
    selectedId = occupant.id;
    updateInterface();
    return;
  }
  if (occupant?.side === "enemy" && mode === "attack") {
    const attacker = selectedUnit();
    if (attacker) return attack(attacker, occupant);
  }
  selectGate(id);
}

function healthPips(unit) {
  return `<span class="ship-health">${Array.from({ length: unit.maxHp }, (_, index) => `<i class="${index < unit.hp ? (unit.hp === 1 ? "low" : "full") : ""}"></i>`).join("")}</span>`;
}

function updateHudTelemetry() {
  const pulseStatusEl = document.querySelector("#hud-pulse-status");
  const pulsePipsEl = document.querySelector("#hud-pulse-pips");
  if (pulseStatusEl && pulsePipsEl) {
    const readyCount = FLOW_NODES.filter((n) => n.cooldownTurns === 0 && n.empDisabledTurns === 0 && !nodeIsSilted(n)).length;
    const minCooldown = FLOW_NODES.filter((n) => n.cooldownTurns > 0).reduce((min, n) => Math.min(min, n.cooldownTurns), Infinity);
    pulseStatusEl.textContent = readyCount > 0
      ? `${readyCount} / ${FLOW_NODES.length} READY`
      : Number.isFinite(minCooldown) ? `COOLING ${minCooldown}T` : "BLOCKED";
    pulsePipsEl.innerHTML = FLOW_NODES.map((n) => {
      const cls = n.empDisabledTurns > 0 ? "emp" : nodeIsSilted(n) ? "silt" : n.cooldownTurns > 0 ? "cooling" : "ready";
      return `<i class="hud-pip ${cls}" title="${n.id}: ${cls.toUpperCase()}"></i>`;
    }).join("");
  }

  const progressValueEl = document.querySelector("#hud-progress-value");
  const progressDetailEl = document.querySelector("#hud-progress-detail");
  const progressBarEl = document.querySelector("#hud-progress-bar");
  if (progressValueEl && progressDetailEl && progressBarEl) {
    const openLocks = LOCK_GATES.filter((g) => g.unlocked).length;
    const ownedRelays = RELAYS.filter((r) => r.owner === "player").length;
    const total = LOCK_GATES.length + RELAYS.length;
    const pct = total ? Math.round(((openLocks + ownedRelays) / total) * 100) : 0;
    progressValueEl.textContent = `${pct}%`;
    progressDetailEl.textContent = `${openLocks}/${LOCK_GATES.length} LOCKS · ${ownedRelays}/${RELAYS.length} RELAYS`;
    progressBarEl.style.width = `${pct}%`;
  }

  const empChip = document.querySelector("#hud-emp-chip");
  if (empChip) {
    const empOffline = FLOW_NODES.filter((n) => n.empDisabledTurns > 0).length;
    const hasEmp = Boolean(LEVEL_CONFIGS[currentLevelId].empInterval);
    empChip.className = `hazard-chip ${!hasEmp ? "is-off" : empOffline > 0 ? "is-danger" : empWarningActive ? "is-warn" : "is-safe"}`;
    empChip.innerHTML = `EMP <b>${!hasEmp ? "OFF" : empOffline > 0 ? `${empOffline} JAM` : empWarningActive ? "WARN" : "CLEAR"}</b>`;
  }

  const surgeChip = document.querySelector("#hud-surge-chip");
  if (surgeChip) {
    const hasSurge = SURGE_GATES.length > 0;
    const activeSurge = SURGE_GATES.some((g) => g.active);
    surgeChip.className = `hazard-chip ${!hasSurge ? "is-off" : activeSurge ? "is-danger" : "is-warn"}`;
    surgeChip.innerHTML = `SURGE <b>${!hasSurge ? "OFF" : activeSurge ? "ACTIVE" : "PRIMED"}</b>`;
  }

  const siltChip = document.querySelector("#hud-silt-chip");
  if (siltChip) {
    const siltedCount = FLOW_NODES.filter((n) => nodeIsSilted(n)).length;
    siltChip.className = `hazard-chip ${siltedCount > 0 ? "is-warn" : "is-safe"}`;
    siltChip.innerHTML = `SILT <b>${siltedCount > 0 ? `${siltedCount} BLK` : "0"}</b>`;
  }
}

function updateInterface() {
  checkObjectiveTimeout();
  const selected = selectedUnit();
  const players = livingUnits("player");
  const controlled = RELAYS.filter((relay) => relay.owner === "player").length;
  const relayDots = document.querySelectorAll("#relay-dots i");

  if (!gameOver && controlled === RELAYS.length) {
    gameOver = true;
    missionOutcome = "win";
    missionOutcomeReason = "Both signal relays secured.";
    missionEndedAt = performance.now();
    completionRewardEarned = true;
    const reward = LEVEL_CONFIGS[currentLevelId].completionReward;
    missionScore += reward;
    showToast(`MISSION COMPLETE — +${reward.toLocaleString()} SCORE BONUS`);
    addEvent("All signal relays secured.", "", `Mission complete. +${reward.toLocaleString()} completion reward.`);
    playSfx("win");
    triggerGlowEffect("win");
  }
  if (!gameOver && players.length === 0) {
    gameOver = true;
    missionOutcome = "lose";
    missionOutcomeReason = "All fleet ships were lost.";
    missionEndedAt = performance.now();
    addEvent("Task force destroyed.", "enemy", "Mission failed.");
    showToast("MISSION FAILED — TASK FORCE LOST");
    playSfx("lose");
    triggerGlowEffect("lose");
  }
  updateScoreDisplay();

  document.querySelector("#turn-label").textContent = gameOver
    ? controlled === RELAYS.length ? "MISSION COMPLETE" : "MISSION FAILED"
    : phase === "player" ? "YOUR TURN" : livingUnits("enemy").length ? "HOSTILE TURN" : "CURRENT FLOWS";
  const turnBadge = document.querySelector(".turn-badge");
  turnBadge.classList.toggle("emp-warning", empWarningActive);
  turnBadge.title = empWarningActive ? "EMP discharge expected at the end of this turn." : "";
  document.querySelector("#turn-number").textContent = String(turn).padStart(2, "0");
  document.querySelector("#fleet-count").textContent = `${String(players.length).padStart(2, "0")} ACTIVE`;
  document.querySelector("#relay-count").textContent = `${controlled} / ${RELAYS.length}`;
  document.querySelector("#hull-value").innerHTML = `${String(players.reduce((sum, unit) => sum + unit.hp, 0)).padStart(2, "0")} <small>/ ${players.reduce((sum, unit) => sum + unit.maxHp, 0)}</small>`;
  document.querySelector("#energy-value").textContent = energy;
  document.querySelector("#relay-dots").setAttribute("aria-label", `${controlled} of ${RELAYS.length} relays controlled`);
  relayDots.forEach((dot, index) => dot.classList.toggle("owned", RELAYS[index].owner === "player"));
  updateHudTelemetry();
  document.querySelectorAll(".command-button").forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  modeLabel.textContent = mode === "move" ? "MOVE MODE" : mode === "attack" ? "ATTACK MODE" : "GUARD MODE";
  document.querySelector("#end-turn").disabled = gameOver || phase !== "player";

  fleetList.innerHTML = units.filter((unit) => unit.side === "player").map((unit) => `
    <button class="fleet-card ${unit.id === selectedId ? "selected" : ""} ${unit.hp === 0 ? "destroyed" : ""}" type="button" data-unit="${unit.id}" ${unit.hp === 0 ? "disabled" : ""} aria-label="${unit.name}, ${unit.hp} hull">
      <span class="ship-avatar">${unit.glyph}</span><span class="ship-info"><strong>${unit.name}</strong><small>${unit.className}</small>${healthPips(unit)}</span>
    </button>`).join("");

  if (selected) {
    selectedShip.innerHTML = `
      <div class="selected-top"><span class="selected-emblem">${selected.glyph}</span><span class="selected-name"><strong>${selected.name}</strong><small>${selected.className}</small></span></div>
      <div class="telemetry-grid"><div class="telemetry-item">HULL ${healthPips(selected)}</div><div class="telemetry-item">MOVE <b>${selected.moved ? "0" : selected.move}</b></div><div class="telemetry-item">WEAPONS <b>${selected.attacked ? "SPENT" : "READY"}</b></div><div class="telemetry-item">STATUS <b>${selected.guarded ? "GUARD" : "ONLINE"}</b></div></div>`;
  } else {
    selectedShip.innerHTML = `<div class="selected-top"><span class="selected-emblem">◌</span><span class="selected-name"><strong>NO SHIPS</strong><small>TASK FORCE LOST</small></span></div>`;
  }

  updateNodeControls();
  updateGateControls();
  drawMap();
  updateTutorial();
  showMissionResult();
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  cellSize = Math.min((rect.width - 28) / COLS, (rect.height - 28) / ROWS);
  mapX = (rect.width - cellSize * COLS) / 2;
  mapY = (rect.height - cellSize * ROWS) / 2;
  updateNodeControls();
  updateGateControls();
  drawMap();
}

function drawMap(time = animationTime) {
  if (!cellSize) return;
  animationTime = time;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const palette = LEVEL_PALETTES[currentLevelId];
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 105; i++) {
    const x = ((i * 97 + 31) % Math.max(1, Math.floor(width)));
    const y = ((i * 61 + 19) % Math.max(1, Math.floor(height)));
    ctx.fillStyle = i % 7 === 0 ? palette.star : palette.faintStar;
    ctx.fillRect(x, y, i % 7 === 0 ? 1.5 : 1, i % 7 === 0 ? 1.5 : 1);
  }

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? palette.tileA : palette.tileB;
      ctx.fillRect(mapX + x * cellSize + 1, mapY + y * cellSize + 1, cellSize - 2, cellSize - 2);
    }
  }
  drawWaterways(time, palette);
  drawAlternatePaths(time, palette);
  drawNodeLinks(time, palette);
  ctx.strokeStyle = palette.grid;
  ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath();
    ctx.moveTo(mapX + x * cellSize, mapY);
    ctx.lineTo(mapX + x * cellSize, mapY + ROWS * cellSize);
    ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath();
    ctx.moveTo(mapX, mapY + y * cellSize);
    ctx.lineTo(mapX + COLS * cellSize, mapY + y * cellSize);
    ctx.stroke();
  }

  const selected = selectedUnit();
  const reachable = selected && !selected.moved && mode === "move" && phase === "player" ? getReachable(selected) : new Set();
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const px = mapX + x * cellSize;
      const py = mapY + y * cellSize;
      const key = `${x},${y}`;
      const isObstacle = obstacles.has(key);
      const gate = LOCK_GATES.find((item) => item.x === x && item.y === y);
      const siltGate = SILT_GATES.find((item) => item.x === x && item.y === y);
      const surgeGate = SURGE_GATES.find((item) => item.x === x && item.y === y);
      if (gate) drawLockGate(px, py, gate, time, gate.id === selectedGateId);
      else if (siltGate) drawSiltedFloodgate(px, py, time);
      else if (isObstacle) drawAsteroid(px, py);
      if (surgeGate) drawSurgeFloodgate(px, py, time, surgeGate.active);
      if (reachable.has(key)) {
        ctx.fillStyle = "rgba(76, 201, 191, .11)";
        ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
        ctx.strokeStyle = "rgba(102, 225, 223, .6)";
        ctx.lineWidth = 1;
        ctx.strokeRect(px + 3, py + 3, cellSize - 6, cellSize - 6);
        ctx.fillStyle = "#8ce5df";
        ctx.beginPath();
        ctx.arc(px + cellSize / 2, py + cellSize / 2, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      const relay = relayAt(x, y);
      if (relay) drawRelay(px, py, relay.owner);
      if (x === 0 || y === 0) {
        ctx.fillStyle = "#667287";
        ctx.font = `8px "DM Mono", monospace`;
        if (x === 0) ctx.fillText(String.fromCharCode(65 + y), px + 4, py + 11);
        if (y === 0) ctx.fillText(String(x + 1).padStart(2, "0"), px + 4, py + cellSize - 4);
      }
    }
  }
  for (const node of FLOW_NODES) {
    const empWarning = empWarningActive && node.id === lastActivatedNodeId;
    const silted = SILT_GATES.some((gate) => gate.x === node.x && gate.y === node.y);
    drawFlowNode(node.x, node.y, node.active, node.activatedAt, node.pulseAt, node.cooldownTurns, time, palette.node, empWarning, node.empDisabledTurns, silted);
  }

  if (selected && mode === "attack" && !selected.attacked) {
    for (const enemy of livingUnits("enemy")) {
      if (distance(selected, enemy) <= 2) {
        ctx.strokeStyle = "rgba(248, 107, 124, .72)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(mapX + (enemy.x + .5) * cellSize, mapY + (enemy.y + .5) * cellSize, cellSize * .43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  for (const unit of units) if (unit.hp > 0) drawUnit(unit, unit.id === selectedId);
  drawFrame(width, height);
}

function drawWaterways(time, palette) {
  const centerY = mapY + ROWS * cellSize / 2;
  const phases = [-Math.PI / 3, Math.PI / 3, Math.PI];
  for (let lane = 0; lane < phases.length; lane++) {
    const phase = phases[lane];
    const swell = (Math.sin(time / 1250 + lane * 1.8) + 1) / 2;
    const amplitude = cellSize * (1.55 + swell * .6);
    const path = new Path2D();
    const steps = COLS * 10;
    for (let step = 0; step <= steps; step++) {
      const progress = step / steps;
      const x = mapX + progress * COLS * cellSize;
      const y = centerY + Math.sin(progress * Math.PI + phase) * amplitude;
      if (step === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
    drawFlowChannel(path, time, palette, .86 + swell * .28, 1);
    drawFlowParticles(time, palette, phase, amplitude, centerY, lane);
  }
}

function drawFlowParticles(time, palette, phase, amplitude, centerY, lane) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let index = 0; index < 7; index++) {
    const progress = (time / (5200 + lane * 350) + index / 7 + lane * .17) % 1;
    const x = mapX + progress * COLS * cellSize;
    const y = centerY + Math.sin(progress * Math.PI + phase) * amplitude;
    const shimmer = .35 + (Math.sin(time / 155 + index * 2.1 + lane) + 1) * .28;
    const radius = cellSize * (.022 + shimmer * .012);
    ctx.globalAlpha = shimmer;
    ctx.fillStyle = palette.waterShine;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = palette.waterShine;
    ctx.lineWidth = Math.max(.7, cellSize * .018);
    ctx.beginPath();
    ctx.moveTo(x - cellSize * .18, y);
    ctx.lineTo(x - radius, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAlternatePaths(time, palette) {
  const branches = LEVEL_CONFIGS[currentLevelId].alternatePaths ?? [];
  for (let index = 0; index < branches.length; index++) {
    const branch = branches[index];
    const points = branch.points.map(([x, y]) => ({ x: mapX + x * cellSize, y: mapY + y * cellSize }));
    const path = new Path2D();
    path.moveTo(points[0].x, points[0].y);
    for (let index = 0; index < points.length - 1; index++) {
      const previous = points[Math.max(0, index - 1)];
      const start = points[index];
      const end = points[index + 1];
      const next = points[Math.min(points.length - 1, index + 2)];
      path.bezierCurveTo(
        start.x + (end.x - previous.x) / 6,
        start.y + (end.y - previous.y) / 6,
        end.x - (next.x - start.x) / 6,
        end.y - (next.y - start.y) / 6,
        end.x,
        end.y,
      );
    }
    const gate = LOCK_GATES.find((item) => item.id === branch.gateId);
    const swell = (Math.sin(time / 1250 + index * 1.8 + 1.4) + 1) / 2;
    drawFlowChannel(path, time, palette, .62 * (.86 + swell * .28), gate?.unlocked ? .95 : .3);
  }
}

function drawFlowChannel(path, time, palette, widthScale, opacity) {
  const centerY = mapY + ROWS * cellSize / 2;
  const gradient = ctx.createLinearGradient(mapX, centerY, mapX + COLS * cellSize, centerY);
  gradient.addColorStop(0, palette.water[0]);
  gradient.addColorStop(.48, palette.water[1]);
  gradient.addColorStop(1, palette.water[2]);
  ctx.save();
  ctx.globalAlpha *= opacity;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = palette.waterEdge;
  ctx.lineWidth = cellSize * .82 * widthScale;
  ctx.stroke(path);
  ctx.shadowColor = palette.waterShadow;
  ctx.shadowBlur = cellSize * .24 * widthScale;
  ctx.strokeStyle = "#10435e";
  ctx.lineWidth = cellSize * .66 * widthScale;
  ctx.stroke(path);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = gradient;
  ctx.lineWidth = cellSize * .5 * widthScale;
  ctx.stroke(path);
  ctx.strokeStyle = palette.waterRipple;
  ctx.lineWidth = cellSize * .29 * widthScale;
  ctx.stroke(path);
  ctx.setLineDash([cellSize * .19 * widthScale, cellSize * .3 * widthScale]);
  ctx.lineDashOffset = -time / palette.flowSpeed;
  ctx.strokeStyle = palette.waterShine;
  ctx.lineWidth = Math.max(1, cellSize * .035 * widthScale);
  ctx.stroke(path);
  ctx.restore();
}

function drawNodeLinks(time, palette) {
  networkPulses.splice(0, networkPulses.length, ...networkPulses.filter((pulse) => time - pulse.at < 700));
  for (const [fromId, toId] of levelNodeLinks()) {
    const from = FLOW_NODES.find((node) => node.id === fromId);
    const to = FLOW_NODES.find((node) => node.id === toId);
    if (!from || !to) continue;
    const start = { x: mapX + (from.x + .5) * cellSize, y: mapY + (from.y + .5) * cellSize };
    const end = { x: mapX + (to.x + .5) * cellSize, y: mapY + (to.y + .5) * cellSize };
    const control = {
      x: (start.x + end.x) / 2 + (end.y - start.y) * .12,
      y: (start.y + end.y) / 2 - (end.x - start.x) * .12,
    };
    const connected = from.active && to.active
      && from.empDisabledTurns === 0 && to.empDisabledTurns === 0
      && !nodeIsSilted(from) && !nodeIsSilted(to);
    ctx.save();
    ctx.globalAlpha = connected ? .72 : .28;
    ctx.strokeStyle = connected ? palette.node : "#789aa8";
    ctx.shadowColor = connected ? palette.node : "transparent";
    ctx.shadowBlur = connected ? cellSize * .12 : 0;
    ctx.lineWidth = Math.max(1, cellSize * (connected ? .035 : .018));
    ctx.setLineDash(connected ? [] : [cellSize * .08, cellSize * .13]);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(control.x, control.y, end.x, end.y);
    ctx.stroke();
    ctx.setLineDash([]);
    const pulse = networkPulses.find((item) => item.fromId === fromId && item.toId === toId || item.fromId === toId && item.toId === fromId);
    if (pulse) {
      const progress = Math.min(1, Math.max(0, (time - pulse.at) / 650));
      const t = pulse.fromId === fromId ? progress : 1 - progress;
      const inverse = 1 - t;
      const x = inverse * inverse * start.x + 2 * inverse * t * control.x + t * t * end.x;
      const y = inverse * inverse * start.y + 2 * inverse * t * control.y + t * t * end.y;
      ctx.fillStyle = palette.node;
      ctx.shadowBlur = cellSize * .2;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1.8, cellSize * .045), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawLockGate(px, py, gate, time, selected) {
  const inset = cellSize * .19;
  const openProgress = gate.unlocked ? (reducedMotion.matches ? 1 : Math.min(1, Math.max(0, (time - gate.unlockedAt) / 650))) : 0;
  const color = gate.unlocked ? "#72ffd4" : "#ff63cb";
  const pulse = .68 + Math.sin(time / 190) * .2;
  ctx.save();
  if (!gate.unlocked) {
    ctx.fillStyle = "rgba(30, 13, 30, .94)";
    ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
  } else {
    ctx.fillStyle = "rgba(34, 112, 100, .12)";
    ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
  }
  ctx.shadowColor = color;
  ctx.shadowBlur = cellSize * .28;
  ctx.strokeStyle = gate.unlocked ? `${color}ce` : `rgba(255, 105, 210, ${selected ? Math.min(1, pulse + .15) : pulse})`;
  ctx.lineWidth = Math.max(1, cellSize * .035);
  ctx.strokeRect(px + inset, py + inset, cellSize - inset * 2, cellSize - inset * 2);
  for (let bar = 0; bar < 3; bar++) {
    const centerOffset = bar - 1;
    const x = px + cellSize * (.38 + bar * .12) + centerOffset * openProgress * cellSize * .24;
    ctx.beginPath();
    ctx.moveTo(x, py + cellSize * .36);
    ctx.lineTo(x, py + cellSize * .64);
    ctx.stroke();
  }
  ctx.shadowBlur = cellSize * .2;
  const gateSteps = gatePinSteps(gate);
  const pinCount = gateSteps.reduce((count, step) => count + (Array.isArray(step) ? step.length : 1), 0);
  const acceptedPins = gateSteps.slice(0, gate.progress).reduce((count, step) => count + (Array.isArray(step) ? step.length : 1), 0);
  for (let pin = 0; pin < pinCount; pin++) {
    ctx.fillStyle = gate.unlocked || pin < acceptedPins ? color : "#57324f";
    ctx.beginPath();
    ctx.arc(px + cellSize * (.5 + (pin - (pinCount - 1) / 2) * .13), py + cellSize * .22, Math.max(1, cellSize * .035), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = gate.unlocked ? "#d4fff1" : "#ffe0f3";
  ctx.beginPath();
  ctx.arc(px + cellSize / 2, py + cellSize * .78, Math.max(1.4, cellSize * .035), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = gate.unlocked ? color : "#ffc3ed";
  ctx.font = `${Math.max(6, cellSize * .095)}px "DM Mono", monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(gate.id.slice(-2), px + cellSize / 2, py + cellSize * .85);
  if (gate.unlocked && gate.unlockedAt && time >= gate.unlockedAt && time - gate.unlockedAt < 1000) {
    const progress = (time - gate.unlockedAt) / 1000;
    ctx.globalAlpha = 1 - progress;
    ctx.strokeStyle = "#8fffe0";
    ctx.lineWidth = 2;
    ctx.strokeRect(px + inset * (1 - progress), py + inset * (1 - progress), cellSize - inset * 2 * (1 - progress), cellSize - inset * 2 * (1 - progress));
  }
  ctx.restore();
}

function drawFlowNode(x, y, active, activatedAt, pulseAt, cooldownTurns, time, color, empWarning, empDisabledTurns, silted) {
  const cx = mapX + (x + .5) * cellSize;
  const cy = mapY + (y + .5) * cellSize;
  const pulse = active ? .84 + Math.sin(time / (cooldownTurns ? 430 : 180) + x) * .16 : .65 + Math.sin(time / 250 + x) * .28;
  const statusColor = empDisabledTurns > 0 ? "#eea66f" : silted ? "#d59a64" : empWarning ? "#ffe08b" : color;
  ctx.save();
  ctx.globalAlpha = empDisabledTurns > 0 ? .62 + Math.sin(time / 160) * .12 : pulse;
  ctx.shadowColor = statusColor;
  ctx.shadowBlur = active ? cellSize * .4 : cellSize * .28;
  ctx.strokeStyle = statusColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, cellSize * (active ? .17 : .13), 0, Math.PI * 2);
  ctx.stroke();
  if (active) {
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * (.24 + Math.sin(time / 210 + x) * .025), 0, Math.PI * 2);
    ctx.stroke();
  }
  if (empWarning || empDisabledTurns > 0 || silted) {
    ctx.globalAlpha = empDisabledTurns > 0 ? .9 : .72 + Math.sin(time / 130) * .2;
    ctx.strokeStyle = statusColor;
    ctx.lineWidth = Math.max(1, cellSize * .035);
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * (empDisabledTurns > 0 || silted ? .32 : .34 + Math.sin(time / 150) * .035), 0, Math.PI * 2);
    ctx.stroke();
    if (empDisabledTurns > 0 || silted) {
      const mark = cellSize * .08;
      ctx.beginPath();
      ctx.moveTo(cx - mark, cy - mark);
      ctx.lineTo(cx + mark, cy + mark);
      ctx.moveTo(cx + mark, cy - mark);
      ctx.lineTo(cx - mark, cy + mark);
      ctx.stroke();
    }
  }
  ctx.fillStyle = statusColor;
  ctx.beginPath();
  ctx.arc(cx, cy, Math.max(1.8, cellSize * (active ? .075 : .055)), 0, Math.PI * 2);
  ctx.fill();
  if (activatedAt && time >= activatedAt && time - activatedAt < 1000) {
    const progress = (time - activatedAt) / 1000;
    ctx.globalAlpha = 1 - progress;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * (.2 + progress * .75), 0, Math.PI * 2);
    ctx.stroke();
  }
  if (pulseAt && time >= pulseAt && time - pulseAt < 900) {
    const progress = (time - pulseAt) / 900;
    ctx.globalAlpha = 1 - progress;
    ctx.lineWidth = Math.max(1, cellSize * .045);
    ctx.strokeStyle = "#d7ffff";
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * (.28 + progress * 1.25), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawAsteroid(px, py) {
  const cx = px + cellSize * .51;
  const cy = py + cellSize * .52;
  const r = cellSize * .27;
  ctx.fillStyle = "#252b36";
  ctx.strokeStyle = "#3a4351";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - r * .7, cy - r * .2);
  ctx.lineTo(cx - r * .2, cy - r);
  ctx.lineTo(cx + r * .7, cy - r * .65);
  ctx.lineTo(cx + r, cy + r * .15);
  ctx.lineTo(cx + r * .35, cy + r * .8);
  ctx.lineTo(cx - r * .62, cy + r * .65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#616b7a";
  ctx.fillRect(cx - r * .25, cy - r * .15, 2, 2);
}

function drawSiltedFloodgate(px, py, time) {
  const inset = cellSize * .12;
  const pulse = .72 + Math.sin(time / 380) * .12;
  ctx.save();
  ctx.fillStyle = "rgba(28, 25, 27, .96)";
  ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
  ctx.fillStyle = "rgba(126, 83, 49, .62)";
  ctx.beginPath();
  ctx.moveTo(px + inset, py + cellSize * .68);
  ctx.quadraticCurveTo(px + cellSize * .48, py + cellSize * .53, px + cellSize - inset, py + cellSize * .7);
  ctx.lineTo(px + cellSize - inset, py + cellSize - inset);
  ctx.lineTo(px + inset, py + cellSize - inset);
  ctx.closePath();
  ctx.fill();
  ctx.shadowColor = "#e5a05e";
  ctx.shadowBlur = cellSize * .16;
  ctx.strokeStyle = `rgba(237, 173, 111, ${pulse})`;
  ctx.lineWidth = Math.max(1.2, cellSize * .045);
  ctx.strokeRect(px + inset, py + inset, cellSize - inset * 2, cellSize - inset * 2);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#a57954";
  ctx.lineWidth = Math.max(1.4, cellSize * .055);
  for (const fraction of [.34, .51, .68]) {
    const barX = px + cellSize * fraction;
    ctx.beginPath();
    ctx.moveTo(barX, py + cellSize * .2);
    ctx.lineTo(barX, py + cellSize * .71);
    ctx.stroke();
  }
  ctx.strokeStyle = "#e5a05e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(px + cellSize * .25, py + cellSize * .24);
  ctx.lineTo(px + cellSize * .75, py + cellSize * .24);
  ctx.moveTo(px + cellSize * .29, py + cellSize * .3);
  ctx.lineTo(px + cellSize * .71, py + cellSize * .3);
  ctx.stroke();
  ctx.fillStyle = "#f4bd81";
  ctx.font = `${Math.max(5, cellSize * .085)}px "DM Mono", monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SILT", px + cellSize / 2, py + cellSize * .88);
  ctx.restore();
}

function drawSurgeFloodgate(px, py, time, active) {
  const inset = cellSize * .12;
  const pulse = .68 + Math.sin(time / 180) * .2;
  const color = active ? "#ff638d" : "#ffd16a";
  ctx.save();
  ctx.fillStyle = active ? "rgba(91, 20, 54, .82)" : "rgba(76, 57, 24, .72)";
  ctx.fillRect(px + 2, py + 2, cellSize - 4, cellSize - 4);
  ctx.shadowColor = color;
  ctx.shadowBlur = cellSize * .2;
  ctx.strokeStyle = color;
  ctx.globalAlpha = pulse;
  ctx.lineWidth = Math.max(1.4, cellSize * .05);
  ctx.strokeRect(px + inset, py + inset, cellSize - inset * 2, cellSize - inset * 2);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = active ? "#ff9bb4" : "#ffe5a0";
  ctx.lineWidth = Math.max(1.5, cellSize * .06);
  for (const fraction of [.35, .5, .65]) {
    const barX = px + cellSize * fraction;
    ctx.beginPath();
    ctx.moveTo(barX, py + cellSize * .2);
    ctx.lineTo(barX, py + cellSize * .66);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.font = `${Math.max(5, cellSize * .078)}px "DM Mono", monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(active ? "FLOOD" : "WARN", px + cellSize / 2, py + cellSize * .86);
  ctx.restore();
}

function drawRelay(px, py, owner) {
  const cx = px + cellSize / 2;
  const cy = py + cellSize / 2;
  const color = owner === "enemy" ? "#ff63cb" : "#75f0ed";
  ctx.strokeStyle = color;
  ctx.globalAlpha = .86;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, cellSize * .3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, cy - cellSize * .16);
  ctx.lineTo(cx + cellSize * .14, cy);
  ctx.lineTo(cx, cy + cellSize * .16);
  ctx.lineTo(cx - cellSize * .14, cy);
  ctx.closePath();
  ctx.fillStyle = `${color}32`;
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawUnit(unit, isSelected) {
  const cx = mapX + (unit.x + .5) * cellSize;
  const cy = mapY + (unit.y + .5) * cellSize;
  const radius = cellSize * .23;
  const color = unit.side === "player" ? "#61c9fa" : "#f37686";
  ctx.save();
  if (unit.stunned) {
    ctx.strokeStyle = "#b8ffff";
    ctx.shadowColor = "#7dfbff";
    ctx.shadowBlur = 12;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * (.37 + Math.sin(animationTime / 95) * .025), -.3, Math.PI * 1.7);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
  }
  if (isSelected) {
    ctx.strokeStyle = "#66e1df";
    ctx.globalAlpha = reducedMotion.matches ? .65 : .55 + Math.sin(animationTime / 240) * .2;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, cellSize * .41, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  ctx.shadowColor = color;
  ctx.shadowBlur = isSelected ? 15 : 8;
  ctx.fillStyle = unit.side === "player" ? "#142a39" : "#341e2a";
  ctx.strokeStyle = color;
  ctx.lineWidth = isSelected ? 1.6 : 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy - radius);
  ctx.lineTo(cx + radius * .8, cy - radius * .12);
  ctx.lineTo(cx + radius * .58, cy + radius * .58);
  ctx.lineTo(cx, cy + radius);
  ctx.lineTo(cx - radius * .58, cy + radius * .58);
  ctx.lineTo(cx - radius * .8, cy - radius * .12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = color;
  ctx.font = `bold ${Math.max(10, cellSize * .25)}px "Barlow Condensed", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(unit.glyph, cx, cy);
  const pipWidth = Math.min(4, cellSize * .055);
  const gap = 2;
  const barWidth = unit.maxHp * pipWidth + (unit.maxHp - 1) * gap;
  for (let i = 0; i < unit.maxHp; i++) {
    ctx.fillStyle = i < unit.hp ? (unit.side === "player" ? "#76d8ce" : "#f18b91") : "#393d49";
    ctx.fillRect(cx - barWidth / 2 + i * (pipWidth + gap), cy + radius + 4, pipWidth, 2);
  }
  if (isSelected) {
    ctx.fillStyle = "#c3ece8";
    ctx.font = `8px "DM Mono", monospace`;
    ctx.fillText(unit.name, cx, cy + radius + 16);
  } else if (unit.stunned) {
    ctx.fillStyle = "#b8ffff";
    ctx.font = `7px "DM Mono", monospace`;
    ctx.fillText("JAM", cx, cy + radius + 13);
  }
  ctx.restore();
}

function drawFrame(width, height) {
  const corner = 9;
  ctx.strokeStyle = "#5a768274";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, corner); ctx.lineTo(0, 0); ctx.lineTo(corner, 0);
  ctx.moveTo(width - corner, 0); ctx.lineTo(width, 0); ctx.lineTo(width, corner);
  ctx.moveTo(0, height - corner); ctx.lineTo(0, height); ctx.lineTo(corner, height);
  ctx.moveTo(width - corner, height); ctx.lineTo(width, height); ctx.lineTo(width, height - corner);
  ctx.stroke();
}

const isTileBlocked = (x, y) => x < 0 || x >= COLS || y < 0 || y >= ROWS || obstacles.has(`${x},${y}`) || Boolean(shipAt(x, y));

function getReachable(unit) {
  const found = new Set();
  const queue = [{ x: unit.x, y: unit.y, steps: 0 }];
  const visited = new Set([`${unit.x},${unit.y}`]);
  while (queue.length) {
    const current = queue.shift();
    if (current.steps > 0) found.add(`${current.x},${current.y}`);
    if (current.steps === unit.move) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = current.x + dx;
      const y = current.y + dy;
      const key = `${x},${y}`;
      if (visited.has(key) || isTileBlocked(x, y)) continue;
      visited.add(key);
      queue.push({ x, y, steps: current.steps + 1 });
    }
  }
  return found;
}

function setMode(nextMode) {
  if (phase !== "player" || gameOver) return;
  mode = nextMode;
  drawMap();
  document.querySelectorAll(".command-button").forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  modeLabel.textContent = mode === "move" ? "MOVE MODE" : mode === "attack" ? "ATTACK MODE" : "GUARD MODE";
}

function captureRelays() {
  for (const relay of RELAYS) {
    const occupant = shipAt(relay.x, relay.y);
    if (occupant && relay.owner !== occupant.side) {
      relay.owner = occupant.side;
      if (relay.owner === "player") {
        missionScore += 200;
        addEvent("Signal relay secured.", "", "Friendly control established; +200 score.");
      }
      if (relay.owner === "enemy") addEvent("Signal relay lost.", "enemy", "Hostile control established.");
    }
  }
}

function getTutorialContent() {
  const openGates = LOCK_GATES.filter((gate) => gate.unlocked).length;
  const gate = LOCK_GATES.find((item) => !item.unlocked);
  if (gate) {
    return {
      key: gate.id,
      title: `STEP ${openGates + 1} · ${gate.id}`,
      tips: [
        `Follow the short code shown above the map: ${gate.sequence.join(" → ")}.`,
        "Tap the matching glowing node as the needle crosses the wide mint window. The training beat is slow and forgiving.",
        "A node's first pulse adds 25 energy. Pins still register while its magnetic coil cools down.",
        "Drag a node to an open tile to reposition it around silted floodgates. Arrow keys also move a focused node.",
      ],
    };
  }
  const relaysOwned = RELAYS.filter((relay) => relay.owner === "player").length;
  if (relaysOwned < RELAYS.length) {
    return {
      key: `relays-${relaysOwned}`,
      title: "STEP 4 · SIGNAL RELAYS",
      tips: [
        "Select a ship, choose Move, then click one of its highlighted reachable tiles.",
        "Move a ship onto each glowing relay marker to claim it. The relays are at grid C-06 and F-08.",
        "Use End Turn to refresh your fleet's movement. This training route has no hostiles, so take your time.",
        "Floodgates block movement; reposition solenoid nodes onto clear tiles to keep your pulse coverage useful.",
      ],
    };
  }
  return {
    key: "complete",
    title: "TRAINING COMPLETE",
    tips: [
      "Both relays are secure. You have learned movement, solenoid timing, and pin-lock gates.",
      "Tactical adds optional bypasses, synchronized locks, hostiles, and EMP interference. For a harder test, Deluge adds six nodes, faster EMP strikes, and timed flood surges.",
    ],
  };
}

function updateTutorial() {
  const card = document.querySelector("#tutorial-card");
  const toggle = document.querySelector("#guide-toggle");
  const guided = currentLevelId === "beginner";
  toggle.hidden = !guided;
  if (!guided) {
    card.hidden = true;
    return;
  }

  toggle.textContent = tutorialVisible ? "HIDE GUIDE" : "SHOW GUIDE";
  toggle.setAttribute("aria-pressed", String(tutorialVisible));
  const content = getTutorialContent();
  if (content.key !== tutorialStageKey) {
    tutorialStageKey = content.key;
    tutorialHintIndex = 0;
  }
  card.hidden = !tutorialVisible;
  document.querySelector("#tutorial-title").textContent = content.title;
  document.querySelector("#tutorial-copy").textContent = content.tips[tutorialHintIndex];
  document.querySelector("#tutorial-progress").textContent = `${content.key === "complete" ? "COMPLETE" : content.title.split(" · ")[0]} · HINT ${tutorialHintIndex + 1}/${content.tips.length}`;
}

function animateMissionTransition() {
  if (reducedMotion.matches) return;
  const commandCenter = document.querySelector(".command-center");
  commandCenter.classList.remove("mission-entering");
  void commandCenter.offsetWidth;
  commandCenter.classList.add("mission-entering");
  clearTimeout(missionTransitionTimer);
  missionTransitionTimer = setTimeout(() => commandCenter.classList.remove("mission-entering"), 430);
}

function openLevelMenu() {
  if (phase !== "player" && !gameOver) {
    showToast("Wait until your turn to select a mission.");
    return;
  }
  pauseObjectiveTimer();
  levelMenuClose.hidden = !hasStartedGame;
  document.querySelectorAll(".level-choice").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.levelChoice === currentLevelId));
  });
  document.body.classList.add("menu-open");
  if (!levelMenu.open) levelMenu.showModal();
}

function closeLevelMenu() {
  if (!levelMenu.open || levelMenu.classList.contains("is-closing")) return;
  levelMenu.classList.add("is-closing");
  clearTimeout(menuCloseTimer);
  menuCloseTimer = setTimeout(() => {
    levelMenu.close();
    levelMenu.classList.remove("is-closing");
    document.body.classList.remove("menu-open");
    resumeObjectiveTimer();
    if (hasStartedGame) document.querySelector("#open-level-menu").focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 240);
}

function initializeLevel(levelId) {
  resetLevelState(levelId);
  eventList.replaceChildren();
  updateLevelPresentation();
  createNodeControls();
  createGateControls();
  for (const [message, type, detail] of LEVEL_CONFIGS[levelId].events) addEvent(message, type, detail);
  startObjectiveTimer();
  updateInterface();
  animateMissionTransition();
}

function selectLevel(levelId) {
  if (!LEVEL_CONFIGS[levelId]) return;
  if (levelId === currentLevelId) {
    if (gameOver) restartCurrentLevel();
    return;
  }
  if (phase !== "player" && !gameOver) {
    showToast("Wait until your turn to change levels.");
    return;
  }
  initializeLevel(levelId);
  showToast(`${LEVEL_CONFIGS[levelId].title} ready.`);
}

function restartCurrentLevel() {
  const config = LEVEL_CONFIGS[currentLevelId];
  initializeLevel(currentLevelId);
  if (resultDialog.open) resultDialog.close();
  showToast(`${config.title} restarted.`);
}

function handleMapClick(event) {
  if (phase !== "player" || gameOver) return;
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((event.clientX - rect.left - mapX) / cellSize);
  const y = Math.floor((event.clientY - rect.top - mapY) / cellSize);
  if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return;
  const occupant = shipAt(x, y);
  const selected = selectedUnit();

  if (occupant?.side === "player") {
    selectedId = occupant.id;
    updateInterface();
    return;
  }
  const gate = LOCK_GATES.find((item) => item.x === x && item.y === y);
  if (gate && !gate.unlocked && !occupant) return selectGate(gate.id);
  const clickedNode = FLOW_NODES.find((node) => {
    const nodeX = mapX + (node.x + .5) * cellSize;
    const nodeY = mapY + (node.y + .5) * cellSize;
    return Math.hypot(event.clientX - rect.left - nodeX, event.clientY - rect.top - nodeY) <= cellSize * .28;
  });
  if (clickedNode) return activateNode(clickedNode.id);
  if (!selected) return;

  if (mode === "move") {
    if (selected.moved) return showToast(`${selected.name} has already moved.`);
    if (!getReachable(selected).has(`${x},${y}`)) return showToast("Destination out of range or obstructed.");
    selected.x = x;
    selected.y = y;
    selected.moved = true;
    energy = Math.max(0, energy - 5);
    captureRelays();
    addEvent(`${selected.name} repositioned.`, "", `Grid ${String.fromCharCode(65 + y)}-${String(x + 1).padStart(2, "0")}.`);
    mode = "attack";
    updateInterface();
    return;
  }
  if (mode === "attack") {
    if (occupant?.side === "enemy") return attack(selected, occupant);
    return showToast("Select a hostile ship in weapons range.");
  }
  if (mode === "guard") {
    if (selected.guarded) return showToast(`${selected.name} is already guarding.`);
    selected.guarded = true;
    selected.moved = true;
    selected.attacked = true;
    addEvent(`${selected.name} taking defensive stance.`, "", "Hull protected.");
    showToast(`${selected.name} is guarding.`);
    updateInterface();
  }
}

function attack(attacker, target) {
  if (attacker.attacked) return showToast(`${attacker.name} weapons are spent.`);
  if (distance(attacker, target) > 2) return showToast("Target is outside weapons range.");
  target.hp = Math.max(0, target.hp - 1);
  attacker.attacked = true;
  energy = Math.max(0, energy - 10);
  const scoreReward = target.hp === 0 ? 150 : 50;
  missionScore += scoreReward;
  addEvent(`${attacker.name} hit ${target.name}.`, target.hp === 0 ? "" : "enemy", target.hp === 0 ? `Hostile neutralized; +${scoreReward} score.` : `${target.hp} hull remaining; +${scoreReward} score.`);
  if (target.hp === 0) {
    showToast(`${target.name} neutralized · +${scoreReward} SCORE`);
    if (selectedId === target.id) selectedId = livingUnits("player")[0]?.id ?? null;
  } else {
    showToast(`${target.name} hit — ${target.hp} hull remaining · +${scoreReward} SCORE`);
  }
  updateInterface();
}

function warnForEmp() {
  empWarningActive = true;
  const target = FLOW_NODES.find((node) => node.id === lastActivatedNodeId);
  const targetText = target ? `${target.id} marked for interference on turn ${String(turn + 1).padStart(2, "0")}.` : `Interference on turn ${String(turn + 1).padStart(2, "0")} will target the last-used solenoid.`;
  addEvent("EMP charge detected.", "enemy", targetText);
  showToast(target ? `${target.id} EMP WARNING — STRIKE NEXT TURN` : "EMP WARNING — SOLENOID INTERFERENCE NEXT TURN");
}

function dischargeEmp() {
  empWarningActive = false;
  playSfx("emp");
  triggerGlowEffect("emp");
  const target = FLOW_NODES.find((node) => node.id === lastActivatedNodeId);
  if (!target) {
    addEvent("EMP discharged.", "enemy", "No solenoid signal detected; no node disabled.");
    showToast("EMP DISCHARGED — NO SOLENOID SIGNAL");
    return;
  }
  target.empDisabledTurns = EMP_DISABLE_TURNS;
  addEvent("EMP discharged.", "enemy", `${target.id} offline for ${EMP_DISABLE_TURNS} turns. Pulse and pin input disabled.`);
  showToast(`${target.id} DISABLED BY EMP — ${EMP_DISABLE_TURNS} TURN COOLDOWN`);
}

function enemyTurn() {
  if (phase !== "player" || gameOver) return;
  const hostilePresence = livingUnits("enemy").length > 0;
  phase = "enemy";
  updateInterface();
  showToast(hostilePresence ? "Hostile fleet movement detected." : "Aqueduct current refreshing.");
  enemyTurnTimer = setTimeout(() => {
    enemyTurnTimer = undefined;
    if (gameOver || phase !== "enemy") return;
    for (const enemy of livingUnits("enemy")) {
      if (enemy.stunned) {
        enemy.stunned = false;
        addEvent(`${enemy.name} disrupted by magnetic pulse.`, "", "Hostile action skipped.");
        continue;
      }
      const targets = livingUnits("player").sort((a, b) => distance(enemy, a) - distance(enemy, b));
      if (!targets.length) break;
      const target = targets[0];
      if (distance(enemy, target) <= 2) {
        target.hp = Math.max(0, target.hp - 1);
        enemy.attacked = true;
        addEvent(`${enemy.name} fired on ${target.name}.`, "enemy", target.hp === 0 ? "Ship lost." : `${target.hp} hull remaining.`);
        if (target.hp === 0 && selectedId === target.id) selectedId = livingUnits("player").find((unit) => unit.id !== target.id)?.id ?? null;
        continue;
      }
      const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        .map(([dx, dy]) => ({ x: enemy.x + dx, y: enemy.y + dy }))
        .filter((point) => point.x >= 0 && point.x < COLS && point.y >= 0 && point.y < ROWS && !obstacles.has(`${point.x},${point.y}`) && !shipAt(point.x, point.y))
        .sort((a, b) => distance(a, target) - distance(b, target));
      if (steps.length && distance(steps[0], target) < distance(enemy, target)) {
        enemy.x = steps[0].x;
        enemy.y = steps[0].y;
        addEvent(`${enemy.name} advancing.`, "enemy", "Hostile movement detected.");
      }
    }
    for (const node of FLOW_NODES) {
      if (node.cooldownTurns > 0) node.cooldownTurns -= 1;
      if (node.empDisabledTurns > 0) {
        node.empDisabledTurns -= 1;
        if (node.empDisabledTurns === 0) {
          addEvent(`${node.id} EMP lockout cleared.`, "", "Solenoid back online.");
          showToast(`${node.id} BACK ONLINE — EMP COOLDOWN CLEARED`);
        }
      }
    }
    captureRelays();
    turn += 1;
    const empInterval = LEVEL_CONFIGS[currentLevelId].empInterval;
    if (empInterval) {
      if (turn % empInterval === empInterval - 1) warnForEmp();
      else if (turn % empInterval === 0) dischargeEmp();
    }
    setSurgePhase(SURGE_GATES.length > 0 && turn % 2 === 0);
    phase = "player";
    for (const unit of units) {
      unit.moved = false;
      unit.attacked = false;
      unit.guarded = false;
    }
    mode = "move";
    addEvent(hostilePresence ? "Command channel restored." : "Fleet ready.", "", `Turn ${String(turn).padStart(2, "0")} — your orders.`);
    updateInterface();
  }, 450);
}

function animateMap(time) {
  drawMap(time);
  updateGateBeat(time);
  if (!reducedMotion.matches) requestAnimationFrame(animateMap);
}

canvas.addEventListener("click", handleMapClick);
canvas.addEventListener("mousemove", (event) => {
  const rect = canvas.getBoundingClientRect();
  const px = event.clientX - rect.left;
  const py = event.clientY - rect.top;
  const x = Math.floor((px - mapX) / cellSize);
  const y = Math.floor((py - mapY) / cellSize);
  const inBounds = x >= 0 && x < COLS && y >= 0 && y < ROWS;
  coordsLabel.textContent = inBounds ? `GRID ${String.fromCharCode(65 + y)}-${String(x + 1).padStart(2, "0")}` : "GRID —";
  if (!inBounds || phase !== "player" || gameOver) {
    canvas.style.cursor = "crosshair";
    return;
  }
  const occupant = shipAt(x, y);
  const selected = selectedUnit();
  const hoveringNode = FLOW_NODES.some((node) => Math.hypot(px - (mapX + (node.x + .5) * cellSize), py - (mapY + (node.y + .5) * cellSize)) <= cellSize * .32);
  const hoveringGate = LOCK_GATES.some((item) => !item.unlocked && item.x === x && item.y === y);
  const reachable = mode === "move" && selected && !selected.moved && getReachable(selected).has(`${x},${y}`);
  const attackable = mode === "attack" && selected && !selected.attacked && occupant?.side === "enemy" && distance(selected, occupant) <= 2;
  canvas.style.cursor = (occupant?.side === "player" || hoveringNode || hoveringGate || reachable || attackable) ? "pointer" : "crosshair";
});
canvas.addEventListener("mouseleave", () => {
  coordsLabel.textContent = "GRID —";
  canvas.style.cursor = "crosshair";
});
fleetList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-unit]");
  if (!card || phase !== "player") return;
  selectedId = card.dataset.unit;
  updateInterface();
});
document.querySelectorAll(".command-button").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));
document.querySelector("#end-turn").addEventListener("click", enemyTurn);
document.querySelector("#restart-mission").addEventListener("click", restartCurrentLevel);
document.querySelector("#result-replay").addEventListener("click", restartCurrentLevel);
document.querySelector("#result-mission-select").addEventListener("click", () => {
  resultDialog.close();
  openLevelMenu();
});
resultDialog.addEventListener("cancel", (event) => event.preventDefault());
document.querySelector("#center-map").addEventListener("click", () => {
  canvas.scrollIntoView({ behavior: "smooth", block: "nearest" });
  showToast("Tactical grid centered.");
});
document.querySelector("#sound-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  soundMuted = button.classList.toggle("is-muted");
  button.setAttribute("aria-pressed", String(soundMuted));
  button.setAttribute("aria-label", soundMuted ? "Unmute sound" : "Mute sound");
  button.title = soundMuted ? "Unmute sound" : "Mute sound";
  if (!soundMuted) playSfx("pulse");
  showToast(soundMuted ? "Audio muted." : "Audio enabled.");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && levelMenu.open) {
    event.preventDefault();
    if (hasStartedGame) closeLevelMenu();
    return;
  }
  if (event.key.toLowerCase() === "r" && !levelMenu.open && !resultDialog.open && !event.target.matches("input, textarea")) {
    event.preventDefault();
    restartCurrentLevel();
    return;
  }
  if (event.target.matches("input, textarea, button, a")) {
    if (event.key === "Enter" && event.target.id === "end-turn") enemyTurn();
    return;
  }
  if (event.key.toLowerCase() === "m") setMode("move");
  if (event.key.toLowerCase() === "a") setMode("attack");
  if (event.key.toLowerCase() === "g") setMode("guard");
  if (event.key.toLowerCase() === "c") {
    canvas.scrollIntoView({ behavior: "smooth", block: "nearest" });
    showToast("Tactical grid centered.");
  }
  if (/^[1-9]$/.test(event.key) && phase === "player" && !gameOver) {
    const idx = Number(event.key) - 1;
    const ship = units.filter((u) => u.side === "player")[idx];
    if (ship && ship.hp > 0) {
      selectedId = ship.id;
      updateInterface();
      showToast(`${ship.name} selected.`);
    }
  }
  if (event.key === " " && phase === "player" && !gameOver) {
    event.preventDefault();
    const readyNode = FLOW_NODES.find((n) => n.cooldownTurns === 0 && n.empDisabledTurns === 0 && !nodeIsSilted(n));
    if (readyNode) activateNode(readyNode.id);
    else showToast("No solenoid node ready to pulse.");
  }
  if (event.key === "Enter") enemyTurn();
});
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) drawMap();
  else requestAnimationFrame(animateMap);
});
document.querySelectorAll(".level-button").forEach((button) => {
  button.addEventListener("click", () => selectLevel(button.dataset.level));
});
document.querySelector("#open-level-menu").addEventListener("click", openLevelMenu);
document.querySelectorAll(".level-choice").forEach((button) => {
  button.addEventListener("click", () => {
    if (phase !== "player" && !gameOver) {
      showToast("Wait until your turn to select a mission.");
      return;
    }
    const firstLaunch = !hasStartedGame;
    hasStartedGame = true;
    levelMenuClose.hidden = false;
    selectLevel(button.dataset.levelChoice);
    if (firstLaunch || !objectiveStartedAt) startObjectiveTimer();
    closeLevelMenu();
  });
});
levelMenuClose.addEventListener("click", closeLevelMenu);
levelMenu.addEventListener("cancel", (event) => {
  event.preventDefault();
  if (hasStartedGame) closeLevelMenu();
});
document.querySelector("#guide-toggle").addEventListener("click", () => {
  tutorialVisible = !tutorialVisible;
  updateTutorial();
});
document.querySelector("#tutorial-next").addEventListener("click", () => {
  const content = getTutorialContent();
  tutorialHintIndex = (tutorialHintIndex + 1) % content.tips.length;
  updateTutorial();
});
window.setInterval(() => {
  if (reducedMotion.matches) updateGateBeat(performance.now());
}, 50);
window.setInterval(() => {
  if (!gameOver && checkObjectiveTimeout()) updateInterface();
}, 250);
new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
window.addEventListener("resize", resizeCanvas);

resetLevelState(currentLevelId);
createNodeControls();
createGateControls();
updateLevelPresentation();
for (const [message, type, detail] of LEVEL_CONFIGS[currentLevelId].events) addEvent(message, type, detail);
updateInterface();
updateGateBeat(performance.now());
openLevelMenu();
requestAnimationFrame(animateMap);
