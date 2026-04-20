import React from 'react';

export default function ProgressRing({ pct, T, size = 108, stroke = 9 }) {
  const r = (size / 2) - (stroke / 2) - 2;
  const circ = 2 * Math.PI * r;
  const dash = circ - (pct / 100) * circ;
  const cx = size / 2;

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={cx} cy={cx} r={r} fill="none" stroke={T.border} strokeWidth={stroke} />
        <circle
          cx={cx} cy={cx} r={r} fill="none"
          stroke={pct === 100 ? '#34d399' : T.accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dash}
          style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1), stroke 0.4s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: T.text, lineHeight: 1 }}>{pct}%</span>
        <span style={{ fontSize: 10, color: T.muted, letterSpacing: 1, marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>TODAY</span>
      </div>
    </div>
  );
}
