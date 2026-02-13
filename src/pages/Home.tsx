import { usePageSeo } from "../lib/usePageSeo";
import { Link } from "react-router-dom";
import HomeHero from "../components/sections/HomeHero";
import HomeGallery from "../components/sections/HomeGallery";
import { useLanguage } from "../lib/LanguageContext";

const services = [
  {
    title: "Conciergerie",
    desc: "Gestion courte durée : check-in/out, ménage, linge, réassort.",
    to: "/conciergerie",
  },
  {
    title: "Gestion locative",
    desc: "Locations longue durée : suivi, coordination, relation locataire.",
    to: "/gestion-locative",
  },
  {
    title: "Accompagnement travaux",
    desc: "Artisans, devis, planning, suivi jusqu’à la réception.",
    to: "/accompagnement-travaux",
  },
  {
    title: "Sous-location pro",
    desc: "Solution clé en main : mise en place, exploitation, optimisation.",
    to: "/sous-location-pro",
  },
];

export default function Home() {
  const { lang } = useLanguage();

  usePageSeo(
    lang === "fr"
      ? "La Clé du Souss — Conciergerie & solutions immobilières à Agadir"
      : "La Clé du Souss — Concierge & property solutions in Agadir",
    lang === "fr"
      ? "Conciergerie courte durée, gestion locative longue durée, sous-location professionnelle et accompagnement travaux. Suivi sérieux et transparent."
      : "Short-term concierge, long-term property management, professional subletting, and works coordination. Serious, transparent follow-up."
  );

  return (
    <div className="bg-white">
      <HomeHero />

      {/* Services */}
      <section className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-ink">
                {lang === "fr" ? "Nos services" : "Our services"}
              </h2>
              <p className="mt-2 text-ink/70 max-w-2xl">
                {lang === "fr"
                  ? "Une offre claire pour répondre à vos besoins : courte durée, longue durée, travaux et sous-location."
                  : "A clear offer to meet your needs: short-term, long-term, works support and professional subletting."}
              </p>
            </div>

            <Link to="/demande-devis" className="btn-primary">
              {lang === "fr" ? "Demander un devis" : "Request a quote"}
            </Link>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="
                  group rounded-3xl border border-ink/10
                  bg-[rgb(255,252,247)]
                  p-6 shadow-soft
                  transition-all duration-200
                  hover:-translate-y-0.5 hover:shadow-md
                "
              >
                <h3 className="text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-ink/70 text-sm leading-relaxed">{s.desc}</p>

                <Link
                  to={s.to}
                  className="
                    mt-6 inline-flex items-center gap-2
                    text-sm font-semibold text-primary
                    underline underline-offset-4
                    decoration-primary/40
                    transition
                    group-hover:decoration-primary group-hover:gap-2.5
                  "
                >
                  {lang === "fr" ? "Découvrir" : "Learn more"}{" "}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeGallery />

      {/* CTA */}
      <section className="border-t bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="rounded-3xl border bg-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-soft">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink">
                {lang === "fr" ? "Parlons de votre bien" : "Let’s talk about your property"}
              </h3>
              <p className="mt-2 text-ink/70">
                {lang === "fr"
                  ? "Réponse rapide par email ou WhatsApp. Devis adapté à votre besoin."
                  : "Quick reply by email or WhatsApp. A quote tailored to your needs."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                {lang === "fr" ? "Demander un devis" : "Request a quote"}
              </Link>

              <Link to="/contact" className="btn-gold">
                {lang === "fr" ? "Contact" : "Contact"}
              </Link>

              <a
                href="https://wa.me/212759013401"
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
