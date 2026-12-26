'use client';

import { useEffect } from 'react';

/*
  Scroll stability pass:
  The previous implementation attached scroll-reveal transforms, scale and
  blur to most sections on the page. While scrolling, every new block moved
  and re-composited, which made the whole page feel like it was shaking.

  Pages now render statically. We only flip the motion-ready class so the
  server-rendered "pmd-motion-prep" placeholder state is released.
*/
export default function SmoothMotion() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove('pmd-motion-prep');
    html.classList.add('pmd-motion-ready');
  }, []);

  return null;
}
