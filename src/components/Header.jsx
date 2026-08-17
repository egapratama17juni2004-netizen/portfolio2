import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

export default function Header() {
  const { t, lang, toggleLanguage } = useLanguage();
  
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);

  const navItems = [
    { label: t.nav?.home || 'Beranda', href: '#home' },
    { label: t.nav?.about || 'Tentang', href: '#about' },
    { label: t.nav?.projects || 'Proyek', href: '#work' },
    { label: t.nav?.skills || 'Keahlian', href: '#skills' },
    { label: t.nav?.contact || 'Kontak', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'work', 'skills', 'contact'];
      let current = '';
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= (element.offsetTop - 200)) {
          current = `#${section}`;
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach(circle => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, { xPercent: -50, scale: 0, transformOrigin: `50% ${originY}px` });

        const label = pill.querySelector('.pill-label');
        const white = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (white) gsap.set(white, { y: h + 12, opacity: 0 });

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 2, ease: 'power3.easeOut', overwrite: 'auto' }, 0);
        if (label) tl.to(label, { y: -(h + 8), duration: 2, ease: 'power3.easeOut', overwrite: 'auto' }, 0);
        if (white) {
          gsap.set(white, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(white, { y: 0, opacity: 1, duration: 2, ease: 'power3.easeOut', overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();
    window.addEventListener('resize', layout);
    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }
    return () => window.removeEventListener('resize', layout);
  }, [navItems]);

  const handleEnter = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.3, ease: 'power3.easeOut', overwrite: 'auto' });
  };

  const handleLeave = i => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.2, ease: 'power3.easeOut', overwrite: 'auto' });
  };

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        
        {/* LOGO TANPA TITIK */}
        <a href="#home" className="logo">
          Ega Pratama
        </a>

        <nav className="desktop-nav">
          {navItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="nav-link"
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={() => handleLeave(i)}
            >
              <span className="hover-circle" ref={el => { circleRefs.current[i] = el; }} />
              <span className="label-stack">
                <span className="pill-label">{item.label}</span>
                <span className="pill-label-hover">{item.label}</span>
              </span>
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button onClick={toggleLanguage} className="lang-toggle desktop-only">
            <span className={lang === 'id' ? 'active' : ''}>ID</span>
            <span className="separator">/</span>
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
          </button>
          
          <a href="/cv.pdf" target="_blank" rel="noreferrer" className="btn-download desktop-only">
            {t.action?.downloadCV || "Unduh CV"}
          </a>

          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <X size={24} color="var(--fg)" /> : <Menu size={24} color="var(--fg)" />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          {navItems.map((item, i) => (
            <a key={i} href={item.href} className="mobile-nav-link" onClick={toggleMobileMenu}>
              {item.label}
            </a>
          ))}
          
          <div className="mobile-bottom-actions">
            <button onClick={toggleLanguage} className="lang-toggle">
              <span className={lang === 'id' ? 'active' : ''}>ID</span>
              <span className="separator">/</span>
              <span className={lang === 'en' ? 'active' : ''}>EN</span>
            </button>

            <a href="/cv.pdf" target="_blank" rel="noreferrer" className="btn-download mobile-download" onClick={toggleMobileMenu}>
              {t.action?.downloadCV || "Unduh CV"}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}