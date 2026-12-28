import PageHero from '@/locales/tr/components/PageHero';
import PricingPlans from '@/components/PricingPlans';
import CTA from '@/locales/tr/components/CTA';
import { pricingPlans } from '@/data/pricingPlans';

export const metadata = {
  title: 'Restoran Yazılımı Fiyatları ve Paketleri',
  description: 'PayMyDine restoran yazılımı paketleri: Essential ₺990, Professional ₺1.990 ve AI Premium ₺3.990/ay. Özellikleri karşılaştırın ve size uygun paketi seçin.'
};

const factors = [
  ['Restoran ve şube kapsamı', 'Yapılandırmanın desteklemesi gereken şube sayısı, salon karmaşıklığı, servis modeli, sipariş kanalları ve çalışma ortamları.'],
  ['Donanım ve seçilen ürün alanları', 'Hangi PayMyDine cihazlarının ve ürün alanlarının şimdi dahil olduğu, hangilerinin daha sonra planlandığı ve hangi mevcut sistemlerin ana veri kaynağı olarak kalacağı.'],
  ['Rol ve erişim kapsamı', '6 rol bazlı çalışma alanından hangilerinin gerektiği, yetkilerin nasıl farklılaştığı ve kaç ekip veya şubenin bu görünümlere ihtiyaç duyduğu.'],
  ['Entegrasyon ve kurulum çalışması', 'Desteklenen POS, ödeme, muhasebe veya teslimat bağlantıları ile yapılandırma, veri taşıma, doğrulama ve ekip hazırlığı.']
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Aylık yazılım paketleri"
        title="Restoranınız için sade fiyatlar."
        intro="Essential ile başlayın, Professional veya AI Premium'a yükseltin. Her aşama için net aylık yazılım paketleri."
        image="/site-assets/extra/qr-couple.webp"
        accent="green"
      />
      <PricingPlans copy={pricingPlans.tr} />
      <section className="section pricingSection">
        <div className="container">
          <div className="sectionHeading centerHeading">
            <span className="eyebrow">Yazılım paketinin ötesinde</span>
            <h2>Kurulumunuzu dört unsur şekillendirir.</h2>
            <p>Donanım, entegrasyonlar, veri taşıma ve şube sayısı ayrıca değerlendirilir.</p>
          </div>
          <div className="pricingFactorGrid">
            {factors.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>
      <CTA
        title="Net restoran kapsamınızla fiyat teklifi isteyin."
        body="Şubelerinizi, ürün alanlarını, rolleri, mevcut sistemleri ve kurulum ihtiyaçlarını paylaşın."
        primaryLabel="Fiyat Teklifi İsteyin"
        primaryHref="/tr/contact"
        secondaryLabel="6 Kurulum Aşamasını Görün"
        secondaryHref="/tr/implementation"
      />
    </>
  );
}
