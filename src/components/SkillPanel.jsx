import React, { useState, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Box, FileCode2, Globe, ShieldCheck, Code2, Braces, Server, Layout } from 'lucide-react';

// FUNGSI PENERJEMAH IKON
const IconRenderer = ({ iconName }) => {
  const props = { size: 18, strokeWidth: 1.5, color: "var(--accent)" }; 
  
  switch (iconName) {
    case 'box': return <Box {...props} />;
    case 'file-code': return <FileCode2 {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'shield': return <ShieldCheck {...props} />;
    case 'code': return <Code2 {...props} />;
    case 'braces': return <Braces {...props} />;
    case 'server': return <Server {...props} />;
    case 'layout': return <Layout {...props} />;
    // Jika masih menggunakan emoji di data lama, kita kembalikan teksnya langsung agar tidak error
    default: return typeof iconName === 'string' && iconName.length > 2 ? <Box {...props} /> : iconName;
  }
};

export default function SkillPanel() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [burstCoords, setBurstCoords] = useState(null);

  // Sintesis Suara Web Audio API
  const playSound = useCallback((type) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      if (type === 'hover') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1180, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.02, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.34);
      } else if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1500, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.26);
      }
    } catch (e) {
      console.log("Audio play failed, user interaction needed first");
    }
  }, []);

  const handleHover = (idx) => {
    if (active !== idx) {
      setActive(idx);
      playSound('hover');
    }
  };

  const handleClick = (e, idx) => {
    setActive(idx);
    playSound('click');
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBurstCoords({ x, y, id: Date.now() });
    
    setTimeout(() => setBurstCoords(null), 600);
  };

  return (
    <div className="skill-panel">
      {/* Header Panel */}
      <div className="sp-header">
        <div className="sp-title">
          <span className="brand-dot" style={{ color: 'var(--accent)' }}>•</span> {t.skillsPanel.title}
        </div>
        <div className="sp-badge">{t.skillsPanel.hover}</div>
      </div>

      {/* Daftar Skill (Orbs) */}
      <div className="sp-orbs">
        {t.skillsPanel.items.map((item, idx) => (
          <button
            key={idx}
            className={`skill-orb ${active === idx ? 'active' : ''}`}
            onMouseEnter={() => handleHover(idx)}
            onClick={(e) => handleClick(e, idx)}
            style={{
              background: 'transparent',
              border: 'none',
              textAlign: 'left',
              width: '100%',
              padding: 0,
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}
          >
            {/* 👇 MENGGUNAKAN IKON LUCIDE REACT 👇 */}
            <div className="orb-icon">
              <IconRenderer iconName={item.icon} />
            </div>
            
            <div className="orb-info">
              <div className="orb-name">{item.name}</div>
              <div className="orb-progress-bg">
                <div 
                  className="orb-progress-fill" 
                  style={{ width: active === idx ? `${item.percent}%` : '0%' }}
                ></div>
              </div>
            </div>
            <div className="orb-percent">{item.percent}%</div>

            {/* Particle Burst Effect */}
            {burstCoords && active === idx && (
              <div className="burst-container" style={{ left: burstCoords.x, top: burstCoords.y }} key={burstCoords.id}>
                {[...Array(14)].map((_, i) => (
                  <div key={i} className="burst-particle" style={{ '--i': i }}></div>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Waveform Footer */}
      <div className="sp-footer">
        <div className="sp-activity-label">{t.skillsPanel.activity}</div>
        <div className="sp-waveform">
          {[...Array(22)].map((_, i) => {
            const seed = (i + 1) * (active + 1);
            const height = 15 + Math.abs(Math.sin(seed)) * 85; 
            return (
              <div
                key={i}
                className="wave-bar"
                style={{
                  height: `${height}%`,
                  animationDelay: `${i * 0.05}s`
                }}
              ></div>
            );
          })}
        </div>
      </div>
    </div>
  );
}