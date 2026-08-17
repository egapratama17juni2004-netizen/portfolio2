import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import SkillPanel from './SkillPanel';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const { t } = useLanguage();
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isHolding, setIsHolding] = useState(false);

  useEffect(() => {
    const currentPhrase = t.hero.phrases[phraseIndex];
    let typingSpeed = isDeleting ? 32 : 65;

    if (isHolding) return;

    const timeout = setTimeout(() => {
      if (!isDeleting && text === currentPhrase) {
        setIsHolding(true);
        setTimeout(() => {
          setIsHolding(false);
          setIsDeleting(true);
        }, 2000); 
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % t.hero.phrases.length);
        typingSpeed = 350; 
      } else {
        setText((prev) => 
          isDeleting 
            ? currentPhrase.substring(0, prev.length - 1) 
            : currentPhrase.substring(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, isHolding, t.hero.phrases]);

  useEffect(() => {
    setText('');
    setPhraseIndex(0);
    setIsDeleting(false);
  }, [t]);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        {/* Kiri: Teks */}
        <div className="hero-left">
          <div className="status-badge">
            <span className="pulse-dot"></span>
            {t.hero.status}
          </div>

          <h1 className="hero-title">
            <span className="typewriter">
              {text}
              <span className="cursor">|</span>
            </span>
          </h1>

          <p className="hero-subtitle">
            {t.hero.subtitle.split('Ega Pratama').map((part, i, arr) => 
              i === arr.length - 1 ? part : <span key={i}>{part}<strong style={{color: 'var(--fg)'}}>Ega Pratama</strong></span>
            )}
          </p>

          <div className="hero-cta">
            {/* Dibungkus dengan MagneticButton & Class btn-primary (Diperbaiki ke #work) */}
            <MagneticButton strength={0.2}>
              <a href="#work" className="btn-primary" style={{ padding: '14px 32px' }}>
                {t.hero.btnWork}
              </a>
            </MagneticButton>
            
            {/* Class btn-ghost */}
            <MagneticButton strength={0.2}>
              <a href="#contact" className="btn-ghost">
                {t.hero.btnTalk}
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Kanan: SkillPanel */}
        <div className="hero-right">
          <SkillPanel />
        </div>
      </div>
    </section>
  );
}