import { useLanguage } from "../lib/LanguageContext";

const MentionsLegales = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 max-w-4xl mx-auto px-4 py-16 space-y-10">
        <h1 className="text-4xl font-bold">{t.legal.title}</h1>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">
            {lang === "fr" ? "Mentions légales" : "Legal notice"}
          </h2>
          <p>{lang === "fr" ? "Ce site est édité par La Clé du Souss." : "This website is published by The Key of Souss."}</p>
          <p>
            Email :{" "}
            <a className="text-primary underline" href="mailto:lacledusouss@gmail.com">
              lacledusouss@gmail.com
            </a>
          </p>
          <p>{t.legal.host}</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold">
            {lang === "fr" ? "Politique de confidentialité" : "Privacy policy"}
          </h2>
          <p>
            {lang === "fr"
              ? "Les informations envoyées via les formulaires (nom, email, téléphone, message) sont utilisées uniquement pour répondre à vos demandes."
              : "Information submitted through forms (name, email, phone, message) is used only to respond to your requests."}
          </p>
          <p>
            {lang === "fr"
              ? "Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à l’adresse ci-dessus."
              : "You can request access, correction or deletion of your data by emailing the address above."}
          </p>
        </section>
      </main>
    </div>
  );
};

export default MentionsLegales;
