import React, { useState } from 'react';
import { CATEGORIES, EMOJIS, PALETTE } from '../constants';

export default function AddHabitForm({ T, onAdd, onCancel }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('⭐');
  const [color, setColor] = useState('#818cf8');
  const [category, setCategory] = useState('Health');
  const [reminderTime, setReminderTime] = useState('08:00');
  const [error, setError] = useState('');

  function handleAdd() {
    if (!name.trim()) { setError('Please enter a habit name.'); return; }
    onAdd({ name: name.trim(), emoji, color, category, reminderTime });
  }

  const inputStyle = {
    width: '100%',
    background: T.inputBg,
    border: `1px solid ${T.border}`,
    borderRadius: 12,
    padding: '11px 14px',
    fontSize: 14,
    color: T.text,
    outline: 'none',
    fontFamily: "'DM Sans', sans-serif",
    boxSizing: 'border-box',
  };

  return (
    <div style={{
      background: T.cardGrad,
      border: `1px solid ${T.border}`,
      borderRadius: 20,
      padding: 22,
      marginTop: 8,
    }}>
      <p style={{
        margin: '0 0 14px',
        fontSize: 11,
        letterSpacing: 3,
        textTransform: 'uppercase',
        color: T.muted,
        fontFamily: "'DM Sans', sans-serif",
      }}>
        New Habit
      </p>

      {/* Emoji picker */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {EMOJIS.map((e) => (
          <button key={e} onClick={() => setEmoji(e)} style={{
            width: 36, height: 36, borderRadius: 10, fontSize: 17,
            background: emoji === e ? T.accent + '33' : T.surface,
            border: `1px solid ${emoji === e ? T.accent : T.border}`,
            cursor: 'pointer', transition: 'all 0.15s',
          }}>{e}</button>
        ))}
      </div>

      {/* Name */}
      <input
        value={name}
        onChange={(e) => { setName(e.target.value); setError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="Habit name..."
        style={{ ...inputStyle, marginBottom: 10 }}
      />
      {error && (
        <p style={{ color: '#f87171', fontSize: 12, margin: '0 0 10px', fontFamily: "'DM Sans', sans-serif" }}>{error}</p>
      )}

      {/* Category + Time */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ ...inputStyle, width: 'auto' }}
        >
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input
          type="time"
          value={reminderTime}
          onChange={(e) => setReminderTime(e.target.value)}
          style={{ ...inputStyle, width: 'auto' }}
        />
      </div>

      {/* Color */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
        {PALETTE.map((c) => (
          <div key={c} onClick={() => setColor(c)} style={{
            width: 26, height: 26, borderRadius: '50%',
            background: c, cursor: 'pointer',
            border: color === c ? `3px solid ${T.text}` : '3px solid transparent',
            transition: 'border 0.2s',
          }} />
        ))}
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={handleAdd} style={{
          flex: 1, padding: '12px', borderRadius: 12,
          background: T.accent, border: 'none',
          color: '#fff', fontWeight: 700, fontSize: 13,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          letterSpacing: 0.5, transition: 'opacity 0.2s',
        }}>
          ADD HABIT
        </button>
        <button onClick={onCancel} style={{
          padding: '12px 18px', borderRadius: 12,
          background: T.surface, border: `1px solid ${T.border}`,
          color: T.muted, fontSize: 13, cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif",
        }}>
          Cancel
        </button>
      </div>
    </div>
  );
}
