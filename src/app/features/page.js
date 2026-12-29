import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K Features: 4K Picture, TV Guide, 3 Screens';
const description =
  'True4K features in every plan of the best IPTV subscription: 50,000+ channels, 200,000+ VOD titles, 4K and Full HD, a TV guide and WhatsApp help 24/7.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide you can actually read',
    text: 'Channels are filed by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment with the remote and pin your favourites to the top of the list.',
    points: ['50,000+ live channels to choose from', 'What is on now and next, in the EPG', 'Favourites and recently watched in most apps'],
    image: '/images/player/tk-cap-06.webp',
    alt: 'True4K player listing city stations of a US network with the timeline guide below the live window',
    w: 1920,
    h: 974,
  },
  {
    eyebrow: 'On demand',
    title: 'A 200,000+ title VOD library for slow evenings',
    text: 'Films and series have their own sections, with posters, ratings and short summaries. Episodes run in season order, and most players resume at the minute you stopped.',
    points: ['Single films and complete box sets', 'Posters, ratings and plot summaries', 'Resume where you left off in most apps'],
    image: '/images/player/tk-cap-11.webp',
    alt: 'True4K film category with rows of posters sorted by date added',
    w: 1920,
    h: 953,
  },
  {
    eyebrow: 'Live sport',
    title: 'The right game, a few clicks away',
    text: 'Basketball, hockey, baseball, football and motorsport sit in separate groups, and many fixtures get a channel of their own, so the match you want is never buried in a long list.',
    points: ['League networks and single-game channels', 'Start times visible in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/tk-cap-04.webp',
    alt: 'True4K player with a European cup replay playing beside the list of replay channels',
    w: 1920,
    h: 974,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything a True4K subscription includes"
        lead="A True4K IPTV plan combines live TV, an on-demand library, a TV guide and three kinds of login. This page shows what each of them means on a normal evening, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every True4K plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="The login that matches your device" id="login-title">
            We send whichever login suits your device. The [login types article](/support/getting-started/#login-types) describes all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address plus a username and password. It loads the groups, the EPG and the VOD library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Meant for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it in.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own screen"
        text="Request a [free trial](/free-trial/), or go directly to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a trial"
      />
    </>
  );
}
