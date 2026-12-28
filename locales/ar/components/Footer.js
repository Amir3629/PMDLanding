import { PHONE_NUMBERS } from '@/data/contact';
import Logo from './Logo';
import { productAreas } from "@/locales/ar/data/site";
export default function Footer() {
  return <footer className="footer">
      <div className="container footerGrid">
        <div className="footerBrand">
          <Logo />
          <p>منصة تشغيل واحدة للمطاعم تجمع العمليات والحجوزات والطلبات والمطبخ وإدارة قائمة الطعام والمدفوعات ونمو الضيوف والتحليلات وإدارة الفريق والتكاملات.</p>
          <div className="footerContact">
            <span className="footerContactLabel">اتصل بنا</span>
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
          <h4>المنتج</h4>
          {productAreas.map(item => <a href={item.href} key={item.title}>{item.title}</a>)}
        </div>

        <div>
          <h4>استكشف</h4>
          <a href="/ar/platform">نظرة عامة على المنتج</a>
          <a href="/ar/integrations">التكاملات</a>
          <a href="/ar/restaurant-types">إعدادات المطاعم</a>
          <a href="/ar/how-it-works">كيف يعمل</a>
          <a href="/ar/implementation">التنفيذ</a>
          <a href="/ar/support">الدعم</a>
          <a href="/ar/security">الأمان والبيانات</a>
          <a href="/ar/resources">الأدلة والمساعدة</a>
          <a href="/ar/pricing">الأسعار</a>
          <a href="/ar/company">الشركة</a>
          <a href="/ar/contact">احجز عرضًا توضيحيًا</a>
        </div>
      </div>
      <div className="container footerBottom"><span>© 2026 PayMyDine.</span><span>تشغيل المطعم، دورًا بعد دور.</span></div>
    </footer>;
}
