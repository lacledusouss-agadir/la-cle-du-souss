import { usePageSeo } from "../lib/usePageSeo";
import { Link } from "react-router-dom";

export default function SousLocationPro() {
  usePageSeo(
    "Sous-location professionnelle — La Clé du Souss",
    "Louez votre bien en longue durée à une entreprise qui l’exploite en courte durée : contrat pro, entretien régulier, préavis plus souple selon conditions."
  );

  return (
    <main className="bg-[rgb(252,249,244)]">
      {/* Header section */}
      <section className="border-b bg-white/70">
        <div className="max-w-7xl mx-auto px-4 py-14">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-4 py-2 text-sm text-ink shadow-soft">
              <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
              Sous-location professionnelle
            </p>

            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold text-ink">
              Louez à une entreprise, gagnez en tranquillité.
            </h1>

            <p className="mt-4 text-lg text-ink/70">
              Vous louez votre bien en longue durée à une entreprise qui exploite ensuite le logement
              en courte durée. Vous profitez d’un cadre professionnel, d’un suivi régulier et d’une
              solution sans gestion au quotidien.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                Demander une étude
              </Link>

              <Link to="/contact" className="btn-gold">
                Prendre contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[rgb(252,249,244)]">
        <div className="max-w-7xl mx-auto px-4 py-14">
          {/* 2 columns */}
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Left: Explication pédagogique */}
            <div className="rounded-3xl border bg-white p-8 md:p-10 shadow-soft">
              <h2 className="text-2xl md:text-3xl font-extrabold text-ink">
                Comment ça marche ?
              </h2>

              <div className="mt-6 space-y-4 text-ink/75 leading-relaxed">
                <p>La sous-location professionnelle est une formule simple :</p>

                <div className="rounded-2xl border border-gold/25 bg-[rgb(255,248,235)] p-5">
                  <p className="font-semibold text-ink">
                    1) Vous louez votre bien en longue durée à une entreprise
                  </p>
                  <p className="mt-1 text-ink/70">
                    Un contrat professionnel encadre la location (loyer, conditions, préavis, état du bien).
                  </p>

                  <div className="mt-4 h-px bg-gold/20" />

                  <p className="mt-4 font-semibold text-ink">
                    2) L’entreprise exploite ensuite le logement en courte durée
                  </p>
                  <p className="mt-1 text-ink/70">
                    Elle gère l’activité (voyageurs, ménage, linge, logistique) et vous n’avez pas à intervenir.
                  </p>
                </div>
              </div>

              <h3 className="mt-10 text-xl font-bold text-ink">
                Les avantages pour vous
              </h3>

              <ul className="mt-5 space-y-3 text-ink/75">
                {[
                  "Un loyer régulier, versé chaque mois.",
                  "Aucune gestion de voyageurs, ni d’imprévus.",
                  "Un cadre contractuel professionnel clair.",
                  "Un préavis souvent plus souple qu’une location classique (selon contrat).",
                  "Un bien entretenu régulièrement (ménage fréquent, suivi de l’état).",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 border border-gold/25 text-[rgb(165,125,45)]">
                      ✦
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-2xl border border-ink/10 bg-white p-5">
                <p className="text-sm text-ink/70">
                  <span className="font-semibold text-ink">Objectif :</span> un équilibre entre rentabilité,
                  sécurité et tranquillité, avec un suivi sérieux et transparent.
                </p>
              </div>
            </div>

            {/* Right: Encadré “Exemple réel” élégant */}
            <ExampleReelCard />
          </div>

          {/* For who + reassurance */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border bg-white p-8 shadow-soft">
              <h3 className="text-xl font-bold text-ink">Pour qui ?</h3>
              <ul className="mt-5 space-y-3 text-ink/75">
                {[
                  "Propriétaires qui veulent sécuriser leurs revenus sans gérer.",
                  "Investisseurs cherchant une solution stable et encadrée.",
                  "Personnes à distance (résidence à l’étranger, autre ville…).",
                  "Propriétaires souhaitant garder une souplesse de reprise du bien.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border bg-white p-8 shadow-soft">
              <h3 className="text-xl font-bold text-ink">État du bien</h3>
              <p className="mt-4 text-ink/75 leading-relaxed">
                Le logement est suivi et entretenu régulièrement pour l’accueil des voyageurs.
                Vous conservez un bien fonctionnel, propre et prêt à être restitué conformément aux
                engagements contractuels.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link to="/demande-devis" className="btn-primary">
                  Vérifier l’éligibilité
                </Link>
                <Link to="/contact" className="btn-gold">
                  Poser une question
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 rounded-3xl border bg-white p-8 md:p-10 shadow-soft flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink">
                Vous avez un bien à Agadir ?
              </h3>
              <p className="mt-2 text-ink/70">
                Donnez-nous l’adresse, le type de bien et vos objectifs : on vous propose un cadre clair et adapté.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/demande-devis" className="btn-primary">
                Demander une étude
              </Link>
              <Link to="/contact" className="btn-gold">
                Prendre contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/** Encadré “Exemple réel” (haut de gamme) */
function ExampleReelCard() {
  return (
    <aside className="rounded-3xl border bg-white shadow-soft overflow-hidden">
      <div className="relative p-8 md:p-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-gold/15" />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-4 py-2 text-sm text-ink shadow-soft">
            <span className="h-2 w-2 rounded-full bg-[rgb(165,125,45)]" />
            Exemple réel
          </p>

          <h3 className="mt-5 text-2xl md:text-3xl font-extrabold text-ink">
            Appartement T2 à Agadir
          </h3>

          <p className="mt-3 text-ink/70 leading-relaxed">
            Vous avez un T2 bien situé, mais vous ne souhaitez pas gérer les réservations, le ménage,
            le linge et les imprévus.
          </p>
        </div>
      </div>

      <div className="px-8 md:px-10 pb-10">
        <div className="rounded-2xl border border-ink/10 bg-white p-6">
          <h4 className="font-bold text-ink">La solution mise en place</h4>

          <div className="mt-4 space-y-4 text-ink/75">
            <div className="flex gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 border border-gold/25 text-[rgb(165,125,45)]">
                1
              </span>
              <p>
                <span className="font-semibold text-ink">Location longue durée</span> à une entreprise,
                via un <span className="font-semibold text-ink">contrat professionnel</span>.
              </p>
            </div>

            <div className="flex gap-3">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 border border-gold/25 text-[rgb(165,125,45)]">
                2
              </span>
              <p>
                L’entreprise exploite ensuite le logement en{" "}
                <span className="font-semibold text-ink">courte durée</span> (voyageurs, logistique, ménage).
              </p>
            </div>
          </div>

          <div className="mt-6 h-px bg-ink/10" />

          <h4 className="mt-6 font-bold text-ink">Ce que vous gagnez</h4>

          <ul className="mt-4 space-y-3 text-ink/75">
            {[
              "Loyer fixe et sécurisé chaque mois.",
              "Aucune gestion quotidienne.",
              "Préavis souvent plus court qu’une location classique (selon contrat).",
              "Entretien régulier du logement (accueil voyageurs, ménage fréquent).",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-gold/25 bg-[rgb(255,248,235)] p-5">
            <p className="text-sm text-ink/75">
              <span className="font-semibold text-ink">Important :</span> les conditions exactes (préavis, état du bien,
              garanties) dépendent du contrat professionnel. On vous explique tout clairement avant signature.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
