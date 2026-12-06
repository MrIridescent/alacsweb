'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';

export default function FramedArtifact({ src, alt, label = 'FIG. 01' }) {
  const frame = useRef(null);
  const reduce = useReducedMotion();
  function move(event) {
    if (reduce || !frame.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const bounds = frame.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    frame.current.style.setProperty('--tilt-x', `${x * 5}deg`);
    frame.current.style.setProperty('--tilt-y', `${y * -5}deg`);
    frame.current.style.setProperty('--pointer-x', `${(x + .5) * 100}%`);
    frame.current.style.setProperty('--pointer-y', `${(y + .5) * 100}%`);
  }
  function reset() {
    if (!frame.current) return;
    frame.current.style.setProperty('--tilt-x', '0deg');
    frame.current.style.setProperty('--tilt-y', '0deg');
  }
  return <div className="hero-art-image artifact-scene" ref={frame} onPointerMove={move} onPointerLeave={reset}>
    <div className="artifact-frame"><Image src={src} alt={alt} fetchPriority="high" width={800} height={1000} /><span className="artifact-label">{label}</span></div>
    <span className="artifact-light" aria-hidden="true" />
  </div>;
}