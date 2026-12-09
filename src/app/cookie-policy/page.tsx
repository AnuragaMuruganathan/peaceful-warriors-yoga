import type { Metadata } from 'next';
import Img from '@/components/Img';

export const metadata: Metadata = { title: 'Cookies & Privacy' };

export default function CookiePolicy() {
  return (
    <section className="frame frame--last legal white" aria-labelledby="legal-title">
      <div className="legal__in pad">
        <h1 id="legal-title" className="h1">Cookies & <span className="hl">privacy</span></h1>
        <p className="lead">This site does not set tracking or advertising cookies, and the contact form does not store your details.</p>
        <p>When you send us a message, it opens your own email app or WhatsApp, so your enquiry goes straight to us. Videos are played from YouTube in privacy-enhanced mode, and only load when you choose to watch one.</p>
        <p>Questions about your data? Email <a className="hl" href="mailto:info@thepeacefulwarriorsyoga.com">info@thepeacefulwarriorsyoga.com</a>.</p>
      </div>
      <div className="legal__media media"><Img slug="blog-day" alt="" sizes="(min-width: 1024px) 40vw, 100vw" h="64vh" /></div>
    </section>
  );
}
