import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
export default function NotFound() { return <section className="not-found"><span className="micro-label">404 / THE ARTWORK IS ELSEWHERE</span><h1>Nothing to<br /><em>see here.</em></h1><p>We could not find the page you were looking for.</p><Link className="button button-dark" href="/">Return to the atelier <ArrowUpRight size={16} /></Link></section>; }
