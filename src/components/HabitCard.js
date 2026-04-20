import React from 'react';
import { CATEGORY_COLORS } from '../constants';
import { getStreak, getLast7Keys } from '../utils';

export default function HabitCard({ habit, log, today, onToggle, onRemove, T }) {
  const done = !!(log[today] && log[today][habit.id]);
  const streak = getStreak(log, habit.id);
  const last7 = getLast7Keys();

  return (
    <div
      onClick={() => onToggle(habit.id)}
      style={{
        background: done
          ? `linear-gradient(135deg,${habit.color}22,${habit.color}08)`
          : T.cardGrad,
        border: `1px solid ${done ? habit.color + '66' : T.border}`,
        borderRadius: 20,
        padding: '16px 18px',
        marginBottom: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        cursor: 'pointer',
        transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
        transform: done ? 'scale(1.01)' : 'scale(1)',
        userSelect: 'none',
      }}
    >
      {/* Emoji icon */}
      <div style={{
        width: 48, height: 48, borderRadius: 15, flexShrink: 0,
        background: done ? habit.color + '33' : T.surface,
        border: `1px solid ${done ? habit.color + '66' : T.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, transition: 'all 0.25s',
      }}>
        {habit.emoji}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 5 }}>
          <span style={{
            fontSize: 15,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: done ? 600 : 400,
            color: done ? T.text : T.muted,
            transition: 'color 0.25s',
          }}>
            {habit.name}
          </span>
          <span style={{
            fontSize: 10,
            padding: '2px 8px',
            borderRadius: 20,
            background: (CATEGORY_COLORS[habit.category] || '#94a3b8') + '33',
            color: CATEGORY_COLORS[habit.category] || '#94a3b8',
            border: `1px solid ${(CATEGORY_COLORS[habit.category] || '#94a3b8')}55`,
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
          }}>
            {habit.category}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>
            {streak > 0 ? `🔥 ${streak}d streak` : 'Start today'}
          </span>
          <div style={{ display: 'flex', gap: 3 }}>
            {last7.map((k) => (
              <div key={k} style={{
                width: 7, height: 7, borderRadius: '50%',
                background: log[k] && log[k][habit.id] ? habit.color : T.border,
                transition: 'background 0.3s',
              }} />
            ))}
          </div>
          {habit.reminderTime && (
            <span style={{ fontSize: 10, color: T.muted, fontFamily: "'DM Sans', sans-serif" }}>
              ⏰ {habit.reminderTime}
            </span>
          )}
        </div>
      </div>

      {/* Checkmark */}
      <div style={{
        width: 32, height: 32, borderRadius: 10, flexShrink: 0,
        background: done ? habit.color : 'transparent',
        border: `2px solid ${done ? habit.color : T.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.25s',
      }}>
        {done && (
          <span style={{ color: '#fff', fontSize: 15, fontWeight: 700, lineHeight: 1 }}>✓</span>
        )}
      </div>

      {/* Remove */}
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(habit.id); }}
        style={{
          background: 'none', border: 'none',
          color: T.muted, fontSize: 12, cursor: 'pointer',
          flexShrink: 0, padding: '4px 6px', borderRadius: 6,
          transition: 'color 0.2s',
          fontFamily: "'DM Sans', sans-serif",
        }}
        title="Remove habit"
      >
        ✕
      </button>
    </div>
  );
}
