import React, { useState, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Box, FileCode2, Globe, ShieldCheck, Code2, Braces, Server, Layout } from 'lucide-react';

// IMPORT KOMPONEN LOGO LOOP & ICON BRAND
import LogoLoop from './LogoLoop';
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiSolidity, SiEthereum, SiNodedotjs, SiFigma 
} from 'react-icons/si';

const techLogos = [
  { node: <SiSolidity />, title: "Solidity" },
  { node: <SiEthereum />, title: "Ethereum" },
  { node: <SiReact />, title: "React" },
  { node: <SiNextdotjs />, title: "Next.js" },
  { node: <SiTypescript />, title: "TypeScript" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiNodedotjs />, title: "Node.js" },
  { node: <SiFigma />, title: "Figma" },
];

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
    default: return <Box {...props} />;
  }
};

export default function Skills() {
  const { t } = useLanguage();
  const [activeSkill, setActiveSkill] = useState(0);
  const [burstCoords, setBurstCoords] = useState(null);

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
    if (activeSkill !== idx) {
      setActiveSkill(idx);
      playSound('hover');
    }
  };

  const handleClick = (e, idx) => {
    setActiveSkill(idx);
    playSound('click');
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBurstCoords({ x, y, id: Date.now() });
    setTimeout(() => setBurstCoords(null), 600);
  };

  return (
    // 👇 Tambahkan flexDirection: 'column' untuk memaksa elemen baru turun ke bawah
    <section id="skills" className="about-section" style={{ display: 'flex', flexDirection: 'column', paddingBottom: '80px' }}>
      
      <div className="about-container">
        {/* KIRI: Judul & Deskripsi */}
        <div className="about-left reveal anim-left">
          <div className="section-label">
            <span className="section-num">03</span> {t.skillsData.label}
          </div>
          <h2 className="work-title">
            {t.skillsData.title} <span className="italic-accent">{t.skillsData.titleAccent}</span>
          </h2>
          <p className="about-desc" style={{ marginTop: '32px' }}>
            {t.skillsData.desc}
          </p>
        </div>

        {/* KANAN: Panel Interaktif Web3 HUD */}
        <div className="about-right reveal anim-up" style={{ "--d": "300ms", display: 'flex', justifyContent: 'center' }}>
          <div className="skill-panel">
            <div className="sp-header">
              <div className="sp-title">{t.skillsPanel.title}</div>
              <div className="sp-badge">{t.skillsPanel.hover}</div>
            </div>

            <div 
              className="sp-orbs scroll-panel" 
              style={{ 
                maxHeight: '260px',  
                overflowY: 'auto',   
                paddingRight: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'          
              }}
            >
              {t.skillsData.items?.map((item, idx) => (
                <button 
                  key={idx} 
                  className={`skill-orb ${activeSkill === idx ? 'active' : ''}`}
                  onMouseEnter={() => handleHover(idx)}
                  onClick={(e) => handleClick(e, idx)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    width: '100%',
                    padding: 0,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    flexShrink: 0
                  }}
                >
                  <div className="orb-icon">
                    <IconRenderer iconName={item.icon} />
                  </div>
                  <div className="orb-info">
                    <div className="orb-name">{item.name}</div>
                    <div className="orb-progress-bg">
                      <div className="orb-progress-fill" style={{ width: activeSkill === idx ? `${item.percent}%` : '0%' }}></div>
                    </div>
                  </div>
                  <div className="orb-percent">{item.percent}%</div>

                  {burstCoords && activeSkill === idx && (
                    <div className="burst-container" style={{ left: burstCoords.x, top: burstCoords.y }} key={burstCoords.id}>
                      {[...Array(14)].map((_, i) => (
                        <div key={i} className="burst-particle" style={{ '--i': i }}></div>
                      ))}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="sp-footer">
              <div className="sp-activity-label">{t.skillsPanel.activity}</div>
              <div className="sp-waveform">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.15}s`, height: activeSkill === i ? '100%' : `${30 + Math.random() * 50}%` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 👇 KOMPONEN LOGO LOOP (Berada tepat di bawah dan bersih dari teks) 👇 */}
      <div className="reveal anim-up" style={{ marginTop: '50px', width: '100%' }}>
        
        {/* 👇 BUNGKUSAN DALAM (Khusus Menarik Layar Kiri & Kanan Penuh) 👇 */}
        <div 
          style={{ 
            width: '100vw', 
            position: 'relative',
            left: '50%',
            transform: 'translateX(-50%)',
            overflow: 'hidden',
            display: 'block'
          }}
        >
          <LogoLoop
            logos={techLogos}
            speed={60}
            direction="left"
            logoHeight={40}
            gap={80}
            fadeOut={false}
            scaleOnHover={true}
          />
        </div>

      </div>
    </section>
  );
}