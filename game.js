(() => {
  const DATA = window.MATH_DATA;
  const SFX = window.SoundFX;
  const STAGES_PER_WORLD = DATA.STAGES_PER_WORLD; // 100 שלבים בכל עולם!

  // ממדים לגלילת מפת 100 השלבים
  const HORIZON_TOP_SPACE = 325; // אזור ההצצה המאוירת לעולם הבא מעבר לשלב 100
  const STAGE_STEP_Y = 74;       // רווח אנכי נוח בין כל שלב לשלב
  const BOTTOM_PAD = 110;

  const defaultState = {
    age: null, // נבחר במסך הפתיחה לפני שרואים את המשחק
    coins: 0,  // איפוס מלא — כל השחקנים מתחילים מאפס!
    currentWorld: 1,
    selectedStageByWorld: {},
    stageStars: {}, // key: "w-s" => 1..3
    ownedCreatures: ["fluffy", "bloopy", "chilli"],
    selectedCreature: "fluffy",
    ownedAirships: ["balloon"],
    selectedAirship: "balloon",
    sound: true,
    inputMode: "choices"
  };

  let state = loadState();
  let activeRun = null;
  let toastTimer = null;
  let deferredInstallPrompt = null;

  const els = {
    prevWorldBtn: document.getElementById("prevWorldBtn"),
    nextWorldBtn: document.getElementById("nextWorldBtn"),
    worldEmoji: document.getElementById("worldEmoji"),
    worldTitle: document.getElementById("worldTitle"),
    worldOpBadge: document.getElementById("worldOpBadge"),
    worldStageProgress: document.getElementById("worldStageProgress"),
    worldStarsProgress: document.getElementById("worldStarsProgress"),
    coinsCount: document.getElementById("coinsCount"),
    starsCount: document.getElementById("starsCount"),
    soundToggle: document.getElementById("soundToggle"),
    ageBadgeBtn: document.getElementById("ageBadgeBtn"),
    ageBadgeText: document.getElementById("ageBadgeText"),
    mapToast: document.getElementById("mapToast"),
    welcomeAgeScreen: document.getElementById("welcomeAgeScreen"),
    welcomeHeroesArt: document.getElementById("welcomeHeroesArt"),
    ageButtonsGrid: document.getElementById("ageButtonsGrid"),
    welcomeResetBtn: document.getElementById("welcomeResetBtn"),
    welcomeCloseBtn: document.getElementById("welcomeCloseBtn"),

    openAirshipBtn: document.getElementById("openAirshipBtn"),
    openCreatureBtn: document.getElementById("openCreatureBtn"),
    openWorldsBtn: document.getElementById("openWorldsBtn"),
    installAppBtn: document.getElementById("installAppBtn"),
    installModal: document.getElementById("installModal"),
    installNativeNowBtn: document.getElementById("installNativeNowBtn"),
    installStepsBox: document.getElementById("installStepsBox"),
    dockAirshipPreview: document.getElementById("dockAirshipPreview"),
    dockCreaturePreview: document.getElementById("dockCreaturePreview"),
    airshipAffordableDot: document.getElementById("airshipAffordableDot"),
    creatureAffordableDot: document.getElementById("creatureAffordableDot"),

    jumpToHeroBtn: document.getElementById("jumpToHeroBtn"),
    peekNextWorldBtn: document.getElementById("peekNextWorldBtn"),

    islandBackdrop: document.getElementById("islandBackdrop"),
    floatingAirship: document.getElementById("floatingAirship"),
    mapScrollArea: document.getElementById("mapScrollArea"),
    mapCanvasInner: document.getElementById("mapCanvasInner"),
    nextWorldHorizon: document.getElementById("nextWorldHorizon"),
    decorLayer: document.getElementById("decorLayer"),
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
    shieldBadge: document.getElementById("shieldBadge"),
    heartsDisplay: document.getElementById("heartsDisplay"),
    streakBadge: document.getElementById("streakBadge"),
    trackStones: document.getElementById("trackStones"),
    trackHero: document.getElementById("trackHero"),
    trackGoal: document.getElementById("trackGoal"),
    questionCounter: document.getElementById("questionCounter"),
    zapWrongBtn: document.getElementById("zapWrongBtn"),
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
    resultNextWorldPreview: document.getElementById("resultNextWorldPreview"),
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

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      // מחיקת שמירות ישנות כדי להבטיח איפוס מלא מאפס לכל השחקנים
      ["beeri_math_game_v1", "beeri_math_adventure_v2", "beeri_math_adventure_v3", "beeri_math_adventure_v4"].forEach((k) => {
        try { localStorage.removeItem(k); } catch {}
      });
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

  function getWorldCompletedCount(worldNum) {
    let count = 0;
    for (let s = 1; s <= STAGES_PER_WORLD; s++) {
      if (getStageStars(worldNum, s) > 0) count++;
    }
    return count;
  }

  function getWorldTotalStars(worldNum) {
    let total = 0;
    for (let s = 1; s <= STAGES_PER_WORLD; s++) {
      total += getStageStars(worldNum, s);
    }
    return total;
  }

  function getAllStars() {
    return Object.values(state.stageStars).reduce((sum, n) => sum + (Number(n) || 0), 0);
  }

  // נעילה מוחלטת: העולם הבא נפתח רק אחרי סיום שלב 100 של העולם הנוכחי!
  function getHighestUnlockedWorld() {
    let w = 1;
    while (getStageStars(w, STAGES_PER_WORLD) > 0) {
      w++;
    }
    return w;
  }

  function showMapToast(text) {
    els.mapToast.textContent = text;
    els.mapToast.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.mapToast.classList.add("hidden");
    }, 2800);
  }

  function isStageUnlocked(worldNum, stageId) {
    if (worldNum > getHighestUnlockedWorld()) return false;
    if (stageId === 1) return true;
    return getStageStars(worldNum, stageId - 1) > 0;
  }

  function getHighestUnlockedStageInWorld(worldNum) {
    let highest = 1;
    for (let s = 1; s <= STAGES_PER_WORLD; s++) {
      if (isStageUnlocked(worldNum, s)) highest = s;
    }
    return highest;
  }

  function getSelectedStage(worldNum) {
    const saved = state.selectedStageByWorld[worldNum];
    if (saved && isStageUnlocked(worldNum, saved)) return saved;
    return getHighestUnlockedStageInWorld(worldNum);
  }

  // מיקום Y בפיקסלים של כל שלב (שלב 1 למטה, שלב 100 למעלה ממש מתחת להצצה לעולם הבא)
  function getStageY(stageId) {
    return HORIZON_TOP_SPACE + 60 + (STAGES_PER_WORLD - stageId) * STAGE_STEP_Y;
  }

  // ========== ציור נוף SVG מצויר לכל ביומה (כולל עולם הדרקונים!) ==========
  function buildBiomeSceneSVG(world, compact = false) {
    const b = world.biome;
    const gid = `${compact ? "prev" : "bg"}-w${world.number}`;
    let decor = "";

    if (b.id === "dragons") {
      decor = `
        <polygon points="110,410 245,175 385,410" fill="#4c1d95"/>
        <polygon points="620,410 770,145 920,410" fill="#581c87"/>
        <polygon points="735,205 770,145 805,205 785,192 770,210 755,192" fill="#fb923c"/>
        <path d="M770 205 Q745 270 785 340" fill="none" stroke="#facc15" stroke-width="10" stroke-linecap="round" opacity="0.85"/>
        <!-- דרקונים מעופפים בשמיים -->
        <g class="drift-slow">
          <text x="230" y="155" font-size="${compact ? 58 : 48}">🐉</text>
          <text x="615" y="135" font-size="${compact ? 52 : 42}">🐲</text>
          <text x="445" y="108" font-size="${compact ? 38 : 32}">🔥</text>
        </g>
        <text x="155" y="345" font-size="${compact ? 42 : 34}">🏰</text>
        <text x="830" y="350" font-size="${compact ? 42 : 34}">💎</text>
        <g class="bubble-rise" fill="#fde047">
          <circle cx="340" cy="120" r="5"/><circle cx="540" cy="90" r="6"/><circle cx="710" cy="110" r="5"/>
        </g>
      `;
    } else if (b.id === "jungle") {
      decor = `
        <g class="drift-slow" opacity="0.88">
          <ellipse cx="180" cy="95" rx="68" ry="24" fill="#ffffff"/>
          <ellipse cx="220" cy="84" rx="45" ry="22" fill="#ffffff"/>
          <ellipse cx="760" cy="110" rx="72" ry="24" fill="#ffffff"/>
          <ellipse cx="805" cy="98" rx="44" ry="20" fill="#ffffff"/>
        </g>
        <g>
          <rect x="170" y="310" width="16" height="68" rx="6" fill="#92400e"/>
          <circle cx="178" cy="296" r="36" fill="#15803d"/>
          <circle cx="152" cy="312" r="24" fill="#16a34a"/>
          <circle cx="204" cy="312" r="24" fill="#22c55e"/>
        </g>
        <g>
          <rect x="790" y="275" width="16" height="72" rx="6" fill="#92400e"/>
          <circle cx="798" cy="258" r="38" fill="#15803d"/>
          <circle cx="770" cy="275" r="26" fill="#22c55e"/>
          <circle cx="825" cy="276" r="25" fill="#16a34a"/>
        </g>
        <text x="640" y="185" font-size="38">🦜</text>
      `;
    } else if (b.id === "ocean") {
      decor = `
        <g class="bubble-rise" fill="rgba(255,255,255,0.45)">
          <circle cx="160" cy="180" r="12"/><circle cx="190" cy="130" r="7"/>
          <circle cx="740" cy="160" r="14"/><circle cx="775" cy="110" r="8"/>
          <circle cx="480" cy="120" r="10"/><circle cx="520" cy="85" r="6"/>
        </g>
        <path d="M130 510 Q145 430 128 380 Q152 430 164 510 Z" fill="#10b981"/>
        <path d="M810 490 Q790 420 822 360 Q836 425 842 490 Z" fill="#f43f5e"/>
        <text x="235" y="195" font-size="42">🐠</text>
        <text x="690" y="205" font-size="40">🐙</text>
        <text x="480" y="255" font-size="36">🐢</text>
      `;
    } else if (b.id === "volcano") {
      decor = `
        <polygon points="710,335 815,120 925,335" fill="#44403c"/>
        <polygon points="782,185 815,120 848,185 830,172 815,190 800,172" fill="#f97316"/>
        <g class="bubble-rise" fill="#fde047">
          <circle cx="800" cy="95" r="6"/><circle cx="830" cy="75" r="5"/>
          <circle cx="200" cy="140" r="5"/><circle cx="620" cy="120" r="6"/>
        </g>
        <polygon points="155,410 175,340 198,410" fill="#a855f7" stroke="#e9d5ff" stroke-width="3"/>
      `;
    } else if (b.id === "sky") {
      decor = `
        <path d="M180 340 A320 240 0 0 1 820 340" fill="none" stroke="#f43f5e" stroke-width="14" opacity="0.52"/>
        <path d="M196 340 A304 226 0 0 1 804 340" fill="none" stroke="#facc15" stroke-width="14" opacity="0.56"/>
        <path d="M212 340 A288 212 0 0 1 788 340" fill="none" stroke="#38bdf8" stroke-width="14" opacity="0.56"/>
        <g class="drift-slow" fill="#ffffff" opacity="0.92">
          <ellipse cx="160" cy="120" rx="70" ry="26"/><ellipse cx="205" cy="108" rx="48" ry="24"/>
          <ellipse cx="790" cy="130" rx="76" ry="28"/><ellipse cx="745" cy="115" rx="46" ry="24"/>
        </g>
      `;
    } else if (b.id === "ice") {
      decor = `
        <path d="M80 120 Q300 40 520 110 T940 90" fill="none" stroke="#34d399" stroke-width="22" opacity="0.34" stroke-linecap="round"/>
        <polygon points="120,360 205,190 290,360" fill="#e0f2fe"/>
        <polygon points="730,330 825,165 920,330" fill="#f0f9ff"/>
        <text x="470" y="250" font-size="42">🐧</text>
      `;
    } else if (b.id === "desert") {
      decor = `
        <circle cx="820" cy="105" r="46" fill="#fef08a" opacity="0.9"/>
        <polygon points="125,365 215,215 305,365" fill="#d97706"/>
        <polygon points="265,375 330,268 395,375" fill="#f59e0b"/>
        <text x="670" y="275" font-size="42">🐪</text>
      `;
    } else if (b.id === "mushroom") {
      decor = `
        <g class="bubble-rise" fill="#fde047">
          <circle cx="190" cy="150" r="5"/><circle cx="380" cy="115" r="4"/>
          <circle cx="650" cy="135" r="6"/><circle cx="840" cy="175" r="5"/>
        </g>
        <g>
          <rect x="155" y="340" width="28" height="75" rx="10" fill="#fef3c7"/>
          <path d="M110 345 C115 280, 225 280, 230 345 Z" fill="#ec4899"/>
        </g>
        <g>
          <rect x="785" y="310" width="24" height="68" rx="9" fill="#fef3c7"/>
          <path d="M745 315 C750 258, 845 258, 850 315 Z" fill="#a855f7"/>
        </g>
      `;
    } else if (b.id === "dinosaurs") {
      decor = `
        <polygon points="690,340 805,135 920,340" fill="#4d7c0f" opacity="0.85"/>
        <ellipse cx="240" cy="365" rx="95" ry="26" fill="#0d9488" opacity="0.7"/>
        <text x="175" y="295" font-size="54">🦕</text>
        <text x="670" y="285" font-size="52">🦖</text>
        <text x="440" y="340" font-size="36">🥚</text>
        <text x="830" y="325" font-size="40">🌿</text>
      `;
    } else if (b.id === "candy") {
      decor = `
        <g class="drift-slow" fill="#ffffff" opacity="0.9">
          <ellipse cx="195" cy="110" rx="64" ry="24"/><ellipse cx="775" cy="120" rx="68" ry="25"/>
        </g>
        <rect x="168" y="255" width="10" height="90" fill="#ffffff"/>
        <circle cx="173" cy="245" r="36" fill="#ec4899" stroke="#ffffff" stroke-width="6"/>
        <rect x="815" y="245" width="10" height="95" fill="#ffffff"/>
        <circle cx="820" cy="235" r="34" fill="#38bdf8" stroke="#fef08a" stroke-width="6"/>
        <text x="315" y="315" font-size="44">🧁</text>
        <text x="650" y="310" font-size="44">🍩</text>
        <text x="485" y="280" font-size="42">🍦</text>
      `;
    } else if (b.id === "pirates") {
      decor = `
        <circle cx="835" cy="100" r="44" fill="#fef08a" opacity="0.9"/>
        <g class="drift-slow">
          <text x="180" y="275" font-size="56">⛵</text>
        </g>
        <text x="720" y="290" font-size="52">🏴‍☠️</text>
        <text x="475" y="325" font-size="40">🦜</text>
        <text x="840" y="345" font-size="36">⚓</text>
      `;
    } else if (b.id === "robots") {
      decor = `
        <rect x="120" y="180" width="70" height="170" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="3"/>
        <rect x="210" y="130" width="85" height="220" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="720" y="150" width="80" height="200" rx="8" fill="#1e293b" stroke="#a855f7" stroke-width="3"/>
        <rect x="820" y="195" width="68" height="155" rx="8" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/>
        <g class="bubble-rise" fill="#22d3ee">
          <circle cx="250" cy="165" r="5"/><circle cx="760" cy="185" r="5"/><circle cx="500" cy="115" r="6"/>
        </g>
        <text x="465" y="265" font-size="52">🤖</text>
        <text x="615" y="175" font-size="38">🛸</text>
      `;
    } else if (b.id === "ninja") {
      decor = `
        <circle cx="500" cy="145" r="64" fill="#fecdd3" opacity="0.88"/>
        <text x="462" y="270" font-size="58">⛩️</text>
        <text x="195" y="295" font-size="46">🌸</text>
        <text x="755" y="285" font-size="46">🏮</text>
        <text x="320" y="330" font-size="42">🎋</text>
        <text x="645" y="330" font-size="42">🥷</text>
      `;
    } else if (b.id === "castle") {
      decor = `
        <g class="drift-slow" fill="#ffffff" opacity="0.9">
          <ellipse cx="180" cy="105" rx="64" ry="22"/><ellipse cx="795" cy="115" rx="66" ry="22"/>
        </g>
        <text x="455" y="270" font-size="68">🏰</text>
        <text x="200" y="320" font-size="42">🛡️</text>
        <text x="760" y="320" font-size="42">🐴</text>
        <text x="650" y="210" font-size="34">🪄</text>
      `;
    } else if (b.id === "crystals") {
      decor = `
        <polygon points="150,355 188,200 226,355" fill="#22d3ee" stroke="#ecfeff" stroke-width="4"/>
        <polygon points="215,365 245,260 278,365" fill="#a855f7" stroke="#f3e8ff" stroke-width="3"/>
        <polygon points="755,355 798,185 842,355" fill="#38bdf8" stroke="#e0f2fe" stroke-width="4"/>
        <polygon points="710,365 742,255 774,365" fill="#c084fc" stroke="#f3e8ff" stroke-width="3"/>
        <g class="bubble-rise" fill="#fef08a">
          <circle cx="350" cy="130" r="5"/><circle cx="520" cy="100" r="6"/><circle cx="670" cy="140" r="5"/>
        </g>
        <text x="475" y="285" font-size="48">💎</text>
      `;
    } else if (b.id === "safari") {
      decor = `
        <circle cx="500" cy="160" r="66" fill="#fef08a" opacity="0.9"/>
        <text x="180" y="310" font-size="52">🦒</text>
        <text x="735" y="315" font-size="52">🐘</text>
        <text x="475" y="330" font-size="48">🦁</text>
        <text x="320" y="340" font-size="40">🦓</text>
      `;
    } else if (b.id === "rainbow") {
      decor = `
        <path d="M130 355 A370 250 0 0 1 870 355" fill="none" stroke="#ef4444" stroke-width="14" opacity="0.65"/>
        <path d="M148 355 A352 234 0 0 1 852 355" fill="none" stroke="#facc15" stroke-width="14" opacity="0.7"/>
        <path d="M166 355 A334 218 0 0 1 834 355" fill="none" stroke="#22c55e" stroke-width="14" opacity="0.68"/>
        <path d="M184 355 A316 202 0 0 1 816 355" fill="none" stroke="#38bdf8" stroke-width="14" opacity="0.68"/>
        <path d="M202 355 A298 186 0 0 1 798 355" fill="none" stroke="#a855f7" stroke-width="14" opacity="0.68"/>
        <text x="468" y="315" font-size="54">🦄</text>
        <text x="210" y="210" font-size="34">✨</text>
        <text x="770" y="205" font-size="34">⭐</text>
      `;
    } else {
      decor = `
        <g fill="#ffffff">
          <circle cx="120" cy="70" r="3"/><circle cx="240" cy="110" r="2.5"/><circle cx="380" cy="60" r="3.5"/>
          <circle cx="540" cy="95" r="2.5"/><circle cx="720" cy="70" r="3"/><circle cx="890" cy="115" r="3.5"/>
        </g>
        <circle cx="805" cy="125" r="42" fill="#f59e0b"/>
        <ellipse cx="805" cy="125" rx="74" ry="15" fill="none" stroke="#fde047" stroke-width="6" transform="rotate(-16 805 125)"/>
        <text x="230" y="210" font-size="44">🛸</text>
      `;
    }

    return `
      <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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

        <rect width="1000" height="500" fill="url(#sky-${gid})"/>
        <rect y="330" width="1000" height="170" fill="url(#sea-${gid})"/>
        <path d="M0 375 Q80 360 160 375 T320 375 T480 375 T640 375 T800 375 T1000 375" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="5"/>
        <path d="M120 435 C155 320, 320 280, 500 280 C680 280, 845 320, 880 435 C830 485, 170 485, 120 435 Z"
              fill="url(#land-${gid})" stroke="${b.islandDark}" stroke-width="7"/>
        ${decor}
      </svg>
    `;
  }

  // כרטיס ההצצה לעולם הבא (עם כיתוב קטן מעל: "העולם הבא הוא <שם העולם>")
  function buildNextWorldPreviewHTML(nextWorld, isUnlocked) {
    return `
      <div class="horizon-art-wrap">
        ${buildBiomeSceneSVG(nextWorld, true)}
        <div class="horizon-tag">✨ העולם הבא הוא ${nextWorld.shortName}</div>
        <div class="horizon-ship-peek">${DATA.renderAirshipSVG(state.selectedAirship, 76)}</div>
      </div>
      <div class="horizon-body">
        <h3 class="horizon-title">${nextWorld.emoji} ${nextWorld.name}</h3>
        <p class="horizon-desc">
          ${isUnlocked
            ? `השער פתוח! טוס עם ספינת האוויר שלך אל ${nextWorld.shortName} לעוד 100 שלבים חדשים!`
            : `סיים את שלב 100 בעולם הזה כדי לפתוח ולטוס אל ${nextWorld.shortName}!`}
        </p>
        <button type="button" class="horizon-fly-btn" data-fly-world="${nextWorld.number}" ${isUnlocked ? "" : "disabled"}>
          ${isUnlocked ? `🎈 טוס עכשיו אל ${nextWorld.shortName}!` : `🔒 ממתין אחרי שלב 100`}
        </button>
      </div>
    `;
  }

  // גלילה חלקה לשלב הנבחר (היצור) או להצצה לעולם הבא למעלה
  function scrollToStage(stageId, instant = false) {
    const targetY = getStageY(stageId);
    const viewportH = els.mapScrollArea.clientHeight || 500;
    const scrollTop = Math.max(0, targetY - viewportH * 0.56);
    els.mapScrollArea.scrollTo({
      top: scrollTop,
      behavior: instant ? "auto" : "smooth"
    });
  }

  function scrollToNextWorldPreview() {
    SFX.click();
    els.mapScrollArea.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ========== ציור מפת 100 השלבים ==========
  function renderMap(autoScrollMode = "none") {
    const highestUnlocked = getHighestUnlockedWorld();
    if (state.currentWorld > highestUnlocked) {
      state.currentWorld = highestUnlocked;
      saveState();
    }

    const world = DATA.getWorld(state.currentWorld);
    const nextWorld = DATA.getWorld(world.number + 1);
    const selectedStageId = getSelectedStage(world.number);
    const completedCount = getWorldCompletedCount(world.number);
    const nextWorldUnlocked = world.number < highestUnlocked;

    // עדכון HUD עליון
    els.worldEmoji.textContent = world.emoji;
    els.worldTitle.textContent = world.name;
    els.worldOpBadge.textContent = "+ − ×";
    els.worldOpBadge.style.background = world.biome.badgeColor;
    els.worldStageProgress.textContent = `שלב ${Math.min(completedCount + 1, STAGES_PER_WORLD)}/${STAGES_PER_WORLD}`;
    els.worldStarsProgress.textContent = `${getWorldTotalStars(world.number)}/${STAGES_PER_WORLD * 3} ⭐`;
    const tierInfo = state.age ? DATA.getAgeTier(state.age) : null;
    els.ageBadgeText.textContent = state.age ? `גיל ${state.age} (${tierInfo.label})` : "גיל";

    els.prevWorldBtn.disabled = world.number <= 1;
    els.nextWorldBtn.classList.toggle("locked-nav", !nextWorldUnlocked);
    els.nextWorldBtn.textContent = nextWorldUnlocked ? "▶" : "🔒";
    els.nextWorldBtn.title = nextWorldUnlocked
      ? `עבור אל ${nextWorld.name}`
      : `אי אפשר לעבור עדיין — סיים את שלב 100 כדי לפתוח את ${nextWorld.shortName}!`;

    els.coinsCount.textContent = state.coins;
    els.starsCount.textContent = getAllStars();
    els.soundToggle.textContent = state.sound ? "🔊" : "🔇";

    // כפתורי הצד: ספינות אוויר ויצורים
    els.dockAirshipPreview.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 52);
    els.dockCreaturePreview.innerHTML = DATA.renderCreatureSVG(state.selectedCreature, 46);
    els.floatingAirship.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 102);

    const canBuyShip = DATA.airships.some((s) => !state.ownedAirships.includes(s.id) && state.coins >= s.price);
    const canBuyCreature = DATA.creatures.some((c) => !state.ownedCreatures.includes(c.id) && state.coins >= c.price);
    els.airshipAffordableDot.classList.toggle("hidden", !canBuyShip);
    els.creatureAffordableDot.classList.toggle("hidden", !canBuyCreature);

    // ציור רקע העולם
    els.islandBackdrop.innerHTML = buildBiomeSceneSVG(world, false);

    // גובה מלא למפת 100 השלבים
    const totalHeight = getStageY(1) + BOTTOM_PAD;
    els.mapCanvasInner.style.height = `${totalHeight}px`;

    // כרטיס ההצצה לעולם הבא ממש אחרי שלב 100!
    els.nextWorldHorizon.innerHTML = buildNextWorldPreviewHTML(nextWorld, nextWorldUnlocked);
    const flyBtn = els.nextWorldHorizon.querySelector("[data-fly-world]");
    if (flyBtn && nextWorldUnlocked) {
      flyBtn.addEventListener("click", () => travelToWorld(nextWorld.number));
    }

    // רצועת האי וקישוטי אזורים (כל 10 שלבים)
    let decorHTML = `<div class="island-ribbon" style="background: linear-gradient(180deg, ${world.biome.islandLight} 0%, ${world.biome.islandMain} 55%, ${world.biome.islandDark} 100%);"></div>`;
    for (let z = 0; z < 10; z++) {
      const startStage = z * 10 + 1;
      const endStage = (z + 1) * 10;
      const bannerY = getStageY(startStage) + 34;
      decorHTML += `<div class="zone-banner" style="top:${bannerY}px;">${world.emoji} אזור ${z + 1}: ${world.biome.zoneNames[z]} (שלבים ${startStage}–${endStage})</div>`;

      // 2 קישוטים מצוירים בכל אזור משני צדי השביל
      const propA = world.biome.props[(z * 2) % world.biome.props.length];
      const propB = world.biome.props[(z * 2 + 1) % world.biome.props.length];
      const yA = getStageY(startStage + 3);
      const yB = getStageY(startStage + 7);
      decorHTML += `<div class="biome-prop" style="top:${yA}px; left:13%;">${propA}</div>`;
      decorHTML += `<div class="biome-prop" style="top:${yB}px; right:13%;">${propB}</div>`;
    }
    els.decorLayer.innerHTML = decorHTML;

    // ציור שביל SVG חלק המחבר את כל 100 השלבים (ועד שער העולם הבא!)
    els.pathSvg.setAttribute("viewBox", `0 0 100 ${totalHeight}`);
    let pathD = "";
    world.stages.forEach((st, idx) => {
      const y = getStageY(st.id);
      if (idx === 0) {
        pathD = `M ${st.x} ${y}`;
      } else {
        const prev = world.stages[idx - 1];
        const prevY = getStageY(prev.id);
        const midY = (prevY + y) / 2;
        pathD += ` C ${prev.x} ${midY}, ${st.x} ${midY}, ${st.x} ${y}`;
      }
    });
    // המשך השביל משלב 100 ישירות לעבר כרטיס ההצצה לעולם הבא!
    const stage100 = world.stages[STAGES_PER_WORLD - 1];
    const y100 = getStageY(STAGES_PER_WORLD);
    const gatePath = `M ${stage100.x} ${y100} Q 50 ${y100 - 45} 50 ${HORIZON_TOP_SPACE - 14}`;

    els.pathSvg.innerHTML = `
      <path d="${pathD}" fill="none" stroke="${world.biome.pathBorder}" stroke-width="3.6" stroke-linecap="round" opacity="0.65"/>
      <path d="${pathD}" fill="none" stroke="${world.biome.pathColor}" stroke-width="2" stroke-dasharray="10 9" stroke-linecap="round"/>
      <path d="${gatePath}" fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="8 8" stroke-linecap="round" opacity="0.95"/>
    `;

    // ציור 100 תחנות השלבים
    const frag = document.createDocumentFragment();
    world.stages.forEach((stage) => {
      const y = getStageY(stage.id);
      const unlocked = isStageUnlocked(world.number, stage.id);
      const stars = getStageStars(world.number, stage.id);
      const isSelected = stage.id === selectedStageId;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-node";
      if (!unlocked) btn.classList.add("locked");
      if (stars > 0) btn.classList.add("completed");
      if (stage.isMiniBoss) btn.classList.add("mini-boss");
      if (stage.isFinalBoss) btn.classList.add("final-boss");
      if (isSelected) btn.classList.add("selected");

      btn.style.left = `${stage.x}%`;
      btn.style.top = `${y}px`;
      btn.setAttribute("aria-label", `שלב ${stage.id}: ${stage.title}`);

      const discText = !unlocked
        ? (stage.isFinalBoss ? "👑" : stage.id)
        : (stage.isFinalBoss ? "👑" : (stage.isMiniBoss ? "🧰" : stage.id));

      const starsStr = unlocked
        ? `${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}`
        : "🔒";

      btn.innerHTML = `
        ${isSelected ? `<div class="node-hero-pin">${DATA.renderCreatureSVG(state.selectedCreature, 58)}</div>` : ""}
        <div class="node-disc">
          ${discText}
          <span class="node-op-badge" style="background:${stage.operationColor};">${stage.operationSymbol}</span>
        </div>
        <div class="node-stars">${starsStr}</div>
        ${(stage.isFinalBoss || stage.isMiniBoss || isSelected) ? `<div class="node-title-tag">${stage.isFinalBoss ? "שלב 100 • שער העולם הבא!" : (stage.isMiniBoss ? `שלב ${stage.id} • תיבת אוצר` : `שלב ${stage.id}`)}</div>` : ""}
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
          renderMap("none");
        }
      });

      frag.appendChild(btn);
    });

    els.stageNodesLayer.innerHTML = "";
    els.stageNodesLayer.appendChild(frag);

    // עדכון סרגל תחתון
    const chosenStage = world.stages[selectedStageId - 1] || world.stages[0];
    els.selectedStageTitle.textContent = `שלב ${chosenStage.id} מתוך ${STAGES_PER_WORLD}: ${chosenStage.title}`;
    els.selectedStageSub.textContent = `${chosenStage.operationShort} (${chosenStage.operationSymbol}) • ${chosenStage.questions} תרגילים רגילים • פרס ${chosenStage.rewardCoins} 🪙`;

    if (autoScrollMode === "instant") {
      requestAnimationFrame(() => scrollToStage(selectedStageId, true));
    } else if (autoScrollMode === "smooth") {
      requestAnimationFrame(() => scrollToStage(selectedStageId, false));
    }
  }

  // מעבר בין עולמות — רק לעולמות שבאמת נפתחו אחרי סיום שלב 100!
  function travelToWorld(targetWorldNumber) {
    const highestUnlocked = getHighestUnlockedWorld();
    if (targetWorldNumber < 1) return;
    if (targetWorldNumber > highestUnlocked) {
      SFX.error();
      const currW = DATA.getWorld(state.currentWorld);
      const nextW = DATA.getWorld(state.currentWorld + 1);
      showMapToast(`🔒 סיים את שלב 100 ב${currW.shortName} כדי לעבור אל ${nextW.shortName}!`);
      return;
    }
    if (targetWorldNumber === state.currentWorld) return;

    const targetWorld = DATA.getWorld(targetWorldNumber);
    SFX.whoosh();
    els.travelShip.innerHTML = DATA.renderAirshipSVG(state.selectedAirship, 165);
    els.travelCaption.textContent = `טסים אל ${targetWorld.name} ${targetWorld.emoji}`;
    els.travelOverlay.classList.remove("hidden");

    setTimeout(() => {
      state.currentWorld = targetWorldNumber;
      saveState();
      renderMap("instant");
    }, 480);

    setTimeout(() => {
      els.travelOverlay.classList.add("hidden");
    }, 1150);
  }

  function getCurrentCreature() {
    return DATA.creatures.find((c) => c.id === state.selectedCreature) || DATA.creatures[0];
  }

  // ========== הרפתקת שלב (פתרון תרגילים רגילים בלבד + עזרות קטנות מהיצור!) ==========
  function startStage(world, stage) {
    const creature = getCurrentCreature();
    const perk = creature.perk || { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false };

    activeRun = {
      world,
      stage,
      creature,
      perk,
      index: 0,
      hearts: 3,
      hintsLeft: 3 + (perk.extraHints || 0),
      hintUsedThisQuestion: false,
      zapsLeft: perk.zapWrong || 0,
      zapUsedThisQuestion: false,
      shieldLeft: perk.shieldOnce ? 1 : 0,
      streak: 0,
      earnedCoins: 0,
      typedValue: "",
      currentQ: null,
      locked: false
    };

    els.stageScreen.style.background = `linear-gradient(180deg, ${world.biome.skyTop} 0%, ${world.biome.seaBottom} 100%)`;
    els.stageTitleLabel.textContent = `${world.emoji} שלב ${stage.id}: ${stage.operationShort}`;
    els.trackGoal.textContent = stage.isFinalBoss ? "👑" : "🧰";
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

    const progressRatio = total <= 1 ? 0 : Math.min(activeRun.index, total - 1) / (total - 1);
    const leftPct = 8 + progressRatio * 74;
    els.trackHero.style.left = `${leftPct}%`;
    els.trackHero.style.transform = "translateX(-50%)";
  }

  function renderHeartsAndStreak() {
    if (!activeRun) return;
    els.heartsDisplay.textContent = "❤️".repeat(activeRun.hearts) + "🤍".repeat(Math.max(0, 3 - activeRun.hearts));
    if (activeRun.shieldLeft > 0) {
      els.shieldBadge.textContent = "🛡️ מגן";
      els.shieldBadge.classList.remove("hidden");
    } else {
      els.shieldBadge.classList.add("hidden");
    }
    if (activeRun.streak >= 2) {
      els.streakBadge.textContent = `🔥 רצף ${activeRun.streak}`;
      els.streakBadge.classList.remove("hidden");
    } else {
      els.streakBadge.classList.add("hidden");
    }
  }

  function renderZapButton() {
    if (!activeRun || !activeRun.perk.zapWrong) {
      els.zapWrongBtn.classList.add("hidden");
      return;
    }
    const isKeypad = state.inputMode === "keypad";
    els.zapWrongBtn.classList.toggle("hidden", isKeypad);
    if (activeRun.zapsLeft > 0 && !activeRun.zapUsedThisQuestion) {
      els.zapWrongBtn.textContent = `⚡ מחק טעות (${activeRun.zapsLeft})`;
      els.zapWrongBtn.disabled = false;
      els.zapWrongBtn.classList.remove("hint-empty");
    } else {
      els.zapWrongBtn.textContent = activeRun.zapsLeft > 0 ? "⚡ הופעל בשאלה" : "⚡ מוצה (0)";
      els.zapWrongBtn.disabled = true;
      els.zapWrongBtn.classList.add("hint-empty");
    }
  }

  function renderInputMode() {
    const isKeypad = state.inputMode === "keypad";
    els.choicesGrid.classList.toggle("hidden", isKeypad);
    els.keypadArea.classList.toggle("hidden", !isKeypad);
    els.inputModeBtn.textContent = isKeypad ? "🔘 בחירה" : "⌨️ הקלדה";
    renderZapButton();
  }

  function renderHintButton() {
    if (!activeRun) return;
    const left = activeRun.hintsLeft;
    if (left > 0) {
      els.hintBtn.textContent = `💡 רמז (${left})`;
      els.hintBtn.disabled = false;
      els.hintBtn.classList.remove("hint-empty");
    } else {
      els.hintBtn.textContent = "💡 אין רמזים (0)";
      els.hintBtn.disabled = true;
      els.hintBtn.classList.add("hint-empty");
    }
  }

  function loadNextQuestion() {
    if (!activeRun) return;
    const { stage, index } = activeRun;
    activeRun.locked = false;
    activeRun.hintUsedThisQuestion = false;
    activeRun.zapUsedThisQuestion = false;
    activeRun.typedValue = "";
    activeRun.currentQ = DATA.generateQuestion(stage.operation, stage.level, state.age);

    renderHeartsAndStreak();
    renderTrack();
    renderInputMode();
    renderHintButton();
    renderZapButton();

    els.questionCounter.textContent = `שאלה ${index + 1} מתוך ${stage.questions}`;
    els.questionEquation.textContent = activeRun.currentQ.text;
    els.hintBox.classList.add("hidden");
    els.hintBox.textContent = activeRun.currentQ.hint;
    els.stageFeedback.textContent = "";
    els.stageFeedback.className = "stage-feedback";
    els.typedDisplay.textContent = "?";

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
      const baseBonus = activeRun.streak >= 3 ? 5 : 3;
      const creatureBonus = activeRun.perk.bonusCoins || 0;
      const bonus = baseBonus + creatureBonus;
      activeRun.earnedCoins += bonus;

      if (clickedBtn) clickedBtn.classList.add("correct");
      SFX.success(activeRun.streak);
      SFX.hop();

      const perkNote = creatureBonus > 0 ? ` (כולל +${creatureBonus} מ${activeRun.creature.name})` : "";
      els.stageFeedback.textContent = activeRun.streak >= 3
        ? `וואו! רצף ${activeRun.streak}! +${bonus} 🪙${perkNote}`
        : `מעולה! תשובה נכונה! +${bonus} 🪙${perkNote}`;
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
      }, 720);
    } else {
      activeRun.streak = 0;
      if (clickedBtn) {
        clickedBtn.classList.add("wrong");
        clickedBtn.disabled = true;
      }

      // מגן טעות קטן (פעם אחת בשלב אצל גלקסי/גולדי)
      if (activeRun.shieldLeft > 0) {
        activeRun.shieldLeft -= 1;
        SFX.coin();
        renderHeartsAndStreak();
        els.stageFeedback.textContent = `🛡️ ${activeRun.creature.name} הפעיל מגן קטן ושמר לך על הלב! נסה שוב`;
        els.stageFeedback.className = "stage-feedback ok";
        activeRun.typedValue = "";
        els.typedDisplay.textContent = "?";
        return;
      }

      activeRun.hearts = Math.max(0, activeRun.hearts - 1);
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
    for (let i = 0; i < 46; i++) {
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
    els.resultNextWorldPreview.classList.add("hidden");
    els.resultNextWorldPreview.innerHTML = "";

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

      if (stage.id < STAGES_PER_WORLD) {
        state.selectedStageByWorld[world.number] = stage.id + 1;
      }

      saveState();

      els.resultBadge.textContent = stage.isFinalBoss ? "👑" : (stage.isMiniBoss ? "🧰" : "🏆");
      els.resultTitle.textContent = stage.isFinalBoss
        ? `אלוף! סיימת את כל 100 השלבים!`
        : (stage.isMiniBoss ? `פתחת את תיבת האוצר של שלב ${stage.id}!` : `כל הכבוד! שלב ${stage.id} הושלם!`);
      els.resultStars.textContent = "⭐".repeat(starsEarned) + "☆".repeat(3 - starsEarned);
      els.resultText.textContent = stage.isFinalBoss
        ? `עברת את כל ${world.shortName}! הנה העולם הבא שמחכה לך:`
        : `היצור שלך עבר בהצלחה את "${stage.title}"!`;
      els.resultCoinsPill.textContent = `+${totalCoins} 🪙 (סה"כ ${state.coins} 🪙)`;

      // הצגה בולטת ומאוירת של העולם הבא אחרי שלב 100 (וגם הצצה מרגשת בשלב 95–99 כשכמעט מגיעים!)
      if (stage.isFinalBoss) {
        const nextW = DATA.getWorld(world.number + 1);
        els.resultNextWorldPreview.innerHTML = `
          <div class="horizon-art-wrap">
            ${buildBiomeSceneSVG(nextW, true)}
            <div class="horizon-tag">✨ העולם הבא הוא ${nextW.shortName}</div>
            <div class="horizon-ship-peek">${DATA.renderAirshipSVG(state.selectedAirship, 70)}</div>
          </div>
          <div class="horizon-body">
            <h3 class="horizon-title">${nextW.emoji} ${nextW.name}</h3>
            <p class="horizon-desc">העולם החדש נפתח! בוא נטוס אליו עם ספינת האוויר שלך!</p>
          </div>
        `;
        els.resultNextWorldPreview.classList.remove("hidden");
        els.resultNextBtn.textContent = `🎈 טוס אל ${nextW.shortName}!`;
      } else if (stage.id >= 95) {
        const nextW = DATA.getWorld(world.number + 1);
        const remaining = STAGES_PER_WORLD - stage.id;
        els.resultNextWorldPreview.innerHTML = `
          <div class="horizon-art-wrap">
            ${buildBiomeSceneSVG(nextW, true)}
            <div class="horizon-tag">🔭 העולם הבא הוא ${nextW.shortName}</div>
          </div>
          <div class="horizon-body">
            <h3 class="horizon-title">עוד ${remaining} שלבים בלבד עד ${nextW.shortName}! ${nextW.emoji}</h3>
          </div>
        `;
        els.resultNextWorldPreview.classList.remove("hidden");
        els.resultNextBtn.textContent = `לשלב ${stage.id + 1} ▶`;
      } else {
        els.resultNextBtn.textContent = `לשלב ${stage.id + 1} ▶`;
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

  // ========== האנגר ספינות האוויר ==========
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

      card.querySelector("button").addEventListener("click", () => {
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
        renderMap("none");
        openAirshipHangar();
      });

      els.airshipGrid.appendChild(card);
    });

    els.airshipModal.classList.remove("hidden");
  }

  // ========== בחירת יצורים ==========
  function openCreaturePicker() {
    SFX.click();
    els.creatureModalCoins.textContent = state.coins;
    els.creatureGrid.innerHTML = "";

    DATA.creatures.forEach((creature) => {
      const owned = state.ownedCreatures.includes(creature.id);
      const equipped = state.selectedCreature === creature.id;
      const canAfford = state.coins >= creature.price;

      const card = document.createElement("div");
      card.className = `shop-item${equipped ? " equipped" : ""}${creature.advanced ? " advanced-creature" : ""}`;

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
        ${creature.advanced ? `<div class="advanced-badge">⭐ יצור מתקדם</div>` : ""}
        <div class="shop-item-art">${DATA.renderCreatureSVG(creature.id, 72)}</div>
        <div class="shop-item-name">${creature.name}</div>
        <div class="shop-item-desc">${creature.tag}</div>
        <div class="shop-perk-pill${creature.advanced ? " advanced-perk" : ""}">${creature.perkText}</div>
        <button type="button" class="shop-action-btn ${btnClass}" ${disabled ? "disabled" : ""}>${btnText}</button>
      `;

      card.querySelector("button").addEventListener("click", () => {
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
        renderMap("none");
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
    const highestUnlocked = getHighestUnlockedWorld();
    // מציג את כל 18 העולמות הייחודיים (ועוד עולמות אינסופיים ככל שמתקדמים!)
    const showUpTo = Math.max(DATA.biomes.length, highestUnlocked + 4);

    for (let num = 1; num <= showUpTo; num++) {
      const w = DATA.getWorld(num);
      const unlocked = num <= highestUnlocked;
      const isCurrent = num === state.currentWorld;
      const completed = getWorldCompletedCount(num);
      const isNextUp = num === highestUnlocked + 1;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `world-card${isCurrent ? " current" : ""}${unlocked ? "" : " locked"}`;
      card.innerHTML = `
        <div class="world-card-top">
          <span>${w.emoji}</span>
          <span>${unlocked ? (isCurrent ? "📍 כאן" : `${completed}/${STAGES_PER_WORLD}`) : "🔒"}</span>
        </div>
        <div class="world-card-name">${w.name}</div>
        <div class="world-card-meta">
          ${unlocked
            ? `⭐ ${getWorldTotalStars(num)}/${STAGES_PER_WORLD * 3} • + − ×`
            : (isNextUp ? `העולם הבא! סיים את שלב 100 בעולם ${num - 1}` : `נעול — סיים קודם את עולם ${num - 1}`)}
        </div>
      `;

      card.addEventListener("click", () => {
        if (!unlocked) {
          SFX.error();
          showMapToast(`🔒 סיים את כל 100 השלבים בעולם ${num - 1} כדי לפתוח את ${w.shortName}!`);
          return;
        }
        els.worldsModal.classList.add("hidden");
        travelToWorld(num);
      });

      els.worldsGrid.appendChild(card);
    }

    els.worldsModal.classList.remove("hidden");
  }

  // ========== מסך פתיחה לבחירת גיל (4 עד 50) ==========
  function renderAgeButtons() {
    els.ageButtonsGrid.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (let age = 4; age <= 50; age++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `age-num-btn${state.age === age ? " current-age" : ""}`;
      btn.dataset.age = String(age);
      btn.textContent = String(age);
      btn.addEventListener("click", () => {
        state.age = age;
        saveState();
        SFX.buy();
        els.welcomeAgeScreen.classList.add("hidden");
        renderMap("instant");
      });
      frag.appendChild(btn);
    }
    els.ageButtonsGrid.appendChild(frag);
  }

  function openWelcomeAgeScreen(allowClose = false) {
    els.welcomeHeroesArt.innerHTML =
      DATA.renderCreatureSVG("fluffy", 62) +
      DATA.renderAirshipSVG(state.selectedAirship, 76) +
      DATA.renderCreatureSVG("bloopy", 62);

    renderAgeButtons();

    els.welcomeResetBtn.classList.toggle("hidden", !allowClose);
    els.welcomeCloseBtn.classList.toggle("hidden", !allowClose);
    els.welcomeAgeScreen.classList.remove("hidden");
  }

  function resetAllProgress() {
    SFX.click();
    state = structuredCloneSafe(defaultState);
    saveState();
    renderMap("instant");
    openWelcomeAgeScreen(false);
  }

  // ========== אירועים ==========
  els.prevWorldBtn.addEventListener("click", () => travelToWorld(state.currentWorld - 1));
  els.nextWorldBtn.addEventListener("click", () => travelToWorld(state.currentWorld + 1));

  els.openAirshipBtn.addEventListener("click", openAirshipHangar);
  els.floatingAirship.addEventListener("click", openAirshipHangar);
  els.openCreatureBtn.addEventListener("click", openCreaturePicker);
  els.openWorldsBtn.addEventListener("click", openWorldsModal);

  els.jumpToHeroBtn.addEventListener("click", () => {
    SFX.click();
    scrollToStage(getSelectedStage(state.currentWorld), false);
  });
  els.peekNextWorldBtn.addEventListener("click", scrollToNextWorldPreview);

  els.soundToggle.addEventListener("click", () => {
    state.sound = SFX.toggle();
    saveState();
    els.soundToggle.textContent = state.sound ? "🔊" : "🔇";
  });

  els.playSelectedBtn.addEventListener("click", () => {
    SFX.click();
    const world = DATA.getWorld(state.currentWorld);
    const stageId = getSelectedStage(world.number);
    const stage = world.stages[stageId - 1] || world.stages[0];
    startStage(world, stage);
  });

  els.exitStageBtn.addEventListener("click", () => {
    SFX.click();
    activeRun = null;
    els.stageScreen.classList.add("hidden");
    renderMap("smooth");
  });

  els.zapWrongBtn.addEventListener("click", () => {
    if (!activeRun || activeRun.locked || activeRun.zapsLeft <= 0 || activeRun.zapUsedThisQuestion) return;
    const wrongButtons = Array.from(els.choicesGrid.querySelectorAll(".choice-btn")).filter(
      (b) => !b.disabled && Number(b.textContent) !== activeRun.currentQ.answer
    );
    if (wrongButtons.length === 0) return;
    const victim = wrongButtons[Math.floor(Math.random() * wrongButtons.length)];
    victim.classList.add("wrong");
    victim.disabled = true;
    activeRun.zapsLeft -= 1;
    activeRun.zapUsedThisQuestion = true;
    SFX.coin();
    els.stageFeedback.textContent = `⚡ ${activeRun.creature.name} מחק תשובה שגויה אחת!`;
    els.stageFeedback.className = "stage-feedback ok";
    renderZapButton();
  });

  els.hintBtn.addEventListener("click", () => {
    if (!activeRun || activeRun.locked) return;
    if (activeRun.hintUsedThisQuestion) {
      els.hintBox.classList.remove("hidden");
      return;
    }
    if (activeRun.hintsLeft <= 0) {
      SFX.error();
      return;
    }
    SFX.click();
    activeRun.hintsLeft -= 1;
    activeRun.hintUsedThisQuestion = true;
    els.hintBox.classList.remove("hidden");
    renderHintButton();
  });

  els.inputModeBtn.addEventListener("click", () => {
    SFX.click();
    state.inputMode = state.inputMode === "choices" ? "keypad" : "choices";
    saveState();
    renderInputMode();
  });

  document.querySelectorAll(".kp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeRun || activeRun.locked) return;
      const key = btn.dataset.key;
      SFX.click();
      if (key === "clear") activeRun.typedValue = "";
      else if (key === "back") activeRun.typedValue = activeRun.typedValue.slice(0, -1);
      else if (activeRun.typedValue.length < 4) activeRun.typedValue += key;
      els.typedDisplay.textContent = activeRun.typedValue || "?";
    });
  });

  els.typedSubmitBtn.addEventListener("click", () => {
    if (!activeRun || !activeRun.typedValue) return;
    checkAnswer(Number(activeRun.typedValue));
  });

  window.addEventListener("keydown", (e) => {
    if (!activeRun || activeRun.locked || state.inputMode !== "keypad") return;
    if (e.key >= "0" && e.key <= "9" && activeRun.typedValue.length < 4) {
      activeRun.typedValue += e.key;
      els.typedDisplay.textContent = activeRun.typedValue;
    } else if (e.key === "Backspace") {
      activeRun.typedValue = activeRun.typedValue.slice(0, -1);
      els.typedDisplay.textContent = activeRun.typedValue || "?";
    } else if (e.key === "Enter" && activeRun.typedValue) {
      checkAnswer(Number(activeRun.typedValue));
    }
  });

  els.resultNextBtn.addEventListener("click", () => {
    if (!activeRun) return;
    const { world, stage } = activeRun;
    els.resultModal.classList.add("hidden");
    els.stageScreen.classList.add("hidden");
    activeRun = null;

    if (stage.id < STAGES_PER_WORLD) {
      const nextStage = world.stages[stage.id]; // stage.id is 1-based, index = stage.id
      renderMap("instant");
      if (nextStage) startStage(world, nextStage);
    } else if (world.number < getHighestUnlockedWorld()) {
      renderMap("instant");
      travelToWorld(world.number + 1);
    } else {
      renderMap("smooth");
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
    renderMap("smooth");
  });

  document.querySelectorAll(".close-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SFX.click();
      const targetId = btn.dataset.close;
      const modal = document.getElementById(targetId);
      if (modal) modal.classList.add("hidden");
    });
  });

  [els.airshipModal, els.creatureModal, els.worldsModal, els.installModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  // ========== התקנה כאפליקציה בטלפון (PWA) ==========
  function isRunningStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isIOSDevice() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent);
  }

  function updateInstallButtonVisibility() {
    if (!els.installAppBtn) return;
    els.installAppBtn.classList.toggle("hidden", isRunningStandalone());
  }

  async function triggerNativeInstall() {
    if (!deferredInstallPrompt) return false;
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    els.installModal.classList.add("hidden");
    if (choice && choice.outcome === "accepted") {
      SFX.win();
      showMapToast("🎉 האפליקציה הותקנה בהצלחה במסך הבית!");
      els.installAppBtn.classList.add("hidden");
    }
    return true;
  }

  function openInstallFlow() {
    SFX.click();
    if (deferredInstallPrompt) {
      triggerNativeInstall();
      return;
    }

    els.installNativeNowBtn.classList.toggle("hidden", !deferredInstallPrompt);

    if (isIOSDevice()) {
      els.installStepsBox.innerHTML = `
        <strong>התקנה באייפון / אייפד (Safari):</strong>
        <ol>
          <li>לחץ על כפתור השיתוף <strong>⬆️</strong> בתחתית הדפדפן.</li>
          <li>גלול ובחר <strong>"הוסף למסך הבית"</strong> (Add to Home Screen).</li>
          <li>לחץ <strong>"הוסף"</strong> — והמשחק יופיע כאפליקציה רגילה!</li>
        </ol>
      `;
    } else {
      els.installStepsBox.innerHTML = `
        <strong>התקנה בטלפון אנדרואיד או במחשב (Chrome / Edge):</strong>
        <ol>
          <li>לחץ על כפתור התפריט <strong>⋮</strong> בפינה העליונה של הדפדפן.</li>
          <li>בחר <strong>"התקן אפליקציה"</strong> או <strong>"הוסף למסך הבית"</strong>.</li>
          <li>אשר <strong>"התקן"</strong> — והמשחק יותקן כאפליקציה רגילה!</li>
        </ol>
      `;
    }

    els.installModal.classList.remove("hidden");
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallButtonVisibility();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    els.installModal.classList.add("hidden");
    if (els.installAppBtn) els.installAppBtn.classList.add("hidden");
    SFX.win();
    showMapToast("🎉 האפליקציה הותקנה בטלפון בהצלחה!");
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  els.installAppBtn.addEventListener("click", openInstallFlow);
  els.installNativeNowBtn.addEventListener("click", () => {
    SFX.click();
    triggerNativeInstall();
  });

  // כפתורי מסך בחירת הגיל
  els.ageBadgeBtn.addEventListener("click", () => {
    SFX.click();
    openWelcomeAgeScreen(true);
  });

  els.welcomeCloseBtn.addEventListener("click", () => {
    SFX.click();
    els.welcomeAgeScreen.classList.add("hidden");
  });

  els.welcomeResetBtn.addEventListener("click", () => {
    resetAllProgress();
  });

  // אתחול
  SFX.setEnabled(state.sound);
  updateInstallButtonVisibility();
  renderMap("instant");
  if (!state.age) {
    openWelcomeAgeScreen(false);
  }
})();
