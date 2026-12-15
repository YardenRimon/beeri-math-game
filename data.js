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
    },
    {
      id: "dinosaurs",
      baseName: "עמק הדינוזאורים",
      emoji: "🦖",
      badgeColor: "#15803d",
      skyTop: "#0ea5e9",
      skyMid: "#84cc16",
      skyBottom: "#fef08a",
      seaTop: "#14b8a6",
      seaBottom: "#0f766e",
      islandMain: "#65a30d",
      islandLight: "#a3e635",
      islandDark: "#3f6212",
      pathColor: "#fde68a",
      pathBorder: "#854d0e",
      props: ["🦖", "🦕", "🥚", "🌿", "🌋", "🦴"],
      zoneNames: ["קן הביצים הענק", "יער השרכים", "גשר הטריצרטופס", "אגם הברונטוזאורוס", "עמק העקבות", "מערת המאובנים", "מצוק הפטרודקטיל", "שביל הטי-רקס", "שער הדינוזאורים", "אוצר העידן הקדום"]
    },
    {
      id: "candy",
      baseName: "ממלכת הממתקים",
      emoji: "🍭",
      badgeColor: "#ec4899",
      skyTop: "#f472b6",
      skyMid: "#fbcfe8",
      skyBottom: "#fef9c3",
      seaTop: "#f9a8d4",
      seaBottom: "#db2777",
      islandMain: "#fb7185",
      islandLight: "#fda4af",
      islandDark: "#be123c",
      pathColor: "#ffffff",
      pathBorder: "#db2777",
      props: ["🍭", "🍩", "🧁", "🍦", "🍬", "🍫"],
      zoneNames: ["גבעת הגלידה", "נהר השוקולד", "יער הסוכריות", "גשר הוופל", "עמק הדונאטס", "מגדל המרשמלו", "שביל הצמר גפן", "מערת הגומי", "שער העוגיות", "ארמון הממתקים הזהוב"]
    },
    {
      id: "pirates",
      baseName: "אי הפיראטים",
      emoji: "🏴‍☠️",
      badgeColor: "#b45309",
      skyTop: "#0284c7",
      skyMid: "#38bdf8",
      skyBottom: "#fde68a",
      seaTop: "#0369a1",
      seaBottom: "#0c4a6e",
      islandMain: "#eab308",
      islandLight: "#fde047",
      islandDark: "#a16207",
      pathColor: "#fef3c7",
      pathBorder: "#78350f",
      props: ["🏴‍☠️", "⛵", "🦜", "⚓", "🗺️", "🪙"],
      zoneNames: ["חוף העוגן", "מפרץ הספינות", "מערת התוכים", "גשר החבלים", "סלע הגולגולת", "לגונת המצפן", "שביל מפת האוצר", "מגדל התצפית", "שער הקפטן", "תיבת הפיראטים האגדית"]
    },
    {
      id: "robots",
      baseName: "עיר הרובוטים",
      emoji: "🤖",
      badgeColor: "#0891b2",
      skyTop: "#0f172a",
      skyMid: "#1e3a8a",
      skyBottom: "#06b6d4",
      seaTop: "#0284c7",
      seaBottom: "#0f172a",
      islandMain: "#334155",
      islandLight: "#64748b",
      islandDark: "#0f172a",
      pathColor: "#22d3ee",
      pathBorder: "#0284c7",
      props: ["🤖", "⚡", "🛸", "🔋", "⚙️", "💻"],
      zoneNames: ["כיכר הרובוטים", "גשר הניאון", "מפעל הגלגלים", "שדרת הלייזר", "תחנת החשמל", "מגדל החיישנים", "מנהרת ההולוגרמה", "נמל הרחפנים", "שער הטורבו", "ליבת העתיד הזהובה"]
    },
    {
      id: "ninja",
      baseName: "מקדש הנינג'ות",
      emoji: "🥷",
      badgeColor: "#be123c",
      skyTop: "#9f1239",
      skyMid: "#fb7185",
      skyBottom: "#ffe4e6",
      seaTop: "#334155",
      seaBottom: "#0f172a",
      islandMain: "#16a34a",
      islandLight: "#4ade80",
      islandDark: "#14532d",
      pathColor: "#fecdd3",
      pathBorder: "#9f1239",
      props: ["🥷", "⛩️", "🌸", "🏮", "🎋", "⚔️"],
      zoneNames: ["יער הבמבוק", "גשר הפריחה", "חצר הפנסים", "מפלי הצללים", "שביל הרוח", "מדרגות הענן", "מגדל האימונים", "גג הפגודה", "שער הסמוראי", "מקדש הנינג'ה הזהוב"]
    },
    {
      id: "castle",
      baseName: "טירת האבירים",
      emoji: "🏰",
      badgeColor: "#6d28d9",
      skyTop: "#2563eb",
      skyMid: "#60a5fa",
      skyBottom: "#dbeafe",
      seaTop: "#1d4ed8",
      seaBottom: "#1e3a8a",
      islandMain: "#10b981",
      islandLight: "#34d399",
      islandDark: "#047857",
      pathColor: "#fef08a",
      pathBorder: "#6d28d9",
      props: ["🏰", "🛡️", "⚔️", "👑", "🐴", "🪄"],
      zoneNames: ["שער הטירה", "הגשר הנפתח", "חצר האבירים", "מגדל הקוסם", "גן הממלכה", "אולם המגינים", "יער האגדות", "מצודת הצפון", "שער המלך", "אולם הכתר המלכותי"]
    },
    {
      id: "crystals",
      baseName: "מערת הקריסטלים",
      emoji: "💎",
      badgeColor: "#0e7490",
      skyTop: "#1e1b4b",
      skyMid: "#581c87",
      skyBottom: "#06b6d4",
      seaTop: "#0e7490",
      seaBottom: "#164e63",
      islandMain: "#7c3aed",
      islandLight: "#a78bfa",
      islandDark: "#4c1d95",
      pathColor: "#67e8f9",
      pathBorder: "#0891b2",
      props: ["💎", "🔮", "✨", "🪨", "💠", "🌟"],
      zoneNames: ["פתח המערה", "אולם היהלומים", "נהר הטורקיז", "גשר האמטיסט", "מפל הניצוצות", "יער האבנים הזוהרות", "נקיק הספיר", "מגדל הבדולח", "שער הקריסטל", "אוצר היהלום הענק"]
    },
    {
      id: "safari",
      baseName: "סוואנת החיות",
      emoji: "🦁",
      badgeColor: "#c2410c",
      skyTop: "#ea580c",
      skyMid: "#fb923c",
      skyBottom: "#fef08a",
      seaTop: "#0ea5e9",
      seaBottom: "#0369a1",
      islandMain: "#d97706",
      islandLight: "#fbbf24",
      islandDark: "#92400e",
      pathColor: "#fef3c7",
      pathBorder: "#9a3412",
      props: ["🦁", "🦒", "🐘", "🦓", "🌳", "☀️"],
      zoneNames: ["מישור הזברות", "עץ הג'ירפות", "אגם הפילים", "שביל השקיעה", "גבעת הנמרים", "מעיין הסוואנה", "יער השיטה", "סלע האריות", "שער הספארי", "אוצר מלך החיות"]
    },
    {
      id: "rainbow",
      baseName: "אי הקשת הקסום",
      emoji: "🌈",
      badgeColor: "#db2777",
      skyTop: "#38bdf8",
      skyMid: "#a855f7",
      skyBottom: "#fbcfe8",
      seaTop: "#ec4899",
      seaBottom: "#6d28d9",
      islandMain: "#34d399",
      islandLight: "#6ee7b7",
      islandDark: "#059669",
      pathColor: "#fde047",
      pathBorder: "#ec4899",
      props: ["🌈", "🦄", "⭐", "✨", "🦋", "🎀"],
      zoneNames: ["שער הצבעים", "גשר הקשת", "עמק החדי-קרן", "מפל הנצנצים", "שביל העננים הוורודים", "גן הכוכבים", "אי הפרפרים", "מגדל האור", "שער הקסם", "אוצר קצה הקשת"]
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
    mix: { id: "mix", label: "חיבור, חיסור וכפל (+ − ×)", short: "משולב", symbol: "✨", color: "#d97706" }
  };

  // סדר פעולות בתוך כל 10 שלבים — חיבור, חיסור וכפל בלבד (ללא חילוק!)
  const tenStagePattern = ["add", "sub", "mul", "add", "sub", "mul", "add", "sub", "mul", "mix"];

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
      operationLabel: "חיבור, חיסור וכפל (+ − ×)",
      stagesCount: STAGES_PER_WORLD,
      stages
    };
  }

  // יצורים מצוירים וידידותיים — היצורים המתקדמים (מזאפי ומעלה!) נותנים עזרה קטנה ונחמדה במשחק
  const creatures = [
    {
      id: "fluffy", name: "פלאפי", tag: "יצור היער", body: "#4ade80", belly: "#dcfce7", accent: "#16a34a", cheeks: "#fb7185", price: 0, style: "leaf",
      advanced: false,
      perkText: "חבר הרפתקאות",
      perk: { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false }
    },
    {
      id: "bloopy", name: "בלופי", tag: "יצור הבועות", body: "#38bdf8", belly: "#e0f2fe", accent: "#0284c7", cheeks: "#f472b6", price: 0, style: "fins",
      advanced: false,
      perkText: "חבר הרפתקאות",
      perk: { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false }
    },
    {
      id: "chilli", name: "צ'ילי", tag: "יצור האש", body: "#fb923c", belly: "#ffedd5", accent: "#ea580c", cheeks: "#fde047", price: 0, style: "horns",
      advanced: false,
      perkText: "חבר הרפתקאות",
      perk: { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false }
    },
    {
      id: "poofy", name: "פופי", tag: "יצור הענן", body: "#c084fc", belly: "#f3e8ff", accent: "#7c3aed", cheeks: "#f9a8d4", price: 45, style: "ears",
      advanced: false,
      perkText: "חבר הרפתקאות",
      perk: { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false }
    },
    {
      id: "crysty", name: "קריסטי", tag: "יצור הקרח", body: "#67e8f9", belly: "#ecfeff", accent: "#0891b2", cheeks: "#93c5fd", price: 75, style: "crystal",
      advanced: false,
      perkText: "חבר הרפתקאות",
      perk: { bonusCoins: 0, extraHints: 0, zapWrong: 0, shieldOnce: false }
    },
    {
      id: "zappy", name: "זאפי", tag: "יצור הברק", body: "#facc15", belly: "#fef9c3", accent: "#ca8a04", cheeks: "#fb923c", price: 110, style: "bolt",
      advanced: true,
      perkText: "⚡ מוחק תשובה שגויה אחת פעם בשלב • 🪙 +1",
      perk: { bonusCoins: 1, extraHints: 0, zapWrong: 1, shieldOnce: false }
    },
    {
      id: "galaxy", name: "גלקסי", tag: "יצור הכוכבים", body: "#818cf8", belly: "#e0e7ff", accent: "#4338ca", cheeks: "#f472b6", price: 150, style: "alien",
      advanced: true,
      perkText: "🛡️ מגן על לב אחד פעם בשלב • 💡 +1 רמז • 🪙 +2",
      perk: { bonusCoins: 2, extraHints: 1, zapWrong: 0, shieldOnce: true }
    },
    {
      id: "goldy", name: "גולדי", tag: "דרקון הזהב", body: "#f59e0b", belly: "#fef3c7", accent: "#b45309", cheeks: "#f87171", price: 210, style: "dragon",
      advanced: true,
      perkText: "🛡️ מגן לב + ⚡ מחיקת טעות (פעם בשלב) + 💡 +1 + 🪙 +3",
      perk: { bonusCoins: 3, extraHints: 1, zapWrong: 1, shieldOnce: true }
    }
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

  // פרופיל קושי אמיתי ומורגש כבר משלב 1 לפי הגיל הנבחר (4 עד 50 — תמיד אופקי, בלי מאונך!)
  function getAgeTier(age) {
    const a = Number(age) || 8;
    if (a <= 5) return { tier: 0, label: "קל מאוד" };      // גיל 4–5
    if (a <= 7) return { tier: 1, label: "מתחילים" };      // גיל 6–7
    if (a <= 9) return { tier: 2, label: "יסודי" };        // גיל 8–9
    if (a <= 12) return { tier: 3, label: "מתקדמים" };     // גיל 10–12
    if (a <= 17) return { tier: 4, label: "אתגר נוער" };   // גיל 13–17
    return { tier: 5, label: "אתגר מבוגרים" };             // גיל 18–50
  }

  // 1. חיבור רגיל בלבד (אופקי, ללא מאונך) — מותאם לגיל + התקדמות בשלבים
  function makeAddition(stageLevel, age) {
    const { tier } = getAgeTier(age);
    const prog = Math.min(9, Math.max(0, stageLevel - 1)); // 0..9
    let a, b;

    if (tier === 0) {
      // גיל 4–5: מתחיל ממש בקטן (עד 5) ועולה בעדינות עד 12
      const maxSum = Math.min(12, 5 + Math.floor(prog * 0.8));
      a = randInt(1, Math.max(2, maxSum - 1));
      b = randInt(1, Math.max(1, maxSum - a));
    } else if (tier === 1) {
      // גיל 6–7: מתחיל עד 15 ועולה עד 35
      const maxSum = 14 + prog * 2;
      a = randInt(3, maxSum - 2);
      b = randInt(2, Math.min(12, maxSum - a));
    } else if (tier === 2) {
      // גיל 8–9: מתחיל ב-18–40 ועולה עד 100
      a = randInt(12 + prog * 4, 28 + prog * 6);
      b = randInt(5 + prog * 2, 16 + prog * 3);
    } else if (tier === 3) {
      // גיל 10–12: דו-ספרתי ותלת-ספרתי
      a = randInt(28 + prog * 8, 75 + prog * 12);
      b = randInt(14 + prog * 4, 38 + prog * 7);
    } else if (tier === 4) {
      // גיל 13–17: תלת-ספרתי מאתגר בראש
      a = randInt(85 + prog * 18, 195 + prog * 28);
      b = randInt(35 + prog * 10, 95 + prog * 16);
    } else {
      // גיל 18–50: אתגר אמיתי למבוגרים!
      a = randInt(145 + prog * 32, 340 + prog * 48);
      b = randInt(78 + prog * 18, 225 + prog * 34);
    }

    const answer = a + b;
    const hint = b <= 10
      ? `התחל מ-${a} וספור ${b} צעדים קדימה!`
      : `פרק לעשרות ואחדות: ${a} + ${Math.floor(b / 10) * 10} = ${a + Math.floor(b / 10) * 10}, ואז הוסף עוד ${b % 10}.`;
    return { a, b, symbol: "+", answer, hint, op: "add" };
  }

  // 2. חיסור רגיל בלבד (אופקי, ללא מאונך וללא שליליים) — מותאם לגיל
  function makeSubtraction(stageLevel, age) {
    const { tier } = getAgeTier(age);
    const prog = Math.min(9, Math.max(0, stageLevel - 1));
    let a, b;

    if (tier === 0) {
      // גיל 4–5: חיסור קטן עד 6–12
      const maxA = Math.min(12, 5 + Math.floor(prog * 0.8));
      a = randInt(2, maxA);
      b = randInt(1, a - 1);
    } else if (tier === 1) {
      // גיל 6–7: חיסור עד 15–35
      a = randInt(6 + prog * 2, 15 + prog * 2);
      b = randInt(2, Math.min(10 + prog, a - 1));
    } else if (tier === 2) {
      // גיל 8–9: חיסור עד 40–100
      a = randInt(22 + prog * 6, 42 + prog * 7);
      b = randInt(6 + prog * 2, Math.min(a - 3, 18 + prog * 4));
    } else if (tier === 3) {
      // גיל 10–12: חיסור דו ותלת ספרתי
      a = randInt(55 + prog * 12, 120 + prog * 15);
      b = randInt(16 + prog * 4, Math.min(a - 5, 48 + prog * 8));
    } else if (tier === 4) {
      // גיל 13–17: תלת-ספרתי
      a = randInt(140 + prog * 25, 290 + prog * 35);
      b = randInt(45 + prog * 12, Math.min(a - 12, 125 + prog * 18));
    } else {
      // גיל 18–50: אתגר אמיתי למבוגרים!
      a = randInt(260 + prog * 45, 580 + prog * 60);
      b = randInt(88 + prog * 22, Math.min(a - 19, 265 + prog * 35));
    }

    const answer = a - b;
    const hint = b <= 10
      ? `התחל מ-${a} ורד ${b} צעדים אחורה!`
      : `חשוב: כמה צריך להוסיף ל-${b} כדי להגיע ל-${a}?`;
    return { a, b, symbol: "−", answer, hint, op: "sub" };
  }

  // 3. כפל רגיל בלבד (אופקי, ללא מאונך) — מותאם לגיל
  function makeMultiplication(stageLevel, age) {
    const { tier } = getAgeTier(age);
    const prog = Math.min(9, Math.max(0, stageLevel - 1));
    let a, b;

    if (tier === 0) {
      a = pick([1, 2]);
      b = randInt(1, Math.min(5, 3 + Math.floor(prog / 3)));
    } else if (tier === 1) {
      a = pick(prog < 4 ? [2, 3, 5] : [2, 3, 4, 5, 10]);
      b = randInt(2, Math.min(8, 5 + Math.floor(prog / 2)));
    } else if (tier === 2) {
      a = randInt(2 + Math.floor(prog / 3), Math.min(10, 6 + Math.floor(prog / 2)));
      b = randInt(2, Math.min(10, 7 + Math.floor(prog / 3)));
    } else if (tier === 3) {
      a = randInt(4 + Math.floor(prog / 3), 12);
      b = randInt(4, Math.min(14, 10 + Math.floor(prog / 2)));
    } else if (tier === 4) {
      a = randInt(7 + Math.floor(prog / 2), 18 + Math.floor(prog / 2));
      b = randInt(6, 13 + Math.floor(prog / 3));
    } else {
      a = randInt(12 + prog, 26 + prog * 2);
      b = randInt(7 + Math.floor(prog / 2), 16 + Math.floor(prog / 2));
    }

    if (Math.random() < 0.5) [a, b] = [b, a];
    const answer = a * b;
    const smaller = Math.min(a, b);
    const larger = Math.max(a, b);
    const hint = `ספור בקפיצות של ${larger} — ${smaller} פעמים!`;
    return { a, b, symbol: "×", answer, hint, op: "mul" };
  }

  function buildChoices(answer, op) {
    const choices = new Set([answer]);
    const spread = answer <= 12 ? 4 : answer <= 40 ? 9 : Math.max(14, Math.round(answer * 0.14));
    let attempts = 0;

    while (choices.size < 4 && attempts < 70) {
      attempts++;
      let candidate;
      if (op === "mul") {
        const smartMul = [-12, -10, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 10, 12];
        candidate = answer + pick(smartMul);
      } else {
        const smartOffsets = [-20, -10, -3, -2, -1, 1, 2, 3, 10, 20];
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
    const actualOp = operation === "mix" ? pick(["add", "sub", "mul"]) : operation;
    let q;
    if (actualOp === "add") q = makeAddition(stageLevel, age);
    else if (actualOp === "sub") q = makeSubtraction(stageLevel, age);
    else q = makeMultiplication(stageLevel, age);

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
    getAgeTier,
    getWorld,
    renderCreatureSVG,
    renderAirshipSVG,
    generateQuestion
  };
})();
