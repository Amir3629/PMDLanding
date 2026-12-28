import { Icon } from './Icons';
import JsonLd from './JsonLd';
import { absoluteUrl, localisedPath } from '@/lib/seo';

function priceValue(value) {
  const cleaned = String(value || '')
    .replace(/[^\d.,]/g, '')
    .replace(/\./g, '')
    .replace(/,/g, '.');
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : undefined;
}

export default function PricingPlans({ copy }) {
  if (!copy) return null;

  const locale = copy.contactHref.startsWith('/tr')
    ? 'tr'
    : copy.contactHref.startsWith('/de')
      ? 'de'
      : copy.contactHref.startsWith('/ar')
        ? 'ar'
        : 'en';
  const currency = locale === 'tr' ? 'TRY' : 'EUR';
  const plansUrl = absoluteUrl(localisedPath(locale, '/pricing'));
  const offersSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${plansUrl}#plans`,
    name: 'PayMyDine software plans',
    url: plansUrl,
    itemListElement: copy.plans.map((plan, index) => {
      const price = priceValue(plan.price);
      return {
        '@type': 'Offer',
        position: index + 1,
        name: `PayMyDine ${plan.name}`,
        description: plan.summary,
        price,
        priceCurrency: currency,
        availability: 'https://schema.org/InStock',
        url: plansUrl,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: currency,
          unitCode: 'MON',
          unitText: 'month',
          billingDuration: 'P1M'
        },
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'PayMyDine',
          applicationCategory: 'BusinessApplication'
        }
      };
    })
  };

  return (
    <>
      <JsonLd data={offersSchema} />
      <section className="section pmdPlansSection" id="plans">
      <div className="container">
        <div className="sectionHeading centerHeading">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>

        <div className="pmdPlansGrid">
          {copy.plans.map((plan) => (
            <article
              className={`pmdPlanCard${plan.featured ? ' isFeatured' : ''}`}
              key={plan.id || plan.name}
            >
              <div className="pmdPlanHead">
                {plan.featured && copy.featuredLabel ? (
                  <span className="pmdPlanBadge">{copy.featuredLabel}</span>
                ) : null}
                <h3>{plan.name}</h3>
                <p className="pmdPlanSummary">{plan.summary}</p>
                <div className="pmdPlanPrice">
                  <strong>{plan.price}</strong>
                  <span>{copy.perMonth}</span>
                </div>
                <a className="button pmdPlanCta" href={copy.contactHref}>
                  {copy.cta}
                  <Icon name="arrow" size={16} />
                </a>
              </div>

              <p className="pmdPlanIncludes">{plan.includes}</p>

              <div className="pmdPlanGroups">
                {plan.groups.map((group) => (
                  <div className="pmdPlanGroup" key={group.title}>
                    <h4>{group.title}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <Icon name="check" size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="pmdPlanNote">{copy.note}</p>
      </div>
      </section>
    </>
  );
}
