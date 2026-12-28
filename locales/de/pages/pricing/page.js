import PageHero from "@/locales/de/components/PageHero";
import PricingPlans from '@/components/PricingPlans';
import CTA from "@/locales/de/components/CTA";
import { metadataForRoute } from '@/lib/seo';
import { pricingPlans } from '@/data/pricingPlans';
export const metadata = metadataForRoute('de', '/pricing');
const factors = [["Restaurant- und Standortumfang", "Anzahl der Standorte, Komplexität des Bodens, Servicemodell, Bestellkanäle und Umgebungen, die die Konfiguration unterstützen muss."], ["Hardware und ausgewählte Produktbereiche", "Welche PayMyDine-Geräte und Produktbereiche jetzt enthalten sind, welche später geplant sind und welche aktuellen Systeme maßgeblich bleiben."], ["Rolle und Zugangsumfang", "Welche der 6 Rollen-Arbeitsbereiche erforderlich sind, wie sich die Berechtigungen unterscheiden und wie viele Teams oder Standorte jede Ansicht benötigen."], ["Integrations- und Umsetzungsarbeiten", "Die unterstützten Kassensystem, Zahlungs-, Buchhaltungs- oder Lieferverbindungen sowie Konfiguration, Migration, Validierung und Teamvorbereitung."]];
export default function PricingPage() {
  return <>
      <PageHero eyebrow={"Monatliche Software-Pakete"} title={"Einfache Preise für Ihr Restaurant."} intro={"Starten Sie mit Essential und wechseln Sie zu Professional oder AI Premium. Klare monatliche Software-Pakete für jede Phase."} image="/site-assets/extra/qr-couple.webp" accent="green" />
      <PricingPlans copy={pricingPlans.de} />
      <section className="section pricingSection">
        <div className="container">
          <div className="sectionHeading centerHeading">
            <span className="eyebrow">Über das Software-Paket hinaus</span>
            <h2>Vier Punkte prägen Ihr Setup.</h2>
            <p>Hardware, Integrationen, Datenmigration und die Anzahl der Standorte werden separat abgestimmt.</p>
          </div>
          <div className="pricingFactorGrid">
            {factors.map(([title, body], index) => <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>)}
          </div>
        </div>
      </section>
      <CTA title={"Angebot für Ihr Restaurant anfordern."} body={"Teilen Sie uns Standorte, gewünschte Module und vorhandene Systeme mit."} primaryLabel={"Anfragepreis"} primaryHref="/de/contact" secondaryLabel={"Siehe die 6 Umsetzungsphasen"} secondaryHref="/de/implementation" />
    </>;
}
