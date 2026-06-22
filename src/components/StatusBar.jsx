export default function StatusBar({ dark = false }) {
  const color = dark ? 'rgba(245,239,234,0.75)' : 'rgba(28,27,25,0.6)';
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 20, pointerEvents: 'none' }}>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
        width: 120, height: 34, background: '#000', borderRadius: 999,
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 24px 0' }}>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', color }}>9:41</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {/* Signal */}
          <svg width="17" height="12" viewBox="0 0 17 12" fill={color}>
            <rect x="0" y="5" width="3" height="7" rx="1" opacity="0.4"/>
            <rect x="4.5" y="3.5" width="3" height="8.5" rx="1" opacity="0.6"/>
            <rect x="9" y="1.5" width="3" height="10.5" rx="1" opacity="0.8"/>
            <rect x="13.5" y="0" width="3" height="12" rx="1"/>
          </svg>
          {/* WiFi */}
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
            <path d="M1 4.5C3.8 1.7 7.2 0 8 0s4.2 1.7 7 4.5"/>
            <path d="M3.5 7C5 5.5 6.5 4.5 8 4.5s3 1 4.5 2.5"/>
            <path d="M6 9.5C6.7 8.8 7.3 8.5 8 8.5s1.3.3 2 1"/>
            <circle cx="8" cy="11.5" r="0.5" fill={color}/>
          </svg>
          {/* Battery */}
          <svg width="25" height="12" viewBox="0 0 25 12" fill={color}>
            <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke={color} strokeWidth="1" fill="none"/>
            <rect x="22" y="4" width="2.5" height="4" rx="1" fill={color} opacity="0.4"/>
            <rect x="2" y="2" width="16" height="8" rx="1.5" fill={color}/>
          </svg>
        </div>
      </div>
    </div>
  );
}
