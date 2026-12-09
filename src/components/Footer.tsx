import Link from 'next/link';
import { contact } from '@/lib/content';

const groups = [
  { title: 'Trainings', links: [
    { href: '/bali-yoga-teacher-training', label: 'Bali YTT' },
    { href: '/portugal-yoga-teacher-training', label: 'Portugal YTT' },
    { href: '/hybrid-yoga-teacher-training', label: 'Hybrid YTT' },
    { href: contact.discoveryCall, label: 'Discovery call', ext: true },
  ] },
  { title: 'Discover', links: [
    { href: '/about', label: 'Our story' },
    { href: '/meet-the-warriors', label: 'Meet the warriors' },
    { href: '/graduates', label: 'Graduates' },
    { href: '/blog', label: 'Blog' },
  ] },
  { title: 'Support', links: [
    { href: '/faqs', label: 'FAQs' },
    { href: '/contact', label: 'Contact' },
    { href: '/contact#dates', label: 'All training dates' },
    { href: '/cookie-policy', label: 'Cookies & privacy' },
  ] },
  { title: 'Follow', links: [
    { href: contact.instagram, label: 'Instagram', ext: true },
    { href: contact.youtube, label: 'YouTube', ext: true },
    { href: contact.facebook, label: 'Facebook', ext: true },
    { href: contact.whatsapp, label: 'WhatsApp', ext: true },
  ] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <Link href="/" className="brand" aria-label="The Peaceful Warriors, home">
            <img src="/svg/logo.svg" alt="" width={52} height={52} />
            <span translate="no">The Peaceful Warriors</span>
          </Link>
          <p>Yoga Alliance certified teacher trainings in Bali and Portugal since 2017.</p>
        </div>
        {groups.map(g => (
          <nav key={g.title} aria-label={g.title}>
            <p className="site-footer__h" aria-hidden="true">{g.title}</p>
            <ul>
              {g.links.map(l => (
                <li key={l.label}>
                  {'ext' in l && l.ext
                    ? <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                    : <Link href={l.href}>{l.label}</Link>}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-footer__bar">
        <span className="site-footer__ra"><img src="/svg/rys200.svg" alt="" width={34} height={34} />Yoga Alliance registered school, registry ID {contact.registryId}</span>
        <span>© 2017–2026 The Peaceful Warriors</span>
      </div>
    </footer>
  );
}
