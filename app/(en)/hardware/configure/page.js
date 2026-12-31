import DeviceConfigurator from '@/components/DeviceConfigurator';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('en', '/hardware/configure', {
  title: 'Configure Your Restaurant Hardware',
  description:
    'Build your PayMyDine hardware setup: choose POS terminals, kiosks, kitchen displays, payment terminals and add-ons, then send your configuration for a personalised quote.'
});

export default function HardwareConfigurePage() {
  return <DeviceConfigurator locale="en" />;
}
