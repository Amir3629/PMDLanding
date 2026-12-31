import DeviceConfigurator from '@/components/DeviceConfigurator';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('tr', '/hardware/configure', {
  title: 'Restoran Donanımınızı Yapılandırın',
  description:
    'PayMyDine donanım kurulumunuzu oluşturun: POS terminalleri, kiosklar, mutfak ekranları, ödeme terminalleri ve ek hizmetleri seçin, size özel teklif için yapılandırmanızı gönderin.'
});

export default function HardwareConfigurePage() {
  return <DeviceConfigurator locale="tr" />;
}
