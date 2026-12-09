'use client';
import { useState } from 'react';
import { contact } from '@/lib/content';
import Arrow from './Arrow';

/** Composes the enquiry as an email (or WhatsApp message); no data is stored on this site. */
export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', training: 'Bali 200 Hour YTT', message: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF(s => ({ ...s, [k]: e.target.value }));
  const body = `Hi Peaceful Warriors,\n\n${f.message}\n\nTraining: ${f.training}\nName: ${f.name}\nEmail: ${f.email}`;
  const to = f.training.startsWith('Online') ? contact.emailOnline : contact.emailYtt;
  return (
    <form className="form" onSubmit={e => { e.preventDefault(); window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Enquiry: ${f.training}`)}&body=${encodeURIComponent(body)}`; }}>
      <div className="row">
        <div className="field"><label htmlFor="cf-name">Your name</label><input id="cf-name" name="name" autoComplete="name" required value={f.name} onChange={set('name')} /></div>
        <div className="field"><label htmlFor="cf-email">Email</label><input id="cf-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={f.email} onChange={set('email')} /></div>
      </div>
      <div className="field">
        <label htmlFor="cf-training">I’m interested in</label>
        <select id="cf-training" name="training" value={f.training} onChange={set('training')}>
          <option>Bali 200 Hour YTT</option>
          <option>Portugal 200 Hour YTT</option>
          <option>Hybrid 200 Hour YTT</option>
          <option>Online Yoga School</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="field"><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" name="message" rows={4} required value={f.message} onChange={set('message')} /></div>
      <div className="btns">
        <button type="submit" className="btn btn--ink">Send email <Arrow /></button>
        <a className="btn btn--ghost" target="_blank" rel="noopener noreferrer"
          href={`${contact.whatsapp}?text=${encodeURIComponent(body)}`}>Send on WhatsApp</a>
      </div>
    </form>
  );
}
