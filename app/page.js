import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import AudienceJourneys from './components/AudienceJourneys';
import ArtworkJourney from './components/ArtworkJourney';
import { ArtworkTile, Eyebrow, SectionIntro, TextLink, disciplines, services } from './components/Content';
import { Reveal } from './components/Motion';

export const metadata = {
  title: 'Artsy Luxuria Atelier - A Visual Arts Agency',
  description: 'A luxury visual arts agency connecting artists, ideas and audiences across digital art, print, original works, exhibitions and cultural commissions.'
};

const selectedWorks = [
  { title: 'Chroma Study', image: '/art/chroma-art.webp', alt: 'Abstract geometry and richly layered colors', category: 'DIGITAL / IMAGE', year: 'ATELIER SELECTION' },
  { title: 'The Classical Figure', image: '/art/classical-art.webp', alt: 'Warm painterly abstract art with gold and oxblood tones', category: 'PAINTING / EDITION', year: 'ATELIER SELECTION' },
  { title: 'Spatial Composition', image: '/art/spatial-art.webp', alt: 'Large-scale architectural abstract art', category: 'SPATIAL / FORM', year: 'ATELIER SELECTION' }
];

const storePaths = [
  { no: '01', label: 'EDITIONS & PRINTS', title: 'Collect a work you can live with.', text: 'Archival prints and editioned works, made to bring the Artsy Luxuria visual world into your space.', href: 'https://www.artsyluxuria.store', external: true, action: 'Visit the store' },
  { no: '02', label: 'ORIGINALS & COMMISSIONS', title: 'Commission something made for you.', text: 'From a hand-finished canvas to a bespoke spatial work, begin with a concept and shape it with the atelier.', href: '/contact', external: false, action: 'Begin a commission' },
  { no: '03', label: 'TRADE & PROJECTS', title: 'Specify art for a space with intent.', text: 'For designers, architects and institutions, we coordinate artwork, scale, material and placement around the brief.', href: '/trade', external: false, action: 'View trade services' }
];

