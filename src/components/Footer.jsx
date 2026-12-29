import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Not sure which plan fits?</p>
            <p>Tell us your device and the channels you follow. A person from the team answers on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Ask the team</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">True4K</Link> sells IPTV subscriptions with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series for the TV, stick, phone or computer you already own. <Link href="/pricing/">Plans start at $35</Link>, and the <Link href="/support/">support team</Link> answers around the clock.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} True4K. All rights reserved.</p>
          <p>Device, app and channel names belong to their owners and are mentioned only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
