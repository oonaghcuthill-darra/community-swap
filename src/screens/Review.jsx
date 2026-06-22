import { useState } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import { CAT, INK, CREAM, RED } from '../constants';

const TAGS = ['Quick swap', 'Super fresh', 'Friendly', 'Great value', 'Lovely packaging', 'Will swap again'];

export default function Review({ params = {} }) {
  const { goBack, navigate } = useApp();
  const listing = params.listing || { name: 'Thai green curry', who: 'Maya', whoInitial: 'M', cat: 'cooked' };
  const cat = CAT[listing.cat] || CAT.cooked;

  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [tags, setTagSel] = useState([]);
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);

  const toggleTag = (t) => setTagSel(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const canSubmit = stars > 0;

  if (done) {
    return (
      <div className="screen" style={{ background: CREAM, fontFamily: "'Figtree',sans-serif", display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 0, padding: '40px 28px' }}>
        <StatusBar dark={false} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
          {/* Check circle */}
          <div style={{ width: 76, height: 76, borderRadius: 999, background: cat.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke={cat.color} strokeWidth="1.6"/>
              <path d="M7.5 12.5l3 3 6-6" stroke={cat.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: INK, letterSpacing: '-0.03em', textAlign: 'center', lineHeight: 1.1 }}>Review posted</div>
          <div style={{ fontSize: 15, color: '#6f6a63', marginTop: 10, textAlign: 'center', lineHeight: 1.5 }}>
            Your review of {listing.who} has been shared with the community.
          </div>
          {/* Stars recap */}
          <div style={{ display: 'flex', gap: 6, marginTop: 22 }}>
            {[1,2,3,4,5].map(s => (
              <svg key={s} width="24" height="24" viewBox="0 0 24 24">
                <path d="M12 2l2.9 6.3L22 9.3l-5 5 1.2 7L12 18l-6.2 3.3L7 14.3 2 9.3l7.1-1z"
                  fill={s <= stars ? cat.color : 'rgba(0,0,0,0.08)'} stroke="none"/>
              </svg>
            ))}
          </div>
          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 16 }}>
              {tags.map(t => (
                <span key={t} style={{ fontSize: 12.5, fontWeight: 700, padding: '5px 12px', borderRadius: 999, background: cat.color + '18', color: listing.cat === 'preserve' ? '#6a6400' : cat.color }}>
                  {t}
                </span>
              ))}
            </div>
          )}
          <div style={{ marginTop: 40, width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button onClick={() => navigate('discover')} style={{ width: '100%', padding: '15px', borderRadius: 999, border: 'none', fontSize: 16, fontWeight: 700, background: INK, color: CREAM, cursor: 'pointer' }}>
              Back to discover
            </button>
            <button onClick={() => navigate('profile')} style={{ width: '100%', padding: '13px', borderRadius: 999, border: '1.5px solid rgba(0,0,0,0.12)', fontSize: 15, fontWeight: 600, background: 'transparent', color: '#6f6a63', cursor: 'pointer' }}>
              View my profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen" style={{ background: CREAM, fontFamily: "'Figtree',sans-serif" }}>
      <StatusBar dark={false} />

      {/* Nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px 0', flexShrink: 0 }}>
        <div onClick={goBack} style={{ width: 34, height: 34, borderRadius: 999, background: 'rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <svg width="9" height="15" viewBox="0 0 9 15"><path d="M7 1L2 7.5 7 14" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: INK }}>Leave a review</div>
      </div>

      <div className="scroll-content" style={{ padding: '22px 22px 140px' }}>

        {/* Who you're reviewing */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px', borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.07)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 999, background: cat.cardGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 22, color: CREAM }}>{listing.whoInitial}</span>
          </div>
          <div>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: INK }}>{listing.who}</div>
            <div style={{ fontSize: 13, color: '#8a8578', marginTop: 2 }}>{listing.name}</div>
          </div>
        </div>

        {/* Star rating */}
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 16 }}>How was the swap?</div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', padding: '8px 0' }}>
            {[1,2,3,4,5].map(s => (
              <div key={s}
                onClick={() => setStars(s)}
                onMouseEnter={() => setHover(s)}
                onMouseLeave={() => setHover(0)}
                style={{ cursor: 'pointer', padding: 4, transition: 'transform .1s', transform: (hover || stars) >= s ? 'scale(1.15)' : 'scale(1)' }}>
                <svg width="38" height="38" viewBox="0 0 24 24">
                  <path d="M12 2l2.9 6.3L22 9.3l-5 5 1.2 7L12 18l-6.2 3.3L7 14.3 2 9.3l7.1-1z"
                    fill={(hover || stars) >= s ? cat.color : 'rgba(0,0,0,0.09)'} stroke="none"/>
                </svg>
              </div>
            ))}
          </div>
          {stars > 0 && (
            <div style={{ textAlign: 'center', fontSize: 14, fontWeight: 600, color: cat.color, marginTop: 8 }}>
              {['', 'Not great', 'It was okay', 'Pretty good', 'Really good', 'Outstanding!'][stars]}
            </div>
          )}
        </div>

        {/* Tag chips */}
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 14 }}>Anything stand out? <span style={{ fontWeight: 400, color: '#a39d94' }}>Optional</span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
            {TAGS.map(t => {
              const on = tags.includes(t);
              return (
                <button key={t} onClick={() => toggleTag(t)} style={{
                  padding: '9px 15px', borderRadius: 999, border: 'none', fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
                  background: on ? cat.color + '1c' : '#fff',
                  color: on ? (listing.cat === 'preserve' ? '#5a5200' : cat.color) : '#6f6a63',
                  boxShadow: `0 0 0 1.5px ${on ? cat.color : 'rgba(0,0,0,0.1)'}`,
                  transition: 'all .12s',
                }}>
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Note */}
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 10 }}>Add a note <span style={{ fontWeight: 400, color: '#a39d94' }}>Optional</span></div>
          <textarea
            value={note} onChange={e => setNote(e.target.value)}
            placeholder="What made this swap memorable?"
            rows={3}
            style={{
              width: '100%', padding: '13px 15px', borderRadius: 14, border: '1px solid rgba(0,0,0,0.1)', background: '#fff',
              fontSize: 15, color: INK, resize: 'none', fontFamily: "'Figtree',sans-serif", outline: 'none', lineHeight: 1.5,
              boxSizing: 'border-box',
            }}
          />
        </div>
      </div>

      {/* Submit */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 18px 44px', background: `linear-gradient(to top,${CREAM} 72%,rgba(245,239,234,0))` }}>
        <button onClick={() => canSubmit && setDone(true)} style={{
          width: '100%', padding: '15px', borderRadius: 999, border: 'none', fontSize: 16.5, fontWeight: 700,
          cursor: canSubmit ? 'pointer' : 'default',
          background: canSubmit ? RED : 'rgba(0,0,0,0.1)',
          color: canSubmit ? '#fff' : '#a39d94',
          transition: 'all .15s',
        }}>
          Post review
        </button>
      </div>
    </div>
  );
}
