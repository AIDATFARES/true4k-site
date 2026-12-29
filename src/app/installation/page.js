import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K Install Guides: Set Up IPTV in Minutes';
const description =
  'True4K install guides for ten devices, from Firestick and Samsung or LG TV to Apple TV, MAG, phones and PCs, with WhatsApp help available 24/7.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Install guides"
        title="Set up True4K on your device"
        lead="Choose the device you watch on and follow its guide, from downloading a player to playing the first channel. Most set-ups need only a few minutes. If your screen looks different from the steps, the True4K team can talk you through it on WhatsApp at any hour, and the [support centre](/support/) covers frequent errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app to install'}</p>
                        <span className="text-link">Read the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Preparation" title="Three things to have at hand" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>The login</h3>
              <p>It arrives when your plan or trial begins: an <Link href="/support/getting-started/#login-types">Xtream Codes login, an M3U link</Link> or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A reliable connection</h3>
              <p>
                Budget about 10 Mbps per Full HD screen and 25 Mbps or more for 4K. A network cable is steadier than Wi-Fi, as the <Link href="/blog/iptv-4k-requirements/">4K requirements guide</Link> explains.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or request a <Link href="/free-trial/">free trial</Link>, we name a player that suits your hardware.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Would you like live guidance?"
        text="Send your device model through the [contact page](/contact/) and a True4K team member goes through each screen with you."
        primary={{ href: '/pricing/', label: 'View the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Set it up together"
      />
    </>
  );
}
