import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  
  // Mengambil tahun otomatis (sekarang tahun 2026)
  const currentYear = new Date().getFullYear();

  // Fungsi untuk kembali ke paling atas
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        {/* KIRI: Informasi Copyright */}
        <div className="footer-info">
          <div className="footer-text">
            © <span className="footer-year">{currentYear}</span>. {t.footer?.copyright || "Didesain dan dibangun oleh Ega Pratama."}
          </div>
          <div className="footer-text" style={{ fontSize: '13px', opacity: 0.7 }}>
            {t.footer?.rights || "Seluruh hak cipta dilindungi."}
          </div>
        </div>

        {/* KANAN: Tombol Back to Top */}
        <button onClick={scrollToTop} className="back-to-top" aria-label="Kembali ke atas">
          <span>{t.footer?.backToTop || "Kembali ke Atas"}</span>
          <div className="btt-icon">
            <ArrowUp size={16} />
          </div>
        </button>

      </div>
    </footer>
  );
}