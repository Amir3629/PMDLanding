import DeviceConfigurator from '@/components/DeviceConfigurator';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('de', '/hardware/configure', {
  title: 'Restaurant-Hardware konfigurieren',
  description:
    'Stellen Sie Ihr PayMyDine Hardware-Setup zusammen: POS-Terminals, Kioske, Küchenbildschirme, Zahlungsterminals und Add-ons auswählen und eine persönliche Anfrage senden.'
});

export default function HardwareConfigurePage() {
  return <DeviceConfigurator locale="de" />;
}
