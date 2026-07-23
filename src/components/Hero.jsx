import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    tagline: 'YAZ SEZONU HİSSET',
    title: 'Doğallığın Zarafeti Keten Koleksiyonu',
    desc: 'Doğal dokuların, şık kesimlerle buluştuğu premium keten ve ipek ürünlerle bu yaz tarzınızı sadeleştirin.',
    image: '/images/hero_banner_1.png',
    cta: 'Yeni Gelenleri Keşfet'
  },
  {
    tagline: 'ZAMANSIZ KLASİKLER',
    title: 'Şehirli ve Premium Görünümler',
    desc: 'Mevsim geçişlerinin en güçlü parçası trençkotlardan dökümlü ipek bluzlara, stil sahibi bir gardırop sizi bekliyor.',
    image: '/images/trench_coat.png',
    cta: 'Koleksiyonu İncele'
  }
];

export default function Hero({ onShopClick }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-slider">
      {SLIDES.map((slide, idx) => (
        <div key={idx} className={`hero-slide ${idx === activeSlide ? 'active' : ''}`}>
          <img src={slide.image} alt={slide.title} className="hero-image" />
          <div className="container">
            <div className="hero-content">
              <span className="hero-tagline">{slide.tagline}</span>
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-desc">{slide.desc}</p>
              <button className="hero-cta" onClick={onShopClick}>
                {slide.cta} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
