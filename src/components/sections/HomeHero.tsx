import { Link } from "react-router-dom";

export default function HomeHero() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden flex items-center">
      {/* Background image */}
      <img
        src="/photos/hero.jpg"
        alt="Agadir - La Clé du Souss"
        className="absolute inset-0 h-full w-full object-cover
                   brightness-115 contrast-115 saturate-115"
      />

      {/* Overlay contraste (lisibilité texte) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/15" />

      {/* Petite touche brand (subtile) */}
      <div className="absolute inset-0 bg-primary/10" />

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="max-w-2xl text-white">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
            Agadir • Région Souss Massa
          </p>

          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight">
            La Clé du Souss
          </h1>

          <p className="mt-2 text-4xl md:text-6xl font-extrabold text-primary">
            Solutions immobilières
          </p>

          <p className="mt-6 max-w-2xl text-white/90 text-lg md:text-xl">
            Conciergerie, gestion locative longue durée, sous-location professionnelle et
            accompagnement travaux
          </p>

          <p className="mt-3 text-white/85 text-lg">Un suivi sérieux et transparent</p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/demande-devis" className="btn-primary">
              Demander un devis
            </Link>

            <Link
              to="/contact"
              className="btn-gold"
            >
              Prendre contact
            </Link>
          </div>

          {/* Trust chips */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur">
              <span className="text-[rgb(165,125,45)] font-semibold">✓</span> Réactivité
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur">
              <span className="text-[rgb(165,125,45)] font-semibold">✓</span> Transparence
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur">
              <span className="text-[rgb(165,125,45)] font-semibold">✓</span> Suivi & qualité
            </div>
          </div>

          <p className="mt-6 text-sm text-white/75">
            Devis sur mesure selon votre bien et vos objectifs.
          </p>
        </div>
      </div>
    </section>
  );
}
