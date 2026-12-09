import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FooterHeight from '@/components/FooterHeight';
import ScrollReveal from '@/components/ScrollReveal';
import { MotionConfig } from 'motion/react';
import './globals.css';
import './pages.css';

// "TPW Font": the League Gothic file served by the original site
const tpw = localFont({
  src: '../fonts/leaguegothic-regular-webfont.ttf',
  variable: '--font-lg',
  display: 'swap',
  fallback: ['Arial Narrow', 'sans-serif'],
});

export const metadata: Metadata = {
  title: { default: 'Yoga Teacher Training in Bali & Portugal | The Peaceful Warriors', template: '%s | The Peaceful Warriors' },
  description: 'Become a certified yoga instructor with The Peaceful Warriors. Yoga Alliance 200 hour teacher trainings in Bali, Portugal and hybrid online + in-person.',
  icons: { icon: '/favicon.jpeg' },
};
export const viewport: Viewport = { themeColor: '#333232' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={tpw.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
        <FooterHeight />
        <ScrollReveal />
      </body>
    </html>
  );
}
