export const STORAGE_KEYS = {
  habits: 'sf-habits-v1',
  log: 'sf-log-v1',
  theme: 'sf-theme-v1',
  notifs: 'sf-notifs-v1',
  userName: 'sf-username-v1',
};

export const CATEGORIES = ['Health', 'Mind', 'Body', 'Work', 'Social', 'Creative', 'Finance', 'Other'];

export const CATEGORY_COLORS = {
  Health: '#34d399',
  Mind: '#a78bfa',
  Body: '#f472b6',
  Work: '#60a5fa',
  Social: '#fb923c',
  Creative: '#fbbf24',
  Finance: '#4ade80',
  Other: '#94a3b8',
};

export const QUOTES = [
  { text: 'We are what we repeatedly do. Excellence is not an act, but a habit.', author: 'Aristotle' },
  { text: 'Motivation gets you started. Habit keeps you going.', author: 'Jim Ryun' },
  { text: 'Small daily improvements over time lead to stunning results.', author: 'Robin Sharma' },
  { text: "You don't rise to the level of your goals, you fall to the level of your systems.", author: 'James Clear' },
  { text: 'The secret of your future is hidden in your daily routine.', author: 'Mike Murdock' },
  { text: 'Habits are the compound interest of self-improvement.', author: 'James Clear' },
  { text: 'Success is the sum of small efforts repeated day in and day out.', author: 'Robert Collier' },
  { text: 'Your net worth to the world is usually determined by what remains after your bad habits are subtracted.', author: 'Benjamin Franklin' },
  { text: 'First forget inspiration. Habit is more dependable.', author: 'Octavia Butler' },
  { text: 'The chains of habit are too light to be felt until they are too heavy to be broken.', author: 'Warren Buffett' },
];

export const BADGES = [
  { id: 'first',   emoji: '🌱', label: 'First Step',    desc: 'Complete your first habit',       check: (s) => s.totalDone >= 1 },
  { id: 'week',    emoji: '🔥', label: 'Week Warrior',  desc: '7-day streak on any habit',       check: (s) => s.maxStreak >= 7 },
  { id: 'perfect', emoji: '⭐', label: 'Perfect Day',   desc: 'Complete all habits in one day',  check: (s) => s.perfectDays >= 1 },
  { id: 'ten',     emoji: '🎯', label: 'Dedicated',     desc: '10-day streak on any habit',      check: (s) => s.maxStreak >= 10 },
  { id: 'diverse', emoji: '🌈', label: 'Well Rounded',  desc: 'Track 5+ different habits',       check: (s) => s.habitCount >= 5 },
  { id: 'fifty',   emoji: '🚀', label: 'Half Century',  desc: '50 total completions',            check: (s) => s.totalDone >= 50 },
  { id: 'month',   emoji: '🏆', label: 'Iron Will',     desc: '30-day streak on any habit',      check: (s) => s.maxStreak >= 30 },
  { id: 'hundred', emoji: '💎', label: 'Century',       desc: '100 total completions',           check: (s) => s.totalDone >= 100 },
  { id: 'perfect5',emoji: '🌟', label: 'Flawless Week', desc: '5 perfect days',                  check: (s) => s.perfectDays >= 5 },
  { id: 'year',    emoji: '👑', label: 'Legend',        desc: '365-day streak on any habit',     check: (s) => s.maxStreak >= 365 },
];

export const EMOJIS = [
  '💧','🏃','📖','🧘','🌿','🎯','✍️','🍎','😴','🎸',
  '🧠','💪','🌞','🚴','🧹','💊','🥗','🎨','🧩','☕',
  '🏋️','🫁','📝','🌙','🎵','🧪','🏊','🌱','🥤','📱',
];

export const PALETTE = [
  '#34d399','#60a5fa','#f472b6','#fbbf24','#a78bfa',
  '#fb923c','#4ade80','#e11d48','#38bdf8','#c084fc',
];

export const DEFAULT_HABITS = [
  { id: 1, name: 'Drink Water',  emoji: '💧', color: '#60a5fa', category: 'Health', reminderTime: '08:00' },
  { id: 2, name: 'Exercise',     emoji: '🏃', color: '#34d399', category: 'Body',   reminderTime: '07:00' },
  { id: 3, name: 'Read',         emoji: '📖', color: '#fbbf24', category: 'Mind',   reminderTime: '21:00' },
  { id: 4, name: 'Meditate',     emoji: '🧘', color: '#a78bfa', category: 'Mind',   reminderTime: '06:30' },
];

export const THEMES = {
  dark: {
    bg: '#080810',
    surface: '#111120',
    card: '#16162a',
    border: '#252540',
    text: '#e8e4f0',
    muted: '#60607a',
    accent: '#818cf8',
    accentAlt: '#a78bfa',
    cardGrad: 'linear-gradient(135deg,#16162a,#1c1c32)',
    inputBg: '#0d0d1a',
  },
  light: {
    bg: '#f0f0ff',
    surface: '#ffffff',
    card: '#ffffff',
    border: '#e0dff5',
    text: '#1a1a2e',
    muted: '#7070a0',
    accent: '#6366f1',
    accentAlt: '#8b5cf6',
    cardGrad: 'linear-gradient(135deg,#ffffff,#f8f7ff)',
    inputBg: '#f4f3ff',
  },
};
