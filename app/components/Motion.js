'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
export function Reveal({ children, className = '', delay = 0, ...props }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduce ? 0 : .7, delay, ease: [.22, 1, .36, 1] }} {...props}>{children}</motion.div>;
}
export function ImageReveal({ src, alt, className = '' }) {
  return <Reveal className={`image-reveal ${className}`}><Image src={src} alt={alt} loading="lazy" width={1200} height={800} /></Reveal>;
}