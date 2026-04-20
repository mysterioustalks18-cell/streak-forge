import React, { useState } from 'react';
import { CATEGORIES, CATEGORY_COLORS } from '../constants';
import HabitCard from '../components/HabitCard';
import AddHabitForm from '../components/AddHabitForm';

export default function TodayTab({ habits, log, today, onToggle, onRemove, onAdd, T }) {
  const [filterCat, setFilterCat] = useState('All');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = filterCat === 'All'
    ? habits
    : habits.filter((h) => h.category === filterCat);

  function handleAdd(data) {
    onAdd(data);
    setShowAdd(false);
  }

  return (
    <div>
      {/* Category filter */}
      <div style={{
        display: 'flex', gap: 8, overflowX: 'auto',
        paddingBottom: 4, marginBottom: 18, scrollbarWidth: 'none',
      }}>
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            style={{
              padding: '6px 14px', borderRadius: 20, whiteSpace: 'nowrap',
              background: filterCat === cat
                ? (CATEGORY_COLORS[cat] || T.accent)
                : T.surface,
              border: `1px solid ${filterCat === cat ? (CATEGORY_COLORS[cat] || T.accent) : T.border}`,
              color: filterCat === cat ? '#fff' : T.muted,
              fontSize: 12, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: filterCat === cat ? 600 : 400,
              transition: 'all 0.2s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits */}
      {filtered.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          log={log}
          today={today}
          onToggle={onToggle}
          onRemove={onRemove}
          T={T}
        />
      ))}

      {filtered.length === 0 && !showAdd && (
        <div style={{
          textAlign: 'center', color: T.muted,
          padding: '40px 0', fontSize: 14,
          fontFamily: "'DM Sans', sans-serif",
        }}>
          {filterCat === 'All' ? 'No habits yet. Add your first one!' : `No habits in ${filterCat} yet.`}
        </div>
      )}

      {/* Add form or button */}
      {showAdd ? (
        <AddHabitForm T={T} onAdd={handleAdd} onCancel={() => setShowAdd(false)} />
      ) : (
        <button
          onClick={() => setShowAdd(true)}
          style={{
            width: '100%', padding: '15px', borderRadius: 20, marginTop: 8,
            background: 'transparent', border: `1px dashed ${T.border}`,
            color: T.muted, fontSize: 14, cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif",
            transition: 'all 0.2s',
          }}
        >
          + Add Habit
        </button>
      )}
    </div>
  );
}
