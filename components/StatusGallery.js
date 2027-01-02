import { homeStatusCards, imageGroups } from '@/data/site';

export function StatusGallery() {
  return (

    <section className="section statusSection">

      <div className="container">

        <div className="splitHeading">

          <div>

            <span className="eyebrow">
              Live status becomes AI context
            </span>

            <h2>
              Every team sees the latest status.
            </h2>

          </div>

          <p>
            Orders, preparation and payments stay in sync. Managers can see exceptions without chasing updates.
          </p>

        </div>


        <div className="statusGrid">

          {homeStatusCards.map((card, index) => (

            <article
              className={`statusCard statusCard${index + 1}`}
              key={card.title}
            >

              <img
                src={card.image}
                alt=""
                loading="lazy"
              />

              <div className="statusCardShade" />

              <div className="statusCardCopy">

                <span>{card.eyebrow}</span>

                <h3>{card.title}</h3>

                <p>{card.body}</p>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>

  );
}


export function LifestyleMarquee() {

  const images = [
    '/site-assets/exhibition-2027-v2/01-point-of-sale.webp',
    '/site-assets/exhibition-2027-v2/02-kitchen-display.webp',
    '/site-assets/exhibition-2027-v2/03-reservations.webp',
    '/site-assets/exhibition-2027-v2/04-digital-menu.webp',
    '/site-assets/exhibition-2027-v2/05-payments.webp',
    '/site-assets/exhibition-2027-v2/06-inventory.webp',
    '/site-assets/exhibition-2027-v2/07-sales-reports.webp',
    '/site-assets/exhibition-2027-v2/08-qr-ordering.webp',
    '/site-assets/exhibition-2027-v2/09-shift-planning.webp',
    '/site-assets/exhibition-2027-v2/10-multi-location.webp',
  ];

  return (

    <section
      className="photoMarquee"
      aria-label="Restaurant moments"
    >

      <div className="marqueeTrack">

        {[...images, ...images].map((src, index) => (

          <div
            className="marqueePhoto"
            key={`${src}-${index}`}
          >

            <img
              src={src}
              alt=""
              loading="lazy"
            />

          </div>

        ))}

      </div>

    </section>

  );
}
