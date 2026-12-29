import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K Devices: Firestick, Smart TV, MAG, Phone, PC';
const description =
  'True4K runs on Fire TV, Samsung and LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription in 4K on every screen.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Screens that run True4K"
        lead="True4K streams through player apps, so nearly every recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device below, see which app store it uses and open its [install guide](/installation/). A single plan covers them all, and the screen count decides how many play at the same time."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Can you not see your device? Any gadget that can run a player with Xtream Codes or M3U support should work. <Link href="/contact/">Ask the team</Link> before you order, or read about the{' '}
            <Link href="/support/getting-started/#login-types">IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Tell the [True4K team](/contact/) what is connected to your TV and we suggest the smoothest option. The [login types article](/support/getting-started/#login-types) compares the choices too."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
