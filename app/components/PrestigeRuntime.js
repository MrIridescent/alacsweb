'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Atmosphere from '../../components/Atmosphere/Atmosphere';

export default function PrestigeRuntime() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [veil, setVeil] = useState(null);
  const timer = useRef(null);
  const previousPath = useRef(pathname);
  const pendingRoute = useRef(false);

  useEffect(() => {
    const changed = pathname !== previousPath.current;
    if (changed) previousPath.current = pathname;
    if (pendingRoute.current && changed) {
      pendingRoute.current = false;
      setVeil({ kind: 'route-release' });
      timer.current = window.setTimeout(() => setVeil(null), 650);
    }
    return () => { if (timer.current) window.clearTimeout(timer.current); };
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    let target = null;
    let pointX = 50;
    let pointY = 50;
    const paint = () => {
      frame = 0;
      if (target) {
        target.style.setProperty('--pointer-x', `${pointX}%`);
        target.style.setProperty('--pointer-y', `${pointY}%`);
      }
    };
    const onMove = (event) => {
      const next = event.target.closest?.('.artwork-tile .tile-image, .page-hero-image');
      if (target && next !== target) {
        target.style.setProperty('--pointer-x', '50%');
        target.style.setProperty('--pointer-y', '50%');
      }
      target = next;
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      pointX = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
      pointY = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100));
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const onLeave = () => {
      if (target) {
        target.style.setProperty('--pointer-x', '50%');
        target.style.setProperty('--pointer-y', '50%');
      }
      target = null;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.('a[href]');
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const url = new URL(anchor.href, window.location.href);
      const current = new URL(window.location.href);
      if (url.origin === current.origin) {
        if (url.pathname === current.pathname && url.search === current.search) return;
        event.preventDefault();
        if (reduce) { router.push(`${url.pathname}${url.search}${url.hash}`); return; }
        if (timer.current) window.clearTimeout(timer.current);
        pendingRoute.current = true;
        setVeil({ kind: 'route-cover' });
        timer.current = window.setTimeout(() => router.push(`${url.pathname}${url.search}${url.hash}`), 280);
        return;
      }
      if (url.origin === 'https://www.artsyluxuria.store') {
        event.preventDefault();
        if (reduce) { window.location.assign(url.href); return; }
        if (timer.current) window.clearTimeout(timer.current);
        setVeil({ kind: 'store', href: url.href });
        timer.current = window.setTimeout(() => window.location.assign(url.href), 720);
      }
    };
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [reduce, router]);

  useEffect(() => {
    if (reduce || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('main h2, main .page-hero-image, main .voice-entry, main .surface-grid article, main .offer-card, main .project-row, main .service-row, main .discipline-catalog-row');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('prestige-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px 40px 0px' });
    targets.forEach((target) => {
      target.classList.add('prestige-reveal');
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [pathname, reduce]);

  return <>
    <Atmosphere />
    <AnimatePresence>{veil && <motion.div key="prestige-veil" className={`prestige-veil ${veil.kind === 'store' ? 'prestige-store-veil' : ''}`} initial={{ y: '100%' }} animate={{ y: veil.kind === 'route-release' ? '-100%' : '0%' }} exit={{ y: '-100%' }} transition={{ duration: reduce ? 0 : veil.kind === 'route-release' ? .55 : .42, ease: [.76, 0, .24, 1] }} aria-hidden="true">{veil.kind === 'store' ? <div><span>ARTSY LUXURIA ATELIER</span><b>THE ART WORLD AWAITS.</b><small>VISITING THE OFFICIAL ART STORE</small></div> : <span className="veil-monogram">AL</span>}</motion.div>}</AnimatePresence>
  </>;
}