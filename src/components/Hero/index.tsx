import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
    const { t } = useTranslation();
    const [routeOpen, setRouteOpen] = useState(false);

    return (
        <section id="top" className="hero" aria-labelledby="hero-title">
            <div className="hero-copy editorial-shell hero-layout">
            <div>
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
                <figure className="hero-route">
                    <div className="hero-route-map">
                        <svg viewBox="844 48 312 278" aria-hidden="true" className="block w-full">
                            <image href="/projects/pegabus.png" width="1280" height="720" className="hero-route-base" />
                            <polyline points="940,313 949,290 978,280 995,251 987,220 1009,203 1017,173 1041,148 1046,118 1036,94 1043,65" className={routeOpen ? "hero-route-line is-visible" : "hero-route-line"} />
                            <g className="hero-route-points">
                                <circle cx="940" cy="313" r="5" />
                                <circle cx="987" cy="220" r="5" />
                                <circle cx="1043" cy="65" r="5" />
                            </g>
                        </svg>
                    </div>
                    <figcaption className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm font-semibold">PegaBus · Feira de Santana</p>
                            <button type="button" className="editorial-link text-primary" aria-expanded={routeOpen} aria-controls="hero-route-details" onClick={() => setRouteOpen(!routeOpen)}>
                                {t(routeOpen ? 'hero.hideRoute' : 'hero.exploreRoute')}
                            </button>
                        </div>
                        <div id="hero-route-details" hidden={!routeOpen} className="border-t border-[#303a50] pt-3">
                            <p className="text-sm leading-relaxed text-text/80">{t('hero.routeDecision')}</p>
                            <a href="#project-pegabus" className="editorial-link mt-2 text-primary">
                                {t('projects.viewDetails')} <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
