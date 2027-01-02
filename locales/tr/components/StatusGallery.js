import { homeStatusCards, imageGroups } from '@/locales/tr/data/site';

export function StatusGallery() {
  return (
    <section className="section statusSection">
      <div className="container">
        <div className="splitHeading">
          <div>
            <span className="eyebrow">
              Canlı durum verisi, Yapay Zeka içeriğine dönüşür
            </span>

            <h2>
              Her ekip güncel durumu görür.
            </h2>
          </div>

          <p>
            Sipariş, hazırlık ve ödemeler bağlı kalır. Yönetim gecikmeleri anında görür.
          </p>
        </div>

        <div className="statusGrid">
          {homeStatusCards.map((card, index) => (
            <article
              className={`statusCard statusCard${index + 1}`}
              key={card.title}
            >
              <img src={card.image} alt="" loading="lazy" />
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
    '/site-assets/exhibition-2027-v3/01-point-of-sale.webp',
    '/site-assets/exhibition-2027-v3/02-kitchen-display.webp',
    '/site-assets/exhibition-2027-v3/03-reservations.webp',
    '/site-assets/exhibition-2027-v3/04-digital-menu.webp',
    '/site-assets/exhibition-2027-v3/05-payments.webp',
    '/site-assets/exhibition-2027-v3/06-inventory.webp',
    '/site-assets/exhibition-2027-v3/07-sales-reports.webp',
    '/site-assets/exhibition-2027-v3/08-qr-ordering.webp',
    '/site-assets/exhibition-2027-v3/09-shift-planning.webp',
    '/site-assets/exhibition-2027-v3/10-multi-location.webp',
  ];

  return (
    <section className="photoMarquee" aria-label="Restorandan anlar">
      <div className="marqueeTrack">
        {[...images, ...images].map((src, index) => (
          <div className="marqueePhoto" key={`${src}-${index}`}>
            <img src={src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
