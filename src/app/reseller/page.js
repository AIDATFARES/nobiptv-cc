import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NobIPTV Reseller Program: Panel & Credit Packs from $399';
const description =
  'NobIPTV reseller program: credit packs from $399, your own panel and your own prices. Resell 50,000+ channels and 200,000+ VOD titles in 4K with 24/7 backup.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, set the length and screens, then hand over the login.' },
  { icon: 'clock', title: 'Renew ahead of time', text: 'Extend live lines before they run out so clients never lose a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U link or a MAG portal, whichever your client’s device needs.' },
  { icon: 'coins', title: 'Credit balance', text: 'Check what is left of your credits and what a new line costs before you open it.' },
  { icon: 'gift', title: 'Test lines', text: 'Give prospects a short test before they pay, just as we do for direct customers.' },
  { icon: 'chat', title: 'Team backup', text: 'Message the NobIPTV team on WhatsApp 24/7 for anything the panel does not cover.' },
];

const creditCards = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'Watch the panel in action and ask your questions before spending anything.' },
  { title: 'Choose a credit pack', text: 'Select a pack below and send the request on WhatsApp.' },
  { title: 'Get panel access', text: 'Once payment is confirmed we send your reseller login.' },
  { title: 'Open the first line', text: 'Create a client line, pass on the details and send the client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell IPTV under your own name with NobIPTV"
        lead="A NobIPTV reseller gets a personal panel and a credit balance. You open client lines, renew them and decide what to charge. Your clients receive the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so you know your cost before each sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditCards.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label}</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span><strong>{r.months * n} credits</strong> for {n} screen{n > 1 ? 's' : ''}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your starting balance" id="packs-title">
            Larger packs lower the price per credit. Every pack is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="grid grid--5 pack-cards" style={{ marginTop: 32 }}>
            {packs.map((p) => (
              <div key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} a credit</p>
                <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Order on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Type in how many one-screen clients you expect and the monthly price you want to charge. Figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients may use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> at no cost. Buying just for your own home? The <Link href="/pricing/">standard plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Launch your own IPTV business"
        text="Request a demo or order your first credit pack on WhatsApp. Replies come day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Chat with the reseller team"
      />
    </>
  );
}
