import React from 'react';
import { getStreak, getLast30Days } from '../utils';

export default function StatsTab({ habits, log, stats, T }) {
  const days30 = getLast30Days();

  return (
    <div>
      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        {[
          ['🔥', 'Best Streak', `${stats.maxStreak} days`],
          ['✅', 'Done (30d)', stats.totalDone],
          ['⭐', 'Perfect Days', stats.perfectDays],
          ['📌', 'Habits', stats.habitCount],
        ].map(([ico, label, val]) => (
          <div key={label} style={{
            background: T.cardGrad, border: `1px solid ${T.border}`,
            borderRadius: 18, padding: '18px 16px',
          }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{ico}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: T.text, fontFamily: "'DM Sans', sans-serif" }}>{val}</div>
            <div style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Per-habit breakdown */}
      <p style={{
        fontSize: 11, letterSpacing: 3, textTransform: 'uppercase',
        color: T.muted, margin: '0 0 12px',
        fontFamily: "'DM Sans', sans-serif",
      }}>
        Habit Breakdown
      </p>

      {habits.length === 0 && (
        <p style={{ color: T.muted, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>No habits tracked yet.</p>
      )}

      {habits.map((h) => {
        const streak = getStreak(log, h.id);
        const done30 = days30.filter((d) => log[d.key] && log[d.key][h.id]).length;
        const pct = Math.round((done30 / 30) * 100);

        return (
          <div key={h.id} style={{
            background: T.cardGrad, border: `1px solid ${T.border}`,
            borderRadius: 16, padding: '14px 16px', marginBottom: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 18 }}>{h.emoji}</span>
              <span style={{ fontSize: 14, flex: 1, fontFamily: "'DM Sans', sans-serif", color: T.text }}>{h.name}</span>
              <span style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>🔥 {streak}d</span>
              <span style={{ fontSize: 12, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>{done30}/30</span>
            </div>
            <div style={{ background: T.border, borderRadius: 6, height: 6, overflow: 'hidden' }}>
              <div style={{
                width: `${pct}%`, height: '100%',
                background: `linear-gradient(90deg,${h.color},${h.color}aa)`,
                borderRadius: 6,
                transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
              }} />
            </div>
            <p style={{ margin: '5px 0 0', fontSize: 10, color: T.muted, textAlign: 'right', fontFamily: "'DM Sans', sans-serif" }}>
              {pct}% last 30 days
            </p>
          </div>
        );
      })}

      {/* 30-day heatmap */}
      <p style={{
        fontSize: 11, letterSpacing: 3, textTransform: 'uppercase',
        color: T.muted, margin: '20px 0 12px',
        fontFamily: "'DM Sans', sans-serif",
      }}>
        30-Day Completion Map
      </p>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {days30.map(({ key, d }) => {
          const done = habits.filter((h) => log[key] && log[key][h.id]).length;
          const ratio = habits.length ? done / habits.length : 0;
          let bg = T.surface;
          if (ratio === 1) bg = '#34d399';
          else if (ratio > 0.5) bg = T.accent + 'aa';
          else if (ratio > 0) bg = T.accent + '44';

          return (
            <div key={key}
              title={`${d.toLocaleDateString()} · ${done}/${habits.length}`}
              style={{
                width: 22, height: 22, borderRadius: 5,
                background: bg, border: `1px solid ${T.border}`,
                transition: 'background 0.3s',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
