import './globals.css';
import SiteHeader from './components/SiteHeader';
import LenisProvider from '../components/LenisProvider/LenisProvider';
import SiteFooter from './components/SiteFooter';
import PrestigeRuntime from './components/PrestigeRuntime';
import RouteView from './components/RouteView';

export const metadata = {
  metadataBase: new URL('https://www.alacs.art'),
  title: { default: 'Artsy Luxuria Atelier — A Visual Arts Agency', template: '%s — Artsy Luxuria Atelier' },
  description: 'A luxury visual arts agency connecting artists, ideas and audiences across digital art, print, original works, exhibitions and cultural commissions.',
  openGraph: { title: 'Artsy Luxuria Atelier — A Visual Arts Agency', description: 'Art without boundaries. An independent visual arts agency for artists, collectors and institutions.', type: 'website' }
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning><LenisProvider><PrestigeRuntime/><SiteHeader/><main><RouteView>{children}</RouteView></main><SiteFooter/></LenisProvider></body></html>;
}