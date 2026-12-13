(() => {
  const DATA = window.MATH_DATA;
  const SFX = window.SoundFX;

  const defaultState = {
    coins: 25,
    currentWorld: 1,
    highestUnlockedWorld: 4, // 4 העולמות הראשונים פתוחים מיד (חיבור, חיסור, חילוק, משולב) וממשיכים לאינסוף!
    selectedStageByWorld: {},
    stageStars: {}, // key: "w-s" => 1..3
    ownedCreatures: ["fluffy", "bloopy", "chilli"],
    selectedCreature: "fluffy",
    ownedAirships: ["balloon"],
    selectedAirship: "balloon",
    sound: true,
    inputMode: "choices" // "choices" | "keypad"
  };

  let state = loadState();
  let activeRun = null;

  const els = {
    prevWorldBtn: document.getElementById("prevWorldBtn"),
    nextWorldBtn: document.getElementById("nextWorldBtn"),
    worldEmoji: document.getElementById("worldEmoji"),
    worldTitle: document.getElementById("worldTitle"),
    worldOpBadge: document.getElementById("worldOpBadge"),
    worldProgressText: document.getElementById("worldProgressText"),
    coinsCount: document.getElementById("coinsCount"),
    starsCount: document.getElementById("starsCount"),
    soundToggle: document.getElementById("soundToggle"),

    openAirshipBtn: document.getElementById("openAirshipBtn"),
    openCreatureBtn: document.getElementById("openCreatureBtn"),
    openWorldsBtn: document.getElementById("openWorldsBtn"),
    dockAirshipPreview: document.getElementById("dockAirshipPreview"),
    dockCreaturePreview: document.getElementById("dockCreaturePreview"),
    airshipAffordableDot: document.getElementById("airshipAffordableDot"),
    creatureAffordableDot: document.getElementById("creatureAffordableDot"),

    islandBackdrop: document.getElementById("islandBackdrop"),
    floatingAirship: document.getElementById("floatingAirship"),
    pathSvg: document.getElementById("pathSvg"),
    stageNodesLayer: document.getElementById("stageNodesLayer"),
    travelOverlay: document.getElementById("travelOverlay"),
    travelShip: document.getElementById("travelShip"),
    travelCaption: document.getElementById("travelCaption"),

    selectedStageTitle: document.getElementById("selectedStageTitle"),
    selectedStageSub: document.getElementById("selectedStageSub"),
    playSelectedBtn: document.getElementById("playSelectedBtn"),

    stageScreen: document.getElementById("stageScreen"),
    exitStageBtn: document.getElementById("exitStageBtn"),
    stageTitleLabel: document.getElementById("stageTitleLabel"),
    heartsDisplay: document.getElementById("heartsDisplay"),
    streakBadge: document.getElementById("streakBadge"),
    trackStones: document.getElementById("trackStones"),
    trackHero: document.getElementById("trackHero"),
    trackGoal: document.getElementById("trackGoal"),
    questionCounter: document.getElementById("questionCounter"),
    hintBtn: document.getElementById("hintBtn"),
    inputModeBtn: document.getElementById("inputModeBtn"),
    questionEquation: document.getElementById("questionEquation"),
    hintBox: document.getElementById("hintBox"),
    choicesGrid: document.getElementById("choicesGrid"),
    keypadArea: document.getElementById("keypadArea"),
    typedDisplay: document.getElementById("typedDisplay"),
    typedSubmitBtn: document.getElementById("typedSubmitBtn"),
    stageFeedback: document.getElementById("stageFeedback"),
    confettiLayer: document.getElementById("confettiLayer"),

    resultModal: document.getElementById("resultModal"),
    resultBadge: document.getElementById("resultBadge"),
    resultTitle: document.getElementById("resultTitle"),
    resultStars: document.getElementById("resultStars"),
    resultText: document.getElementById("resultText"),
    resultCoinsPill: document.getElementById("resultCoinsPill"),
    resultUnlockNote: document.getElementById("resultUnlockNote"),
    resultNextBtn: document.getElementById("resultNextBtn"),
    resultRetryBtn: document.getElementById("resultRetryBtn"),
    resultMapBtn: document.getElementById("resultMapBtn"),

    airshipModal: document.getElementById("airshipModal"),
    airshipModalCoins: document.getElementById("airshipModalCoins"),
    airshipGrid: document.getElementById("airshipGrid"),

    creatureModal: document.getElementById("creatureModal"),
    creatureModalCoins: document.getElementById("creatureModalCoins"),
    creatureGrid: document.getElementById("creatureGrid"),

    worldsModal: document.getElementById("worldsModal"),
    worldsGrid: document.getElementById("worldsGrid")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(DATA.storageKey);
      if (!raw) return structuredCloneSafe(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneSafe(defaultState),
        ...parsed,
        selectedStageByWorld: { ...(parsed.selectedStageByWorld || {}) },
        stageStars: { ...(parsed.stageStars || {}) },
        ownedCreatures: Array.isArray(parsed.ownedCreatures) ? parsed.ownedCreatures : [...defaultState.ownedCreatures],
        ownedAirships: Array.isArray(parsed.ownedAirships) ? parsed.ownedAirships : [...defaultState.ownedAirships]
      };
    } catch {
      return structuredCloneSafe(defaultState);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(DATA.storageKey, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }

  function getStageStars(worldNum, stageId) {
    return state.stageStars[`${worldNum}-${stageId}`] || 0;
  }

  function getWorldTotalStars(worldNum) {
    let total = 0;
    for (let s = 1; s <= 7; s++) {
      total += getStageStars(worldNum, s);
    }
    return total;
  }

  function getAllStars() {
    return Object.values(state.stageStars).reduce((sum, n) => sum + (Number(n) || 0), 0);
  }

  function isStageUnlocked(worldNum, stageId) {
    if (worldNum > state.highestUnlockedWorld) return false;
    if (stageId === 1) return true;
    return getStageStars(worldNum, stageId - 1) > 0;
  }

  function getHighestUnlockedStageInWorld(worldNum) {
    let highest = 1;
    for (let s = 1; s <= 7; s++) {
      if (isStageUnlocked(worldNum, s)) highest = s;
    }
    return highest;
  }

  function getSelectedStage(worldNum) {
    const saved = state.selectedStageByWorld[worldNum];
    if (saved && isStageUnlocked(worldNum, saved)) return saved;
    return getHighestUnlockedStageInWorld(worldNum);
  }

  // ========== ציור נוף האי הייחודי לכל ביומה בסגנון עשר אצבעות ==========
  function buildIslandBackdropSVG(world) {
    const b = world.biome;
    const gid = `w${world.number}`;
    let decor = "";

    if (b.id === "jungle") {
      decor = `
        <g class="drift-slow" opacity="0.88">
          <ellipse cx="180" cy="95" rx="68" ry="24" fill="#ffffff"/>
          <ellipse cx="220" cy="84" rx="45" ry="22" fill="#ffffff"/>
          <ellipse cx="760" cy="110" rx="72" ry="24" fill="#ffffff"/>
          <ellipse cx="805" cy="98" rx="44" ry="20" fill="#ffffff"/>
        </g>
        <path d="M460 320 Q490 430 430 560 L515 560 Q555 430 510 320 Z" fill="#38bdf8" opacity="0.85"/>
        <g>
          <rect x="170" y="340" width="16" height="65" rx="6" fill="#92400e"/>
          <circle cx="178" cy="326" r="36" fill="#15803d"/>
          <circle cx="152" cy="342" r="24" fill="#16a34a"/>
          <circle cx="204" cy="342" r="24" fill="#22c55e"/>
        </g>
        <g>
          <rect x="785" y="290" width="16" height="72" rx="6" fill="#92400e"/>
          <circle cx="793" cy="272" r="38" fill="#15803d"/>
          <circle cx="766" cy="290" r="26" fill="#22c55e"/>
          <circle cx="820" cy="292" r="25" fill="#16a34a"/>
        </g>
        <circle cx="275" cy="495" r="24" fill="#15803d"/>
        <circle cx="705" cy="470" r="28" fill="#16a34a"/>
      `;
    } else if (b.id === "ocean") {
      decor = `
        <g class="bubble-rise" fill="rgba(255,255,255,0.45)">
          <circle cx="160" cy="180" r="12"/><circle cx="190" cy="130" r="7"/>
          <circle cx="740" cy="160" r="14"/><circle cx="775" cy="110" r="8"/>
          <circle cx="480" cy="120" r="10"/><circle cx="520" cy="85" r="6"/>
        </g>
        <path d="M130 510 Q145 430 128 380 Q152 430 164 510 Z" fill="#10b981"/>
        <path d="M168 520 Q186 450 176 405 Q196 455 198 520 Z" fill="#34d399"/>
        <path d="M810 490 Q790 420 822 360 Q836 425 842 490 Z" fill="#f43f5e"/>
        <path d="M760 510 Q745 450 772 410 Q785 455 788 510 Z" fill="#fb7185"/>
        <text x="235" y="210" font-size="38">🐠</text>
        <text x="690" y="220" font-size="36">🐟</text>
        <text x="840" y="340" font-size="40">🐚</text>
      `;
    } else if (b.id === "volcano") {
      decor = `
        <polygon points="710,275 815,90 925,275" fill="#44403c"/>
        <polygon points="782,148 815,90 848,148 830,136 815,152 800,136" fill="#f97316"/>
        <path d="M812 146 Q780 220 822 290 Q790 360 835 450" fill="none" stroke="#fb923c" stroke-width="14" stroke-linecap="round"/>
        <g class="bubble-rise" fill="#fde047">
          <circle cx="800" cy="70" r="6"/><circle cx="830" cy="54" r="5"/>
          <circle cx="200" cy="130" r="5"/><circle cx="620" cy="110" r="6"/>
        </g>
        <polygon points="155,460 175,390 198,460" fill="#a855f7" stroke="#e9d5ff" stroke-width="3"/>
        <polygon points="190,475 208,425 224,475" fill="#c084fc"/>
      `;
    } else if (b.id === "sky") {
      decor = `
        <path d="M180 340 A320 240 0 0 1 820 340" fill="none" stroke="#f43f5e" stroke-width="14" opacity="0.5"/>
        <path d="M196 340 A304 226 0 0 1 804 340" fill="none" stroke="#facc15" stroke-width="14" opacity="0.55"/>
        <path d="M212 340 A288 212 0 0 1 788 340" fill="none" stroke="#38bdf8" stroke-width="14" opacity="0.55"/>
        <g class="drift-slow" fill="#ffffff" opacity="0.92">
          <ellipse cx="160" cy="120" rx="70" ry="26"/><ellipse cx="205" cy="108" rx="48" ry="24"/>
          <ellipse cx="790" cy="130" rx="76" ry="28"/><ellipse cx="745" cy="115" rx="46" ry="24"/>
        </g>
        <text x="120" y="210" font-size="28">✨</text>
        <text x="850" y="200" font-size="28">⭐</text>
      `;
    } else if (b.id === "ice") {
      decor = `
        <path d="M80 120 Q300 40 520 110 T940 90" fill="none" stroke="#34d399" stroke-width="22" opacity="0.32" stroke-linecap="round"/>
        <path d="M110 148 Q350 75 560 135 T920 118" fill="none" stroke="#38bdf8" stroke-width="18" opacity="0.32" stroke-linecap="round"/>
        <polygon points="120,350 205,190 290,350" fill="#e0f2fe"/>
        <polygon points="205,190 290,350 235,350" fill="#bae6fd"/>
        <polygon points="730,320 825,165 920,320" fill="#f0f9ff"/>
        <g class="bubble-rise" fill="#ffffff">
          <circle cx="250" cy="120" r="5"/><circle cx="480" cy="90" r="6"/><circle cx="710" cy="110" r="5"/>
        </g>
      `;
    } else if (b.id === "desert") {
      decor = `
        <circle cx="820" cy="105" r="46" fill="#fef08a" opacity="0.9"/>
        <polygon points="125,355 215,215 305,355" fill="#d97706"/>
        <polygon points="215,215 305,355 230,355" fill="#b45309"/>
        <polygon points="265,365 330,268 395,365" fill="#f59e0b"/>
        <ellipse cx="770" cy="445" rx="68" ry="26" fill="#0ea5e9" stroke="#fde68a" stroke-width="6"/>
        <rect x="815" y="345" width="12" height="65" rx="5" fill="#78350f"/>
        <circle cx="821" cy="336" r="28" fill="#16a34a"/>
      `;
    } else if (b.id === "mushroom") {
      decor = `
        <g class="bubble-rise" fill="#fde047">
          <circle cx="190" cy="150" r="5"/><circle cx="380" cy="115" r="4"/>
          <circle cx="650" cy="135" r="6"/><circle cx="840" cy="175" r="5"/>
        </g>
        <g>
          <rect x="155" y="370" width="28" height="75" rx="10" fill="#fef3c7"/>
          <path d="M110 375 C115 310, 225 310, 230 375 Z" fill="#ec4899"/>
          <circle cx="145" cy="345" r="9" fill="#fbcfe8"/><circle cx="185" cy="338" r="11" fill="#fbcfe8"/>
        </g>
        <g>
          <rect x="785" y="330" width="24" height="68" rx="9" fill="#fef3c7"/>
          <path d="M745 335 C750 278, 845 278, 850 335 Z" fill="#a855f7"/>
          <circle cx="780" cy="306" r="8" fill="#f3e8ff"/><circle cx="816" cy="312" r="9" fill="#f3e8ff"/>
        </g>
      `;
    } else {
      // space
      decor = `
        <g fill="#ffffff">
          <circle cx="120" cy="70" r="3"/><circle cx="240" cy="110" r="2.5"/><circle cx="380" cy="60" r="3.5"/>
          <circle cx="540" cy="95" r="2.5"/><circle cx="720" cy="70" r="3"/><circle cx="890" cy="115" r="3.5"/>
          <circle cx="160" cy="180" r="2"/><circle cx="840" cy="200" r="2.5"/>
        </g>
        <circle cx="805" cy="125" r="42" fill="#f59e0b"/>
        <ellipse cx="805" cy="125" rx="74" ry="15" fill="none" stroke="#fde047" stroke-width="6" transform="rotate(-16 805 125)"/>
        <circle cx="215" cy="135" r="24" fill="#38bdf8" opacity="0.85"/>
      `;
    }

    return `
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky-${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${b.skyTop}"/>
            <stop offset="55%" stop-color="${b.skyMid}"/>
            <stop offset="100%" stop-color="${b.skyBottom}"/>
          </linearGradient>
          <linearGradient id="sea-${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${b.seaTop}"/>
            <stop offset="100%" stop-color="${b.seaBottom}"/>
          </linearGradient>
          <linearGradient id="land-${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${b.islandLight}"/>
            <stop offset="65%" stop-color="${b.islandMain}"/>
            <stop offset="100%" stop-color="${b.islandDark}"/>
          </linearGradient>
        </defs>

        <!-- שמיים וים -->
        <rect width="1000" height="600" fill="url(#sky-${gid})"/>
        <rect y="365" width="1000" height="235" fill="url(#sea-${gid})"/>

        <!-- גלי ים רכים -->
        <path d="M0 415 Q80 400 160 415 T320 415 T480 415 T640 415 T800 415 T1000 415" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="5"/>
        <path d="M0 535 Q90 520 180 535 T360 535 T540 535 T720 535 T900 535 T1000 535" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="5"/>

        <!-- האי המרכזי של ההרפתקה -->
        <ellipse cx="505" cy="512" rx="450" ry="96" fill="rgba(15,23,42,0.2)"/>
        <path d="M68 488 C72 340, 210 218, 410 198 C555 184, 700 112, 835 128 C932 140, 956 270, 922 440 C888 552, 650 562, 465 554 C250 546, 64 552, 68 488 Z"
              fill="url(#land-${gid})" stroke="${b.islandDark}" stroke-width="8"/>
        <path d="M135 450 C205 350, 355 295, 520 278 C660 264, 775 215, 868 232 C840 375, 675 495, 455 505 C280 512, 165 495, 135 450 Z"
              fill="${b.islandLight}" opacity="0.32"/>

        ${decor}
      </svg>
    `;
  }

  // ========== ציור מפת העולם והתחנות ==========
  function renderMap() {
    const world = DATA.getWorld(state.currentWorld);
    const selectedStageId = getSelectedStage(world.number);

    // עדכון HUD עליון
    els.worldEmoji.textContent = world.emoji;
    els.worldTitle.textContent = world.name;
    els.worldOpBadge.textContent = world.operationLabel;
    els.worldOpBadge.style.background = world.biome.badgeColor;
    els.worldProgressText.textContent = `${getWorldTotalStars(world.number)}/21 ⭐`;

    els.prevWorldBtn.disabled = world.number <= 1;
    els.nextWorldBtn.disabled = world.number >= state.highestUnlockedWorld;
    els.nextWorldBtn.title = world.number >= state.highestUnlockedWorld
      ? "סיים את תיבת האוצר או אסוף 9 כוכבים בעולם הזה כדי לפתוח את העולם הבא!"
      : "לעולם הבא";

    els.coinsCount.textContent = state.coins;
    els.starsCount.textContent = getAllStars();
    els.soundToggle.textContent = state.sound ? "🔊" : "🔇";

    // עדכון הכפתורים הצפים בצד (ספינות אוויר ויצורים)
    els.dockAirshipPreview.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 52);
    els.dockCreaturePreview.innerHTML = DATA.renderCreatureSVG(state.selectedCreature, 46);
    els.floatingAirship.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 108);

    // נקודת התראה אם יש מספיק מטבעות לקניית ספינה או יצור חדש
    const canBuyShip = DATA.airships.some((s) => !state.ownedAirships.includes(s.id) && state.coins >= s.price);
    const canBuyCreature = DATA.creatures.some((c) => !state.ownedCreatures.includes(c.id) && state.coins >= c.price);
    els.airshipAffordableDot.classList.toggle("hidden", !canBuyShip);
    els.creatureAffordableDot.classList.toggle("hidden", !canBuyCreature);

    // ציור רקע האי
    els.islandBackdrop.innerHTML = buildIslandBackdropSVG(world);

    // ציור השביל המתפתל בין 7 השלבים
    const pts = world.pathPoints;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const cx = (prev.x + curr.x) / 2;
      d += ` Q ${cx} ${prev.y} ${curr.x} ${curr.y}`;
    }
    els.pathSvg.innerHTML = `
      <path d="${d}" fill="none" stroke="${world.biome.pathBorder}" stroke-width="3.8" stroke-linecap="round" opacity="0.65"/>
      <path d="${d}" fill="none" stroke="${world.biome.pathColor}" stroke-width="2.1" stroke-dasharray="2.4 2.2" stroke-linecap="round"/>
    `;

    // ציור תחנות השלבים + היצור על התחנה הנבחרת
    els.stageNodesLayer.innerHTML = "";
    world.stages.forEach((stage, idx) => {
      const pt = pts[idx];
      const unlocked = isStageUnlocked(world.number, stage.id);
      const stars = getStageStars(world.number, stage.id);
      const isSelected = stage.id === selectedStageId;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-node";
      if (!unlocked) btn.classList.add("locked");
      if (stars > 0) btn.classList.add("completed");
      if (stage.isBoss) btn.classList.add("boss");
      if (isSelected) btn.classList.add("selected");

      btn.style.left = `${pt.x}%`;
      btn.style.top = `${pt.y}%`;
      btn.setAttribute("aria-label", `${stage.title} - ${unlocked ? "פתוח" : "נעול"}`);

      const discText = !unlocked ? "🔒" : (stage.isBoss ? "🧰" : stage.id);
      const starsStr = unlocked
        ? `${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}`
        : "נעול";

      btn.innerHTML = `
        ${isSelected ? `<div class="node-hero-pin">${DATA.renderCreatureSVG(state.selectedCreature, 58)}</div>` : ""}
        <div class="node-disc">${discText}</div>
        <div class="node-stars">${starsStr}</div>
        <div class="node-title-tag">${stage.title}</div>
      `;

      btn.addEventListener("click", () => {
        if (!unlocked) {
          SFX.error();
          return;
        }
        SFX.click();
        if (state.selectedStageByWorld[world.number] === stage.id) {
          startStage(world, stage);
        } else {
          state.selectedStageByWorld[world.number] = stage.id;
          saveState();
          renderMap();
        }
      });

      els.stageNodesLayer.appendChild(btn);
    });

    // עדכון סרגל תחתון
    const chosenStage = world.stages.find((s) => s.id === selectedStageId) || world.stages[0];
    els.selectedStageTitle.textContent = `שלב ${chosenStage.id}: ${chosenStage.title}`;
    els.selectedStageSub.textContent = `${world.operationShort} • ${chosenStage.questions} תרגילים רגילים • פרס ${chosenStage.rewardCoins} 🪙`;
  }

  // מעבר בין עולמות עם אנימציית טיסת ספינת אוויר
  function travelToWorld(targetWorldNumber) {
    if (targetWorldNumber < 1 || targetWorldNumber > state.highestUnlockedWorld) return;
    if (targetWorldNumber === state.currentWorld) return;

    const targetWorld = DATA.getWorld(targetWorldNumber);
    SFX.whoosh();
    els.travelShip.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 165);
    els.travelCaption.textContent = `טסים אל ${targetWorld.name} ${targetWorld.emoji}`;
    els.travelOverlay.classList.remove("hidden");

    setTimeout(() => {
      state.currentWorld = targetWorldNumber;
      saveState();
      renderMap();
    }, 480);

    setTimeout(() => {
      els.travelOverlay.classList.add("hidden");
    }, 1150);
  }

  // ========== הרפתקת שלב (פתרון תרגילים רגילים בלבד!) ==========
  function startStage(world, stage) {
    activeRun = {
      world,
      stage,
      index: 0,
      hearts: 3,
      streak: 0,
      earnedCoins: 0,
      typedValue: "",
      currentQ: null,
      locked: false
    };

    els.stageScreen.style.background = `linear-gradient(180deg, ${world.biome.skyTop} 0%, ${world.biome.seaBottom} 100%)`;
    els.stageTitleLabel.textContent = `${world.emoji} ${stage.title}`;
    els.trackGoal.textContent = stage.isBoss ? "👑" : "🧰";
    els.trackHero.innerHTML = DATA.renderCreatureSVG(state.selectedCreature, 58);

    els.stageScreen.classList.remove("hidden");
    renderTrack();
    loadNextQuestion();
  }

  function renderTrack() {
    if (!activeRun) return;
    const total = activeRun.stage.questions;
    els.trackStones.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const stone = document.createElement("div");
      stone.className = "track-stone";
      if (i < activeRun.index) stone.classList.add("passed");
      else if (i === activeRun.index) stone.classList.add("current");
      els.trackStones.appendChild(stone);
    }

    // מיקום היצור מעל האבן הנוכחית
    const progressRatio = total <= 1 ? 0 : Math.min(activeRun.index, total - 1) / (total - 1);
    const leftPct = 8 + progressRatio * 74;
    els.trackHero.style.left = `${leftPct}%`;
    els.trackHero.style.transform = "translateX(-50%)";
  }

  function renderHeartsAndStreak() {
    if (!activeRun) return;
    els.heartsDisplay.textContent = "❤️".repeat(activeRun.hearts) + "🤍".repeat(Math.max(0, 3 - activeRun.hearts));
    if (activeRun.streak >= 2) {
      els.streakBadge.textContent = `🔥 רצף ${activeRun.streak}`;
      els.streakBadge.classList.remove("hidden");
    } else {
      els.streakBadge.classList.add("hidden");
    }
  }

  function renderInputMode() {
    const isKeypad = state.inputMode === "keypad";
    els.choicesGrid.classList.toggle("hidden", isKeypad);
    els.keypadArea.classList.toggle("hidden", !isKeypad);
    els.inputModeBtn.textContent = isKeypad ? "🔘 בחירה" : "⌨️ הקלדה";
  }

  function loadNextQuestion() {
    if (!activeRun) return;
    const { world, stage, index } = activeRun;
    activeRun.locked = false;
    activeRun.typedValue = "";
    activeRun.currentQ = DATA.generateQuestion(world.operation, stage.level);

    renderHeartsAndStreak();
    renderTrack();
    renderInputMode();

    els.questionCounter.textContent = `שאלה ${index + 1} מתוך ${stage.questions}`;
    els.questionEquation.textContent = activeRun.currentQ.text;
    els.hintBox.classList.add("hidden");
    els.hintBox.textContent = activeRun.currentQ.hint;
    els.stageFeedback.textContent = "";
    els.stageFeedback.className = "stage-feedback";
    els.typedDisplay.textContent = "?";

    // כפתורי תשובות בחירה
    els.choicesGrid.innerHTML = "";
    activeRun.currentQ.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = String(opt);
      btn.addEventListener("click", () => checkAnswer(opt, btn));
      els.choicesGrid.appendChild(btn);
    });
  }

  function checkAnswer(value, clickedBtn = null) {
    if (!activeRun || activeRun.locked) return;
    const q = activeRun.currentQ;

    if (Number(value) === q.answer) {
      activeRun.locked = true;
      activeRun.streak += 1;
      const bonus = activeRun.streak >= 3 ? 5 : 3;
      activeRun.earnedCoins += bonus;

      if (clickedBtn) clickedBtn.classList.add("correct");
      SFX.success(activeRun.streak);
      SFX.hop();

      els.stageFeedback.textContent = activeRun.streak >= 3
        ? `וואו! רצף ${activeRun.streak}! +${bonus} 🪙`
        : `מעולה! תשובה נכונה! +${bonus} 🪙`;
      els.stageFeedback.className = "stage-feedback ok";

      els.trackHero.classList.remove("hop");
      void els.trackHero.offsetWidth;
      els.trackHero.classList.add("hop");

      activeRun.index += 1;
      renderHeartsAndStreak();
      renderTrack();

      setTimeout(() => {
        if (!activeRun) return;
        if (activeRun.index >= activeRun.stage.questions) {
          finishStage(true);
        } else {
          loadNextQuestion();
        }
      }, 760);
    } else {
      activeRun.streak = 0;
      activeRun.hearts = Math.max(0, activeRun.hearts - 1);
      if (clickedBtn) {
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;
      }
      SFX.error();
      renderHeartsAndStreak();

      if (activeRun.hearts === 0) {
        activeRun.locked = true;
        els.stageFeedback.textContent = `התשובה הנכונה הייתה ${q.answer}. ננסה שוב! 💪`;
        els.stageFeedback.className = "stage-feedback err";
        setTimeout(() => finishStage(false), 1000);
      } else {
        els.stageFeedback.textContent = "כמעט! נסה שוב או לחץ על 💡 רמז";
        els.stageFeedback.className = "stage-feedback err";
        activeRun.typedValue = "";
        els.typedDisplay.textContent = "?";
      }
    }
  }

  function spawnConfetti() {
    const colors = ["#facc15", "#4ade80", "#38bdf8", "#f43f5e", "#a855f7", "#fb923c"];
    els.confettiLayer.innerHTML = "";
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.animationDuration = `${1.4 + Math.random() * 0.9}s`;
      els.confettiLayer.appendChild(piece);
    }
    setTimeout(() => { els.confettiLayer.innerHTML = ""; }, 2500);
  }

  function finishStage(won) {
    if (!activeRun) return;
    const { world, stage, hearts, earnedCoins } = activeRun;
    els.resultUnlockNote.classList.add("hidden");

    if (won) {
      SFX.win();
      spawnConfetti();
      const starsEarned = hearts === 3 ? 3 : (hearts === 2 ? 2 : 1);
      const key = `${world.number}-${stage.id}`;
      const prevStars = state.stageStars[key] || 0;
      const isFirstClear = prevStars === 0;
      state.stageStars[key] = Math.max(prevStars, starsEarned);

      const stageBonus = isFirstClear ? stage.rewardCoins : Math.round(stage.rewardCoins * 0.5);
      const totalCoins = earnedCoins + stageBonus;
      state.coins += totalCoins;

      // בחירה אוטומטית של השלב הבא באותו עולם
      if (stage.id < 7) {
        state.selectedStageByWorld[world.number] = stage.id + 1;
      }

      // פתיחה אינסופית של העולם הבא!
      let unlockedNewWorldNum = null;
      if (
        world.number === state.highestUnlockedWorld &&
        (stage.isBoss || getWorldTotalStars(world.number) >= 9)
      ) {
        state.highestUnlockedWorld += 1;
        unlockedNewWorldNum = state.highestUnlockedWorld;
      }

      saveState();

      els.resultBadge.textContent = stage.isBoss ? "👑" : "🏆";
      els.resultTitle.textContent = stage.isBoss ? "פתחת את תיבת האוצר!" : "כל הכבוד! השלב הושלם!";
      els.resultStars.textContent = "⭐".repeat(starsEarned) + "☆".repeat(3 - starsEarned);
      els.resultText.textContent = `היצור שלך עבר בהצלחה את "${stage.title}"!`;
      els.resultCoinsPill.textContent = `+${totalCoins} 🪙 (סה"כ ${state.coins} 🪙)`;

      if (unlockedNewWorldNum) {
        const nextW = DATA.getWorld(unlockedNewWorldNum);
        els.resultUnlockNote.textContent = `🎈 נפתח עולם חדש! ${nextW.name} (${nextW.operationShort})`;
        els.resultUnlockNote.classList.remove("hidden");
        els.resultNextBtn.textContent = `טוס לעולם ${unlockedNewWorldNum}! 🎈`;
      } else if (stage.id < 7) {
        els.resultNextBtn.textContent = "לשלב הבא ▶";
      } else {
        els.resultNextBtn.textContent = `לעולם ${world.number + 1} 🎈`;
      }
      els.resultNextBtn.classList.remove("hidden");
    } else {
      els.resultBadge.textContent = "💪";
      els.resultTitle.textContent = "כמעט הצלחת!";
      els.resultStars.textContent = "☆☆☆";
      els.resultText.textContent = "לא נורא — בכל ניסיון משתפרים! בוא ננסה שוב.";
      els.resultCoinsPill.textContent = earnedCoins > 0 ? `+${earnedCoins} 🪙 על המאמץ` : "מוכן לניסיון נוסף!";
      if (earnedCoins > 0) {
        state.coins += earnedCoins;
        saveState();
      }
      els.resultNextBtn.classList.add("hidden");
    }

    els.resultModal.classList.remove("hidden");
  }

  // ========== האנגר ספינות האוויר (הכפתור בצד!) ==========
  function openAirshipHangar() {
    SFX.click();
    els.airshipModalCoins.textContent = state.coins;
    els.airshipGrid.innerHTML = "";

    DATA.airships.forEach((ship) => {
      const owned = state.ownedAirships.includes(ship.id);
      const equipped = state.selectedAirship === ship.id;
      const canAfford = state.coins >= ship.price;

      const card = document.createElement("div");
      card.className = `shop-item${equipped ? " equipped" : ""}`;

      let btnClass = "buy";
      let btnText = `קנה ב-${ship.price} 🪙`;
      let disabled = !canAfford;

      if (equipped) {
        btnClass = "active";
        btnText = "בשימוש ✓";
        disabled = true;
      } else if (owned) {
        btnClass = "equip";
        btnText = "בחר ספינה";
        disabled = false;
      }

      card.innerHTML = `
        <div class="shop-item-art">${DATA.renderAirshipSVG(ship.id, 92)}</div>
        <div class="shop-item-name">${ship.name}</div>
        <div class="shop-item-desc">${ship.desc}</div>
        <button type="button" class="shop-action-btn ${btnClass}" ${disabled ? "disabled" : ""}>${btnText}</button>
      `;

      const actionBtn = card.querySelector("button");
      actionBtn.addEventListener("click", () => {
        if (equipped) return;
        if (!owned) {
          if (state.coins < ship.price) return;
          state.coins -= ship.price;
          state.ownedAirships.push(ship.id);
          state.selectedAirship = ship.id;
          SFX.buy();
        } else {
          state.selectedAirship = ship.id;
          SFX.coin();
        }
        saveState();
        renderMap();
        openAirshipHangar();
      });

      els.airshipGrid.appendChild(card);
    });

    els.airshipModal.classList.remove("hidden");
  }

  // ========== חלון בחירת יצורים ==========
  function openCreaturePicker() {
    SFX.click();
    els.creatureModalCoins.textContent = state.coins;
    els.creatureGrid.innerHTML = "";

    DATA.creatures.forEach((creature) => {
      const owned = state.ownedCreatures.includes(creature.id);
      const equipped = state.selectedCreature === creature.id;
      const canAfford = state.coins >= creature.price;

      const card = document.createElement("div");
      card.className = `shop-item${equipped ? " equipped" : ""}`;

      let btnClass = "buy";
      let btnText = `אמץ ב-${creature.price} 🪙`;
      let disabled = !canAfford;

      if (equipped) {
        btnClass = "active";
        btnText = "היצור שלי ✓";
        disabled = true;
      } else if (owned) {
        btnClass = "equip";
        btnText = "בחר יצור";
        disabled = false;
      }

      card.innerHTML = `
        <div class="shop-item-art">${DATA.renderCreatureSVG(creature.id, 72)}</div>
        <div class="shop-item-name">${creature.name}</div>
        <div class="shop-item-desc">${creature.tag}</div>
        <button type="button" class="shop-action-btn ${btnClass}" ${disabled ? "disabled" : ""}>${btnText}</button>
      `;

      const actionBtn = card.querySelector("button");
      actionBtn.addEventListener("click", () => {
        if (equipped) return;
        if (!owned) {
          if (state.coins < creature.price) return;
          state.coins -= creature.price;
          state.ownedCreatures.push(creature.id);
          state.selectedCreature = creature.id;
          SFX.buy();
        } else {
          state.selectedCreature = creature.id;
          SFX.hop();
        }
        saveState();
        renderMap();
        openCreaturePicker();
      });

      els.creatureGrid.appendChild(card);
    });

    els.creatureModal.classList.remove("hidden");
  }

  // ========== מפת העולמות האינסופית ==========
  function openWorldsModal() {
    SFX.click();
    els.worldsGrid.innerHTML = "";
    const showUpTo = state.highestUnlockedWorld + 2;

    for (let num = 1; num <= showUpTo; num++) {
      const w = DATA.getWorld(num);
      const unlocked = num <= state.highestUnlockedWorld;
      const isCurrent = num === state.currentWorld;
      const stars = getWorldTotalStars(num);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `world-card${isCurrent ? " current" : ""}${unlocked ? "" : " locked"}`;
      card.innerHTML = `
        <div class="world-card-top">
          <span>${w.emoji}</span>
          <span>${unlocked ? (isCurrent ? "📍 כאן" : `⭐ ${stars}/21`) : "🔒"}</span>
        </div>
        <div class="world-card-name">${w.name}</div>
        <div class="world-card-meta">${w.operationLabel}</div>
      `;

      if (unlocked) {
        card.addEventListener("click", () => {
          els.worldsModal.classList.add("hidden");
          travelToWorld(num);
        });
      }

      els.worldsGrid.appendChild(card);
    }

    els.worldsModal.classList.remove("hidden");
  }

  // ========== חיבור אירועים ==========
  els.prevWorldBtn.addEventListener("click", () => travelToWorld(state.currentWorld - 1));
  els.nextWorldBtn.addEventListener("click", () => travelToWorld(state.currentWorld + 1));

  els.openAirshipBtn.addEventListener("click", openAirshipHangar);
  els.floatingAirship.addEventListener("click", openAirshipHangar);
  els.openCreatureBtn.addEventListener("click", openCreaturePicker);
  els.openWorldsBtn.addEventListener("click", openWorldsModal);

  els.soundToggle.addEventListener("click", () => {
    state.sound = SFX.toggle();
    saveState();
    els.soundToggle.textContent = state.sound ? "🔊" : "🔇";
  });

  els.playSelectedBtn.addEventListener("click", () => {
    SFX.click();
    const world = DATA.getWorld(state.currentWorld);
    const stageId = getSelectedStage(world.number);
    const stage = world.stages.find((s) => s.id === stageId) || world.stages[0];
    startStage(world, stage);
  });

  els.exitStageBtn.addEventListener("click", () => {
    SFX.click();
    activeRun = null;
    els.stageScreen.classList.add("hidden");
    renderMap();
  });

  els.hintBtn.addEventListener("click", () => {
    SFX.click();
    els.hintBox.classList.remove("hidden");
  });

  els.inputModeBtn.addEventListener("click", () => {
    SFX.click();
    state.inputMode = state.inputMode === "choices" ? "keypad" : "choices";
    saveState();
    renderInputMode();
  });

  // מקלדת על המסך
  document.querySelectorAll(".kp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeRun || activeRun.locked) return;
      const key = btn.dataset.key;
      SFX.click();
      if (key === "clear") activeRun.typedValue = "";
      else if (key === "back") activeRun.typedValue = activeRun.typedValue.slice(0, -1);
      else if (activeRun.typedValue.length < 3) activeRun.typedValue += key;
      els.typedDisplay.textContent = activeRun.typedValue || "?";
    });
  });

  els.typedSubmitBtn.addEventListener("click", () => {
    if (!activeRun || !activeRun.typedValue) return;
    checkAnswer(Number(activeRun.typedValue));
  });

  // תמיכה במקלדת פיזית במצב הקלדה
  window.addEventListener("keydown", (e) => {
    if (!activeRun || activeRun.locked || state.inputMode !== "keypad") return;
    if (e.key >= "0" && e.key <= "9" && activeRun.typedValue.length < 3) {
      activeRun.typedValue += e.key;
      els.typedDisplay.textContent = activeRun.typedValue;
    } else if (e.key === "Backspace") {
      activeRun.typedValue = activeRun.typedValue.slice(0, -1);
      els.typedDisplay.textContent = activeRun.typedValue || "?";
    } else if (e.key === "Enter" && activeRun.typedValue) {
      checkAnswer(Number(activeRun.typedValue));
    }
  });

  // כפתורי חלון סיום שלב
  els.resultNextBtn.addEventListener("click", () => {
    if (!activeRun) return;
    const { world, stage } = activeRun;
    els.resultModal.classList.add("hidden");
    els.stageScreen.classList.add("hidden");
    activeRun = null;

    if (stage.id < 7) {
      const nextStage = world.stages.find((s) => s.id === stage.id + 1);
      renderMap();
      if (nextStage) startStage(world, nextStage);
    } else if (world.number < state.highestUnlockedWorld) {
      renderMap();
      travelToWorld(world.number + 1);
    } else {
      renderMap();
    }
  });

  els.resultRetryBtn.addEventListener("click", () => {
    if (!activeRun) return;
    const { world, stage } = activeRun;
    els.resultModal.classList.add("hidden");
    startStage(world, stage);
  });

  els.resultMapBtn.addEventListener("click", () => {
    els.resultModal.classList.add("hidden");
    els.stageScreen.classList.add("hidden");
    activeRun = null;
    renderMap();
  });

  // סגירת חלונות מודאל
  document.querySelectorAll(".close-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.click();
      const targetId = btn.dataset.close;
      const modal = document.getElementById(targetId);
      if (modal) modal.classList.add("hidden");
    });
  });

  [els.airshipModal, els.creatureModal, els.worldsModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  // אתחול
  SFX.setEnabled(state.sound);
  renderMap();
})();
