import React from 'react';

export default function Toast({ toast, T }) {
  if (!toast) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      background: T.accent,
      color: '#fff',
      padding: '10px 22px',
      borderRadius: 40,
      fontSize: 14,
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
      whiteSpace: 'nowrap',
      animation: 'sfSlideDown 0.3s ease',
      pointerEvents: 'none',
    }}>
      {toast.emoji} {toast.msg}
    </div>
  );
}
