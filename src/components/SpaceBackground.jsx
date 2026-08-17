import React, { useEffect, useRef } from 'react';

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    // Cek user preference untuk animasi
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width, height;
    let stars = [];
    let meteors = [];

    const init = () => {
      // Setup resolusi canvas mendukung layar Retina (High DPI)
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Buat Bintang (jumlah berdasarkan luas layar)
      const numStars = Math.floor((width * height) / 6500);
      stars = [];
      const colors = ['#ffffff', '#60A5FA', '#5EE6E0', '#7AB5E8'];
      
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 0.8 + 0.2, // Ukuran 0.2 - 1.0
          color: colors[Math.floor(Math.random() * colors.length)],
          phase: Math.random() * Math.PI * 2, // Untuk kelap-kelip
          speed: Math.random() * 0.02 + 0.01,
          vx: Math.random() * 0.05 + 0.02 // Kecepatan geser kiri
        });
      }
    };

    const createMeteor = () => {
      meteors.push({
        x: Math.random() * width + width * 0.2, // Mulai dari kanan atas
        y: -50,
        length: Math.random() * 80 + 40,
        vx: - (Math.random() * 4 + 4), // Bergerak ke kiri
        vy: Math.random() * 4 + 4,     // Bergerak ke bawah
        life: 1.0 // Opacity start
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Gambar Bintang
      stars.forEach(star => {
        if (!prefersReducedMotion) {
          star.phase += star.speed;
          star.x -= star.vx;
          if (star.x < 0) star.x = width; // Wrap ke kanan jika tembus kiri
        }
        
        const alpha = prefersReducedMotion ? 0.8 : Math.abs(Math.sin(star.phase)) * 0.8 + 0.2;
        
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      });

      // Gambar Meteor (hanya jika animasi diizinkan)
      if (!prefersReducedMotion) {
        if (Math.random() < 0.005) { // Peluang meteor muncul setiap frame
          createMeteor();
        }

        ctx.globalAlpha = 1.0;
        meteors.forEach((meteor, index) => {
          meteor.x += meteor.vx;
          meteor.y += meteor.vy;
          meteor.life -= 0.015;

          if (meteor.life <= 0) {
            meteors.splice(index, 1);
          } else {
            ctx.beginPath();
            ctx.moveTo(meteor.x, meteor.y);
            ctx.lineTo(meteor.x - meteor.vx * meteor.length * 0.1, meteor.y - meteor.vy * meteor.length * 0.1);
            
            const gradient = ctx.createLinearGradient(
              meteor.x, meteor.y, 
              meteor.x - meteor.vx * meteor.length * 0.1, meteor.y - meteor.vy * meteor.length * 0.1
            );
            gradient.addColorStop(0, `rgba(94, 230, 224, ${meteor.life})`);
            gradient.addColorStop(1, 'rgba(94, 230, 224, 0)');

            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        });
      }

      ctx.globalAlpha = 1.0; // Reset
      animationFrameId = requestAnimationFrame(draw);
    };

    init();
    draw();

    window.addEventListener('resize', init);
    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: -1,
          pointerEvents: 'none'
        }} 
      />
      <div className="space-nebula"></div>
    </>
  );
}