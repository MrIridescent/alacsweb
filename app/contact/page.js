import InquiryForm from '../components/InquiryForm';
import { Eyebrow } from '../components/Content';
export const metadata = { title: 'Contact', description: 'Contact Artsy Luxuria Atelier about artist representation, collecting, exhibitions, commissions and partnerships.' };

export default function ContactPage() {
  return (
    <section className="contact-page">
      <div className="contact-copy">
        <Eyebrow>CONTACT / BEGIN HERE</Eyebrow>
        <h1>Every good thing<br />begins with <em>a hello.</em></h1>
        <p>Artists, collectors, curators, galleries, institutions, designers, architects, contractors, brands and creative partners are welcome. Share what you are looking to make, find, or explore.</p>
        <div className="contact-detail"><span className="micro-label">STUDIO</span><a href="mailto:studio@alacs.art">studio@alacs.art ↗</a></div>
        <div className="contact-detail"><span className="micro-label">GENERAL</span><a href="mailto:info@alacs.art">info@alacs.art ↗</a></div>
        <div className="contact-detail"><span className="micro-label">PARTNERSHIPS</span><a href="mailto:partnerships@alacs.art">partnerships@alacs.art ↗</a></div>
        <div className="contact-detail"><span className="micro-label">ORDERS &amp; STORE</span><a href="mailto:orders@artsyluxuria.store">orders@artsyluxuria.store ↗</a></div>
        <div className="contact-detail"><span className="micro-label">CONVERSATIONS ACROSS BORDERS</span><p>Based in Africa. Open to the world.</p></div>
      </div>
      <InquiryForm />
    </section>
  );
}
