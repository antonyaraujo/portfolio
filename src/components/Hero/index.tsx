import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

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
                <div className="mt-5 flex flex-wrap gap-2">
                    <a href="https://linkedin.com/in/antonyoaraujo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#303a50] px-3 text-sm text-text/80 hover:border-primary hover:text-primary">
                        <Linkedin size={17} aria-hidden="true" /> LinkedIn
                    </a>
                    <a href="https://github.com/antonyaraujo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#303a50] px-3 text-sm text-text/80 hover:border-primary hover:text-primary">
                        <Github size={17} aria-hidden="true" /> GitHub
                    </a>
                    <a href="mailto:contato.antonyaraujo@gmail.com" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#303a50] px-3 text-sm text-text/80 hover:border-primary hover:text-primary">
                        <Mail size={17} aria-hidden="true" /> Email
                    </a>
                    <a href="tel:+5574999711770" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#303a50] px-3 text-sm text-text/80 hover:border-primary hover:text-primary">
                        <Phone size={17} aria-hidden="true" /> {t("hero.phone")}
                    </a>
                </div>
            </div>
        </section>
    );
}
