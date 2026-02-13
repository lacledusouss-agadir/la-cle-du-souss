import { useLanguage } from "../../lib/LanguageContext";

export default function DevisForm() {
  const { lang, t } = useLanguage();

  return (
    <form
      action="mailto:lacledusouss@gmail.com"
      method="POST"
      encType="text/plain"
      className="space-y-5"
    >
      <input
        className="w-full border p-3 rounded"
        required
        name="Name"
        placeholder={lang === "fr" ? "Nom complet" : "Full name"}
      />
      <input
        className="w-full border p-3 rounded"
        required
        type="email"
        name="Email"
        placeholder="Email"
      />
      <input
        className="w-full border p-3 rounded"
        required
        type="tel"
        name="Phone"
        placeholder={lang === "fr" ? "Téléphone / WhatsApp" : "Phone / WhatsApp"}
      />

      <select className="w-full border p-3 rounded" required name="Service">
        <option value="">{lang === "fr" ? "Service souhaité" : "Service requested"}</option>
        <option>{lang === "fr" ? "Conciergerie" : "Concierge"}</option>
        <option>{lang === "fr" ? "Gestion locative" : "Property management"}</option>
        <option>{lang === "fr" ? "Accompagnement travaux" : "Construction support"}</option>
        <option>{lang === "fr" ? "Sous-location professionnelle" : "Professional subletting"}</option>
      </select>

      <textarea
        className="w-full border p-3 rounded"
        required
        name="Project"
        rows={6}
        placeholder={
          lang === "fr"
            ? "Décrivez votre bien (type, localisation, surface) et vos attentes..."
            : "Describe your property (type, location, size) and your needs..."
        }
      />

      <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold" type="submit">
        {t.quote.send}
      </button>

      <p className="text-sm text-center text-gray-500">{t.quote.note}</p>
    </form>
  );
}
