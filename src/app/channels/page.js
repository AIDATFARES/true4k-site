import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K Channels: 50,000+ Live Plus 200,000+ VOD';
const description =
  'True4K channels: 50,000+ live and 200,000+ VOD titles in 4K and Full HD, grouped from sport and news to kids’ TV. The best IPTV subscription line-up.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & library"
        title="Inside the True4K channel line-up"
        lead="More than 50,000 live channels and 200,000 VOD titles, grouped by type and by country, so sport, news, children’s TV and international packages are easy to find. Every [plan](/pricing/) unlocks all of it in 4K or Full HD, along with the TV guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Captured in the app" title="How the line-up looks inside a player" id="gallery-title">
            Each image was captured in a player that was signed in: live games beside the list, network and city stations, film folders and series shelves. Click any screenshot to enlarge it.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to watch these on your own TV?</p>
              <p>Choose a <Link href="/pricing/">plan</Link>, or check that your <Link href="/devices/">device</Link> is supported first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="Layout" title="Five areas behind a single True4K login" id="groups-title">
            Channel names and packages change, so instead of printing a list that goes out of date, this is how the line-up is organised. Looking for a particular channel? [Ask us](/contact/) or search for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/tk-cap-05.webp" alt="True4K player showing local network stations by city, with a news interview playing next to the list" width={1920} height={980} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What you will see on screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K, the others in Full HD. Your connection and your TV set the ceiling, as the <Link href="/blog/iptv-4k-requirements/">4K requirements guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide with content.</strong> What is on now and what comes next, for each channel, in apps that read EPG data. Read <Link href="/support/getting-started/#epg-guide">how the EPG loads</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are made for crowded evenings and big events. When one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check your must-have channel before you decide"
        text="Message us before you buy, or look for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View True4K plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Check a channel"
      />
    </>
  );
}
