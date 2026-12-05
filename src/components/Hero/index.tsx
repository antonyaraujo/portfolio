import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
    const { t } = useTranslation();

    return (
        <section id="top" className="hero editorial-shell" aria-labelledby="hero-title">
            <div className="hero-copy">
                <p className="hero-role">{t('hero.subtitle')}</p>
                <h1 id="hero-title">{t('hero.title')}</h1>
                <p className="hero-description">{t('hero.description')}</p>
                <div className="hero-actions">
                    <a className="editorial-button" href="#projects">
                        {t('navbar.projects')} <ArrowDown size={17} aria-hidden="true" />
                    </a>
                    <a className="editorial-link" href="#contact">
                        {t('hero.button')} <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                </div>
            </div>
            <div className="hero-portrait">
                <img src="/avatar.png" alt="Antony Araújo" fetchPriority="high" />
                <p className="hero-status">{t('hero.available')}</p>
            </div>
        </section>
    );
}
