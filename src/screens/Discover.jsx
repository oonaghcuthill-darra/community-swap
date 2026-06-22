import { useState } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import TabBar from '../components/TabBar';
import { CAT, LISTINGS, INK, CREAM, RED, YELLOW } from '../constants';

const FILTERS = [['all', 'All'], ['cooked', 'Cooked'], ['produce', 'Produce'], ['preserve', 'Preserve']];

export default function Discover() {
  const { navigate } = useApp();
  const [filter, setFilter] = useState('all');
  const [notify, setNotify] = useState(true);

  const filtered = LISTINGS.filter(l => filter === 'all' || l.cat === filter);

  const filterChip = (k) => ({
    padding: '8px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 700, cursor: 'pointer', border: 'none', whiteSpace: 'nowrap',
    background: filter === k ? INK : '#fff', color: filter === k ? CREAM : '#6f6a63',
    boxShadow: `0 0 0 1.5px ${filter === k ? INK : 'rgba(0,0,0,0.1)'}`, transition: 'all .12s',
  });

  const catColor = (cat) => {
    if (cat === 'preserve') return '#8a7f00';
    return CAT[cat].color;
  };

  return (
    <div className="screen" style={{ background: '#f5efea', fontFamily: "'Figtree',sans-serif" }}>
      <StatusBar dark={false} />

      {/* Header */}
      <div style={{ padding: '62px 18px 8px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#a39d94' }}>Greenford · within 5 km</div>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', color: INK, lineHeight: 1.05, marginTop: 2 }}>Nearby</div>
          </div>
          {/* Avatar */}
          <div onClick={() => navigate('profile')} style={{ width: 40, height: 40, borderRadius: 999, background: 'linear-gradient(150deg,#fff,#e7e0d6)', boxShadow: '0 1px 3px rgba(0,0,0,0.12)', cursor: 'pointer' }} />
        </div>
        {/* Search bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, padding: '12px 15px', borderRadius: 14, background: '#fff', border: '1px solid rgba(0,0,0,0.07)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="11" cy="11" r="7" stroke="#a39d94" strokeWidth="1.8"/>
            <path d="M16.5 16.5L21 21" stroke="#a39d94" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <span style={{ fontSize: 15, color: '#a39d94' }}>Search meals, produce, preserves</span>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 9, padding: '6px 18px 10px', overflowX: 'auto', flexShrink: 0 }}>
        {FILTERS.map(([k, label]) => (
          <button key={k} style={filterChip(k)} onClick={() => setFilter(k)}>{label}</button>
        ))}
      </div>

      {/* Feed */}
      <div className="scroll-content" style={{ padding: '4px 18px 110px', display: 'flex', flexDirection: 'column', gap: 12 }}>

        {/* Interest alert banner */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 15px', borderRadius: 16, background: INK, flexShrink: 0 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <path d="M12 3a6 6 0 00-6 6c0 4-2 5-2 5h16s-2-1-2-5a6 6 0 00-6-6zM10 20a2 2 0 004 0" stroke={YELLOW} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: CREAM }}>Alert me about basil & mint</div>
            <div style={{ fontSize: 12.5, color: 'rgba(245,239,234,0.55)' }}>When a match appears within 5 km</div>
          </div>
          <div onClick={() => setNotify(n => !n)} style={{
            width: 48, height: 28, borderRadius: 999, cursor: 'pointer', padding: 3, display: 'flex', flexShrink: 0,
            background: notify ? RED : 'rgba(255,255,255,0.14)', justifyContent: notify ? 'flex-end' : 'flex-start', transition: 'all .15s',
          }}>
            <div style={{ width: 22, height: 22, borderRadius: 999, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }} />
          </div>
        </div>

        {/* Listing cards */}
        {filtered.map(item => (
          <div key={item.id} onClick={() => navigate('detail', { listing: item })}
            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 13, borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.06)', boxShadow: '0 1px 2px rgba(0,0,0,0.03)', cursor: 'pointer' }}>
            {/* Thumbnail */}
            <div style={{
              width: 70, height: 70, borderRadius: 16, flexShrink: 0,
              background: `linear-gradient(150deg,${CAT[item.cat].color},${CAT[item.cat].color}bb)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 12px ${CAT[item.cat].color}40`,
            }}>
              <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 30, color: item.cat === 'preserve' ? '#2a2603' : CREAM }}>{item.whoInitial}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {/* Category chip */}
              <div style={{
                alignSelf: 'flex-start', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999,
                background: CAT[item.cat].color + '1f', color: catColor(item.cat),
              }}>{CAT[item.cat].label}</div>
              <div style={{ fontSize: 16.5, fontWeight: 800, color: INK, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{item.name}</div>
              <div style={{ fontSize: 13, color: '#8a8578' }}>{item.qty} · {item.who} · {item.area}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: INK }}>{item.dist}</span>
              <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l5.5 6L1 13" stroke="#c4bdb1" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </div>
        ))}

        {/* Create listing CTA */}
        <div onClick={() => navigate('create')} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          padding: '16px', borderRadius: 18, border: '1.5px dashed rgba(0,0,0,0.16)', cursor: 'pointer',
          marginTop: 4,
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#6f6a63' }}>List something of yours</span>
        </div>
      </div>

      <TabBar active="discover" dark={false} />
    </div>
  );
}
