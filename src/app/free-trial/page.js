import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NobIPTV Free Trial: Test 4K IPTV Before You Pay';
const description =
  'NobIPTV free trial: test the best IPTV subscription with 50,000+ channels and 200,000+ VOD movies & series in 4K on your own TV before paying. No card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Complete the form', text: 'Tell us your device, your player and what you want to test. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Hit send', text: 'WhatsApp opens with your answers already typed. All that is left is to send.' },
  { icon: 'play', title: 'Watch and decide', text: 'Trial access comes back to you in the chat. Judge the picture on your own screen and line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test NobIPTV free on your own TV"
        lead="The only test that counts happens in your living room, with your TV, your internet and the channels you actually watch. NobIPTV gives a free trial on request, with no card and no strings. Pick a [plan](/pricing/) afterwards only if it suits you."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Three steps to your trial</h2>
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
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Make the test count: skim the <Link href="/blog/pick-the-right-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> beforehand.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">About the trial</span>
            <h2 id="tfaq-title">Trial questions answered</h2>
            <p>Anything else? <Link href="/contact/">Write to the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
