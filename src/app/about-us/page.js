import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NobIPTV: About a 4K IPTV Service Built for Simplicity';
const description =
  'NobIPTV is a simple 4K IPTV service for the USA, Canada and Europe with 50,000+ channels and 200,000+ VOD titles. Meet the approach and the free trial.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are all public, so you choose with the full picture.' },
  { icon: 'devices', title: 'Hardware you own', text: 'It plays on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide per screen', text: 'Every [setup guide](/installation/) deals with one device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'People who answer', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About NobIPTV"
        lead="NobIPTV is a [4K IPTV service](/features/) for people who want live TV, sport and movies without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/nob-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we offer</h2>
            <p>
              Live channels and a VOD library delivered over your home internet in up to 4K. You put a player app on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up appears grouped by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              Written NobIPTV, though plenty of people type Nob IPTV, NOBIPTV or Nob TV, and all of those lead here. The idea behind it is the same as everything else we do: keep it easy. Most homes now watch on several screens at once and nobody wants a manual for that, so we keep <Link href="/pricing/">plans easy to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and explain each step in everyday words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="NobIPTV in numbers">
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
          <SectionHead eyebrow="How we work" title="Four principles we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Aimed at the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit beside packages from the rest of the world. Looking for something particular? See the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Room for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which brings a personal panel and credit packs priced by volume.
          </p>
          <h2>Respecting content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to the NobIPTV team?" text="Message us on WhatsApp before buying. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
