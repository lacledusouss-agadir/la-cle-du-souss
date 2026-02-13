import { Link } from "react-router-dom";
import { useLanguage } from "../../lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="text-sm text-gray-600">
          © {new Date().getFullYear()} {t.siteName}
        </div>

        <div className="flex flex-col md:flex-row gap-4 text-sm">
          <a href="mailto:lacledusouss@gmail.com" className="hover:underline">
            lacledusouss@gmail.com
          </a>
          <Link to="/mentions-legales" className="hover:underline">
            {t.nav.legal}
          </Link>
        </div>
      </div>
    </footer>
  );
}
