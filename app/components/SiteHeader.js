'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Art', '/art'], ['Artists', '/artists'], ['Collecting', '/collecting'],
  ['Projects', '/projects'], ['Spaces', '/spaces'], ['Journeys', '/audiences'], ['About', '/about']
];
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuButton = useRef(null);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);
  return <header className="site-header"><Link href="/" className="brand" aria-label="Artsy Luxuria Atelier home"><span className="brand-name">ARTSY LUXURIA</span><span className="brand-tag">ATELIER · VISUAL ARTS</span></Link>
    <button ref={menuButton} className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X /> : <Menu />}<span>{open ? 'Close' : 'Menu'}</span></button>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<a className="nav-store" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">VISIT OUR STORE <ArrowUpRight size={14} /></a><Link className="nav-contact" href="/contact">Start a conversation <ArrowUpRight size={14} /></Link></nav>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .2 }} aria-label="Mobile navigation">{links.map(([label, href], i) => <motion.div key={href} initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : .2, delay: reduceMotion ? 0 : i * .035 }}><Link onClick={() => setOpen(false)} href={href}>{label}<ArrowUpRight size={17} /></Link></motion.div>)}<Link className="mobile-contact" onClick={() => setOpen(false)} href="/contact">Start a conversation <ArrowUpRight size={15} /></Link><a className="mobile-store" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">VISIT OUR STORE — artsyluxuria.store <ArrowUpRight size={15} /></a></motion.nav>}</AnimatePresence>
  </header>;
}

