import { useState } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import { RED, CREAM, INK } from '../constants';

const INTERESTS = ['Chillies', 'Fresh herbs', 'Sourdough', 'Jam & preserves', 'Garden veg', 'Curries', 'Eggs', 'Baking'];

export default function Onboarding() {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState('email');
  const [contact, setContact] = useState('');
  const [interests, setInterests] = useState(['Chillies']);

  const toggleInterest = (t) => setInterests(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const canNext = step === 0 ? contact.trim().length > 2 : step === 2 ? interests.length > 0 : true;
  const nextLabels = ['Continue', 'Use this area', 'Show me an example', 'Create my first listing'];

  const onNext = () => {
    if (!canNext) return;
    if (step === 3) { navigate('discover'); return; }
    setStep(s => s + 1);
  };

  const dotStyle = (i) => ({
    width: step === i ? 22 : 7, height: 7, borderRadius: 999,
    background: step === i ? INK : 'rgba(0,0,0,0.18)', transition: 'all 0.2s',
  });

  const methodBtn = (k) => ({
    flex: 1, textAlign: 'center', padding: '11px', borderRadius: 12, fontSize: 14.5, fontWeight: 700, cursor: 'pointer', border: 'none',
    background: method === k ? INK : '#fff', color: method === k ? CREAM : '#6f6a63',
    boxShadow: method === k ? 'none' : '0 0 0 1.5px rgba(0,0,0,0.1)', transition: 'all .12s',
  });

  const interestChip = (t) => {
    const on = interests.includes(t);
    return {
      padding: '10px 15px', borderRadius: 999, fontSize: 14, fontWeight: 600, cursor: 'pointer', border: 'none',
      background: on ? RED + '18' : '#fff', color: on ? INK : '#6f6a63',
      boxShadow: `0 0 0 1.5px ${on ? RED : 'rgba(0,0,0,0.12)'}`, transition: 'all .12s', whiteSpace: 'nowrap',
    };
  };

  const nextBtn = {
    width: '100%', padding: '15px', borderRadius: 999, border: 'none', fontSize: 16.5, fontWeight: 700,
    cursor: canNext ? 'pointer' : 'default',
    background: canNext ? RED : 'rgba(0,0,0,0.1)',
    color: canNext ? '#fff' : '#a39d94', transition: 'all .15s',
  };

  return (
    <div className="screen" style={{ background: CREAM, fontFamily: "'Figtree',sans-serif" }}>
      <StatusBar dark={false} />

      {/* Top nav */}
      <div style={{ padding: '60px 18px 6px', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        {step > 0 && (
          <div onClick={() => setStep(s => Math.max(0, s - 1))}
            style={{ width: 34, height: 34, borderRadius: 999, background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <svg width="9" height="15" viewBox="0 0 9 15"><path d="M7 1L2 7.5 7 14" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        )}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={dotStyle(0)} />
          <div style={dotStyle(1)} />
          <div style={dotStyle(2)} />
          <div style={dotStyle(3)} />
        </div>
      </div>

      {/* Content */}
      <div className="scroll-content" style={{ padding: '18px 22px 140px' }}>

        {step === 0 && (
          <div>
            <div style={{ width: 58, height: 58, borderRadius: 17, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 22px rgba(255,0,10,0.32)' }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path d="M7 7h11l-3-3M17 17H6l3 3" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 22, color: INK, lineHeight: 1.08 }}>Welcome to the swap</div>
            <div style={{ fontSize: 15.5, color: '#6f6a63', lineHeight: 1.5, marginTop: 10 }}>Trade surplus meals, produce & preserves with neighbours. No money — just good food, close by.</div>
            <div style={{ display: 'flex', gap: 9, marginTop: 28 }}>
              <button style={methodBtn('email')} onClick={() => setMethod('email')}>Email</button>
              <button style={methodBtn('phone')} onClick={() => setMethod('phone')}>Phone</button>
            </div>
            <input
              value={contact} onChange={e => setContact(e.target.value)}
              placeholder={method === 'email' ? 'you@email.com' : '+44 7700 900000'}
              style={{ width: '100%', marginTop: 13, padding: '15px 16px', borderRadius: 14, border: '1px solid rgba(0,0,0,0.1)', background: '#fff', fontSize: 16, color: INK, outline: 'none' }}
            />
            <div style={{ fontSize: 13, color: '#a39d94', marginTop: 14, lineHeight: 1.5 }}>Minimal friction — one field to start. We'll ask the rest only when you need it.</div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: INK, lineHeight: 1.1 }}>Where are you?</div>
            <div style={{ fontSize: 15, color: '#6f6a63', lineHeight: 1.5, marginTop: 9 }}>Required — listings are neighbours-only, so we match by your area, never your exact address.</div>
            {/* Map placeholder */}
            <div style={{ position: 'relative', height: 190, borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.07)', background: '#e7e0d6', marginTop: 22 }}>
              <div style={{ position: 'absolute', width: 96, height: 64, borderRadius: 9, background: '#ddd5c8', top: 18, left: 22 }} />
              <div style={{ position: 'absolute', width: 74, height: 52, borderRadius: 9, background: '#ddd5c8', bottom: 20, right: 28 }} />
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: '46%', width: 8, background: '#d4ccbd' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, top: '52%', height: 8, background: '#d4ccbd' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 120, height: 120, borderRadius: 999, background: 'rgba(255,0,10,0.1)', border: '1.5px solid rgba(255,0,10,0.3)' }} />
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-60%)', width: 24, height: 24, borderRadius: 999, background: RED, border: '3px solid #f5efea', boxShadow: '0 3px 9px rgba(0,0,0,0.25)' }} />
            </div>
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12, padding: '15px', borderRadius: 16, background: '#fff', border: '1px solid rgba(0,0,0,0.07)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke={RED} strokeWidth="1.8"/>
                <circle cx="12" cy="10" r="2.4" stroke={RED} strokeWidth="1.8"/>
              </svg>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: INK }}>Greenford, W. London</div>
                <div style={{ fontSize: 13, color: '#a39d94' }}>Detected from your location</div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: INK, lineHeight: 1.1 }}>What are you into?</div>
            <div style={{ fontSize: 15, color: '#6f6a63', lineHeight: 1.5, marginTop: 9 }}>We'll ping you when a match appears within your radius. Optional — change it anytime.</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
              {INTERESTS.map(t => (
                <button key={t} style={interestChip(t)} onClick={() => toggleInterest(t)}>{t}</button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', color: INK, lineHeight: 1.1 }}>This is a listing</div>
            <div style={{ fontSize: 15, color: '#6f6a63', lineHeight: 1.5, marginTop: 9 }}>A sample based on what you picked — so you know what good looks like before you post your own.</div>
            <div style={{ position: 'relative', marginTop: 22, borderRadius: 20, overflow: 'hidden', border: '1px dashed rgba(0,0,0,0.18)', background: '#ece9e3' }}>
              <div style={{ position: 'absolute', top: 13, left: 13, zIndex: 2, background: INK, color: CREAM, fontSize: 11, fontWeight: 700, padding: '5px 11px', borderRadius: 999 }}>Example only</div>
              <div style={{ height: 150, background: 'repeating-linear-gradient(45deg,#e3ded6,#e3ded6 10px,#e9e4dc 10px,#e9e4dc 20px)', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: 'grayscale(1)' }}>
                <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 34, color: '#b7b0a5' }}>{interests[0] || 'Chillies'}</span>
              </div>
              <div style={{ padding: '15px 16px 17px' }}>
                <div style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.06)', color: '#8a8578', display: 'inline-block' }}>Produce · 0.6 km</div>
                <div style={{ fontSize: 19, fontWeight: 800, color: '#7a756c', marginTop: 10, letterSpacing: '-0.02em' }}>{interests[0] || 'Chillies'}</div>
                <div style={{ fontSize: 13.5, color: '#a39d94', marginTop: 3 }}>A nearby neighbour's listing</div>
                <div style={{ marginTop: 13, padding: 12, borderRadius: 12, background: 'rgba(0,0,0,0.05)', textAlign: 'center', fontSize: 14.5, fontWeight: 700, color: '#b7b0a5' }}>Propose swap</div>
              </div>
            </div>
            <div style={{ fontSize: 13.5, color: '#8a8578', marginTop: 16, lineHeight: 1.5 }}>Real listings show prep photos, portions and a halfway meet-up point. Ready to make yours?</div>
          </div>
        )}

      </div>

      {/* CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 18px 44px', background: `linear-gradient(to top,${CREAM} 72%,rgba(245,239,234,0))` }}>
        <button style={nextBtn} onClick={onNext}>{nextLabels[step]}</button>
      </div>
    </div>
  );
}
