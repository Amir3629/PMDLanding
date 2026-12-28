import { Fragment } from 'react';
import { Icon } from './Icons';
import PlanSignupButton from './PlanSignupButton';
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

  const compareGroups = copy.plans.flatMap((plan, planIndex) =>
    plan.groups.map((group) => ({
      ...group,
      planIndex
    }))
  );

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
                  <PlanSignupButton
                    plan={plan}
                    locale={locale}
                    perMonth={copy.perMonth}
                  />
                </div>

                <p className="pmdPlanIncludes">{plan.includes}</p>

                <a className="pmdPlanCompareLink" href="#compare-plans">
                  {copy.compareLabel}
                  <span aria-hidden="true">↓</span>
                </a>
              </article>
            ))}
          </div>

          <p className="pmdPlanNote">{copy.note}</p>

          <div className="pmdCompareBlock" id="compare-plans">
            <div className="sectionHeading centerHeading pmdCompareHeading">
              <span className="eyebrow">{copy.tableEyebrow}</span>
              <h2>{copy.tableTitle}</h2>
              <p>{copy.tableIntro}</p>
            </div>

            <div className="pmdCompareScroll">
              <table className="pmdCompareTable">
                <caption className="pmdSrOnly">{copy.tableTitle}</caption>
                <thead>
                  <tr>
                    <th scope="col">{copy.featureColumn}</th>
                    {copy.plans.map((plan) => (
                      <th scope="col" key={plan.id || plan.name}>
                        <span>{plan.name}</span>
                        <strong>{plan.price}</strong>
                        <em>{copy.perMonth}</em>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareGroups.map((group) => (
                    <Fragment key={group.title}>
                      <tr className="pmdCompareGroupRow">
                        <th scope="colgroup" colSpan={copy.plans.length + 1}>
                          {group.title}
                        </th>
                      </tr>
                      {group.items.map((item) => (
                        <tr key={`${group.title}-${item}`}>
                          <th scope="row">{item}</th>
                          {group.planIndex === 0 ? (
                            <td
                              colSpan={copy.plans.length}
                              className="pmdCompareAllCell"
                            >
                              <span className="pmdCompareAll">
                                <span className="pmdCompareYes">
                                  <Icon name="check" size={14} />
                                </span>
                                {copy.allPlansLabel}
                              </span>
                            </td>
                          ) : (
                            copy.plans.map((plan, columnIndex) => {
                              const included = columnIndex >= group.planIndex;
                              return (
                                <td
                                  key={plan.id || plan.name}
                                  className={included ? 'isIncluded' : 'isMuted'}
                                >
                                  {included ? (
                                    <span
                                      className="pmdCompareYes"
                                      aria-label={copy.includedLabel}
                                    >
                                      <Icon name="check" size={14} />
                                    </span>
                                  ) : (
                                    <span
                                      className="pmdCompareNo"
                                      aria-label={copy.notIncludedLabel}
                                    >
                                      —
                                    </span>
                                  )}
                                </td>
                              );
                            })
                          )}
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
