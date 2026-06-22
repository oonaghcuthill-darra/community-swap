import { useState, useRef, useEffect } from 'react';
import { useApp } from '../AppContext';
import StatusBar from '../components/StatusBar';
import MapPlaceholder from '../components/MapPlaceholder';
import { CAT, INK, CREAM, RED } from '../constants';

const INITIAL_MESSAGES = [
  { id: 1, from: 'them', text: "Hey! Saw your proposal — happy to swap the Thai curry for your sourdough.", time: '2:14 PM' },
  { id: 2, from: 'me', text: "Perfect! When works for you? I'm free after 5 most days this week.", time: '2:16 PM' },
  { id: 3, from: 'them', text: "Tomorrow at 5:30 at Elm Street Park? It's the midpoint between us.", time: '2:18 PM' },
];

const QUICK_REPLIES = ['Works for me!', 'Can we do 6pm?', 'See you then!'];

export default function Messaging({ params = {} }) {
  const { goBack, navigate } = useApp();
  const listing = params.listing || { name: 'Thai green curry', who: 'Maya', whoInitial: 'M', cat: 'cooked', meetup: 'Elm Street Park · ~7 min each' };
  const cat = CAT[listing.cat] || CAT.cooked;

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), from: 'me', text: text.trim(), time: 'Now' }]);
    setInput('');
  };

  const bg = '#0f0e0c';
  const surfaceBg = '#1a1916';
  const borderCol = 'rgba(255,255,255,0.07)';
  const mutedText = 'rgba(245,239,234,0.45)';

  return (
    <div className="screen" style={{ background: bg, fontFamily: "'Figtree',sans-serif", display: 'flex', flexDirection: 'column' }}>
      <StatusBar dark />

      {/* Nav */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px 12px', flexShrink: 0,
        background: `rgba(15,14,12,0.85)`, backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${borderCol}`,
      }}>
        <div onClick={goBack} style={{ width: 34, height: 34, borderRadius: 999, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <svg width="9" height="15" viewBox="0 0 9 15"><path d="M7 1L2 7.5 7 14" stroke={CREAM} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 999, background: cat.cardGrad, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontFamily: "'Instrument Serif',serif", fontSize: 16, color: CREAM }}>{listing.whoInitial}</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15.5, fontWeight: 700, color: CREAM }}>{listing.who}</div>
          <div style={{ fontSize: 12, color: mutedText }}>Re: {listing.name}</div>
        </div>
        <div onClick={() => navigate('review', { listing })} style={{ fontSize: 12.5, fontWeight: 700, color: cat.color, cursor: 'pointer', padding: '6px 12px', borderRadius: 999, background: cat.color + '18' }}>
          Review
        </div>
      </div>

      {/* Pinned midpoint card */}
      <div style={{ padding: '12px 16px', flexShrink: 0, borderBottom: `1px solid ${borderCol}` }}>
        <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${borderCol}` }}>
          <MapPlaceholder
            mapBg={cat.mapBg}
            mapRoad={cat.mapRoad}
            mapBlock={cat.mapBlock}
            pin1={RED}
            pin2={cat.color}
            pinBorder={bg}
          />
          <div style={{ background: surfaceBg, padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 28, height: 28, borderRadius: 999, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: 8, height: 8, borderRadius: 999, background: CREAM }} />
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: CREAM }}>Suggested meetup</div>
              <div style={{ fontSize: 12, color: mutedText }}>{listing.meetup || 'Elm Street Park · ~7 min each'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map(msg => (
            <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth: '78%', padding: '10px 14px', borderRadius: msg.from === 'me' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: msg.from === 'me' ? cat.color : surfaceBg,
                color: msg.from === 'me' ? (listing.cat === 'preserve' ? INK : CREAM) : CREAM,
                fontSize: 14.5, lineHeight: 1.45,
                border: msg.from === 'them' ? `1px solid ${borderCol}` : 'none',
              }}>
                {msg.text}
              </div>
              <div style={{ fontSize: 11, color: mutedText, marginTop: 3, paddingLeft: msg.from === 'them' ? 4 : 0, paddingRight: msg.from === 'me' ? 4 : 0 }}>
                {msg.time}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Quick replies */}
      <div style={{ padding: '10px 16px 6px', display: 'flex', gap: 8, overflowX: 'auto', flexShrink: 0 }}>
        {QUICK_REPLIES.map(r => (
          <button key={r} onClick={() => send(r)} style={{
            padding: '7px 14px', borderRadius: 999, border: `1.5px solid ${borderCol}`, background: 'transparent',
            fontSize: 13, fontWeight: 600, color: CREAM, cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
            {r}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div style={{ padding: '8px 16px 36px', display: 'flex', gap: 10, alignItems: 'flex-end', flexShrink: 0, borderTop: `1px solid ${borderCol}`, background: bg }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center',
          background: surfaceBg, border: `1px solid ${borderCol}`, borderRadius: 22, padding: '10px 15px', gap: 8,
        }}>
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send(input)}
            placeholder="Message…"
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 15, color: CREAM, caretColor: cat.color }}
          />
        </div>
        <div onClick={() => send(input)} style={{
          width: 42, height: 42, borderRadius: 999, flexShrink: 0, cursor: 'pointer',
          background: input.trim() ? cat.color : 'rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke={listing.cat === 'preserve' && input.trim() ? INK : CREAM} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
