import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import MagneticButton from './MagneticButton';
import Lanyard from './Lanyard';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Kiri: Konten Teks */}
        <div className="about-left">
          <div className="section-label">
            01 <span className="line"></span> {t.about.label}
          </div>
          
          <h2 className="about-title">
            <span className="muted-text">{t.about.hello}</span><br />
            <span className="gradient-text">Ega Pratama.</span>
          </h2>
          
          <p 
            className="about-desc" 
            dangerouslySetInnerHTML={{ __html: t.about.description }} 
          />

          <div className="about-cta">
            <MagneticButton strength={0.15}>
              <a href="#contact" className="btn-primary">
                {t.about.btnContact}
              </a>
            </MagneticButton>
            
            <MagneticButton strength={0.15}>
              <a href="#work" className="btn-ghost">
                {t.about.btnProjects}
              </a>
            </MagneticButton>
          </div>

          <div className="about-stats">
            {t.about.stats.map((stat, idx) => (
              <div className="stat-item" key={idx}>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Kanan: Kartu Lanyard 3D */}
        <div className="about-right">
          <div className="lanyard-container">
            <Lanyard
              position={[0, 0, 13]}
              gravity={[0, -40, 0]}
              transparent={true}
            
              frontImage="/assets/id-card.jpg" 
              backImage="/assets/id-card.jpg"  
              imageFit="cover"
              lanyardWidth={1}
            />
          </div>
        </div>

      </div>
    </section>
  );
}