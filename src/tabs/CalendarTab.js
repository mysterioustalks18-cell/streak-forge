import React, { useState } from 'react';
import { getCalendarMonth, formatMonthYear, todayKey } from '../utils';

export default function CalendarTab({ habits, log, T }) {
  const now = new Date();
  const [calMonth, setCalMonth] = useState({ y: now.getFullYear(), m: now.getMonth() });

  const calDays = getCalendarMonth(calMonth.y, calMonth.m);
  const today = todayKey();

  function prevMonth() {
    const d = new Date(calMonth.y, calMonth.m - 1);
    setCalMonth({ y: d.getFullYear(), m: d.getMonth() });
  }
  function nextMonth() {
    const d = new Date(calMonth.y, calMonth.m + 1);
    setCalMonth({ y: d.getFullYear(), m: d.getMonth() });
  }

  const navBtn = {
    width: 36, height: 36, borderRadius: 10,
    background: T.surface, border: `1px solid ${T.border}`,
    color: T.text, fontSize: 18, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: "'DM Sans', sans-serif",
  };

  return (
    <div>
      {/* Month nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <button onClick={prevMonth} style={navBtn}>‹</button>
        <p style={{ margin: 0, fontSize: 16, fontFamily: "'DM Sans', sans-serif", fontWeight: 500, color: T.text }}>
          {formatMonthYear(calMonth.y, calMonth.m)}
        </p>
        <button onClick={nextMonth} style={navBtn}>›</button>
      </div>

      {/* Weekday headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6 }}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} style={{
            textAlign: 'center', fontSize: 11,
            color: T.muted, paddingBottom: 4,
            fontFamily: "'DM Sans', sans-serif",
          }}>{d}</div>
        ))}
      </div>

      {/* Days */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
        {calDays.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;
          const completed = habits.filter((h) => log[day.key] && log[day.key][h.id]).length;
          const ratio = habits.length ? completed / habits.length : 0;
          const isToday = day.key === today;

          let bg = T.surface;
          if (ratio === 1) bg = '#34d399';
          else if (ratio > 0.5) bg = T.accent + '99';
          else if (ratio > 0) bg = T.accent + '44';

          return (
            <div key={day.key} title={`${day.key} · ${completed}/${habits.length}`} style={{
              aspectRatio: '1', borderRadius: 10,
              background: bg,
              border: `1px solid ${isToday ? T.accent : T.border}`,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              gap: 2, transition: 'background 0.3s',
            }}>
              <span style={{
                fontSize: 12, lineHeight: 1,
                color: ratio === 1 ? '#fff' : T.text,
                fontWeight: isToday ? 700 : 400,
                fontFamily: "'DM Sans', sans-serif",
              }}>{day.num}</span>
              {completed > 0 && (
                <span style={{ fontSize: 8, color: ratio === 1 ? '#ffffffcc' : T.muted, fontFamily: "'DM Sans', sans-serif" }}>
                  {completed}/{habits.length}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
        {[['#34d399', '100%'], [T.accent + '99', '50–99%'], [T.accent + '44', '1–49%'], [T.surface, '0%']].map(([bg, lbl]) => (
          <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 14, height: 14, borderRadius: 4, background: bg, border: `1px solid ${T.border}` }} />
            <span style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
