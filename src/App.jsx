import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SpaceBackground from './components/SpaceBackground';
import Preloader from './components/Preloader'; // 👈 Import Preloader
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  // 👈 State untuk menahan website
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    // Jangan jalankan efek kemunculan saat sedang loading
    if (isLoading) return; 

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px', 
      threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); 
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isLoading]); // 👈 Dijalankan ulang HANYA setelah loading selesai

  return (
    <LanguageProvider>
      {/* 👈 Tampilkan Preloader jika masih loading */}
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      
      <SpaceBackground />
      
      {/* 👈 PENTING: Website disembunyikan sampai loading selesai, lalu muncul perlahan (fade-in) */}
      <div 
        className="app-ready" 
        style={{ 
          opacity: isLoading ? 0 : 1, 
          transition: 'opacity 0.8s ease',
          pointerEvents: isLoading ? 'none' : 'auto' 
        }}
      >
        <Header />
        <main>
          <Hero />
          
          <div className="reveal">
            <Marquee />
          </div>
          
          <div className="reveal">
            <About />
          </div>
          
          <div className="reveal">
            <Projects />
          </div>
          
          <div className="reveal">
            <Skills />
          </div>
          
          <div className="reveal">
            <Contact />
          </div>
          
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;