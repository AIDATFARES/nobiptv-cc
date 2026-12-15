import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NobIPTV on Any Device: Firestick, Smart TV, Phone & PC';
const description =
  'NobIPTV, a top IPTV service with 50,000+ channels in 4K, runs on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, phones, Windows and Mac.';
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
        eyebrow="Supported devices"
        title="Which devices can run NobIPTV"
        lead="NobIPTV works inside player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can play it. Look up your device, see its app store and open the matching [install guide](/installation/). One plan covers every device, and the screen count limits how many play together."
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
            Yours not listed? Anything able to run a player that reads Xtream Codes or an M3U playlist should do. <Link href="/contact/">Ask the team</Link> before ordering, or read how <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device suits you?"
        text="Tell the [NobIPTV team](/contact/) what is connected to your TV and they will suggest the smoothest route. The [login help](/support/getting-started/#login-details) compares the options as well."
        primary={{ href: '/installation/', label: 'Browse the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
