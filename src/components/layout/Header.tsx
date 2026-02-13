import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../lib/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
       {/* Logo (badge flottant) */}
<Link to="/" className="nav-left" aria-label={t.siteName}>
  <span className="logo-badge">
    <img
      src="/lacle-du-souss.png"
      alt={t.siteName}
      className="logo-img"
    />
  </span>
</Link>

        {/* Liens (centre) */}
        <nav className="nav-links">
          <Link to="/" className="nav-link">{t.nav.home}</Link>
          <Link to="/conciergerie" className="nav-link">{t.nav.concierge}</Link>
          <Link to="/gestion-locative" className="nav-link">{t.nav.management}</Link>
          <Link to="/accompagnement-travaux" className="nav-link">{t.nav.works}</Link>
          <Link to="/sous-location-pro" className="nav-link">Sous-location pro</Link>
          <Link to="/contact" className="nav-link">{t.nav.contact}</Link>
        </nav>

        {/* Actions (droite) */}
        <div className="nav-actions">
          <Link
  to="/demande-devis"
  className="btn-primary-sm whitespace-nowrap min-w-[160px] text-center"
>
  {t.nav.quote}
</Link>

          <a
            href="https://wa.me/2126XXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp-sm"
          >
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="btn-gold-sm"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </div>

        {/* Burger mobile */}
        <button
          className="md:hidden text-2xl justify-self-end"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          ☰
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="md:hidden bg-white border-t border-ink/10 px-6 py-6 space-y-4">
          <Link to="/" onClick={() => setOpen(false)} className="block">{t.nav.home}</Link>
          <Link to="/conciergerie" onClick={() => setOpen(false)} className="block">{t.nav.concierge}</Link>
          <Link to="/gestion-locative" onClick={() => setOpen(false)} className="block">{t.nav.management}</Link>
          <Link to="/accompagnement-travaux" onClick={() => setOpen(false)} className="block">{t.nav.works}</Link>
          <Link to="/sous-location-pro" onClick={() => setOpen(false)} className="block">Sous-location pro</Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="block">{t.nav.contact}</Link>

          <div className="pt-3 flex flex-col gap-3">
            <Link to="/demande-devis" onClick={() => setOpen(false)} className="btn-primary">
              {t.nav.quote}
            </Link>

            <a href="https://wa.me/2126XXXXXXXX" target="_blank" rel="noreferrer" className="btn-whatsapp">
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "en" : "fr")}
              className="btn-gold w-full"
            >
              {lang === "fr" ? "English version" : "Version française"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
