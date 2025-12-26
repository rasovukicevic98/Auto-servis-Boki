import { useState } from "react";
import { useTranslation } from "react-i18next";

function Header() {
  const { t, i18n } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languages = [
    { code: "me", label: "MNE" },
    { code: "en", label: "ENG" },
    { code: "rus", label: "RUS" },
    { code: "alb", label: "ALB" },
  ];

  const currentLang =
    languages.find((l) => l.code === i18n.language) || languages[0];

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setIsLangOpen(false);
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-14">
          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-12 font-semibold absolute left-1/2 -translate-x-1/2">
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-red-600"
            >
              {t("aboutUs")}
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-red-600"
            >
              {t("services")}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-red-600"
            >
              {t("contact")}
            </button>
          </nav>

          {/* Language selector */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="px-3 py-2 bg-gray-100 rounded-md text-sm font-bold uppercase flex items-center gap-1"
            >
              {currentLang.label}
              <svg
                className={`w-4 h-4 transition ${
                  isLangOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 bg-white md:bg-black rounded-md shadow-lg overflow-hidden z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`block w-full text-left px-4 py-2 text-sm font-bold uppercase
  text-gray-800 md:text-white
  hover:bg-gray-100 md:hover:bg-gray-800
  transition
  ${i18n.language === lang.code ? "bg-gray-100 md:bg-gray-900" : ""}
`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-3 text-center font-semibold">
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full"
            >
              {t("aboutUs")}
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full"
            >
              {t("services")}
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full"
            >
              {t("contact")}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
