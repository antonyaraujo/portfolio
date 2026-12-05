import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Menu, X } from "lucide-react";

const sections = ["projects", "experience", "education", "skills", "contact"];
const languages = [
    { code: "en", label: "English" },
    { code: "pt", label: "Português" },
];

export function Header() {
    const { i18n, t } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);

    return (
        <header
            className="site-header fixed inset-x-0 top-0 z-30 border-b border-[#252c3a] bg-background/95 backdrop-blur-md"
            onKeyDown={(event) => {
                if (event.key === "Escape" && isMenuOpen) {
                    setIsMenuOpen(false);
                    menuButton.current?.focus();
                }
            }}
        >
            <div className="editorial-shell site-header-layout">
                <a href="#top" className="site-brand" onClick={() => setIsMenuOpen(false)}>
                    antony<span>.dev</span>
                </a>

                <div className="site-header-controls">
                    <div className="site-languages" role="group" aria-label={t("navbar.language")}>
                        {languages.map(({ code, label }) => (
                            <button
                                key={code}
                                type="button"
                                lang={code}
                                aria-label={label}
                                aria-pressed={i18n.resolvedLanguage === code}
                                onClick={() => void i18n.changeLanguage(code)}
                            >
                                {code.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <button
                        ref={menuButton}
                        type="button"
                        className="site-menu-toggle"
                        aria-expanded={isMenuOpen}
                        aria-controls="site-navigation"
                        aria-label={t(isMenuOpen ? "navbar.closeMenu" : "navbar.openMenu")}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                    </button>
                </div>

                <nav
                    id="site-navigation"
                    className="site-navigation"
                    data-open={isMenuOpen}
                    aria-label={t("navbar.navigation")}
                >
                    {sections.map((section) => (
                        <a key={section} href={"#" + section} onClick={() => setIsMenuOpen(false)}>
                            {t("navbar." + section)}
                        </a>
                    ))}
                    <a
                        className="site-resume"
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {t("navbar.resume")} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </header>
    );
}
