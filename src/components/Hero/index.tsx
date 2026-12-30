import { MapBackground } from "../Background/MapBackground";
import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

export function Hero() {
    const { t } = useTranslation();

    return (
        <section id="top" className="hero" aria-labelledby="hero-title">
            <div className="hero-layout editorial-shell">
                <div className="hero-copy">
                    <p className="eyebrow">{t('hero.profession')}</p>
                    <h1 id="hero-title">{t('hero.title').replace(/\.$/, '')}</h1>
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
                    <div className="hero-socials">
                        <a href="https://linkedin.com/in/antonyoaraujo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-text/80 hover:text-primary">
                            <Linkedin size={17} aria-hidden="true" /> LinkedIn
                        </a>
                        <a href="https://github.com/antonyaraujo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-text/80 hover:text-primary">
                            <Github size={17} aria-hidden="true" /> GitHub
                        </a>
                        <a href="mailto:contato.antonyaraujo@gmail.com" className="inline-flex min-h-11 items-center gap-2 text-sm text-text/80 hover:text-primary">
                            <Mail size={17} aria-hidden="true" /> Email
                        </a>
                        <a href="tel:+5574999711770" className="inline-flex min-h-11 items-center gap-2 text-sm text-text/80 hover:text-primary">
                            <Phone size={17} aria-hidden="true" /> {t("hero.phone")}
                        </a>
                    </div>
                </div>
                <figure>
                    <MapBackground />
                    <figcaption>
                        <a href="#project-pegabus">Feira de Santana, BA · PegaBus <ArrowDown size={14} /></a>
                        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
