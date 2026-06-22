import { useState } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import TabBar from '../components/TabBar';
import MapPlaceholder from '../components/MapPlaceholder';
import { CAT, MY_ITEMS, CREAM, INK, RED, BLUE } from '../constants';

export default function ListingDetail({ params }) {
  const { goBack, navigate, listingCover } = useApp();
  const listing = params?.listing || {
    id: 1, name: 'Thai green curry', who: 'Maya', whoInitial: 'M', area: 'Greenford',
    dist: '0.4 km', cat: 'cooked', qty: '3 portions', scarcity: '2',
    tag: '⟡ Made fresh this afternoon ⟡',
    about: 'Big batch made with homegrown chillies and Thai basil — mild-medium heat, kid-friendly, contains nuts. Happy to swap for fresh bread, jam, or garden herbs.',
    meetup: 'Elm Street Park · ~7 min each',
    trust: ['Photos taken during prep', '0.4 km away — meet in minutes', '★ 4.9 · 23 completed swaps, all reviewed'],
    reviews: 23, rating: 4.9,
  };

  const [sheet, setSheet] = useState(false);
  const [offer, setOffer] = useState(null);
  const [done, setDone] = useState(false);

  const cat = CAT[listing.cat];
  const color = cat.color;
  const isFirstListing = listing.id === 1;

  const dSendOn = !!offer;
  const dSendStyle = {
    width: '100%', padding: '15px', borderRadius: 999, border: 'none', fontSize: 16.5, fontWeight: 700, fontFamily: 'inherit',
    cursor: dSendOn ? 'pointer' : 'default',
    background: dSendOn ? CREAM : 'rgba(245,239,234,0.14)', color: dSendOn ? INK : 'rgba(245,239,234,0.4)', transition: 'all .15s',
  };

  const mapPins = {
    cooked: { pin1: RED, pin2: BLUE },
    produce: { pin1: BLUE, pin2: RED },
    preserve: { pin1: cat.color, pin2: RED },
  }[listing.cat] || { pin1: RED, pin2: BLUE };

  return (
    <div className="screen" style={{ background: cat.pageGrad, fontFamily: "'Figtree',sans-serif", overflow: 'hidden' }}>
      <StatusBar dark={true} />

      <div className="scroll-content">
        {/* Sticky nav */}
        <div style={{ padding: '58px 16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
          <div onClick={goBack} style={{ width: 42, height: 42, borderRadius: 999, background: cat.navBg, backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="11" height="18" viewBox="0 0 11 18"><path d="M9 1L2 9l7 8" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ width: 42, height: 42, borderRadius: 999, background: cat.navBg, backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="17" height="17" viewBox="0 0 24 24"><path d="M12 15V4M12 4L8 8M12 4l4 4M5 13v5a2 2 0 002 2h10a2 2 0 002-2v-5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>

        <div style={{ padding: '4px 16px 0' }}>
          {/* Hero card */}
          <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', background: cat.cardGrad, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {isFirstListing && listingCover && (
              <img src={listingCover} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
            <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(0,0,0,0.34)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: 11.5, fontWeight: 700, padding: '6px 12px', borderRadius: 999 }}>{cat.label}</div>
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(0,0,0,0.34)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: 11.5, fontWeight: 700, padding: '6px 11px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 7, height: 7, borderRadius: 999, background: '#dacf00' }} />{listing.dist}
            </div>
            {(!isFirstListing || !listingCover) && (
              <>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: listing.name.length > 14 ? 44 : 52, lineHeight: 0.92, color: listing.cat === 'preserve' ? '#2a2603' : CREAM, textAlign: 'center', letterSpacing: '0.01em', textShadow: '0 2px 18px rgba(0,0,0,0.28)', zIndex: 1 }}>{listing.name}</div>
                <div style={{ width: 74, height: 74, borderRadius: 999, border: `3px solid rgba(${listing.cat === 'preserve' ? '42,38,3' : '245,239,234'},0.85)`, marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 999, background: `rgba(${listing.cat === 'preserve' ? '42,38,3' : '245,239,234'},0.85)` }} />
                </div>
              </>
            )}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 11, background: 'rgba(0,0,0,0.24)', backdropFilter: 'blur(6px)', textAlign: 'center', fontSize: 13, fontWeight: 600, color: CREAM, letterSpacing: '0.04em' }}>{listing.tag}</div>
          </div>

          {/* Title & host */}
          <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.025em', marginTop: 20, lineHeight: 1.1, color: CREAM }}>{listing.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 13, cursor: 'pointer' }}>
            <div style={{ width: 26, height: 26, borderRadius: 7, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: listing.cat === 'preserve' ? '#2a2603' : '#fff', flexShrink: 0 }}>{listing.whoInitial}</div>
            <span style={{ fontSize: 15, fontWeight: 600, color: 'rgba(245,239,234,0.85)' }}>{listing.who} · {listing.area}</span>
            <svg width="7" height="12" viewBox="0 0 8 14"><path d="M1 1l5.5 6L1 13" stroke="rgba(245,239,234,0.5)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>

          <div style={{ fontSize: 15, color: 'rgba(245,239,234,0.6)', marginTop: 14 }}>{listing.qty}</div>

          {/* Scarcity badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 13, padding: '7px 13px', borderRadius: 999, background: cat.badge.bg, border: `1px solid ${cat.badge.border}`, color: cat.badge.text, fontSize: 14, fontWeight: 700 }}>
            <svg width="14" height="16" viewBox="0 0 16 18"><path d="M3 1h10M3 17h10M4 1c0 5 8 5 8 8s-8 3-8 8M12 1c0 5-8 5-8 8s8 3 8 8" stroke={cat.badge.text} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            {listing.scarcity} {cat.scarcityText}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 9, marginTop: 18 }}>
            <button onClick={() => setSheet(true)} style={{ flex: 1.3, padding: '14px 8px', borderRadius: 15, border: 'none', background: CREAM, color: INK, fontSize: 15.5, fontWeight: 700, fontFamily: 'inherit', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
              <svg width="17" height="17" viewBox="0 0 24 24"><path d="M7 7h11l-3-3M17 17H6l3 3" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Propose swap
            </button>
            <div onClick={() => navigate('messaging', { listing })} style={{ flex: 1, padding: '14px 8px', borderRadius: 15, background: 'rgba(245,239,234,0.1)', border: '1px solid rgba(245,239,234,0.14)', color: CREAM, fontSize: 15, fontWeight: 600, textAlign: 'center', cursor: 'pointer' }}>Message</div>
            <div style={{ width: 52, borderRadius: 15, background: 'rgba(245,239,234,0.1)', border: '1px solid rgba(245,239,234,0.14)', color: CREAM, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.7" fill={CREAM}/><circle cx="12" cy="12" r="1.7" fill={CREAM}/><circle cx="19" cy="12" r="1.7" fill={CREAM}/></svg>
            </div>
          </div>

          {/* Pickup / map */}
          <div style={{ height: 1, background: 'rgba(245,239,234,0.12)', margin: '24px 0 0' }} />
          <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(245,239,234,0.45)', margin: '18px 0 12px' }}>Pickup</div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 13 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: CREAM }}>Meet halfway</div>
              <div style={{ fontSize: 14, color: 'rgba(245,239,234,0.5)', marginTop: 2 }}>{listing.meetup}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, color: 'rgba(245,239,234,0.5)' }}>☾ Clear</div>
              <div style={{ fontSize: 14, color: 'rgba(245,239,234,0.5)' }}>16°C</div>
            </div>
          </div>
          <MapPlaceholder mapBg={cat.mapBg} mapRoad={cat.mapRoad} mapBlock={cat.mapBlock} pin1={mapPins.pin1} pin2={mapPins.pin2} pinBorder={cat.mapBg} />

          {/* Trust */}
          <div style={{ height: 1, background: 'rgba(245,239,234,0.12)', margin: '24px 0 0' }} />
          <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(245,239,234,0.45)', margin: '18px 0 12px' }}>Why this is trusted</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {(listing.trust || []).map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, fontSize: 14.5, color: 'rgba(245,239,234,0.8)' }}>
                <div style={{ width: 8, height: 8, borderRadius: 999, background: BLUE, flexShrink: 0 }} />{t}
              </div>
            ))}
          </div>

          {/* About */}
          <div style={{ height: 1, background: 'rgba(245,239,234,0.12)', margin: '24px 0 0' }} />
          <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(245,239,234,0.45)', margin: '18px 0 10px' }}>About</div>
          <div style={{ fontSize: 14.5, lineHeight: 1.6, color: 'rgba(245,239,234,0.7)', paddingBottom: 100 }}>{listing.about}</div>
        </div>
      </div>

      <TabBar active="discover" dark={true} catColor={cat.tabBarBg} />

      {/* Propose swap sheet */}
      {sheet && (
        <div className="overlay">
          <div onClick={() => setSheet(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
          <div className="bottom-sheet slide-up" style={{ background: listing.cat === 'produce' ? '#0f1729' : listing.cat === 'preserve' ? '#16150a' : '#1c0d0f' }}>
            <div className="sheet-handle" style={{ background: 'rgba(245,239,234,0.2)' }} />
            <div style={{ fontSize: 20, fontWeight: 800, color: CREAM, letterSpacing: '-0.01em' }}>Offer one of yours</div>
            <div style={{ fontSize: 14, color: 'rgba(245,239,234,0.55)', margin: '5px 0 16px' }}>Pick an item to offer {listing.who} in exchange.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {MY_ITEMS.map(it => {
                const on = offer === it.id;
                const itColor = CAT[it.cat].color;
                return (
                  <div key={it.id} onClick={() => setOffer(it.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 13px', borderRadius: 14, cursor: 'pointer',
                    background: on ? 'rgba(245,239,234,0.1)' : 'rgba(245,239,234,0.04)',
                    border: `1.5px solid ${on ? CREAM : 'rgba(245,239,234,0.08)'}`, transition: 'all .15s',
                  }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: itColor, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: CREAM }}>{it.name}</div>
                      <div style={{ fontSize: 12, color: 'rgba(245,239,234,0.5)' }}>{CAT[it.cat].label}</div>
                    </div>
                    <div style={{ width: 22, height: 22, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? color : 'transparent', border: `2px solid ${on ? color : 'rgba(245,239,234,0.25)'}` }}>
                      {on && <svg width="11" height="11" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke={listing.cat === 'preserve' ? '#2a2603' : '#fff'} strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                  </div>
                );
              })}
            </div>
            <button style={dSendStyle} onClick={dSendOn ? () => { setSheet(false); setDone(true); } : undefined}>Send proposal</button>
          </div>
        </div>
      )}

      {/* Done overlay */}
      {done && (
        <div className="fade-in" style={{
          position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#1d2742 0%,#0e1426 60%,#080b16 100%)',
          zIndex: 50, display: 'flex', flexDirection: 'column', padding: '72px 22px 30px', overflowY: 'auto',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ width: 76, height: 76, borderRadius: 999, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 40px rgba(120,151,215,0.45)' }}>
              <svg width="36" height="36" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, marginTop: 20, color: CREAM, letterSpacing: '-0.02em' }}>Proposal sent to {listing.who}</div>
            <div style={{ fontSize: 14.5, color: 'rgba(245,239,234,0.6)', marginTop: 9, lineHeight: 1.5, maxWidth: 280 }}>
              {listing.who.endsWith('a') || listing.who === 'Priya' ? 'She' : 'He'}'ll get a notification. Here's a spot halfway between you to save the back-and-forth.
            </div>
          </div>

          {/* Map card */}
          <div style={{ marginTop: 24, borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}>
            <MapPlaceholder mapBg="#101728" mapRoad="#222d4a" mapBlock="#1a2540" pin1={color} pin2={RED} pinBorder="#101728" />
            <div style={{ padding: '14px 15px', display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: CREAM, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ width: 9, height: 9, borderRadius: 999, background: INK }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: CREAM }}>Meet halfway · {listing.meetup?.split(' · ')[0]}</div>
                <div style={{ fontSize: 12.5, color: 'rgba(245,239,234,0.5)' }}>{listing.meetup?.split(' · ')[1]}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            <div onClick={() => navigate('messaging', { listing })} style={{ flex: 1, textAlign: 'center', padding: 14, borderRadius: 14, background: CREAM, color: INK, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Message {listing.who}</div>
            <div onClick={() => { setDone(false); setOffer(null); }} style={{ padding: '14px 20px', textAlign: 'center', borderRadius: 14, background: 'rgba(245,239,234,0.1)', border: '1px solid rgba(245,239,234,0.14)', color: CREAM, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Done</div>
          </div>
        </div>
      )}
    </div>
  );
}
