'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

export default function PosterCard({ card, images = [] }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActiveImage((index) => (index + 1) % images.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [images.length]);

  const list = images.length ? images : [card.image];

  return (
    <a
      ref={ref}
      className={`offerCard offerCardPoster${visible ? ' isVisible' : ''}`}
      href={card.href}
      aria-label={card.title}
    >
      <div className="offerPosterMedia">
        {list.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={index === 0 ? card.title : ''}
            loading="lazy"
            decoding="async"
            className={index === activeImage % list.length ? 'isActive' : ''}
          />
        ))}
      </div>
      <div className="offerPosterOverlay">
        <span className="offerPosterNumber">0{card.number}</span>
        <h3>{card.title}</h3>
        <p>{card.body}</p>
        <span className="offerPosterLink">
          Explore
          <Icon name="arrow" size={16} />
        </span>
      </div>
    </a>
  );
}
