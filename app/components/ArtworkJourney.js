'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const panels = [
  { image: '/art/chroma-art.webp', alt: 'A study in geometric color and form', label: '01 / DIGITAL IMAGE', title: 'Begin with an image.', copy: 'An idea takes form: a color, a gesture, a point of view.' },
  { image: '/art/hero-art.webp', alt: 'Abstract painting in indigo, rust and ochre', label: '02 / MATERIAL & SURFACE', title: 'Give it a material life.', copy: 'Pigment, paper and hand-finished detail bring the concept into the physical world.' },
  { image: '/art/interior-gallery.webp', alt: 'Art in an architectural gallery setting', label: '03 / ART IN ARCHITECTURE', title: 'Find its place in the world.', copy: 'The work meets its setting, its audience and the light of a particular place.' },
  { image: '/art/spatial-art.webp', alt: 'A spatial artwork with broad ochre forms', label: '04 / AN OPEN CONVERSATION', title: 'Let the work keep speaking.', copy: 'A collection, a commission, a shared space. The encounter is only the beginning.' }
];

export default function ArtworkJourney() {
  const host = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = host.current;
    const strip = track.current;
    const view = viewport.current;
    if (!element || !strip || !view) return;
    const mobile = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;
    let frame = 0;
    let currentPanel = -1;
    const update = () => {
      frame = 0;
      if (mobile) {
        const panelWidth = view.clientWidth;
        const index = Math.max(0, Math.min(panels.length - 1, Math.round(view.scrollLeft / panelWidth)));
        if (index !== currentPanel) { currentPanel = index; setActive(index); }
        return;
      }
      const distance = element.offsetHeight - window.innerHeight;
      const progress = reduceMotion || distance <= 0 ? 0 : Math.max(0, Math.min(1, -element.getBoundingClientRect().top / distance));
      const position = progress * (panels.length - 1);
      const index = Math.min(panels.length - 1, Math.floor(position));
      strip.style.transform = `translate3d(-${progress * ((panels.length - 1) / panels.length) * 100}%, 0, 0)`;
      if (index !== currentPanel) { currentPanel = index; setActive(index); }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    if (!reduceMotion && !mobile) window.addEventListener('scroll', schedule, { passive: true });
    if (mobile) view.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      view.removeEventListener('scroll', schedule);
    };
  }, [reduceMotion]);
  return <section className={`art-journey ${reduceMotion ? 'art-journey-static' : ''}`} ref={host} aria-label="Artwork journey from digital concept to architecture">
    <div className="art-journey-sticky"><div className="journey-viewport" ref={viewport}><div className="journey-track" ref={track}>{panels.map((panel) => <article className="journey-panel" key={panel.label}><Image src={panel.image} alt={panel.alt} loading="lazy" width={1200} height={800} /><div className="journey-glass"><span className="micro-label">{panel.label}</span><h3>{panel.title}</h3><p>{panel.copy}</p><span className="journey-progress">SCROLL TO CONTINUE <i /></span></div><span className="journey-caption">A WORK IN CONTEXT / ARTSY LUXURIA ATELIER</span></article>)}</div></div><div className="journey-side-note"><span className="micro-label">ART IN MOTION</span><span className="journey-side-index">0{active + 1}<br/><i />0{panels.length}</span><ArrowDownRight size={17}/></div></div>
  </section>;
}