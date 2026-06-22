import { useState, useRef } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import { RED, BLUE, YELLOW, CREAM, INK, CAT } from '../constants';

const TAGS = ['Vegan', 'Kid-friendly', 'Contains nuts', 'Gluten-free', 'Spicy'];

export default function CreateListing() {
  const { navigate, goBack, setListingCover } = useApp();
  const [name, setName] = useState('');
  const [cat, setCat] = useState('cooked');
  const [qty, setQty] = useState(3);
  const [tags, setTags] = useState([]);
  const [radius, setRadius] = useState(5);
  const [posted, setPosted] = useState(false);
  const [coverUrl, setCoverUrl] = useState(null);
  const fileInputRef = useRef(null);

  const canPost = name.trim().length > 0 && !!cat;

  const toggleTag = (t) => setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const onPost = () => {
    if (!canPost) return;
    if (coverUrl) setListingCover(coverUrl);
    setPosted(true);
  };

  const onReset = () => {
    setPosted(false);
    navigate('discover');
  };

  const onFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCoverUrl(ev.target.result);
      setListingCover(ev.target.result);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const catChip = (k) => {
    const on = cat === k;
    const color = CAT[k].color;
    return {
      onClick: () => setCat(k),
      style: {
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: '12px 6px', borderRadius: 14, fontSize: 14, fontWeight: 700, cursor: 'pointer', border: 'none',
        color: on ? INK : '#6f6a63',
        background: on ? color + '22' : '#fff',
        boxShadow: `0 0 0 1.5px ${on ? color : 'rgba(0,0,0,0.08)'}`, transition: 'all .15s',
      },
    };
  };

  const tagChip = (t) => {
    const on = tags.includes(t);
    return {
      padding: '9px 14px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, cursor: 'pointer', border: 'none',
      boxShadow: `0 0 0 1px ${on ? INK : 'rgba(0,0,0,0.12)'}`,
      background: on ? INK : '#fff', color: on ? CREAM : '#6f6a63', transition: 'all .12s', whiteSpace: 'nowrap',
    };
  };

  const postBtnStyle = {
    width: '100%', padding: '15px', borderRadius: 999, border: 'none', fontSize: 16.5, fontWeight: 700,
    cursor: canPost ? 'pointer' : 'default',
    background: canPost ? RED : 'rgba(0,0,0,0.1)', color: canPost ? '#fff' : '#a39d94', transition: 'all .15s',
  };

  const confirmStyle = {
    width: 34, height: 34, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: canPost ? RED : 'rgba(0,0,0,0.06)', cursor: canPost ? 'pointer' : 'default', transition: 'all .15s',
  };

  return (
    <div className="screen" style={{ background: CREAM, fontFamily: "'Figtree',sans-serif" }}>
      <StatusBar dark={false} />

      {/* Header */}
      <div style={{ padding: '58px 16px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div onClick={goBack} style={{ width: 34, height: 34, borderRadius: 999, background: 'linear-gradient(150deg,#fff,#e7e0d6)', boxShadow: '0 1px 3px rgba(0,0,0,0.12)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="9" height="15" viewBox="0 0 9 15"><path d="M7 1L2 7.5 7 14" stroke="rgba(28,27,25,0.55)" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ width: 24, height: 24, borderRadius: 999, background: 'rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="10" height="7" viewBox="0 0 10 7"><path d="M1 1l4 4 4-4" stroke="rgba(28,27,25,0.55)" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: INK }}>New listing</div>
        <div style={confirmStyle} onClick={onPost}>
          <svg width="16" height="16" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" stroke={canPost ? '#fff' : '#a39d94'} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Scrollable form */}
      <div className="scroll-content" style={{ padding: '10px 16px 140px' }}>

        {/* Cover image upload */}
        <input type="file" accept="image/*" ref={fileInputRef} onChange={onFileChange} style={{ display: 'none' }} />
        <div onClick={() => fileInputRef.current?.click()} style={{
          width: '100%', height: 188, borderRadius: 22, cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: coverUrl ? 'transparent' : 'repeating-linear-gradient(45deg,#ece5da,#ece5da 10px,#f3ede4 10px,#f3ede4 20px)',
          position: 'relative',
        }}>
          {coverUrl ? (
            <img src={coverUrl} alt="listing cover" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
              </svg>
              <div style={{ fontSize: 13, color: 'rgba(0,0,0,0.45)', fontWeight: 500, textAlign: 'center', maxWidth: 200, lineHeight: 1.3 }}>Add a prep photo — taken while cooking, builds trust</div>
              <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.3)' }}>or browse files</div>
            </>
          )}
        </div>

        {/* Name input */}
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Listing name"
          style={{ width: '100%', marginTop: 20, padding: '6px 2px', border: 'none', background: 'transparent', fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: INK, outline: 'none', fontFamily: 'inherit' }} />

        {/* Category chips */}
        <div style={{ display: 'flex', gap: 9, marginTop: 14 }}>
          <button {...catChip('cooked')}><div style={{ width: 15, height: 15, borderRadius: 4, background: RED, flexShrink: 0 }}/> Cooked</button>
          <button {...catChip('produce')}><div style={{ width: 15, height: 15, borderRadius: 999, background: BLUE, flexShrink: 0 }}/> Produce</button>
          <button {...catChip('preserve')}><div style={{ width: 13, height: 16, borderRadius: '3px 3px 4px 4px', background: YELLOW, flexShrink: 0 }}/> Preserve</button>
        </div>

        {/* Details card */}
        <div style={{ marginTop: 18, borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.07)', overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
          {/* Quantity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0 }}><path d="M4 7h16M4 12h16M4 17h10" stroke="#8a8578" strokeWidth="1.8" strokeLinecap="round"/></svg>
            <span style={{ flex: 1, fontSize: 15.5, color: INK }}>Quantity</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <div onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <svg width="13" height="13" viewBox="0 0 24 24"><path d="M5 12h14" stroke={INK} strokeWidth="2.4" strokeLinecap="round"/></svg>
              </div>
              <span style={{ minWidth: 74, textAlign: 'center', fontSize: 14.5, color: INK }}>
                <b style={{ fontSize: 16 }}>{qty}</b> <span style={{ color: '#8a8578' }}>{cat ? CAT[cat].unit : 'portions'}</span>
              </span>
              <div onClick={() => setQty(q => Math.min(20, q + 1))} style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke={INK} strokeWidth="2.4" strokeLinecap="round"/></svg>
              </div>
            </div>
          </div>
          <div style={{ height: 1, background: 'rgba(0,0,0,0.07)', marginLeft: 47 }} />
          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px', cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <path d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11z" stroke="#8a8578" strokeWidth="1.8"/>
              <circle cx="12" cy="10" r="2.4" stroke="#8a8578" strokeWidth="1.8"/>
            </svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15.5, color: INK }}>Greenford</div>
              <div style={{ fontSize: 12, color: '#a39d94' }}>Pickup area · adjustable per listing</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}><path d="M1 1l5.5 6L1 13" stroke="#bbb4a8" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ height: 1, background: 'rgba(0,0,0,0.07)', marginLeft: 47 }} />
          {/* Note */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px', cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <rect x="4" y="5" width="16" height="14" rx="2.5" stroke="#8a8578" strokeWidth="1.8"/>
              <path d="M8 10h8M8 14h5" stroke="#8a8578" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <span style={{ flex: 1, fontSize: 15.5, color: '#a39d94' }}>Add a note (optional)</span>
          </div>
        </div>

        {/* Dietary tags */}
        <div style={{ fontSize: 13, fontWeight: 600, color: '#8a8578', margin: '22px 4px 11px' }}>Dietary tags</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
          {TAGS.map(t => <button key={t} style={tagChip(t)} onClick={() => toggleTag(t)}>{t}</button>)}
        </div>

        {/* Visibility */}
        <div style={{ fontSize: 13, fontWeight: 600, color: '#8a8578', margin: '24px 4px 11px' }}>Visibility</div>
        <div style={{ borderRadius: 18, background: '#fff', border: '1px solid rgba(0,0,0,0.07)', overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="8.5" stroke="#8a8578" strokeWidth="1.8"/>
              <path d="M3.5 12h17M12 3.5c2.5 2.4 2.5 14.6 0 17M12 3.5c-2.5 2.4-2.5 14.6 0 17" stroke="#8a8578" strokeWidth="1.5"/>
            </svg>
            <span style={{ flex: 1, fontSize: 15.5, color: INK }}>Neighbours only</span>
            <span style={{ fontSize: 14, color: '#8a8578' }}>Within {radius} km</span>
          </div>
          <div style={{ height: 1, background: 'rgba(0,0,0,0.07)', marginLeft: 47 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '15px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="3" stroke="#8a8578" strokeWidth="1.8"/>
              <circle cx="12" cy="12" r="8.5" stroke="#c4bdb1" strokeWidth="1.5" strokeDasharray="2 3"/>
            </svg>
            <span style={{ flex: 1, fontSize: 15.5, color: INK }}>Radius</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <div onClick={() => setRadius(r => Math.max(1, r - 1))} style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <svg width="13" height="13" viewBox="0 0 24 24"><path d="M5 12h14" stroke={INK} strokeWidth="2.4" strokeLinecap="round"/></svg>
              </div>
              <span style={{ minWidth: 46, textAlign: 'center', fontSize: 15, fontWeight: 600, color: INK }}>{radius} km</span>
              <div onClick={() => setRadius(r => Math.min(20, r + 1))} style={{ width: 30, height: 30, borderRadius: 999, background: 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke={INK} strokeWidth="2.4" strokeLinecap="round"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px 44px', background: `linear-gradient(to top,${CREAM} 70%,rgba(245,239,234,0))`, zIndex: 5 }}>
        <button style={postBtnStyle} onClick={onPost}>{canPost ? 'Post listing' : 'Add a name & category'}</button>
      </div>

      {/* Posted overlay */}
      {posted && (
        <div className="success-overlay fade-in" style={{ background: CREAM }}>
          <div style={{ width: 76, height: 76, borderRadius: 999, background: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 40px rgba(120,151,215,0.4)' }}>
            <svg width="36" height="36" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, marginTop: 22, color: INK, letterSpacing: '-0.02em' }}>Posted to your block</div>
          <div style={{ fontSize: 14.5, color: '#6f6a63', marginTop: 9, lineHeight: 1.5, maxWidth: 260 }}>
            Neighbours within <b style={{ color: INK }}>{radius} km</b> can see <b style={{ color: INK }}>{name}</b> now. We'll ping you when someone proposes a swap.
          </div>
          <div onClick={onReset} style={{ marginTop: 28, padding: '13px 24px', borderRadius: 999, background: '#fff', border: '1px solid rgba(0,0,0,0.1)', fontSize: 15, fontWeight: 700, color: INK, cursor: 'pointer' }}>List something else</div>
        </div>
      )}
    </div>
  );
}
