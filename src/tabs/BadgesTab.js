import React from 'react';
import { BADGES } from '../constants';

export default function BadgesTab({ stats, T }) {
  const earned = BADGES.filter((b) => b.check(stats));

  return (
    <div>
      <p style={{
        fontSize: 11, letterSpacing: 3, textTransform: 'uppercase',
        color: T.muted, margin: '0 0 16px',
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {earned.length} of {BADGES.length} earned
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {BADGES.map((b) => {
          const got = b.check(stats);
          return (
            <div key={b.id} style={{
              background: got ? T.cardGrad : T.surface,
              border: `1px solid ${got ? T.accent + '66' : T.border}`,
              borderRadius: 18, padding: '20px 14px',
              textAlign: 'center',
              opacity: got ? 1 : 0.4,
              transition: 'all 0.3s',
            }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{b.emoji}</div>
              <p style={{
                margin: '0 0 4px', fontSize: 13, fontWeight: 700,
                fontFamily: "'DM Sans', sans-serif", color: T.text,
              }}>{b.label}</p>
              <p style={{
                margin: 0, fontSize: 11, color: T.muted,
                fontFamily: "'DM Sans', sans-serif", lineHeight: 1.4,
              }}>{b.desc}</p>
              {got && (
                <div style={{
                  marginTop: 10, fontSize: 10, color: T.accent,
                  letterSpacing: 2, textTransform: 'uppercase',
                  fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
                }}>
                  ✦ Earned
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
