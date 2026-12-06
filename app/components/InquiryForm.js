'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
export default function InquiryForm() {
  const [state, setState] = useState({ status: '', kind: '' });
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); const form = event.currentTarget; const data = new FormData(form);
    if (String(data.get('website') || '').trim()) return;
    setBusy(true); setState({ status: 'Sending your inquiry…', kind: '' });
    try {
      const response = await fetch('/.netlify/functions/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: data.get('name'), email: data.get('email'), interest: data.get('interest'), message: data.get('message') }) });
      const result = await response.json().catch(() => ({})); if (!response.ok || !result.ok) throw new Error();
      setState({ status: 'Thank you. Your inquiry has been sent to the atelier.', kind: 'success' }); form.reset();
    } catch { setState({ status: 'We could not send your inquiry. Please email studio@alacs.art directly.', kind: 'error' }); }
    finally { setBusy(false); }
  }
  return <form className="inquiry-form" onSubmit={submit}><span className="micro-label">A NOTE TO THE ATELIER <ArrowUpRight size={15} /></span><div className="form-grid"><label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div><label>How can we work together?<select name="interest"><option>Art advisory / collecting</option><option>Artist representation</option><option>Exhibition / curation</option><option>Digital / print production</option><option>Commission / partnership</option><option>Institution / brand</option><option>Trade / specification / sample kit</option><option>Canvas / wall art commission</option><option>Mural / architectural art</option><option>Textile / floor art</option><option>Sculpture / metalwork / carving</option><option>Public art / place-based project</option><option>Partnership / institutional enquiry</option><option>Press / speaking / research</option><option>Something else</option></select></label><label>A little about your project<textarea name="message" rows={5} required maxLength={5000} placeholder="The idea, the work, the question…" /></label><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div><p className={`form-status ${state.kind}`} aria-live="polite">{state.status}</p><button className="button button-dark" disabled={busy}>{busy ? 'Sending…' : 'Send your inquiry'}<ArrowUpRight size={17} /></button><small>Your details are only used to respond to this inquiry.</small></form>;
}
