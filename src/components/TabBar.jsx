import { useApp } from '../AppContext';

export default function TabBar({ active, dark = false, catColor }) {
  const { navigate } = useApp();

  const CREAM = '#f5efea';
  const bg = dark
    ? (catColor ? catColor + '99' : 'rgba(30,20,10,0.6)')
    : 'rgba(255,255,255,0.82)';
  const border = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)';
  const shadow = dark ? '0 8px 28px rgba(0,0,0,0.45)' : '0 8px 28px rgba(0,0,0,0.12)';

  const activeColor = dark ? CREAM : '#1c1b19';
  const inactiveColor = dark ? 'rgba(245,239,234,0.55)' : '#8a8578';
  const activeBg = dark ? 'rgba(245,239,234,0.14)' : 'rgba(0,0,0,0.06)';

  const tabStyle = (key) => ({
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
    padding: '8px 18px', borderRadius: 999, cursor: 'pointer',
    background: active === key ? activeBg : 'transparent',
    transition: 'background 0.15s',
  });

  const labelStyle = (key) => ({
    fontSize: 10.5, fontWeight: 600,
    color: active === key ? activeColor : inactiveColor,
  });

  const iconColor = (key) => active === key ? activeColor : inactiveColor;

  return (
    <div style={{
      position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: 24, zIndex: 30,
      display: 'flex', gap: 4, padding: 7, borderRadius: 999,
      background: bg, backdropFilter: 'blur(16px) saturate(160%)',
      border: `1px solid ${border}`, boxShadow: shadow,
    }}>
      <div style={tabStyle('home')} onClick={() => navigate('discover')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M4 11l8-7 8 7M6 9.5V19a1 1 0 001 1h10a1 1 0 001-1V9.5" stroke={iconColor('home')} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={labelStyle('home')}>Home</span>
      </div>

      <div style={tabStyle('discover')} onClick={() => navigate('discover')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke={iconColor('discover')} strokeWidth="1.7"/>
          <path d="M15 9l-2 4-4 2 2-4 4-2z" fill={iconColor('discover')}/>
        </svg>
        <span style={labelStyle('discover')}>Discover</span>
      </div>

      <div style={tabStyle('profile')} onClick={() => navigate('profile')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="3.6" stroke={iconColor('profile')} strokeWidth="1.7"/>
          <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke={iconColor('profile')} strokeWidth="1.7" strokeLinecap="round"/>
        </svg>
        <span style={labelStyle('profile')}>Profile</span>
      </div>
    </div>
  );
}
