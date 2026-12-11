import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../../data/portfolioData';

export default function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-banner-slideshow">
      <div className="hero-slideshow">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`slide-img${index === activeIndex ? ' active' : ''}`}
          />
        ))}
      </div>
      <div className="hero-text-home">
        <h1>
          Về bản thân tôi <i className="fas fa-sakura hero-title-icon" />
        </h1>
        <p>Hành trình từ Hello World đến Fullstack Developer</p>
      </div>
    </div>
  );
}
