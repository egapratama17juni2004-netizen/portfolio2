import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Mail } from 'lucide-react'; 
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi'; 
import { FaWhatsapp } from 'react-icons/fa'; 
import ElectricBorder from './ElectricBorder'; 

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="about-section" style={{ paddingTop: '20px', paddingBottom: '120px', overflowX: 'hidden' }}>
      
      <div className="about-container" style={{ alignItems: 'center' }}>
        
        {/* KIRI: TEKS SAPAAN */}
        <div className="about-left reveal anim-left">
          <div className="section-label">
            <span className="section-num">04</span> {t.contact?.label || "Kontak"}
          </div>

          <h2 className="work-title">
            {t.contact?.title || "Mari bangun sesuatu"} <span className="italic-accent">{t.contact?.titleAccent || "bersama."}</span>
          </h2>
          
          <p className="about-desc" style={{ marginTop: '32px', lineHeight: '1.8' }}>
            {t.contact?.desc || "Punya ide proyek Web3, peluang kolaborasi, atau sekadar ingin menyapa? Jangan ragu untuk menghubungi saya. Saya selalu terbuka untuk diskusi mengenai teknologi baru dan masa depan desentralisasi."}
          </p>
        </div>

        {/* KANAN: KARTU KONTAK BENTO DENGAN ELECTRIC BORDER */}
        <div className="about-right reveal anim-up" style={{ "--d": "300ms", display: 'flex', justifyContent: 'center', width: '100%' }}>
          
          <ElectricBorder
            color="#00e5ff" // Cyan Neon Border
            speed={0.5}
            chaos={0.15}
            style={{ borderRadius: 24, width: '100%', maxWidth: '500px' }}
          >
            <div className="bento-contact-wrapper">
              
              {/* Header Connect With Me */}
              <div className="bento-header">
                <div className="bento-dash"></div>
                <div className="bento-title">
                  {t.contact?.bentoTitle || "Connect With Me"}
                </div>
              </div>

              {/* Grid Cards */}
              <div className="bento-grid">
                
                {/* 1. EMAIL (FULL WIDTH DI ATAS) */}
                <a href="mailto:egaaprtma@gmail.com" className="bento-card full-width">
                  <div className="bento-icon" style={{ backgroundColor: 'rgba(234, 67, 53, 0.15)', color: '#EA4335' }}>
                    <Mail size={24} />
                  </div>
                  <div className="bento-text">
                    <span className="bento-text-title">Email</span>
                    <span className="bento-text-sub">egapratama@gmail.com</span>
                  </div>
                </a>

                {/* 2. LINKEDIN */}
                <a href="https://www.linkedin.com/in/ega-pratama-69394a314/" target="_blank" rel="noreferrer" className="bento-card">
                  <div className="bento-icon" style={{ backgroundColor: 'rgba(10, 102, 194, 0.15)', color: '#0A66C2' }}>
                    <FiLinkedin size={24} />
                  </div>
                  <div className="bento-text">
                    <span className="bento-text-title">LinkedIn</span>
                    <span className="bento-text-sub">@egapratama</span>
                  </div>
                </a>

                {/* 3. INSTAGRAM */}
                <a href="https://instagram.com/egypt.v7" target="_blank" rel="noreferrer" className="bento-card">
                  <div className="bento-icon" style={{ backgroundColor: 'rgba(225, 48, 108, 0.15)', color: '#E1306C' }}>
                    <FiInstagram size={24} />
                  </div>
                  <div className="bento-text">
                    <span className="bento-text-title">Instagram</span>
                    <span className="bento-text-sub">@egypt.v7</span>
                  </div>
                </a>

                {/* 4. WHATSAPP */}
                <a href="https://wa.me/6285841335862" target="_blank" rel="noreferrer" className="bento-card">
                  <div className="bento-icon" style={{ backgroundColor: 'rgba(37, 211, 102, 0.15)', color: '#25D366' }}>
                    <FaWhatsapp size={24} />
                  </div>
                  <div className="bento-text">
                    <span className="bento-text-title">WhatsApp</span>
                    <span className="bento-text-sub">+62 858-4133-5862</span>
                  </div>
                </a>

                {/* 5. GITHUB */}
                <a href="https://github.com/egapratama17juni2004-netizen" target="_blank" rel="noreferrer" className="bento-card">
                  <div className="bento-icon" style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#FFFFFF' }}>
                    <FiGithub size={24} />
                  </div>
                  <div className="bento-text">
                    <span className="bento-text-title">GitHub</span>
                    <span className="bento-text-sub">@egapratama17j</span>
                  </div>
                </a>

              </div>

            </div>
          </ElectricBorder>

        </div>

      </div>
    </section>
  );
}