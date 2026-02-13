import { usePageSeo } from "../lib/usePageSeo";
import PageShell from "../components/layout/PageShell";
import { useLanguage } from "../lib/LanguageContext";

export default function Contact() {
  const { lang, t } = useLanguage();

  usePageSeo(
    "Contact — La Clé du Souss",
    lang === "fr"
      ? "Contactez La Clé du Souss : réponse rapide par email ou WhatsApp."
      : "Contact La Clé du Souss: quick reply by email or WhatsApp."
  );

  return (
    <PageShell
      title={lang === "fr" ? "Contact" : "Contact"}
      subtitle={
        lang === "fr"
          ? "Expliquez-nous votre besoin, on vous répond rapidement."
          : "Tell us what you need — we’ll get back to you quickly."
      }
    >
      <form
        action="mailto:lacledusouss@gmail.com"
        method="POST"
        encType="text/plain"
        className="space-y-5"
      >
        <input
          className="w-full border border-ink/15 p-3 rounded-2xl"
          required
          name="Name"
          placeholder={lang === "fr" ? "Nom complet" : "Full name"}
        />

        <input
          className="w-full border border-ink/15 p-3 rounded-2xl"
          required
          type="email"
          name="Email"
          placeholder="Email"
        />

        <input
          className="w-full border border-ink/15 p-3 rounded-2xl"
          required
          type="tel"
          name="Phone"
          placeholder={lang === "fr" ? "Téléphone / WhatsApp" : "Phone / WhatsApp"}
        />

        <textarea
          className="w-full border border-ink/15 p-3 rounded-2xl"
          name="Message"
          rows={5}
          placeholder={lang === "fr" ? "Votre message" : "Your message"}
        />

        <button className="w-full btn-primary" type="submit">
          {t.contact.send}
        </button>
      </form>
    </PageShell>
  );
}
