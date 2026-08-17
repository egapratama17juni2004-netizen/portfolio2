import React, { useRef, useState } from 'react';

export default function MagneticButton({ children, className = '', strength = 0.25 }) {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const node = buttonRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    // Hitung jarak kursor dari titik tengah tombol
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    // Reset ke posisi awal jika kursor pergi
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: position.x === 0 && position.y === 0 ? 'transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1)' : 'none',
        display: 'inline-block',
        cursor: 'pointer'
      }}
    >
      {children}
    </div>
  );
}