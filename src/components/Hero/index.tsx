import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
    const { t } = useTranslation();

    return (
        <section id="top" className="hero" aria-labelledby="hero-title">
            <div className="hero-copy editorial-shell">
                <h1 id="hero-title">{t('hero.title')}</h1>
                <p className="hero-role">{t('hero.subtitle')}</p>
                <p className="hero-description">{t('hero.description')}</p>
                <div className="hero-actions">
                    <a className="editorial-button" href="#projects">
                        {t('hero.viewProjects')} <ArrowDown size={17} aria-hidden="true" />
                    </a>
                    <a className="editorial-link" href="#contact">
                        {t('navbar.contact')} <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
