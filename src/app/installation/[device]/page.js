import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'True4K on a Firestick or Fire TV: fetch a player from the Amazon Appstore, sign in and open 50,000+ channels in up to 4K. Short steps, WhatsApp help 24/7.',
  'android-tv': 'True4K on Android TV or Google TV: install a Google Play player, enter your login and stream live TV and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'True4K on a Samsung Smart TV without extra gear: choose a player in Samsung Apps, link your playlist and open 4K channels with the EPG guide.',
  'lg-tv': 'True4K on an LG webOS TV: add a player from the Content Store, connect your playlist and stream live sport, news and films, with quick fixes included.',
  'apple-tv': 'True4K on Apple TV: download a player from the App Store, sign in with the Siri Remote and watch live channels and 4K movies on tvOS within minutes.',
  mag: 'True4K on a MAG box: send us the MAC address, type the portal URL, restart and the channel list loads with the EPG guide. Error fixes included.',
  iphone: 'True4K on iPhone and iPad: install a player, sign in, carry live TV and series with you, then AirPlay to the TV at home. A quick set-up.',
  android: 'True4K for Android phones and tablets: install a Google Play player, sign in, watch live TV and films anywhere, or cast to the TV in one tap.',
  windows: 'True4K on a Windows PC: load your M3U link in a Microsoft Store player or VLC and watch live TV and 4K movies, with fixes for the usual errors.',
  mac: 'True4K on a Mac: make a MacBook or iMac your TV with a native player or VLC, and open 50,000+ live channels plus a 200,000+ title VOD library.',
};

const guideTitle = (name) => {
  const long = `True4K on ${name}: Step-by-Step Setup Guide`;
  return long.length <= 60 ? long : `True4K on ${name}: Setup Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `True4K install guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching, with WhatsApp help 24/7.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Get live help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Installing True4K on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Got stuck?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or browse the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Keep reading</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Plans and prices</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U and MAG logins</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch True4K on ${g.device.short}?`}
        text="Take a [True4K plan](/pricing/) or [request a free trial](/free-trial/). Your login reaches you on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message True4K"
      />
    </>
  );
}
