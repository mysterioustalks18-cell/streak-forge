export function todayKey() {
  return new Date().toISOString().split('T')[0];
}

export function getStreak(log, habitId) {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 730; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const k = d.toISOString().split('T')[0];
    if (log[k] && log[k][habitId]) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

export function getLast30Days() {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return { key: d.toISOString().split('T')[0], d };
  });
}

export function getLast7Keys() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });
}

export function getCalendarMonth(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const days = [];
  for (let i = 0; i < first.getDay(); i++) days.push(null);
  for (let i = 1; i <= last.getDate(); i++) {
    const d = new Date(year, month, i);
    days.push({ key: d.toISOString().split('T')[0], num: i });
  }
  return days;
}

export function computeStats(habits, log) {
  const days30 = getLast30Days();
  let totalDone = 0;
  let perfectDays = 0;
  let maxStreak = 0;

  days30.forEach(({ key }) => {
    const completed = habits.filter((h) => log[key] && log[key][h.id]).length;
    totalDone += completed;
    if (habits.length > 0 && completed === habits.length) perfectDays++;
  });

  habits.forEach((h) => {
    const s = getStreak(log, h.id);
    if (s > maxStreak) maxStreak = s;
  });

  return { totalDone, maxStreak, perfectDays, habitCount: habits.length };
}

export function exportCSV(habits, log) {
  const days = getLast30Days().map((d) => d.key);
  const header = ['Date', ...habits.map((h) => h.name)].join(',');
  const rows = days.map((k) =>
    [k, ...habits.map((h) => (log[k] && log[k][h.id] ? '1' : '0'))].join(',')
  );
  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'streakforge-export.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return 'Good morning';
  if (hr < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatMonthYear(year, month) {
  return new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function formatFullDate() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export function safeGet(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

export function safeSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
