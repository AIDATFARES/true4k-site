import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'True4K Free Trial: Test 4K IPTV Before You Pay';
const description =
  'True4K free trial: test 50,000+ channels, 200,000+ VOD titles and the 4K picture of the best IPTV subscription on your own TV. No card is needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in a short form', text: 'Tell us your device, your player app and the channels you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it on WhatsApp', text: 'The form opens WhatsApp with your answers already typed. All you do is press send.' },
  { icon: 'play', title: 'Watch first, decide later', text: 'We reply with a test login, and you see how the picture holds up on your TV and your connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test True4K on your own TV, free"
        lead="The only test that matters happens in your living room, with your TV, your broadband and the channels you really watch. True4K offers a free trial on request, with no card and no obligation. Choose a [plan](/pricing/) afterwards, and only if you liked what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">What the trial looks like</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Prepare with the <Link href="/blog/iptv-free-trial-checklist/">trial checklist</Link> and the <Link href="/installation/">install guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial questions</span>
            <h2 id="tfaq-title">Good to know about the trial</h2>
            <p>Still curious? <Link href="/contact/">Message the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
