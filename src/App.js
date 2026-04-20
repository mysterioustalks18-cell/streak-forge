import React, { useState, useMemo } from 'react';
import { STORAGE_KEYS, DEFAULT_HABITS, THEMES, QUOTES, BADGES } from './constants';
import { todayKey, computeStats, exportCSV, getGreeting, formatFullDate } from './utils';
import { useStorage } from './hooks/useStorage';
import { useToast } from './hooks/useToast';
import Toast from './components/Toast';
import ProgressRing from './components/ProgressRing';
import TodayTab from './tabs/TodayTab';
import CalendarTab from './tabs/CalendarTab';
import StatsTab from './tabs/StatsTab';
import BadgesTab from './tabs/BadgesTab';

const QUOTE = QUOTES[Math.floor(Math.random() * QUOTES.length)];

export default function App() {
  const [habits, setHabits] = useStorage(STORAGE_KEYS.habits, DEFAULT_HABITS);
  const [log, setLog]       = useStorage(STORAGE_KEYS.log, {});
  const [themeKey, setThemeKey] = useStorage(STORAGE_KEYS.theme, 'dark');
  const [notifEnabled, setNotifEnabled] = useStorage(STORAGE_KEYS.notifs, false);
  const [tab, setTab]       = useState('today');
  const { toast, showToast } = useToast();

  const T     = THEMES[themeKey] || THEMES.dark;
  const today = todayKey();
  const stats = useMemo(() => computeStats(habits, log), [habits, log]);
  const earned = useMemo(() => BADGES.filter((b) => b.check(stats)), [stats]);

  const completedToday = habits.filter((h) => log[today] && log[today][h.id]).length;
  const totalHabits    = habits.length;
  const pct            = totalHabits ? Math.round((completedToday / totalHabits) * 100) : 0;

  // ── Actions ──────────────────────────────────────────────────────────────
  function toggleHabit(habitId) {
    setLog((prev) => {
      const dayLog = prev[today] || {};
      const nowDone = !dayLog[habitId];
      const next = { ...prev, [today]: { ...dayLog, [habitId]: nowDone } };
      if (nowDone) {
        const allDone = habits.every((h) => next[today][h.id]);
        const habit   = habits.find((h) => h.id === habitId);
        if (allDone) showToast('Perfect day! All habits done 🎉', '🏆');
        else showToast(`${habit ? habit.name : 'Habit'} done!`, habit ? habit.emoji : '✅');
      }
      return next;
    });
  }

  function addHabit(data) {
    const id = Date.now();
    setHabits((prev) => [...prev, { id, ...data }]);
    showToast(`"${data.name}" added!`, data.emoji);
  }

  function removeHabit(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    showToast('Habit removed', '🗑️');
  }

  async function handleNotifications() {
    if (!('Notification' in window)) {
      showToast('Notifications not supported', '⚠️');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      setNotifEnabled(true);
      showToast('Reminders enabled!', '🔔');
      new Notification('StreakForge', { body: "You'll get daily reminders now ✦" });
    } else {
      showToast('Permission denied', '❌');
    }
  }

  function handleExport() {
    exportCSV(habits, log);
    showToast('Exported to CSV!', '📤');
  }

  function toggleTheme() {
    setThemeKey((k) => (k === 'dark' ? 'light' : 'dark'));
  }

  // ── Styles ────────────────────────────────────────────────────────────────
  const iconBtnStyle = (active = false) => ({
    width: 36, height: 36, borderRadius: 12,
    background: active ? T.accent + '33' : T.surface,
    border: `1px solid ${active ? T.accent : T.border}`,
    cursor: 'pointer', fontSize: 16,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.2s', color: T.text,
  });

  const TABS = [
    { id: 'today',    label: '📋 Today' },
    { id: 'calendar', label: '📅 Calendar' },
    { id: 'stats',    label: '📊 Stats' },
    { id: 'badges',   label: '🏅 Badges' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: T.bg,
      color: T.text,
      transition: 'background 0.4s, color 0.4s',
      position: 'relative',
      overflowX: 'hidden',
    }}>
      {/* Global styles */}
      <style>{`
        @keyframes sfSlideDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-16px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        input[type="time"]::-webkit-calendar-picker-indicator { filter: ${themeKey === 'dark' ? 'invert(1)' : 'none'}; }
        select option { background: ${T.surface}; color: ${T.text}; }
      `}</style>

      {/* Ambient background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: themeKey === 'dark'
          ? 'radial-gradient(ellipse at 10% 10%, #1a1040 0%, transparent 50%), radial-gradient(ellipse at 90% 90%, #0d1a30 0%, transparent 50%)'
          : 'radial-gradient(ellipse at 10% 10%, #e0e7ff 0%, transparent 50%), radial-gradient(ellipse at 90% 90%, #fce7f3 0%, transparent 50%)',
      }} />

      {/* Toast */}
      <Toast toast={toast} T={T} />

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 520, margin: '0 auto', padding: '24px 16px 100px' }}>

        {/* ── Top Bar ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <p style={{ margin: 0, fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>
              {formatFullDate()}
            </p>
            <h1 style={{
              margin: '5px 0 0', fontSize: 24, fontWeight: 'normal',
              fontFamily: "'DM Serif Display', serif", color: T.text, letterSpacing: -0.5,
            }}>
              Streak<span style={{ color: T.accent }}>Forge</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={handleExport} title="Export CSV" style={iconBtnStyle()}>📤</button>
            <button onClick={handleNotifications} title="Toggle reminders" style={iconBtnStyle(notifEnabled)}>
              {notifEnabled ? '🔔' : '🔕'}
            </button>
            <button onClick={toggleTheme} title="Toggle theme" style={iconBtnStyle()}>
              {themeKey === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* ── Quote Card ── */}
        <div style={{
          background: T.cardGrad, border: `1px solid ${T.border}`,
          borderLeft: `3px solid ${T.accent}`,
          borderRadius: 18, padding: '14px 18px', marginBottom: 20,
        }}>
          <p style={{ margin: '0 0 5px', fontSize: 13, color: T.text, fontStyle: 'italic', lineHeight: 1.65, fontFamily: "'DM Serif Display', serif" }}>
            "{QUOTE.text}"
          </p>
          <p style={{ margin: 0, fontSize: 10, color: T.muted, letterSpacing: 2, textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>
            — {QUOTE.author}
          </p>
        </div>

        {/* ── Progress Summary Card ── */}
        <div style={{
          background: T.cardGrad, border: `1px solid ${T.border}`,
          borderRadius: 24, padding: '20px 22px', marginBottom: 22,
          display: 'flex', alignItems: 'center', gap: 20,
        }}>
          <ProgressRing pct={pct} T={T} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: '0 0 4px', fontSize: 20, fontFamily: "'DM Serif Display', serif", color: T.text }}>
              {completedToday}/{totalHabits} done
            </p>
            <p style={{ margin: '0 0 12px', fontSize: 12, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>
              {earned.length} badge{earned.length !== 1 ? 's' : ''} · {stats.maxStreak}d best streak
            </p>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {earned.slice(0, 5).map((b) => (
                <span key={b.id} title={b.label} style={{
                  fontSize: 17, background: T.surface,
                  border: `1px solid ${T.border}`, borderRadius: 8, padding: '2px 6px',
                }}>{b.emoji}</span>
              ))}
            </div>
            {pct === 100 && (
              <div style={{
                marginTop: 10, fontSize: 12, fontWeight: 700, color: '#34d399',
                fontFamily: "'DM Sans', sans-serif", letterSpacing: 1,
              }}>🎉 PERFECT DAY!</div>
            )}
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{
          display: 'flex', gap: 4,
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 16, padding: 4, marginBottom: 22,
        }}>
          {TABS.map(({ id, label }) => (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, padding: '9px 2px', borderRadius: 12,
              background: tab === id ? T.accent : 'transparent',
              border: 'none', color: tab === id ? '#fff' : T.muted,
              fontSize: 11, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: tab === id ? 700 : 400,
              transition: 'all 0.2s', letterSpacing: 0.2,
              whiteSpace: 'nowrap',
            }}>{label}</button>
          ))}
        </div>

        {/* ── Tab Content ── */}
        {tab === 'today' && (
          <TodayTab
            habits={habits} log={log} today={today}
            onToggle={toggleHabit} onRemove={removeHabit} onAdd={addHabit}
            T={T}
          />
        )}
        {tab === 'calendar' && (
          <CalendarTab habits={habits} log={log} T={T} />
        )}
        {tab === 'stats' && (
          <StatsTab habits={habits} log={log} stats={stats} T={T} />
        )}
        {tab === 'badges' && (
          <BadgesTab stats={stats} T={T} />
        )}

        {/* ── Footer ── */}
        <p style={{
          textAlign: 'center', fontSize: 10, color: T.muted,
          marginTop: 36, letterSpacing: 3, textTransform: 'uppercase',
          fontFamily: "'DM Sans', sans-serif",
        }}>
          ✦ {getGreeting()} — keep the streak alive ✦
        </p>
      </div>
    </div>
  );
}
