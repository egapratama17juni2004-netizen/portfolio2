import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom'; // 👈 KUNCI PERBAIKAN: Import React Portal
import MagneticButton from './MagneticButton';
import { useLanguage } from '../contexts/LanguageContext';

export default function Projects() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);
  
  // STATE BARU: Untuk melacak apakah pengguna ingin melihat semua kartu atau hanya 4
  const [showAll, setShowAll] = useState(false);

  // Kunci scroll body saat modal terbuka
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  // Fungsi saat mengganti tab (Otomatis menyembunyikan kembali sisa kartu)
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setShowAll(false); // Reset kembali ke 4 kartu
  };

  // Mengambil data secara dinamis dari context
  const fullData = activeTab === 'projects' ? t.work.projectsData : t.work.certificatesData;
  
  // LOGIKA PEMOTONGAN: Jika showAll true, tampilkan semua. Jika false, ambil 4 saja.
  const displayedData = showAll ? fullData : fullData.slice(0, 4);

  return (
    <section id="work" className="section">
      <div className="reveal reveal-anim in">
        
        {/* Header Section */}
        <div className="work-head">
          <div>
            <div className="section-label anim-left" style={{ "--d": "60ms" }}>
              <span className="section-num">02</span> {t.work.label}
            </div>
            <h2 className="work-title anim-left" style={{ "--d": "220ms" }}>
              {t.work.title} <span className="italic-accent">{t.work.titleAccent}</span>
            </h2>
          </div>

          {/* Tab Toggle Proyek vs Sertifikat */}
          <div className="work-tabs anim-left" style={{ "--d": "300ms" }}>
            <button 
              className={`work-tab ${activeTab === 'projects' ? 'active' : ''}`} 
              onClick={() => handleTabChange('projects')}
            >
              {t.work.tabProjects}
            </button>
            <button 
              className={`work-tab ${activeTab === 'certificates' ? 'active' : ''}`} 
              onClick={() => handleTabChange('certificates')}
            >
              {t.work.tabCertificates}
            </button>
          </div>
        </div>

        {/* Grid Kartu */}
        <div className="work-grid">
          {displayedData.map((p, i) => (
            <div
              key={p.id}
              role="button"
              onClick={() => setSelectedProject(p)}
              className={"work-card anim-up " + p.size}
              style={{ "--d": 320 + i * 150 + "ms", cursor: "pointer" }}
            >
              <div className="work-art">
                <img className="work-art-cover-bg" src={p.cover} alt={p.name} />
                <img className="work-art-cover" src={p.cover} alt={p.name} />
              </div>
              <div className="work-tag-top">{p.tag}</div>
              <div className="work-year-chip">{p.yr}</div>
              
              <div className="work-meta">
                <div className="work-meta-main">
                  <div className="work-name">{p.name}</div>
                  <div className="work-cat">{p.cat}</div>
                  <div className="work-reveal">
                    <p className="work-desc">{p.desc}</p>
                    <div className="work-chips">
                      {p.tags.map((tag, idx) => (
                        <span key={idx} className="work-chip">{tag}</span>
                      ))}
                    </div>
                    <span className="work-open-hint">{t.work.hintClick}</span>
                  </div>
                </div>
                <div className="work-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* TOMBOL "SHOW MORE / SHOW LESS" TAMPIL JIKA DATA LEBIH DARI 4 */}
        {fullData.length > 4 && (
          <div 
            className="anim-up" 
            style={{ 
              "--d": "1000ms", 
              display: 'flex', 
              justifyContent: 'center',
              width: '100%',
              marginTop: '56px' 
            }}
          >
            <MagneticButton strength={0.2}>
              <button 
                onClick={() => setShowAll(!showAll)} 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'color-mix(in oklch, var(--accent) 8%, transparent)',
                  border: '1px solid color-mix(in oklch, var(--accent) 30%, transparent)',
                  padding: '14px 32px',
                  borderRadius: '999px',
                  fontFamily: 'var(--display)',
                  fontSize: '15px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.2, 0.7, 0.2, 1)',
                  boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent) 40%, transparent)',
                  backdropFilter: 'blur(10px)'
                }}
                onMouseOver={(e) => { 
                  e.currentTarget.style.borderColor = 'var(--accent)'; 
                  e.currentTarget.style.background = 'color-mix(in oklch, var(--accent) 15%, transparent)';
                  e.currentTarget.style.boxShadow = '0 12px 32px -8px color-mix(in oklch, var(--accent) 60%, transparent)';
                }}
                onMouseOut={(e) => { 
                  e.currentTarget.style.borderColor = 'color-mix(in oklch, var(--accent) 30%, transparent)'; 
                  e.currentTarget.style.background = 'color-mix(in oklch, var(--accent) 8%, transparent)';
                  e.currentTarget.style.boxShadow = '0 8px 24px -8px color-mix(in oklch, var(--accent) 40%, transparent)';
                }}
              >
                <span style={{
                  background: 'var(--grad)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  letterSpacing: '0.02em'
                }}>
                  {showAll ? t.work.btnShowLess : t.work.btnShowMore}
                </span>
              </button>
            </MagneticButton>
          </div>
        )}

        {/* GitHub Banner */}
        <div style={{ maxWidth: '980px', margin: '60px auto 0' }}>
          <a className="work-banner anim-up" style={{ "--d": "1120ms" }} href="https://github.com/akun-github-anda" target="_blank" rel="noopener noreferrer">
            <span className="work-banner-text">
              <span className="work-banner-label">{t.work.githubBanner}</span>
              <span className="work-banner-big">{t.work.githubExplore} <strong>GitHub</strong></span>
            </span>
            <span className="work-banner-arrow" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </a>
        </div>

      </div>

      {/* =========================================================
          MODAL POPUP SECTION MENGGUNAKAN REACT PORTAL
          ========================================================= */}
      {/* createPortal membungkus seluruh modal agar lolos dari CSS Stacking Trap */}
      {createPortal(
        <div 
          className={`modal-backdrop ${selectedProject ? 'open' : ''}`}
          onClick={() => setSelectedProject(null)}
        >
          {selectedProject && (
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-art">
                <img className="modal-art-cover-bg" src={selectedProject.cover} alt={selectedProject.name} />
                <img className="modal-art-cover" src={selectedProject.cover} alt={selectedProject.name} />
              </div>
              
              <button className="modal-close" onClick={() => setSelectedProject(null)}>✕</button>

              <div className="modal-body">
                <div>
                  <div className="modal-cat">{selectedProject.cat} · {selectedProject.yr}</div>
                  <h3 className="modal-title">{selectedProject.name}</h3>
                </div>
                
                <div className="modal-actions">
                  <MagneticButton strength={0.2}>
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="btn-modal ghost">
                      {t.work.modalVisit}
                    </a>
                  </MagneticButton>
                  
                  <MagneticButton strength={0.2}>
                    <a href="#contact" onClick={() => setSelectedProject(null)} className="btn-modal primary">
                      {t.work.modalCTA}
                    </a>
                  </MagneticButton>
                </div>

                <p className="modal-desc">{selectedProject.desc}</p>
                
                <div className="modal-tags">
                  {selectedProject.tags.map((tag, idx) => (
                    <span key={idx} className="modal-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>,
        document.body
      )}

    </section>
  );
}