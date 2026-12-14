// מנוע נתונים: 100 שלבים בכל עולם, עולמות אינסופיים בסגנון עשר אצבעות, יצורים, ספינות אוויר ו-4 פעולות חשבון רגילות (ללא מאונך)
window.MATH_DATA = (() => {
  const storageKey = "beeri_math_adventure_v5";
  const STAGES_PER_WORLD = 100;

  // 8 סגנונות עולם (ביומות) שמהם נוצרים אינסוף עולמות ייחודיים
  const biomes = [
    {
      id: "jungle",
      baseName: "אי היער הקסום",
      emoji: "🌴",
      badgeColor: "#16a34a",
      skyTop: "#38bdf8",
      skyMid: "#7dd3fc",
      skyBottom: "#bae6fd",
      seaTop: "#0ea5e9",
      seaBottom: "#0369a1",
      islandMain: "#22c55e",
      islandLight: "#4ade80",
      islandDark: "#15803d",
      pathColor: "#fde68a",
      pathBorder: "#b45309",
      props: ["🌴", "🌺", "🦜", "🦋", "🌿", "🍌"],
      zoneNames: ["שביל הפרפרים", "גשר העץ", "מפלי האזמרגד", "עץ הקופים", "יער התוכים", "נהר הלוטוס", "מערת הזוהר", "גבעת הבמבוק", "שער הג'ונגל", "פסגת אוצר היער"]
    },
    {
      id: "dragons",
      baseName: "עולם הדרקונים",
      emoji: "🐉",
      badgeColor: "#dc2626",
      skyTop: "#4c1d95",
      skyMid: "#9333ea",
      skyBottom: "#fb923c",
      seaTop: "#ea580c",
      seaBottom: "#7c2d12",
      islandMain: "#6d28d9",
      islandLight: "#8b5cf6",
      islandDark: "#3b0764",
      pathColor: "#fde047",
      pathBorder: "#b45309",
      props: ["🐉", "🐲", "🔥", "🥚", "💎", "🏰"],
      zoneNames: ["קן ביצי הדרקון", "גבעת הכנפיים", "גשר הלהבות", "מערת הדרקון הירוק", "מצוק הרוחות", "אגם האש הזהובה", "יער הקשקשים", "מגדל הדרקונים", "שער מלך הדרקונים", "ארמון אוצר הדרקונים"]
    },
    {
      id: "ocean",
      baseName: "עולם המצולות",
      emoji: "🐙",
      badgeColor: "#0284c7",
      skyTop: "#075985",
      skyMid: "#0284c7",
      skyBottom: "#22d3ee",
      seaTop: "#0891b2",
      seaBottom: "#164e63",
      islandMain: "#06b6d4",
      islandLight: "#67e8f9",
      islandDark: "#0e7490",
      pathColor: "#fef08a",
      pathBorder: "#0369a1",
      props: ["🐠", "🐟", "🐚", "🪸", "🫧", "🐢"],
      zoneNames: ["שונית הבועות", "מפרץ הדולפינים", "ספינת הפיראטים", "יער האצות", "גן האלמוגים", "מנהרת הכרישים", "מערת התמנון", "גשר הצדפות", "ארמון הפנינים", "אוצר הים העמוק"]
    },
    {
      id: "volcano",
      baseName: "אי הלבה והר הגעש",
      emoji: "🌋",
      badgeColor: "#ea580c",
      skyTop: "#7c2d12",
      skyMid: "#c2410c",
      skyBottom: "#fb923c",
      seaTop: "#dc2626",
      seaBottom: "#7f1d1d",
      islandMain: "#57534e",
      islandLight: "#78716c",
      islandDark: "#292524",
      pathColor: "#fdba74",
      pathBorder: "#9a3412",
      props: ["🌋", "🔥", "💎", "🪨", "✨", "🐉"],
      zoneNames: ["אבני הבזלת", "גשר הגיצים", "עמק הגחלים", "מערת הגבישים", "נחל הלבה", "סלע האודם", "שביל הדרקון", "גבעת הלהבות", "פסגת האש", "כתר הר הגעש"]
    },
    {
      id: "sky",
      baseName: "ממלכת העננים",
      emoji: "☁️",
      badgeColor: "#7c3aed",
      skyTop: "#4338ca",
      skyMid: "#6366f1",
      skyBottom: "#c4b5fd",
      seaTop: "#818cf8",
      seaBottom: "#4f46e5",
      islandMain: "#e0e7ff",
      islandLight: "#ffffff",
      islandDark: "#a5b4fc",
      pathColor: "#fef08a",
      pathBorder: "#7c3aed",
      props: ["☁️", "🌈", "⭐", "✨", "🕊️", "🎈"],
      zoneNames: ["ענן הנוצה", "גשר הקשת", "גבעת הטל", "מצפה הכוכבים", "אי הרוחות", "מגדל העננים", "שער הברקים", "האי המרחף", "שדרת השמש", "טירת הכתר הזהוב"]
    },
    {
      id: "ice",
      baseName: "קרחון היהלומים",
      emoji: "❄️",
      badgeColor: "#0891b2",
      skyTop: "#1e3a8a",
      skyMid: "#0284c7",
      skyBottom: "#bae6fd",
      seaTop: "#0369a1",
      seaBottom: "#172554",
      islandMain: "#e0f2fe",
      islandLight: "#f8fafc",
      islandDark: "#7dd3fc",
      pathColor: "#bae6fd",
      pathBorder: "#0284c7",
      props: ["❄️", "☃️", "🐧", "🧊", "💎", "✨"],
      zoneNames: ["גבעת השלג", "אגם הקרח", "שביל הפינגווינים", "מערת הקריסטל", "גשר הקרחונים", "יער הכפור", "מגדל הזוהר", "המדרון הנוצץ", "פסגת הקרח", "אוצר היהלום הקפוא"]
    },
    {
      id: "desert",
      baseName: "נווה המדבר הזהוב",
      emoji: "🏜️",
      badgeColor: "#d97706",
      skyTop: "#0ea5e9",
      skyMid: "#f59e0b",
      skyBottom: "#fde68a",
      seaTop: "#fbbf24",
      seaBottom: "#b45309",
      islandMain: "#f59e0b",
      islandLight: "#fcd34d",
      islandDark: "#b45309",
      pathColor: "#fef3c7",
      pathBorder: "#92400e",
      props: ["🌵", "🐪", "🌴", "☀️", "🏺", "✨"],
      zoneNames: ["דיונת השמש", "נווה הדקלים", "שביל הגמלים", "מעיין החול", "הפירמידה הקטנה", "עמק הקקטוסים", "מערת הזהב", "שער המדבר", "ארמון החולות", "אוצר הפרעונים"]
    },
    {
      id: "mushroom",
      baseName: "יער הפטריות הזוהרות",
      emoji: "🍄",
      badgeColor: "#db2777",
      skyTop: "#312e81",
      skyMid: "#6b21a8",
      skyBottom: "#a855f7",
      seaTop: "#581c87",
      seaBottom: "#1e1b4b",
      islandMain: "#10b981",
      islandLight: "#34d399",
      islandDark: "#065f46",
      pathColor: "#fbcfe8",
      pathBorder: "#be185d",
      props: ["🍄", "✨", "🌙", "🦋", "🌸", "🔮"],
      zoneNames: ["פטריית האור", "שביל הגחליליות", "אגם הניצוצות", "גבעת הקסם", "גשר הפטריות", "מערת הבדולח", "יער הירח", "נחל הקשת", "שער הפיות", "תיבת האור הסגול"]
    },
    {
      id: "space",
      baseName: "כוכב הגלקסיה",
      emoji: "🚀",
      badgeColor: "#4f46e5",
      skyTop: "#0f172a",
      skyMid: "#1e1b4b",
      skyBottom: "#312e81",
      seaTop: "#1e293b",
      seaBottom: "#020617",
      islandMain: "#6366f1",
      islandLight: "#818cf8",
      islandDark: "#3730a3",
      pathColor: "#a5f3fc",
      pathBorder: "#0891b2",
      props: ["🪐", "⭐", "☄️", "🛸", "🌙", "✨"],
      zoneNames: ["מכתש הירח", "שביל המטאורים", "טבעות שבתאי", "עמק הכוכבים", "תחנת החלל", "גשר השביט", "ערפילית האור", "שער הגלקסיה", "כוכב הזהב", "אוצר היקום"]
    }
  ];

  const infinitePrefixes = [
    "",
    "החדש",
    "הנסתר",
    "הענק",
    "הנוצץ",
    "הסודי",
    "האגדי",
    "המסתורי",
    "של העננים",
    "הזהוב"
  ];

  const opMeta = {
    add: { id: "add", label: "חיבור (+)", short: "חיבור", symbol: "+", color: "#16a34a" },
    sub: { id: "sub", label: "חיסור (−)", short: "חיסור", symbol: "−", color: "#0284c7" },
    mul: { id: "mul", label: "כפל (×)", short: "כפל", symbol: "×", color: "#9333ea" },
    div: { id: "div", label: "חילוק (÷)", short: "חילוק", symbol: "÷", color: "#ea580c" },
    mix: { id: "mix", label: "הכל ביחד (+ − × ÷)", short: "משולב", symbol: "✨", color: "#d97706" }
  };

  // סדר פעולות מגוון בתוך כל 10 שלבים — כך שבכל עולם יש חיבור, חיסור, כפל וחילוק!
  const tenStagePattern = ["add", "sub", "mul", "div", "add", "sub", "mul", "div", "mix", "mix"];

  function seededRandom(seed) {
    let s = (seed * 9301 + 49297) % 233280;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  }

  // יצירה אינסופית של עולם עם 100 שלבים מלאים!
  function getWorld(worldNumber) {
    const num = Math.max(1, Math.floor(worldNumber));
    const biome = biomes[(num - 1) % biomes.length];
    const cycleIndex = Math.floor((num - 1) / biomes.length);
    const rand = seededRandom(num * 173 + 29);

    const suffix = cycleIndex === 0
      ? ""
      : ` ${infinitePrefixes[cycleIndex % infinitePrefixes.length]}`;
    const name = `עולם ${num}: ${biome.baseName}${suffix}`;

    // 100 שלבים מסודרים לאורך שביל מתפתל ארוך ונוח לגלילה (שלב 1 למטה → שלב 100 למעלה)
    const worldTier = Math.min(3, Math.floor((num - 1) / 2));
    const phaseOffset = rand() * Math.PI * 2;
    const stages = [];

    for (let stageId = 1; stageId <= STAGES_PER_WORLD; stageId++) {
      const zoneIndex = Math.floor((stageId - 1) / 10); // 0..9
      const posInZone = (stageId - 1) % 10; // 0..9
      const isFinalBoss = stageId === STAGES_PER_WORLD;
      const isMiniBoss = !isFinalBoss && stageId % 10 === 0;
      const opKey = isFinalBoss ? "mix" : tenStagePattern[(posInZone + zoneIndex) % tenStagePattern.length];
      const opInfo = opMeta[opKey];

      // רמת קושי עולה בהדרגה מ-1 עד 10 לאורך 100 השלבים (תמיד אופקי ומתאים ליסודי)
      const level = Math.min(10, zoneIndex + 1 + worldTier);
      const questions = isFinalBoss ? 10 : (isMiniBoss ? 7 : 5);
      const rewardCoins = isFinalBoss
        ? 150 + worldTier * 30
        : (isMiniBoss ? 45 + zoneIndex * 5 : 15 + zoneIndex * 3);

      // מיקום X מתפתל על המפה (באחוזים 22%..78% כדי להשאיר מקום לכפתורים בצד)
      const waveX = 50 + Math.sin(stageId * 0.58 + phaseOffset) * 26 + (rand() * 4 - 2);
      const x = Math.round(Math.max(24, Math.min(78, waveX)));

      const zoneName = biome.zoneNames[zoneIndex];
      const title = isFinalBoss
        ? `שער העולם הבא — ${zoneName}`
        : (isMiniBoss ? `תיבת האוצר: ${zoneName}` : `${zoneName} (${stageId})`);

      stages.push({
        id: stageId,
        zoneIndex,
        zoneName,
        title,
        operation: opKey,
        operationShort: opInfo.short,
        operationSymbol: opInfo.symbol,
        operationColor: opInfo.color,
        questions,
        level,
        rewardCoins,
        isMiniBoss,
        isFinalBoss,
        x
      });
    }

    return {
      number: num,
      id: `world-${num}`,
      biomeId: biome.id,
      biome,
      name,
      shortName: `${biome.baseName}${suffix}`,
      emoji: biome.emoji,
      operationLabel: "חיבור, חיסור, כפל וחילוק (+ − × ÷)",
      stagesCount: STAGES_PER_WORLD,
      stages
    };
  }

  // יצורים מצוירים וידידותיים (בסגנון הדמויות של עשר אצבעות!)
  const creatures = [
    { id: "fluffy", name: "פלאפי", tag: "יצור היער", body: "#4ade80", belly: "#dcfce7", accent: "#16a34a", cheeks: "#fb7185", price: 0, style: "leaf" },
    { id: "bloopy", name: "בלופי", tag: "יצור הבועות", body: "#38bdf8", belly: "#e0f2fe", accent: "#0284c7", cheeks: "#f472b6", price: 0, style: "fins" },
    { id: "chilli", name: "צ'ילי", tag: "יצור האש", body: "#fb923c", belly: "#ffedd5", accent: "#ea580c", cheeks: "#fde047", price: 0, style: "horns" },
    { id: "poofy", name: "פופי", tag: "יצור הענן", body: "#c084fc", belly: "#f3e8ff", accent: "#7c3aed", cheeks: "#f9a8d4", price: 45, style: "ears" },
    { id: "crysty", name: "קריסטי", tag: "יצור הקרח", body: "#67e8f9", belly: "#ecfeff", accent: "#0891b2", cheeks: "#93c5fd", price: 75, style: "crystal" },
    { id: "zappy", name: "זאפי", tag: "יצור הברק", body: "#facc15", belly: "#fef9c3", accent: "#ca8a04", cheeks: "#fb923c", price: 110, style: "bolt" },
    { id: "galaxy", name: "גלקסי", tag: "יצור הכוכבים", body: "#818cf8", belly: "#e0e7ff", accent: "#4338ca", cheeks: "#f472b6", price: 150, style: "alien" },
    { id: "goldy", name: "גולדי", tag: "דרקון הזהב", body: "#f59e0b", belly: "#fef3c7", accent: "#b45309", cheeks: "#f87171", price: 210, style: "dragon" }
  ];

  // ספינות אוויר שאפשר לקנות במטבעות ולהטיס בין העולמות!
  const airships = [
    { id: "balloon", name: "כדור פורח צבעוני", desc: "ספינת ההתחלה הקלה והמהירה", price: 0, main: "#ef4444", stripe: "#facc15", trim: "#3b82f6", basket: "#92400e", style: "balloon" },
    { id: "explorer", name: "צפלין החוקרים", desc: "ספינת אוויר מעץ עם מדחף מסתובב", price: 60, main: "#f59e0b", stripe: "#fef3c7", trim: "#b45309", basket: "#78350f", style: "blimp" },
    { id: "pirate", name: "ספינת פיראטים מעופפת", desc: "שטה בעננים עם מפרש וכוכב", price: 110, main: "#1e293b", stripe: "#ef4444", trim: "#f59e0b", basket: "#7c2d12", style: "pirate" },
    { id: "aqua", name: "צוללת האוויר הקסומה", desc: "זוהרת בבועות טורקיז מעל כל אי", price: 170, main: "#06b6d4", stripe: "#a5f3fc", trim: "#0284c7", basket: "#0f766e", style: "aqua" },
    { id: "dragonship", name: "דרקונית הלבה", desc: "מאיצי אש שמטיסים בין עולמות", price: 240, main: "#dc2626", stripe: "#fb923c", trim: "#facc15", basket: "#450a0a", style: "dragon" },
    { id: "frostship", name: "ספינת הקריסטל", desc: "מנצנצת ביהלומי קרח וכפור", price: 320, main: "#38bdf8", stripe: "#e0f2fe", trim: "#6366f1", basket: "#1e3a8a", style: "crystal" },
    { id: "rainbow", name: "ספינת הקשת בענן", desc: "משאירה שובל כוכבים צבעוני", price: 420, main: "#ec4899", stripe: "#a855f7", trim: "#facc15", basket: "#701a75", style: "rainbow" },
    { id: "starship", name: "חללית הזהב הגלקטית", desc: "ספינת האלופים לעולמות האינסוף!", price: 580, main: "#facc15", stripe: "#fef08a", trim: "#6366f1", basket: "#1e1b4b", style: "starship" }
  ];

  function renderCreatureSVG(creatureId, size = 64) {
    const c = creatures.find((x) => x.id === creatureId) || creatures[0];
    let topFeature = "";
    let extraEyes = "";

    if (c.style === "leaf") {
      topFeature = `<path d="M50 22 C46 8, 32 8, 36 20 C40 24, 48 24, 50 22 Z" fill="#16a34a"/><path d="M50 22 C54 6, 70 8, 64 20 C60 24, 52 24, 50 22 Z" fill="#22c55e"/>`;
    } else if (c.style === "fins") {
      topFeature = `<ellipse cx="22" cy="54" rx="10" ry="6" transform="rotate(-25 22 54)" fill="${c.accent}"/><ellipse cx="78" cy="54" rx="10" ry="6" transform="rotate(25 78 54)" fill="${c.accent}"/><circle cx="50" cy="14" r="6" fill="#7dd3fc"/><line x1="50" y1="20" x2="50" y2="27" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/>`;
    } else if (c.style === "horns") {
      topFeature = `<path d="M30 30 L20 12 L40 23 Z" fill="#fde047" stroke="${c.accent}" stroke-width="2"/><path d="M70 30 L80 12 L60 23 Z" fill="#fde047" stroke="${c.accent}" stroke-width="2"/>`;
    } else if (c.style === "ears") {
      topFeature = `<circle cx="30" cy="24" r="11" fill="${c.body}"/><circle cx="70" cy="24" r="11" fill="${c.body}"/><circle cx="30" cy="24" r="5" fill="${c.cheeks}"/><circle cx="70" cy="24" r="5" fill="${c.cheeks}"/>`;
    } else if (c.style === "crystal") {
      topFeature = `<polygon points="50,6 42,24 58,24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><polygon points="36,15 30,27 42,27" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/><polygon points="64,15 58,27 70,27" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>`;
    } else if (c.style === "bolt") {
      topFeature = `<polygon points="33,8 25,25 34,25 29,34 42,21 34,21" fill="#f97316"/><polygon points="67,8 75,25 66,25 71,34 58,21 66,21" fill="#f97316"/>`;
    } else if (c.style === "alien") {
      topFeature = `<line x1="36" y1="26" x2="28" y2="12" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/><circle cx="27" cy="11" r="5" fill="#fde047"/><line x1="64" y1="26" x2="72" y2="12" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/><circle cx="73" cy="11" r="5" fill="#fde047"/>`;
      extraEyes = `<circle cx="50" cy="39" r="5.5" fill="#ffffff"/><circle cx="50" cy="39" r="2.8" fill="#1e293b"/><circle cx="51.2" cy="37.8" r="1" fill="#ffffff"/>`;
    } else if (c.style === "dragon") {
      topFeature = `<path d="M18 52 C6 38, 12 24, 28 40 Z" fill="#fde047" stroke="${c.accent}" stroke-width="2"/><path d="M82 52 C94 38, 88 24, 72 40 Z" fill="#fde047" stroke="${c.accent}" stroke-width="2"/><polygon points="40,22 45,10 50,18 55,10 60,22" fill="#fde047" stroke="#b45309" stroke-width="2"/>`;
    }

    return `
      <svg viewBox="0 0 100 100" width="${size}" height="${size}" class="creature-svg" aria-hidden="true">
        <ellipse cx="50" cy="91" rx="26" ry="6" fill="rgba(15,23,42,0.18)"/>
        ${topFeature}
        <ellipse cx="36" cy="84" rx="9" ry="7" fill="${c.accent}"/>
        <ellipse cx="64" cy="84" rx="9" ry="7" fill="${c.accent}"/>
        <rect x="20" y="24" width="60" height="60" rx="30" fill="${c.body}" stroke="${c.accent}" stroke-width="3"/>
        <ellipse cx="50" cy="66" rx="19" ry="14" fill="${c.belly}" opacity="0.9"/>
        <circle cx="38" cy="49" r="8" fill="#ffffff"/>
        <circle cx="62" cy="49" r="8" fill="#ffffff"/>
        <circle cx="39" cy="49" r="4.3" fill="#0f172a"/>
        <circle cx="61" cy="49" r="4.3" fill="#0f172a"/>
        <circle cx="40.8" cy="47.2" r="1.7" fill="#ffffff"/>
        <circle cx="62.8" cy="47.2" r="1.7" fill="#ffffff"/>
        ${extraEyes}
        <ellipse cx="29" cy="58" rx="5" ry="3.2" fill="${c.cheeks}" opacity="0.75"/>
        <ellipse cx="71" cy="58" rx="5" ry="3.2" fill="${c.cheeks}" opacity="0.75"/>
        <path d="M41 60 Q50 69 59 60" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderAirshipSVG(airshipId, size = 86) {
    const s = airships.find((x) => x.id === airshipId) || airships[0];
    if (s.style === "balloon") {
      return `
        <svg viewBox="0 0 120 100" width="${size}" height="${Math.round(size * 0.83)}" class="airship-svg" aria-hidden="true">
          <line x1="48" y1="66" x2="52" y2="79" stroke="#78350f" stroke-width="2.5"/>
          <line x1="72" y1="66" x2="68" y2="79" stroke="#78350f" stroke-width="2.5"/>
          <rect x="48" y="78" width="24" height="15" rx="4" fill="${s.basket}" stroke="#451a03" stroke-width="2"/>
          <ellipse cx="60" cy="39" rx="31" ry="32" fill="${s.main}" stroke="#7f1d1d" stroke-width="2.5"/>
          <path d="M60 7 C46 15, 46 63, 60 71 C74 63, 74 15, 60 7 Z" fill="${s.stripe}"/>
          <path d="M32 39 Q60 47 88 39" fill="none" stroke="${s.trim}" stroke-width="5"/>
          <ellipse cx="48" cy="24" rx="5" ry="9" fill="rgba(255,255,255,0.35)" transform="rotate(-22 48 24)"/>
        </svg>
      `;
    }

    let extras = "";
    if (s.style === "pirate") {
      extras = `<polygon points="62,6 62,24 80,15" fill="#facc15" stroke="#92400e" stroke-width="1.5"/><text x="58" y="45" font-size="16" text-anchor="middle">☠️</text>`;
    } else if (s.style === "dragon") {
      extras = `<path d="M8 44 Q18 36 22 44 Q18 52 8 44 Z" fill="#facc15"/><path d="M12 44 Q18 40 21 44 Q18 48 12 44 Z" fill="#ef4444"/><polygon points="88,22 98,10 95,28" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>`;
    } else if (s.style === "rainbow") {
      extras = `<path d="M26 36 Q62 20 98 36" fill="none" stroke="#facc15" stroke-width="4"/><path d="M25 43 Q62 28 99 43" fill="none" stroke="#38bdf8" stroke-width="4"/><path d="M27 50 Q62 36 97 50" fill="none" stroke="#4ade80" stroke-width="4"/>`;
    } else if (s.style === "starship") {
      extras = `<polygon points="10,44 26,37 26,51" fill="#38bdf8"/><circle cx="72" cy="40" r="9" fill="#e0f2fe" stroke="#4338ca" stroke-width="2.5"/><text x="48" y="46" font-size="14" text-anchor="middle">⭐</text>`;
    } else if (s.style === "crystal") {
      extras = `<polygon points="60,12 52,24 68,24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><circle cx="48" cy="42" r="5" fill="#ffffff" opacity="0.8"/><circle cx="64" cy="42" r="5" fill="#ffffff" opacity="0.8"/><circle cx="80" cy="42" r="5" fill="#ffffff" opacity="0.8"/>`;
    } else {
      extras = `<circle cx="48" cy="42" r="5" fill="#ffffff" opacity="0.85"/><circle cx="64" cy="42" r="5" fill="#ffffff" opacity="0.85"/><circle cx="80" cy="42" r="5" fill="#ffffff" opacity="0.85"/>`;
    }

    return `
      <svg viewBox="0 0 120 95" width="${size}" height="${Math.round(size * 0.79)}" class="airship-svg" aria-hidden="true">
        <polygon points="18,42 32,26 32,58" fill="${s.trim}"/>
        <ellipse cx="16" cy="42" rx="4" ry="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
        <line x1="48" y1="62" x2="50" y2="75" stroke="#475569" stroke-width="2.5"/>
        <line x1="76" y1="62" x2="74" y2="75" stroke="#475569" stroke-width="2.5"/>
        <path d="M44 74 L82 74 L77 88 L49 88 Z" fill="${s.basket}" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="64" cy="42" rx="41" ry="24" fill="${s.main}" stroke="#1e293b" stroke-width="2.5"/>
        <path d="M25 42 Q64 52 103 42" fill="none" stroke="${s.stripe}" stroke-width="6" opacity="0.9"/>
        ${extras}
        <ellipse cx="54" cy="28" rx="14" ry="4" fill="rgba(255,255,255,0.32)"/>
      </svg>
    `;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // התאמת רמת התרגילים לגיל שנבחר במסך הפתיחה (עדיין תרגילים רגילים בלבד, בלי מאונך!)
  function getEffectiveLevel(stageLevel, age) {
    const a = Number(age) || 8;
    let offset = 0;
    if (a <= 6) offset = -2;
    else if (a === 7) offset = -1;
    else if (a === 8) offset = 0;
    else if (a === 9) offset = 1;
    else if (a === 10) offset = 2;
    else offset = 3;
    return Math.max(1, Math.min(12, stageLevel + offset));
  }

  // 1. חיבור רגיל בלבד (אופקי, ללא מאונך)
  function makeAddition(level) {
    let a, b;
    if (level <= 1) {
      a = randInt(1, 5);
      b = randInt(1, 10 - a);
    } else if (level === 2) {
      a = randInt(3, 12);
      b = randInt(2, 18 - a);
    } else if (level <= 4) {
      if (Math.random() < 0.45) {
        a = randInt(1, 6) * 10;
        b = randInt(1, 3) * 10;
      } else {
        a = randInt(10, 26);
        b = randInt(2, 9);
      }
    } else if (level <= 6) {
      a = randInt(14, 42);
      b = randInt(5, 18);
    } else if (level <= 8) {
      a = randInt(20, 68);
      b = randInt(8, 28);
    } else if (level <= 10) {
      a = randInt(28, 88);
      b = randInt(11, 38);
    } else {
      a = randInt(45, 125);
      b = randInt(15, 65);
    }
    const answer = a + b;
    const hint = b <= 10
      ? `התחל מ-${a} וספור ${b} צעדים קדימה!`
      : `פרק לעשרות ואחדות: ${a} + ${Math.floor(b / 10) * 10} = ${a + Math.floor(b / 10) * 10}, ואז הוסף עוד ${b % 10}.`;
    return { a, b, symbol: "+", answer, hint, op: "add" };
  }

  // 2. חיסור רגיל בלבד (אופקי, ללא מאונך וללא שליליים)
  function makeSubtraction(level) {
    let a, b;
    if (level <= 1) {
      a = randInt(3, 10);
      b = randInt(1, a - 1);
    } else if (level === 2) {
      a = randInt(7, 18);
      b = randInt(2, Math.min(9, a - 1));
    } else if (level <= 4) {
      if (Math.random() < 0.45) {
        a = randInt(3, 9) * 10;
        b = randInt(1, Math.floor(a / 10) - 1) * 10;
      } else {
        a = randInt(14, 34);
        b = randInt(3, 9);
      }
    } else if (level <= 6) {
      a = randInt(22, 55);
      b = randInt(5, 19);
    } else if (level <= 8) {
      a = randInt(35, 92);
      b = randInt(8, 28);
    } else if (level <= 10) {
      a = randInt(45, 110);
      b = randInt(12, 38);
    } else {
      a = randInt(70, 160);
      b = randInt(18, 55);
    }
    const answer = a - b;
    const hint = b <= 10
      ? `התחל מ-${a} ורד ${b} צעדים אחורה!`
      : `חשוב: כמה צריך להוסיף ל-${b} כדי להגיע ל-${a}?`;
    return { a, b, symbol: "−", answer, hint, op: "sub" };
  }

  // 3. כפל רגיל בלבד (לוח הכפל, אופקי, ללא מאונך)
  function makeMultiplication(level) {
    let a, b;
    if (level <= 1) {
      a = pick([1, 2]);
      b = randInt(1, 5);
    } else if (level === 2) {
      a = pick([2, 3, 5]);
      b = randInt(2, 5);
    } else if (level <= 4) {
      a = pick([2, 3, 4, 5, 10]);
      b = randInt(2, 8);
    } else if (level <= 6) {
      a = pick([3, 4, 5, 6, 7]);
      b = randInt(2, 9);
    } else if (level <= 8) {
      a = randInt(3, 9);
      b = randInt(3, 10);
    } else if (level <= 10) {
      a = randInt(4, 10);
      b = randInt(4, 10);
    } else {
      a = randInt(4, 12);
      b = randInt(4, 12);
    }
    if (Math.random() < 0.5) [a, b] = [b, a];
    const answer = a * b;
    const smaller = Math.min(a, b);
    const larger = Math.max(a, b);
    const hint = `ספור בקפיצות של ${larger} — ${smaller} פעמים!`;
    return { a, b, symbol: "×", answer, hint, op: "mul" };
  }

  // 4. חילוק רגיל ומדויק בלבד (ללא שארית וללא חילוק ארוך)
  function makeDivision(level) {
    let divisor, quotient;
    if (level <= 1) {
      divisor = 2;
      quotient = randInt(1, 5);
    } else if (level === 2) {
      divisor = pick([2, 3, 5]);
      quotient = randInt(2, 5);
    } else if (level <= 4) {
      divisor = pick([2, 3, 4, 5, 10]);
      quotient = randInt(2, 8);
    } else if (level <= 6) {
      divisor = pick([3, 4, 5, 6, 7]);
      quotient = randInt(2, 9);
    } else if (level <= 8) {
      divisor = randInt(2, 9);
      quotient = randInt(2, 10);
    } else if (level <= 10) {
      divisor = randInt(3, 10);
      quotient = randInt(3, 10);
    } else {
      divisor = randInt(3, 12);
      quotient = randInt(4, 12);
    }
    const dividend = divisor * quotient;
    const hint = `כמה קבוצות שוות של ${divisor} נכנסות בתוך ${dividend}? (חשוב: ${divisor} × ? = ${dividend})`;
    return { a: dividend, b: divisor, symbol: "÷", answer: quotient, hint, op: "div" };
  }

  function buildChoices(answer, op) {
    const choices = new Set([answer]);
    const spread = answer <= 12 ? 4 : answer <= 35 ? 8 : 14;
    let attempts = 0;

    while (choices.size < 4 && attempts < 70) {
      attempts++;
      let candidate;
      if (op === "div") {
        candidate = answer + pick([-3, -2, -1, 1, 2, 3, 4]);
      } else if (op === "mul") {
        const smartMul = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10, -10];
        candidate = answer + pick(smartMul);
      } else {
        const smartOffsets = [-10, -3, -2, -1, 1, 2, 3, 10];
        const delta = Math.random() < 0.65 ? pick(smartOffsets) : randInt(-spread, spread);
        candidate = answer + delta;
      }
      if (candidate >= 0 && candidate !== answer) {
        choices.add(candidate);
      }
    }

    let fallback = answer + 1;
    while (choices.size < 4) {
      choices.add(fallback++);
    }
    return Array.from(choices).sort(() => Math.random() - 0.5);
  }

  function generateQuestion(operation, stageLevel, age = 8) {
    const level = getEffectiveLevel(stageLevel, age);
    const actualOp = operation === "mix" ? pick(["add", "sub", "mul", "div"]) : operation;
    let q;
    if (actualOp === "add") q = makeAddition(level);
    else if (actualOp === "sub") q = makeSubtraction(level);
    else if (actualOp === "mul") q = makeMultiplication(level);
    else q = makeDivision(level);

    return {
      ...q,
      text: `${q.a} ${q.symbol} ${q.b} = ?`,
      options: buildChoices(q.answer, actualOp)
    };
  }

  return {
    storageKey,
    STAGES_PER_WORLD,
    biomes,
    opMeta,
    creatures,
    airships,
    getWorld,
    renderCreatureSVG,
    renderAirshipSVG,
    generateQuestion
  };
})();
