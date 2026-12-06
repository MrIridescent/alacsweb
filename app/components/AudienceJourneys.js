'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MoveUpRight, Sparkles } from 'lucide-react';
import { Eyebrow } from './Content';
const routes = [
 { no: '01', title: 'Artists', eyebrow: 'MAKE · PRACTICE · GROW', text: 'Career development and representation that starts with the artist’s own point of view.', href: '/artists', icon: Sparkles },
 { no: '02', title: 'Collectors', eyebrow: 'DISCOVER · LIVE WITH · BUILD', text: 'Private guidance across original works, editions, digital art and collection direction.', href: '/collectors', icon: MoveUpRight },
 { no: '03', title: 'Trade', eyebrow: 'DESIGN · ARCHITECTURE · BUILD', text: 'Project-ready artwork, considered specifications and creative support for design teams.', href: '/trade', icon: MoveUpRight },
 { no: '04', title: 'Institutions', eyebrow: 'HOSPITALITY · CULTURE · PUBLIC', text: 'Art programmes and commissions for organisations shaping shared experience.', href: '/institutions', icon: MoveUpRight }
];
export default function AudienceJourneys({ compact = false }) {
 const reduce = useReducedMotion();
 return <section className={`audience-journeys ${compact ? 'audience-compact' : ''}`}><div className="audience-head"><div><Eyebrow>DIFFERENT WAYS INTO THE ART WORLD</Eyebrow><h2>Find your<br/><em>point of entry.</em></h2></div><p>We work across audiences, but never from a template. Start with what you are here to make possible.</p></div><div className="audience-grid">{routes.map(({no,title,eyebrow,text,href,icon:Icon},i)=><motion.div key={href} initial={reduce ? false : {opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:reduce ? 0 : .45,delay:reduce ? 0 : i*.06}}><Link href={href} className="audience-card"><span className="audience-card-top"><span>{no}</span><Icon size={19}/></span><span className="micro-label">{eyebrow}</span><h3>{title}</h3><p>{text}</p><span className="audience-explore">Explore this journey <ArrowUpRight size={15}/></span></Link></motion.div>)}</div></section>;
}
