import DeviceConfigurator from '@/components/DeviceConfigurator';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('ar', '/hardware/configure', {
  title: 'إعداد أجهزة المطعم',
  description:
    'أنشئ إعداد أجهزة PayMyDine الخاص بك: اختر نقاط البيع والأكشاك وشاشات المطبخ وطرفيات الدفع والإضافات ثم أرسل تكوينك للحصول على عرض سعر مخصص.'
});

export default function HardwareConfigurePage() {
  return <DeviceConfigurator locale="ar" />;
}
