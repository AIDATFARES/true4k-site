import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K | About the Team Behind the IPTV Service';
const description =
  'True4K is a small IPTV team serving the USA, Canada and Europe. Read how we work and what you get: 50,000+ channels, 200,000+ VOD titles and WhatsApp help 24/7.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you choose with the facts in hand.' },
  { icon: 'devices', title: 'No new hardware', text: 'True4K runs on [the devices you have now](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) deals with a single device, so you only read the steps that matter to you.' },
  { icon: 'chat', title: 'People who answer', text: 'Your message reaches a team member who looks at your real set-up. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Meet the team behind True4K"
        lead="True4K is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical background needed. Many visitors type the name as True 4K or True4K IPTV, and both lead here."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/hero-true4k-home.webp" alt="Two friends sharing popcorn on a sofa while they watch TV, the kind of evening True4K IPTV is made for" width={1800} height={1565} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we offer</h2>
            <p>
              We deliver live channels and an on-demand library over your home internet connection, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up shows up sorted by type and country.
            </p>
            <h2>Why True4K exists</h2>
            <p>
              Hardly anyone watches on one screen today. The match is on in the lounge, someone follows a series on a tablet and the news plays on a phone. True4K is designed around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that does not assume you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="True4K in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four habits we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe. The line-up carries national and regional channels from those areas and packages from the rest of the world. Need something specific? Look at the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For resellers</h2>
          <p>
            Independent sellers can offer True4K to their own customers through the <Link href="/reseller/">reseller program</Link>, using a panel of their own and credit packs they price themselves.
          </p>
          <h2>Copyright concerns</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to a person first?" text="Message us on WhatsApp before you buy. A lot of answers are also in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
