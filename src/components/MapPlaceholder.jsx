export default function MapPlaceholder({ mapBg, mapRoad, mapBlock, pin1, pin2, pinBorder }) {
  return (
    <div style={{ position: 'relative', height: 150, borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(245,239,234,0.1)', background: mapBg }}>
      <div style={{ position: 'absolute', width: 96, height: 64, borderRadius: 9, background: mapBlock, top: 14, left: 18 }} />
      <div style={{ position: 'absolute', width: 74, height: 52, borderRadius: 9, background: mapBlock + 'cc', bottom: 16, right: 24 }} />
      <div style={{ position: 'absolute', width: 58, height: 58, borderRadius: 9, background: mapBlock, bottom: 12, left: 30 }} />
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: '47%', width: 7, background: mapRoad, opacity: 0.95 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '54%', height: 7, background: mapRoad, opacity: 0.95 }} />
      {/* Your pin */}
      <div style={{ position: 'absolute', top: 26, left: 32, width: 18, height: 18, borderRadius: 999, background: pin1, border: `3px solid ${pinBorder}`, boxShadow: '0 2px 5px rgba(0,0,0,0.4)' }} />
      {/* Their pin */}
      <div style={{ position: 'absolute', bottom: 28, right: 42, width: 18, height: 18, borderRadius: 999, background: pin2, border: `3px solid ${pinBorder}`, boxShadow: '0 2px 5px rgba(0,0,0,0.4)' }} />
      {/* Midpoint */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 30, height: 30, borderRadius: 999, background: '#f5efea', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.5)' }}>
        <div style={{ width: 9, height: 9, borderRadius: 999, background: '#1c1b19' }} />
      </div>
    </div>
  );
}
