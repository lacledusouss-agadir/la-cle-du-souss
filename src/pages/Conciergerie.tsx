import { usePageSeo } from "../lib/usePageSeo";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

export default function Conciergerie() {
  const { lang } = useLanguage();

  usePageSeo(
    lang === "fr" ? "Conciergerie — La Clé du Souss" : "Concierge services — La Clé du Souss",
    lang === "fr"
      ? "Conciergerie à Agadir et dans le Souss : accueil voyageurs, ménage, linge, assistance et coordination. Un suivi sérieux et transparent."
      : "Concierge services in Agadir & Souss: check-in/out, cleaning, linen, guest assistance and maintenance coordination."
  );

  const services = [
    lang === "fr" ? "Accueil et départ des voyageurs" : "Guest check-in & check-out",
    lang === "fr" ? "Ménage professionnel & gestion du linge" : "Professional cleaning & linen management",
    lang === "fr" ? "Vérification du logement après chaque séjour" : "Property check after each stay",
    lang === "fr" ? "Assistance voyageurs pendant le séjour" : "Guest assistance during the stay",
    lang === "fr" ? "Coordination des interventions si nécessaire" : "Coordination of maintenance when needed",
  ];

  return (
    <main className="bg-[rgb(250,247,242)]">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm text-ink/80">
            <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
            {lang === "fr" ? "Conciergerie • Location courte durée" : "Concierge • Short-term rentals"}
          </p>

          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-ink">
            {lang === "fr" ? "Conciergerie" : "Concierge Services"}
          </h1>

          <p className="mt-4 text-lg text-ink/80">
            {lang === "fr"
              ? "Une conciergerie pensée pour votre tranquillité : nous prenons en charge votre location courte durée avec rigueur, réactivité et un vrai sens du détail."
              : "Concierge services designed for your peace of mind: we manage your short-term rental with rigor, responsiveness, and genuine attention to detail."}
          </p>
        </div>

        {/* Two columns */}
        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <section className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h2 className="text-2xl font-extrabold text-ink">
              {lang === "fr" ? "Une prise en charge complète" : "End-to-end management"}
            </h2>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Nous accompagnons les propriétaires de biens en location courte durée avec une prise en charge structurée : accueil des voyageurs, préparation du logement entre chaque séjour, et assistance si besoin."
                : "We support property owners in short-term rentals with a structured approach: guest welcome, home preparation between stays, and assistance whenever needed."}
            </p>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Notre présence locale à Agadir permet d’intervenir rapidement, d’anticiper les imprévus et de maintenir un niveau de qualité constant."
                : "Our local presence in Agadir allows us to respond quickly, anticipate the unexpected, and keep quality consistently high."}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                {lang === "fr" ? "Demander un devis" : "Request a quote"}
              </Link>

              {/* ✅ Bouton cohérent avec tout le site */}
              <Link to="/contact" className="btn-gold">
                {lang === "fr" ? "Prendre contact" : "Contact us"}
              </Link>
            </div>

            <p className="mt-6 text-sm text-ink/70">
              {lang === "fr"
                ? "Devis sur mesure selon votre bien, votre emplacement et vos objectifs."
                : "Tailored quote depending on your property, location and goals."}
            </p>
          </section>

          {/* Right */}
          <aside className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h3 className="text-2xl font-extrabold text-ink">
              {lang === "fr" ? "Services en un coup d’œil" : "At-a-glance services"}
            </h3>

            <p className="mt-3 text-ink/75">
              {lang === "fr" ? "Pour celles et ceux qui veulent aller à l’essentiel :" : "For those who want the essentials:"}
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {services.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-[rgb(250,247,242)] p-4 shadow-soft"
                >
                  <span className="mt-1 text-[rgb(165,125,45)] font-semibold text-lg">✦</span>
                  <p className="text-ink/80">{item}</p>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-10 rounded-3xl border border-ink/10 bg-white p-6">
              <h4 className="font-extrabold text-ink">
                {lang === "fr" ? "Besoin d’une réponse rapide ?" : "Need a quick reply?"}
              </h4>
              <p className="mt-2 text-ink/75 text-sm">
                {lang === "fr"
                  ? "Vous pouvez aussi nous écrire sur WhatsApp (message écrit ou vocal)."
                  : "You can also message us on WhatsApp (text or voice message)."}
              </p>

              <a
                href="https://wa.me/212XXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="mt-4 btn-whatsapp w-full"
              >
                WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
