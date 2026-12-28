import { Icon } from './Icons';

export default function PricingPlans({ copy }) {
  if (!copy) return null;

  return (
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
  );
}
