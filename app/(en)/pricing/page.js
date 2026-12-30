import PageHero from '@/components/PageHero';
import PricingPlans from '@/components/PricingPlans';
import CTA from '@/components/CTA';
import { metadataForRoute } from '@/lib/seo';
import { pricingPlans } from '@/data/pricingPlans';
import { headers } from 'next/headers';

async function isTurkeyHost() {
  const h = await headers();
  const host = (h.get('x-forwarded-host') || h.get('host') || '')
    .split(',')[0]
    .trim()
    .split(':')[0]
    .toLowerCase();
  return host === 'www.paymydine.com.tr' || host === 'paymydine.com.tr';
}

export async function generateMetadata() {
  if (!(await isTurkeyHost())) {
    return metadataForRoute('en', '/pricing');
  }
  return metadataForRoute('en', '/pricing', {
    title: 'Restaurant Software Pricing and Plans',
    description:
      'PayMyDine restaurant software plans: Essential ₺990, Professional ₺1.990 and AI Premium ₺3.990 per month. Compare features and choose the right plan.'
  });
}

const factors = [
  ['Restaurant and location scope', 'The number of locations, floor complexity, service model, order channels and environments that the configuration must support.'],
  ['Hardware and selected product areas', 'Which PayMyDine devices and product areas are included now, which are planned later and which current systems remain authoritative.'],
  ['Role and access scope', 'Which of the 6 role workspaces are required, how permissions differ and how many teams or locations need each view.'],
  ['Integration and implementation work', 'The supported POS, payment, accounting or delivery connections plus configuration, migration, validation and team preparation.']
];

export default async function PricingPage() {
  const copy = (await isTurkeyHost()) ? pricingPlans.enTry : pricingPlans.en;
  return (
    <>
      <PageHero
        eyebrow="Monthly software plans"
        title="Simple pricing for your restaurant."
        intro="Start with Essential, upgrade to Professional or AI Premium. Clear monthly software plans for every stage."
        image="/site-assets/extra/qr-couple.webp"
        accent="green"
      />
      <PricingPlans copy={copy} />
      <section className="section pricingSection">
        <div className="container">
          <div className="sectionHeading centerHeading">
            <span className="eyebrow">Beyond the software plan</span>
            <h2>Four things shape your setup.</h2>
            <p>Hardware, integrations, data migration and the number of locations are scoped separately.</p>
          </div>
          <div className="pricingFactorGrid">
            {factors.map(([title, body], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA
        title="Get a quote for your setup."
        body="Share your locations, chosen modules and existing systems."
        primaryLabel="Request pricing"
        primaryHref="/contact"
        secondaryLabel="See the 6 implementation stages"
        secondaryHref="/implementation"
      />
    </>
  );
}
