'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
export default function RouteView({ children }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  return <motion.div key={pathname} className="route-view" initial={reduce ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .32, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
