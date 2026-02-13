import { usePageSeo } from "../lib/usePageSeo";
import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

export default function Travaux() {
  const { lang } = useLanguage();

  usePageSeo(
    lang === "fr"
      ? "Accompagnement travaux — La Clé du Souss"
      : "Works support — La Clé du Souss",
    lang === "fr"
      ? "Accompagnement travaux à Agadir : artisans, devis, planning, suivi et contrôle qualité jusqu’à la réception."
      : "Works support in Agadir: craftsmen, quotes, scheduling, follow-up and quality checks until handover."
  );

  const services = [
    lang === "fr"
      ? "Analyse des besoins et conseils personnalisés"
      : "Needs analysis & tailored advice",
    lang === "fr"
      ? "Mise en relation avec des artisans locaux"
      : "Connection with trusted local craftsmen",
    lang === "fr"
      ? "Suivi du planning et des interventions"
      : "Schedule tracking & coordination",
    lang === "fr"
      ? "Contrôle de la qualité des travaux"
      : "Quality checks throughout the project",
    lang === "fr"
      ? "Compte-rendu régulier de l’avancement"
      : "Regular progress updates",
  ];

  return (
    <main className="bg-primary/5">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink/80">
            <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
            {lang === "fr"
              ? "Accompagnement travaux • Suivi de A à Z"
              : "Works support • End-to-end follow-up"}
          </p>

          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-ink">
            {lang === "fr" ? "Accompagnement travaux" : "Works Support"}
          </h1>

          <p className="mt-4 text-lg text-ink/80">
            {lang === "fr"
              ? "Un accompagnement travaux en toute confiance : nous coordonnons les intervenants et suivons les étapes clés pour que vous avanciez sereinement, même à distance."
              : "Works support you can trust: we coordinate stakeholders and track key steps so you can move forward with peace of mind, even remotely."}
          </p>
        </div>

        {/* Two columns */}
        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: narrative */}
          <section className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h2 className="text-2xl font-extrabold text-ink">
              {lang === "fr"
                ? "Vous déléguez, nous pilotons"
                : "You delegate, we manage"}
            </h2>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Rénover, aménager ou remettre un logement en état peut vite devenir complexe, surtout lorsque l’on n’est pas sur place."
                : "Renovating, fitting out, or restoring a property can quickly become complex — especially when you’re not on site."}
            </p>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Nous vous accompagnons de la définition du besoin jusqu’à la réception, en coordonnant les artisans, en suivant le planning et en contrôlant les points clés."
                : "We support you from defining needs to final handover: coordinating craftsmen, tracking timelines, and checking key milestones."}
            </p>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Vous restez informé(e) avec des retours réguliers, des photos si nécessaire, et une communication claire tout au long du chantier."
                : "You stay informed with regular updates, photos when needed, and clear communication throughout the project."}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                {lang === "fr" ? "Demander un devis" : "Request a quote"}
              </Link>

              <Link to="/contact" className="btn-gold">
                {lang === "fr" ? "Prendre contact" : "Contact us"}
              </Link>
            </div>

            <p className="mt-6 text-sm text-ink/70">
              {lang === "fr"
                ? "Devis sur mesure selon la nature des travaux et le niveau de suivi souhaité."
                : "Tailored quote based on the scope of work and the desired level of follow-up."}
            </p>
          </section>

          {/* Right: quick services */}
          <aside className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h3 className="text-2xl font-extrabold text-ink">
              {lang === "fr" ? "Services en un coup d’œil" : "At-a-glance services"}
            </h3>

            <p className="mt-3 text-ink/75">
              {lang === "fr"
                ? "Les points clés que nous prenons en charge :"
                : "Key points we handle:"}
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {services.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-primary/5 p-4 shadow-soft"
                >
                  <span className="mt-1 text-[rgb(165,125,45)] font-semibold text-lg">
                    ✦
                  </span>
                  <p className="text-ink/80">{item}</p>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-10 rounded-3xl border border-ink/10 bg-white p-6">
              <h4 className="font-extrabold text-ink">
                {lang === "fr"
                  ? "Vous avez un projet en tête ?"
                  : "Have a project in mind?"}
              </h4>
              <p className="mt-2 text-ink/75 text-sm">
                {lang === "fr"
                  ? "Écrivez-nous sur WhatsApp (message écrit ou vocal) pour nous expliquer votre besoin."
                  : "Message us on WhatsApp (text or voice) to describe your needs."}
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
