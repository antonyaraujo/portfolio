import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
    const { t } = useTranslation();

    return (
        <section id="contact" className="editorial-shell editorial-section">
            <h2 className="editorial-heading">{t('contact.title')}</h2>
            <div className="flex flex-wrap items-start justify-between gap-6">
                <p className="max-w-xl leading-relaxed text-text/75">{t('contact.description')}</p>
                <a href="mailto:contato.antonyaraujo@gmail.com" className="editorial-button">
                    {t('contact.button')} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}
