import { Reveal } from '../components/Motion';
import Image from 'next/image';
import { Eyebrow, OfferMatrix, PageHero, SectionIntro, TextLink } from '../components/Content';
export const metadata = { title: 'Artists', description: 'Artist representation, development, presentation and project support across the visual arts.' };
const pillars = [
  ['01', 'A practice, understood', "We take the time to understand an artist&rsquo;s language, methods, ambitions and preferred ways of working before shaping an approach together."],
  ['02', 'Position, with integrity', "Thoughtful storytelling and considered presentation let the work lead and the artist&rsquo;s own voice stay central."],
  ['03', 'Relationships that last', 'We build relevant connections with collectors, curators, galleries, institutions and collaborators around the work.'],
  ['04', 'Room to grow', "From editions and commissions to exhibitions and partnerships, we help develop opportunities at an artist&rsquo;s pace."]
];
const offers = [
  { eyebrow: 'DIRECTION & REPRESENTATION', title: 'A clear artistic position.', description: 'A collaborative relationship for artists seeking sustained visibility and meaningful opportunities, shaped around the practice.', items: ['Practice direction', 'Representation conversations', 'Artist biography and statement', 'Portfolio and selection', 'Release planning', 'Ongoing review'] },
  { eyebrow: 'PRESENTATION & VISIBILITY', title: 'Make the work legible.', description: 'Considered materials that help a body of work travel from discovery to conversation to proposal.', items: ['Artwork documentation', 'Portfolio presentation', 'Digital profile and copy', 'Work captions and details', 'Press and project materials', 'Audience strategy'] },
  { eyebrow: 'OPPORTUNITIES & PARTNERSHIPS', title: 'The right room for the work.', description: 'We develop opportunities that suit the artist, the work, and the context.', items: ['Exhibition and curatorial proposals', 'Collector and institutional introductions', 'Brand and cultural partnerships', 'Site-specific commissions', 'Artist talks and public programmes', 'Project coordination'] },
  { eyebrow: 'EDITION & STEWARDSHIP', title: 'Care through the details.', description: 'Clear communication around authorship, production, image use, and delivery supports trust throughout a collaboration.', items: ['Print and edition planning', 'Production liaison', 'Image licensing coordination', 'Edition documentation', 'Commission terms and timelines', 'Ongoing support'] }
];
export default function ArtistsPage() {
  return (
    <>
      <PageHero overline="ARTISTS / AT THE CENTRE" title="For the" italic="makers." intro="An artist&rsquo;s practice is never just the finished work. We support the ideas, the process and the long view — with care for the person behind the art." image="/art/archive-art.webp" alt="Deep green and bronze abstract painting" />
      <section className="route-intro"><Eyebrow>REPRESENTATION · DEVELOPMENT · EXCHANGE</Eyebrow><h2>We believe in the<br /><em>artist&rsquo;s point of view.</em></h2><p>Our role is to create the conditions for strong practices to be seen and sustained. That begins with listening and grows through clear, collaborative action — with the artist&rsquo;s authorship respected throughout.</p></section>
      <section className="artist-pillars">{pillars.map(([no, title, text]) => <Reveal key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</section>
      <SectionIntro number="02" label="HOW WE SUPPORT ARTISTS" title={<>Practical care.<br /><em>Artist-led direction.</em></>} description="The right mix of representation and project support depends on the artist. These are the areas we can shape together." />
      <OfferMatrix groups={offers} />
      <section className="artist-note"><div className="artist-image"><Image src="/art/hero-art.webp" alt="Studio-made abstract mixed-media artwork" width={800} height={600} /></div><div><Eyebrow>AN OPEN DOOR</Eyebrow><h2>Every practice<br />has its own <em>rhythm.</em></h2><p>We welcome conversations with artists working across painting, image, object, digital media, textile, installation and forms still taking shape.</p><TextLink href="/contact">Introduce your practice</TextLink><p className="cross-route-note">For reflections on art practice across generations, explore <a href="/voices">Voices &amp; Looking ↗</a>.</p></div></section>
    </>
  );
}
