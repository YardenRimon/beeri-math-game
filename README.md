# עולם החשבון (Beeri Math Game)

משחק ואפליקציה בעברית ללימוד ותרגול חשבון לגיל יסודי.

## קישור לאפליקציה (GitHub Pages)
https://yardenrimon.github.io/beeri-math-game/

## מבנה הפרויקט
- `index.html` – מבנה הדף הראשי (עברית, RTL, מותאם למובייל ולטאבלט)
- `style.css` – עיצוב רספונסיבי ומשתני צבע
- `data.js` – הגדרות נושאים, רמות ותוכן התרגול
- `game.js` – לוגיקת המשחק, שאלות ושמירת התקדמות מקומית (`localStorage`)
- `sound.js` – אפקטים קוליים מובנים (Web Audio API)
- `manifest.json` – הגדרות PWA להוספה למסך הבית
- `server.ps1` – שרת מקומי לבדיקה בדפדפן
- `deploy.ps1` – סקריפט פריסה ישירה ל-GitHub (ענף `main`) דרך `gh`

## הרצה מקומית
```powershell
.\server.ps1
```
ולפתוח בדפדפן את `http://localhost:8766/`.

## פריסה ועדכון ל-GitHub
```powershell
.\deploy.ps1 -Message "תיאור השינוי"
```
לאחר הפריסה, GitHub Pages מתעדכן אוטומטית תוך כחצי דקה.
