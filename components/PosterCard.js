'use client';

import { useEffect, useRef, useState } from 'react';

export default function PosterCard({ card, image }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <a
      ref={ref}
      className={`offerCard offerCardPoster${visible ? ' isVisible' : ''}`}
      href={card.href}
      aria-label={card.title}
    >
      <img
        className="offerPosterImg"
        src={image || card.image}
        alt={card.title}
        loading="lazy"
        decoding="async"
      />
    </a>
  );
}
