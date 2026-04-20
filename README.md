# StreakForge 🔥

> Build powerful daily habits, track streaks, earn badges, and visualize your progress.

## Features

| Feature | Details |
|---|---|
| 📋 **Today View** | Mark habits done, filter by category, 7-day dot history |
| 📅 **Calendar View** | Monthly heatmap of completion, navigate months |
| 📊 **Stats** | 30-day breakdown per habit, heatmap, best streak |
| 🏅 **Badges** | 10 badges to unlock (First Step → Legend) |
| 🗂️ **Categories** | Health, Mind, Body, Work, Social, Creative, Finance, Other |
| 🌙☀️ **Theme Toggle** | Dark & light mode, persists across sessions |
| 💬 **Daily Quote** | Random motivational quote on every load |
| 🔔 **Notifications** | Browser push notification permission |
| 📤 **CSV Export** | Download last 30 days of data |
| 💾 **Persistent Storage** | All data saved to localStorage |

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Deploy to Vercel (Recommended — Free)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Leave all settings as default → Click **Deploy**
4. Done! Your app is live at a `.vercel.app` URL

## Deploy to Netlify (Free)

```bash
npm run build
```
Then drag the `build/` folder to [netlify.com/drop](https://app.netlify.com/drop)

## Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
```
Add to `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/streakforge",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
Then run `npm run deploy`.

## Project Structure

```
streakforge/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddHabitForm.js
│   │   ├── HabitCard.js
│   │   ├── ProgressRing.js
│   │   └── Toast.js
│   ├── hooks/
│   │   ├── useStorage.js
│   │   └── useToast.js
│   ├── tabs/
│   │   ├── BadgesTab.js
│   │   ├── CalendarTab.js
│   │   ├── StatsTab.js
│   │   └── TodayTab.js
│   ├── App.js
│   ├── constants.js
│   ├── index.js
│   └── utils.js
└── package.json
```

## Built With

- React 18
- No external UI libraries — pure CSS-in-JS
- Google Fonts: DM Serif Display + DM Sans
- localStorage for persistence