export default function Home() {
  return (
    <>
      <section className="home-hero" id="top">
        <div className="hero-topline">
          <Eyebrow>ARTSY LUXURIA ATELIER / VISUAL ARTS AGENCY</Eyebrow>
          <span>BASED IN AFRICA / OPEN TO THE WORLD</span>
        </div>
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-index">01 / THE ART WORLD, WITHOUT BORDERS</span>
            <h1>Art without<br /><em>boundaries.</em></h1>
            <p className="hero-lead">An independent visual arts agency connecting artists, ideas and audiences across original works, editions, exhibitions and cultural commissions.</p>
            <div className="hero-actions">
              <a className="button button-cream" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">VISIT OUR STORE <ArrowUpRight size={16} /></a>
              <Link className="quiet-link" href="/art">Explore the art world <ArrowUpRight size={15} /></Link>
            </div>
            <div className="hero-proof">
              <div><span className="micro-label">OFFICIAL STORE</span><a href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">artsyluxuria.store <ArrowUpRight size={13} /></a></div>
              <div><span className="micro-label">THE STUDIO</span><Link href="/contact">Commission &amp; collaborations <ArrowUpRight size={13} /></Link></div>
            </div>
          </div>
          <div className="hero-artwork">
            <div className="hero-art-image">
              <span className="hero-art-number">AL / 001</span>
              <Image src="/art/hero-art.webp" alt="Abstract painting in indigo, rust and ochre" fill priority sizes="(max-width: 900px) 80vw, 36vw" style={{ objectFit: 'cover' }} />
              <div className="hero-art-overlay">
                <span>SELECTED WORK</span>
                <span>ARTSY LUXURIA</span>
              </div>
            </div>
            <div className="artwork-meta">
              <span>ORIGINAL VISUAL LANGUAGE</span>
              <span>COLLECT / COMMISSION / PLACE</span>
            </div>
          </div>
          <a className="hero-seal" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer" aria-label="Visit our store at artsyluxuria.store">VISIT<b>AL</b>STORE</a>
        </div>
        <a className="scroll-cue" href="#introduction">Scroll to explore <span aria-hidden="true">↓</span></a>
        <div className="hero-edge">
          <span>CURATION / REPRESENTATION / COLLECTING / COMMISSIONS</span>
          <span>ALACS.ART · ARTSYLUXURIA.STORE</span>
        </div>
      </section>

      <section className="intro-section" id="introduction">
        <div className="intro-aside">
          <span className="intro-aside-big">AL</span>
          <span className="micro-label">A VISUAL ARTS AGENCY</span>
        </div>
        <Reveal className="intro-main">
          <Eyebrow>01 / INTRODUCTION</Eyebrow>
          <h2>A wider view<br />of <em>visual culture.</em></h2>
          <p className="intro-large">We work with artists, collectors, designers and institutions to bring meaningful art into the world.</p>
          <p>From digital image to material object, from private collection to public space, Artsy Luxuria Atelier builds thoughtful encounters around visual art. Our work spans representation, advisory, production and cultural projects with care at the centre.</p>
          <TextLink href="/about">About the atelier</TextLink>
        </Reveal>
      </section>

      <section className="store-front">
        <div className="store-front-head">
          <div>
            <Eyebrow>02 / THE ATELIER STORE</Eyebrow>
            <h2>Art to collect.<br /><em>Art to live with.</em></h2>
          </div>
          <p>Find available works and begin a commission through the official Artsy Luxuria store and studio.</p>
        </div>
        <div className="store-front-list">
          {storePaths.map((item) => (
            <Reveal className="store-front-row" key={item.no}>
              <span className="store-front-no">{item.no}</span>
              <div className="store-front-body">
                <span className="micro-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              {item.external ? (
                <a className="store-front-link" href={item.href} target="_blank" rel="noopener noreferrer">{item.action} <ArrowUpRight size={16} /></a>
              ) : (
                <Link className="store-front-link" href={item.href}>{item.action} <ArrowUpRight size={16} /></Link>
              )}
            </Reveal>
          ))}
        </div>
        <div className="store-front-cta">
          <a className="button button-dark" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">VISIT OUR STORE — artsyluxuria.store <ArrowUpRight size={16} /></a>
          <span className="store-front-domain">Official store: <strong>www.artsyluxuria.store</strong></span>
        </div>
      </section>

      <section className="spectrum-section">
        <div className="spectrum-heading">
          <Eyebrow>03 / ACROSS THE SPECTRUM</Eyebrow>
          <h2>Many forms.<br /><em>One conversation.</em></h2>
          <p>We move between mediums and contexts, keeping the artist&rsquo;s vision and the audience&rsquo;s experience in view.</p>
        </div>
        <div className="spectrum-track" aria-label="Art practice spectrum">
          <div><span>01</span><b>Image</b><small>PAINTING / PHOTO / FILM</small></div>
          <i aria-hidden="true">/</i>
          <div><span>02</span><b>Object</b><small>SCULPTURE / CRAFT / PRINT</small></div>
          <i aria-hidden="true">/</i>
          <div><span>03</span><b>Space</b><small>MURALS / INSTALLATION / PLACE</small></div>
          <i aria-hidden="true">/</i>
          <div><span>04</span><b>Context</b><small>CURATION / RESEARCH / EXCHANGE</small></div>
        </div>
      </section>

      <section className="selected-section">
        <div className="section-bar">
          <Eyebrow>04 / SELECTED WORKS</Eyebrow>
          <span>A CURATED GLIMPSE</span>
        </div>
        <div className="selected-heading">
          <h2>Works that hold<br /><em>attention.</em></h2>
          <p>A small selection from the wider Artsy Luxuria visual world.</p>
        </div>
        <div className="artwork-grid">
          {selectedWorks.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <ArtworkTile item={item} index={index} />
            </Reveal>
          ))}
        </div>
        <TextLink href="/art">See the full art field</TextLink>
      </section>

      <ArtworkJourney />

      <section className="discipline-preview">
        <div className="discipline-preview-head">
          <Eyebrow>05 / DISCIPLINES</Eyebrow>
          <h2>An expansive<br /><em>field of practice.</em></h2>
          <p>Visual art is not one language. We work across disciplines, materials and ways of making.</p>
        </div>
        <div className="discipline-list">
          {disciplines.slice(0, 6).map((item) => (
            <Link className="discipline-row" key={item.no} href="/art">
              <span>{item.no}</span>
              <h3>{item.title}</h3>
              <span>{item.category}</span>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
        <TextLink href="/art">Explore all disciplines</TextLink>
      </section>

      <section className="statement-band">
        <div className="image-reveal">
          <Image src="/art/interior-gallery.webp" alt="Art in a considered gallery setting" width={1200} height={900} />
        </div>
        <div>
          <Eyebrow>06 / THE ATELIER</Eyebrow>
          <h2>Made with care.<br /><em>Placed with meaning.</em></h2>
          <p>We believe art deserves context, craft and thoughtful presentation. Every project is shaped by the work, the people involved and the place it will meet.</p>
          <TextLink href="/projects">See projects &amp; practice</TextLink>
        </div>
      </section>

      <section className="services-section">
        <SectionIntro number="07" label="SERVICES" title={<>How we can<br /><em>work together.</em></>} description="From artist development to collecting, commissions and cultural partnerships." />
        <div className="service-list">
          {services.map(([no, title, text]) => (
            <Reveal className="service-row" key={no} delay={Number(no) * 0.02}>
              <span>{no}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ArrowUpRight size={16} />
            </Reveal>
          ))}
        </div>
        <TextLink href="/contact">Start a conversation</TextLink>
      </section>

      <AudienceJourneys compact />

      <section className="closing-cta">
        <Eyebrow>08 / THE STORE &amp; STUDIO</Eyebrow>
        <h2>Collect the work.<br /><em>Live with the art.</em></h2>
        <p>Discover available works, editions and made-to-order pieces in the official Artsy Luxuria store.</p>
        <a className="button button-cream" href="https://www.artsyluxuria.store" target="_blank" rel="noopener noreferrer">VISIT OUR STORE — artsyluxuria.store <ArrowUpRight size={16} /></a>
        <span className="cta-mark">AL</span>
      </section>
    </>
  );
}
