import { offerCards } from '@/locales/tr/data/site';
import { Icon } from './Icons';
import PosterCard from '@/components/PosterCard';
import { POSTER_IMAGES_BY_INDEX } from '@/data/posterCards';

export default function OfferGrid({ compact = false }) {
  return (
    <section
      className={`section offerSection ${compact ? 'compactSection' : ''}`}
      id="what-we-offer"
    >
      <div className="container">
        {!compact && (
          <div className="sectionHeading centerHeading">
            <span className="eyebrow">Birbirine bağlı 9 ürün alanı</span>
            <h2>Tek platform. Birbirine bağlı dokuz modül.</h2>
            <nav className="offerPosterIndex" aria-label="Modules">
              {offerCards.map((card, index) => (
                <a href={card.href} key={card.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {card.title}
                </a>
              ))}
            </nav>
          </div>
        )}

        <div className={`offerGrid offerGridVisual${compact ? '' : ' offerPosterStack'}`}>
          {offerCards.map((card, index) => (
            compact ? (
              <a className="offerCard offerCardWithImage" href={card.href} key={card.title}>
                <div className="offerCardMedia">
                  <img src={card.compactImage} alt="" loading="lazy" />
                </div>
                <div className="offerCardBody">
                  <span className="iconBubble"><Icon name={card.icon} /></span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <span className="cardLink">İş akışını inceleyin <Icon name="arrow" size={15} /></span>
                </div>
              </a>
            ) : (
              <PosterCard
                card={card}
                image={POSTER_IMAGES_BY_INDEX[index] || card.image}
                key={card.title}
              />
            )
          ))}
        </div>
      </div>
    </section>
  );
}
