import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Marquee() {
  const { t } = useLanguage();

  // Kita gandakan array 3x agar animasi infinite scroll terlihat mulus tanpa putus
  const marqueeItems = [...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <div className="marquee-container">
      <div className="marquee-content" aria-hidden="true">
        {marqueeItems.map((item, index) => (
          <React.Fragment key={index}>
            <div className="marquee-item">
              <span className="mq-name">{item.name}</span>
              <span className="mq-sub">{item.sub}</span>
            </div>
            <span className="marquee-dot">•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}