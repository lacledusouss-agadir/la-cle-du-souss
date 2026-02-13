import { usePageSeo } from "../lib/usePageSeo";
import PageShell from "../components/layout/PageShell";
import DevisForm from "../components/forms/DevisForm";
import { useLanguage } from "../lib/LanguageContext";

export default function DemandeDevis() {
  const { lang, t } = useLanguage();

  usePageSeo(
    lang === "fr" ? "Demande de devis — La Clé du Souss" : "Request a quote — La Clé du Souss",
    lang === "fr"
      ? "Demandez un devis pour la conciergerie, la gestion locative, la sous-location pro ou l’accompagnement travaux à Agadir et dans le Souss."
      : "Request a quote for concierge services, long-term property management, professional subletting, or works supervision in Agadir & Souss."
  );

  return (
    <PageShell
      title={t.quote.title}
      subtitle={t.quote.subtitle}
          >
      <DevisForm />
    </PageShell>
  );
}
