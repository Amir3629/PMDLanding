import { PHONE_NUMBERS } from '@/data/contact';
import Logo from './Logo';
import { productAreas } from '@/locales/tr/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div className="footerBrand">
          <Logo />
          <p>Restoran operasyonları, rezervasyonlar, sipariş, mutfak ve menü yönetimi, ödemeler, müşteri artışı, analiz, takım yönetimi ve entegrasyonlar için tek bir işletim platformu.</p>
          <div className="footerContact">
            <span className="footerContactLabel">Bizi arayın</span>
            <div className="footerContactLinks">
              {PHONE_NUMBERS.map((phone) => (
                <a href={phone.href} key={phone.href}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </div>

        </div>
        <div>
          <h4>Ürün</h4>
          {productAreas.map((item) => <a href={item.href} key={item.title}>{item.title === 'PayMyDine Yapay Zeka' ? 'PayMyDine YZ' : item.title}</a>)}
        </div>

        <div>
          <h4>Keşfedin</h4>
          <a href="/tr/platform">Ürüne genel bakış</a>
          <a href="/tr/integrations">Entegrasyonlar</a>
          <a href="/tr/restaurant-types">Restoran kurulumları</a>
          <a href="/tr/how-it-works">Nasıl çalışır?</a>
          <a href="/tr/implementation">Kurulum ve devreye alma</a>
          <a href="/tr/support">Destek</a>
          <a href="/tr/security">Güvenlik ve veri</a>
          <a href="/tr/resources">Rehberler ve yardım</a>
          <a href="/tr/pricing">Fiyatlama</a>
          <a href="/tr/company">Şirket</a>
          <a href="/tr/contact">Tanıtım talep et</a>
        </div>
      </div>
      <div className="container footerBottom"><span>© 2026 PayMyDine.</span><span>Restoran operasyonları, rollere göre.</span></div>
    </footer>
  );
}
