import React, { useEffect, useState } from 'react';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Total durasi preloader: 2.5 detik
    const duration = 2500; 
    const intervalTime = 20;
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = (currentStep / totalSteps) * 100;
      
      // Efek matematika Ease-Out agar jalan awalnya cepat, di ujung lambat
      const easeOutProgress = 100 - (100 * Math.pow(1 - currentProgress / 100, 3));
      setProgress(Math.min(easeOutProgress, 100));

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        setIsFadingOut(true);
        // Tunggu transisi fade-out selesai sebelum menghapus dari DOM
        setTimeout(() => onComplete(), 600); 
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  const currentProgress = Math.round(progress);
  
  // Teks loading dinamis
  let loadingText = "Menginisialisasi";
  if (currentProgress > 30 && currentProgress <= 65) loadingText = "Mengoptimalkan Antarmuka";
  else if (currentProgress > 65 && currentProgress < 100) loadingText = "Menyiapkan Konten";
  else if (currentProgress === 100) loadingText = "Hampir Siap";

  const isReady = currentProgress === 100;

  return (
    <div className={`preloader-overlay ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="preloader-bg-grid"></div>
      <div className="preloader-glow-blob"></div>

      <div className="preloader-content">
        
        {/* LOGO & CINCIN ORBIT */}
        <div className="preloader-logo-container">
          <div className="glow"></div>
          <div className="ring ring-1"></div>
          <div className="ring ring-2"></div>
          <div className="ring ring-3"></div>
          <div className="ring ring-4"></div>
          
          {/* Logo Tengah (Bisa diganti tag <img src="logo.png" /> jika punya gambar) */}
          {/* Logo Tengah (Sekarang Gambar) */}
          <img 
            src="/logo.png" 
            alt="Logo Ega Pratama" 
            className="preloader-logo-img" 
          />
        </div>

        {/* NAMA & ROLE */}
        <div className="preloader-text-group">
          <h1 className="preloader-name">Ega Pratama.</h1>
          <p className="preloader-role">SELECTED WORKS</p>
        </div>

        {/* PROGRESS BAR */}
        <div className="preloader-progress-wrapper">
          <div className="preloader-track">
            <div className="preloader-bar" style={{ width: `${progress}%` }}></div>
          </div>
          
          <div className="preloader-status">
            <span className={isReady ? 'text-accent' : ''}>
              {loadingText} {!isReady && <span className="blink">...</span>}
            </span>
            <span className="text-accent">{currentProgress}%</span>
          </div>
        </div>
        
      </div>
    </div>
  );
}