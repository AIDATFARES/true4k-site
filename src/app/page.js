import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'True4K IPTV Provider: 4K, 50,000+ Channels & Free Trial';
const description =
  'True4K: the best IPTV subscription if you watch in 4K. Get 50,000+ channels and 200,000+ VOD titles, a free trial and help on WhatsApp 24/7.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: split layout, photo on the left half, copy on the right half */}
      <section className="tk-hero" aria-labelledby="hero-title">
        <div className="tk-hero__media">
          <Image
            src="/images/hero-true4k-home.webp"
            alt="Two smiling friends on a light sofa with a remote and a jar of popcorn, ready to watch TV with a True4K IPTV subscription"
            fill
            sizes="(max-width: 860px) 100vw, 50vw"
            priority
            unoptimized
            className="tk-hero__img"
          />
        </div>
        <div className="tk-hero__copy">
          <p className="tk-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV plans from ${homeFrom}` : 'The True4K IPTV service'}
          </p>
          <h1 id="hero-title">True4K IPTV: sport, films and box sets in sharp 4K</h1>
          <p className="lead">
            True4K puts <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title VOD library on <Link href="/devices/">the TV, stick or phone you already own</Link>. Find your device in the <Link href="/installation/">install guides</Link>, then test the picture with a free trial before you spend anything.
          </p>
          <div className="btn-row">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
          <ul className="hero-facts" aria-label="Quick facts">
            <li><Icon name="check" /> TV guide included</li>
            <li><Icon name="check" /> 1, 2 or 3 screens</li>
            <li><Icon name="check" /> WhatsApp help 24/7</li>
          </ul>
        </div>
      </section>

      {/* Facts strip (the only section between hero and plans) */}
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

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose the True4K plan that fits your home" id="plans-title">
            Whichever plan you take, you get the whole [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [round-the-clock support](/support/). Only the length and the screens differ, and the monthly price falls as the plan gets longer.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you can watch */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live channels and on-demand shelves, sorted by topic" id="cats-title">
            Football, basketball, films, news, children’s TV and channels from other countries each have their own group, so tonight’s match or the next episode is a couple of taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Posters */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Movies & series" title="A cover wall of films and shows, any time you like" id="vod-title">
            More than 200,000 movies and series sit on demand next to the live channels. These are a few of the covers you will scroll past:
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="In the app" title="What a True4K channel list looks like on a TV" id="gallery-title">
            These captures come from a real player app: live games next to the schedule, regional stations, film folders and series shelves. All of it is part of one [True4K plan](/pricing/), and the [channels page](/channels/) explains how the groups work.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Looking for one particular channel?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask us if that channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title">
            Nobody has to visit your home, and there is no dish or rented box. A [supported device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Runs on the screens already in your home" id="devices-title">
            True4K plays on a [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build your own IPTV business on True4K</h2>
              <p className="lead">
                Buy credits in bulk, add your clients in your own panel and decide your own prices. One credit pays for one month on one connection, and the first pack holds {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> for adding, renewing and tracking client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> between {packs[0].credits} and {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the True4K team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions people ask before subscribing" id="faq-title">
              The most common questions, answered in a few lines. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something still unclear?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth reads before you buy 4K IPTV" id="blog-title">
            Practical articles written by the True4K team. Everything we have published is on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your first match could be on tonight"
        text="Choose a plan now, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View True4K plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Request a free trial"
      />
    </>
  );
}
