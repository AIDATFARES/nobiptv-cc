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

const title = 'NobIPTV Features: 4K IPTV, EPG Guide & 3 Logins';
const description =
  'NobIPTV, the best IPTV subscription for sport and movies, includes 50,000+ channels, 200,000+ VOD movies & series, 4K, an EPG guide and 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels arranged like a real TV guide',
    text: 'Each channel carries its logo and the programme currently on air, grouped by type and country. Flip between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'Now and next shown by the EPG', 'Favourites and recents in most apps'],
    image: '/images/player/nob-14.webp',
    alt: 'NobIPTV player with network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD titles for when live TV can wait',
    text: 'Films and shows sit on their own shelves with artwork and ratings. Episodes are split by season, and most players restart from the minute you left.',
    points: ['Movies and full series', 'Artwork, ratings and synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/nob-01.webp',
    alt: 'NobIPTV 4K series category with rows of series posters, years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login across TV, laptop and phone',
    text: 'Put the player on every device in the house. Your plan sets how many play together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 simultaneous screens', 'Smart TVs, sticks, MAG, phones and computers', 'A separate install guide for each device'],
    image: '/images/sections/nob-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running NobIPTV',
    w: 1200,
    h: 800,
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
        title="What a NobIPTV subscription includes"
        lead="NobIPTV combines live TV, a VOD library, a programme guide and three login types in one subscription. Here is what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan has" id="all-features-title">
            They are part of every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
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
          <SectionHead eyebrow="Login options" title="Three kinds of login" id="login-title">
            We send whichever type fits your device. The [getting started help](/support/getting-started/#login-details) goes into more detail on each.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, EPG and the VOD library load together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>A single web address that nearly every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump to the plans."
        primary={{ href: '/pricing/', label: 'Choose a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
