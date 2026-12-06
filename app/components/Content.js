import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const disciplines = [
  { no: '01', title: 'Painting & drawing', text: 'Original canvases, works on paper, portraiture and image-making across generations.', image: '/art/hero-art.webp', category: 'IMAGE' },
  { no: '02', title: 'Photography & film', text: 'Still and moving images that document, interpret and reimagine the world.', image: '/art/archive-art.webp', category: 'LENS' },
  { no: '03', title: 'Digital & new media', text: 'Digital originals, generative practices and emerging forms for a changing art world.', image: '/art/chroma-art.webp', category: 'CODE' },
  { no: '04', title: 'Print & editions', text: 'Archival fine art prints and collectible multiples, produced with care and intention.', image: '/art/classical-art.webp', category: 'EDITION' },
  { no: '05', title: 'Sculpture & object', text: 'Three-dimensional works and material studies that occupy space with presence.', image: '/art/spatial-art.webp', category: 'FORM' },
  { no: '06', title: 'Textile & craft', text: 'A living language of pattern, memory, material knowledge and skilled making.', image: '/art/archive-art.webp', category: 'MATERIAL' },
  { no: '07', title: 'Installation & public art', text: 'Site-responsive ideas that shift how people encounter shared places.', image: '/art/interior-gallery.webp', category: 'PLACE' },
  { no: '08', title: 'Curation & exhibition', text: 'Thoughtful artistic encounters, from intimate presentations to institutional programmes.', image: '/art/classical-art.webp', category: 'CONTEXT' },
  { no: '09', title: 'Illustration & graphic art', text: 'Image-making for the page, the wall and public life, from hand-drawn work to graphic composition.', image: '/art/chroma-art.webp', category: 'IMAGE' },
  { no: '10', title: 'Ceramics & glass', text: 'Material-led studio practices shaped by form, surface, firing, light and use.', image: '/art/spatial-art.webp', category: 'OBJECT' },
  { no: '11', title: 'Performance & live art', text: 'Time-based practices that bring the body, audience and moment into the work.', image: '/art/interior-gallery.webp', category: 'TIME' },
  { no: '12', title: 'Architecture & place', text: 'Artistic interventions in built environments, from one room to shared civic settings.', image: '/art/interior-gallery.webp', category: 'SPACE' },
  { no: '13', title: 'Art writing & research', text: 'Interpretive texts, artist-led knowledge and editorial contexts around visual practice.', image: '/art/archive-art.webp', category: 'TEXT' },
  { no: '14', title: 'Interdisciplinary practice', text: 'Work that crosses image, sound, code, material, movement and other evolving forms.', image: '/art/chroma-art.webp', category: 'EXCHANGE' }
];
export const services = [
  ['01', 'Artist representation', 'Thoughtful career development, positioning and introductions that help artists build lasting practices.'],
  ['02', 'Art advisory & collecting', 'Personal guidance for discovering, acquiring and living with meaningful work.'],
  ['03', 'Curation & exhibitions', 'Art programmes and exhibitions shaped around a clear cultural point of view.'],
  ['04', 'Editions & production', 'Digital presentation, print production, framing and specialist fabrication.'],
  ['05', 'Commissions & partnerships', 'Original projects for brands, institutions, architecture and public audiences.'],
  ['06', 'Placement & stewardship', 'Documentation, provenance and delivery with long-term care in mind.']
];
export function Eyebrow({ children }) { return <div className="eyebrow"><span className="eyebrow-mark" />{children}</div>; }
export function SectionIntro({ number, label, title, description, light = false }) { return <div className={`section-intro ${light ? 'on-light' : ''}`}><Eyebrow>{number} / {label}</Eyebrow><div className="section-intro-bottom"><h2>{title}</h2>{description && <p>{description}</p>}</div></div>; }
export function ArtworkTile({ item, index = 0 }) { return <Link href="/art" className={`artwork-tile tile-${index % 4}`}><div className="tile-image"><Image src={item.image} alt={item.alt || item.title} loading={index < 2 ? 'eager' : 'lazy'} width={600} height={800} /><span className="tile-arrow"><ArrowUpRight size={19} /></span></div><div className="tile-caption"><span>{item.category || 'ARTWORK'} · {item.year || 'ATELIER SELECTION'}</span><h3>{item.title}</h3></div></Link>; }
export function PageHero({ overline, title, italic, intro, image = '/art/hero-art.webp', alt = 'Abstract artwork in earthy pigments' }) { return <section className="page-hero"><div className="page-hero-copy"><Eyebrow>{overline}</Eyebrow><h1>{title}<br /><em>{italic}</em></h1><p>{intro}</p></div><div className="page-hero-image"><Image src={image} alt={alt} width={1200} height={800} /><span className="image-note">ARTSY LUXURIA ATELIER / 01</span></div></section>; }
export function OfferMatrix({ groups }) { return <section className="offer-matrix">{groups.map((group, index) => <article className="offer-card" id={group.id} key={group.title}><div className="offer-card-top"><span>{String(index + 1).padStart(2, '0')}</span><span>{group.eyebrow}</span></div><h3>{group.title}</h3><p>{group.description}</p><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</section>; }
export function TextLink({ href, children }) { return <Link className="text-link" href={href}>{children}<ArrowUpRight size={16} /></Link>; }