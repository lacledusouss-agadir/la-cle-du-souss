import { useLanguage } from "../../lib/LanguageContext";

export default function ContactForm() {
  const { lang, t } = useLanguage();

  return (
    <form
      action="mailto:lacledusouss@gmail.com"
      method="POST"
      encType="text/plain"
      className="space-y-5"
    >
      <input className="w-full border p-3 rounded" required name="Name" placeholder={lang === "fr" ? "Nom complet" : "Full name"} />
      <input className="w-full border p-3 rounded" required type="email" name="Email" placeholder="Email" />
      <input className="w-full border p-3 rounded" required type="tel" name="Phone" placeholder={lang === "fr" ? "Téléphone / WhatsApp" : "Phone / WhatsApp"} />
      <textarea className="w-full border p-3 rounded" name="Message" rows={4} placeholder={lang === "fr" ? "Votre message" : "Your message"} />
      <button className="w-full bg-primary text-white py-3 rounded-xl font-semibold" type="submit">
        {t.contact.send}
      </button>
    </form>
  );
}
