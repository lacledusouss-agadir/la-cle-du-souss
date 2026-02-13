import { Link } from "react-router-dom";
import { useLanguage } from "../lib/LanguageContext";

export default function GestionLocative() {
  const { lang } = useLanguage();

  const services = [
    lang === "fr"
      ? "Relation locataire et suivi quotidien"
      : "Tenant relationship & day-to-day follow-up",
    lang === "fr"
      ? "Coordination des réparations et entretiens"
      : "Coordination of repairs & maintenance",
    lang === "fr"
      ? "Visites régulières du logement"
      : "Regular property check-ins",
    lang === "fr"
      ? "Reporting clair et communication transparente"
      : "Clear reporting & transparent communication",
    lang === "fr"
      ? "Gestion sereine, même à distance"
      : "Peace of mind, even remotely",
  ];

  return (
    <main className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink/80">
            <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
            {lang === "fr"
              ? "Gestion locative • Location longue durée"
              : "Property management • Long-term rentals"}
          </p>

          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-ink">
            {lang === "fr" ? "Gestion locative" : "Property Management"}
          </h1>

          <p className="mt-4 text-lg text-ink/80">
            {lang === "fr"
              ? "Une gestion locative sereine et durable : nous sécurisons votre investissement et simplifions votre quotidien avec une approche humaine, structurée et transparente."
              : "Calm and sustainable property management: we secure your investment and simplify your day-to-day with a human, structured, and transparent approach."}
          </p>
        </div>

        {/* Two columns */}
        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: narrative */}
          <section className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h2 className="text-2xl font-extrabold text-ink">
              {lang === "fr"
                ? "Un suivi sérieux, sans charge mentale"
                : "Reliable follow-up, zero mental load"}
            </h2>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Nous assurons le lien entre propriétaire et locataire, en veillant au bon déroulement de la location et au respect des engagements de chacun."
                : "We manage the relationship between owner and tenant, ensuring the rental runs smoothly and each party’s commitments are respected."}
            </p>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Notre mission : vous libérer du quotidien, anticiper les besoins et intervenir rapidement en cas de problème, tout en vous tenant informé(e) avec clarté."
                : "Our mission: free you from daily tasks, anticipate needs, respond quickly when issues arise, and keep you informed clearly."}
            </p>

            <p className="mt-4 text-ink/80 leading-relaxed">
              {lang === "fr"
                ? "Chaque bien est différent : nous adaptons notre accompagnement selon votre objectif (sécuriser, optimiser, déléguer) et la réalité du terrain."
                : "Every property is different: we tailor our support to your goals (secure, optimize, delegate) and to real on-the-ground needs."}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                {lang === "fr" ? "Demander un devis" : "Request a quote"}
              </Link>

              {/* Bouton doré premium : identique à ton style “Prendre contact” */}
              <Link
                to="/contact"
                className="inline-flex items-center justify-center
                           rounded-2xl px-6 py-3
                           font-semibold
                           text-[rgb(165,125,45)]
                           bg-[rgb(255,248,235)]
                           border border-[rgb(165,125,45)]
                           shadow-soft
                           transition-all duration-200
                           hover:bg-[rgb(248,238,215)]
                           hover:shadow-md"
              >
                {lang === "fr" ? "Prendre contact" : "Contact us"}
              </Link>
            </div>

            <p className="mt-6 text-sm text-ink/70">
              {lang === "fr"
                ? "Devis sur mesure selon votre bien, votre situation et le niveau de délégation souhaité."
                : "Tailored quote depending on your property, situation, and desired level of delegation."}
            </p>
          </section>

          {/* Right: quick services */}
          <aside className="rounded-3xl border border-ink/10 bg-white p-8 md:p-10 shadow-soft">
            <h3 className="text-2xl font-extrabold text-ink">
              {lang === "fr" ? "Services en un coup d’œil" : "At-a-glance services"}
            </h3>

            <p className="mt-3 text-ink/75">
              {lang === "fr"
                ? "L’essentiel de ce que nous prenons en charge :"
                : "The essentials we handle for you:"}
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {services.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-gray-50 p-4 shadow-soft"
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
                {lang === "fr" ? "Question rapide ?" : "Quick question?"}
              </h4>
              <p className="mt-2 text-ink/75 text-sm">
                {lang === "fr"
                  ? "Envoyez un message écrit ou vocal sur WhatsApp, nous vous répondons rapidement."
                  : "Send a text or voice message on WhatsApp — we’ll reply quickly."}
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
