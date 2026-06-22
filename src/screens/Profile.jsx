import { useState } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import TabBar from '../components/TabBar';
import { CAT, INK, CREAM, RED, YELLOW, BLUE, LISTINGS } from '../constants';

const MY_INTERESTS = ['Chillies', 'Fresh herbs', 'Sourdough', 'Jam & preserves'];

const MY_LISTINGS = LISTINGS.filter(l => ['Maya', 'Tom'].includes(l.who)).slice(0, 2).concat([
  { id: 99, name: 'Sourdough loaves', who: 'Me', whoInitial: 'M', area: 'Greenford', dist: '', cat: 'cooked', qty: '2 loaves', reviews: 0, rating: 0 },
]);

const MY_REVIEWS = [
  { id: 1, who: 'Dev', whoInitial: 'D', cat: 'produce', text: "Freshest basil I've had all year — and Maya was super friendly at the handover. Definitely doing this again.", stars: 5, tags: ['Super fresh', 'Friendly'] },
  { id: 2, who: 'Priya', whoInitial: 'P', cat: 'preserve', text: 'The damson jam was incredible. Really generous portion too. Will swap again without a doubt.', stars: 5, tags: ['Great value', 'Will swap again'] },
  { id: 3, who: 'Sam', whoInitial: 'S', cat: 'produce', text: "Good tomatoes and a quick easy exchange. Slightly overripe on a couple but that's peak summer tomatoes!", stars: 4, tags: ['Quick swap'] },
];

export default function Profile() {
  const { navigate } = useApp();
  const [tab, setTab] = useState('listings');

  const catColor = (cat) => {
    if (cat === 'preserve') return '#8a7f00';
    return CAT[cat]?.color || RED;
  };

  return (
    <div className="screen" style={{ background: '#f5efea', fontFamily: "'Figtree',sans-serif" }}>
      <StatusBar dark={false} />

      <div className="scroll-content" style={{ padding: '0 0 110px' }}>

        {/* Hero */}
        <div style={{ padding: '62px 20px 0', background: INK, paddingBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', paddingBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {/* Avatar */}
              <div style={{ width: 60, height: 60, borderRadius: 999, background: 'linear-gradient(150deg,#fff,#e7e0d6)', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 21, fontWeight: 800, color: CREAM, letterSpacing: '-0.02em' }}>Maya</div>
                <div style={{ fontSize: 13, color: 'rgba(245,239,234,0.5)', marginTop: 2 }}>Greenford · W. London</div>
              </div>
            </div>
            {/* Settings button */}
            <div style={{ width: 34, height: 34, borderRadius: 999, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" stroke={CREAM} strokeWidth="1.8"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke={CREAM} strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', paddingBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            {[['23', 'swaps'], ['★ 4.9', 'rating'], ['6', 'listings']].map(([val, label]) => (
              <div key={label} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: CREAM, letterSpacing: '-0.02em' }}>{val}</div>
                <div style={{ fontSize: 12, color: 'rgba(245,239,234,0.45)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Interests */}
          <div style={{ padding: '16px 0 20px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(245,239,234,0.4)', letterSpacing: '0.06em', marginBottom: 10 }}>INTERESTS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {MY_INTERESTS.map(t => (
                <span key={t} style={{ fontSize: 12.5, fontWeight: 700, padding: '5px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', color: 'rgba(245,239,234,0.75)' }}>
                  {t}
                </span>
              ))}
              <span style={{ fontSize: 12.5, fontWeight: 700, padding: '5px 12px', borderRadius: 999, background: 'rgba(255,0,10,0.2)', color: RED, cursor: 'pointer' }}>
                + Edit
              </span>
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', background: '#ebe5de', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
          {[['listings', 'My listings'], ['reviews', 'Reviews']].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              flex: 1, padding: '14px', border: 'none', background: 'transparent', cursor: 'pointer',
              fontSize: 14, fontWeight: 700,
              color: tab === key ? INK : '#a39d94',
              borderBottom: tab === key ? `2.5px solid ${INK}` : '2.5px solid transparent',
              transition: 'all .12s',
            }}>
              {label}
            </button>
          ))}
        </div>

        {/* Listings tab */}
        {tab === 'listings' && (
          <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MY_LISTINGS.map(item => (
              <div key={item.id} onClick={() => navigate('detail', { listing: item })}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 13, borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.06)', cursor: 'pointer' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  background: CAT[item.cat]?.cardGrad || 'linear-gradient(160deg,#ff000a,#9e0006)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 24, color: CREAM }}>{item.whoInitial}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15.5, fontWeight: 800, color: INK, letterSpacing: '-0.02em' }}>{item.name}</div>
                  <div style={{ fontSize: 13, color: '#8a8578', marginTop: 3 }}>{item.qty} · {item.area}</div>
                </div>
                <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l5.5 6L1 13" stroke="#c4bdb1" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            ))}

            {/* New listing CTA */}
            <div onClick={() => navigate('create')} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              padding: '16px', borderRadius: 18, border: '1.5px dashed rgba(0,0,0,0.16)', cursor: 'pointer', marginTop: 2,
            }}>
              <div style={{ width: 30, height: 30, borderRadius: 999, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"/></svg>
              </div>
              <span style={{ fontSize: 14.5, fontWeight: 700, color: '#6f6a63' }}>Add a listing</span>
            </div>
          </div>
        )}

        {/* Reviews tab */}
        {tab === 'reviews' && (
          <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MY_REVIEWS.map(rev => (
              <div key={rev.id} style={{ padding: '16px', borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 999, background: CAT[rev.cat]?.cardGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 16, color: CREAM }}>{rev.whoInitial}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: INK }}>{rev.who}</div>
                    <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                      {[1,2,3,4,5].map(s => (
                        <svg key={s} width="13" height="13" viewBox="0 0 24 24">
                          <path d="M12 2l2.9 6.3L22 9.3l-5 5 1.2 7L12 18l-6.2 3.3L7 14.3 2 9.3l7.1-1z"
                            fill={s <= rev.stars ? YELLOW : 'rgba(0,0,0,0.1)'} stroke="none"/>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: '#6f6a63', lineHeight: 1.5 }}>{rev.text}</p>
                {rev.tags.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 10 }}>
                    {rev.tags.map(t => (
                      <span key={t} style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.05)', color: '#8a8578' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <TabBar active="profile" dark={false} />
    </div>
  );
}
