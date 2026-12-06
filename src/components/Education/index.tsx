import { useTranslation } from "react-i18next";
import { academics } from "../../constants/academics";

export function Education() {
    const { t } = useTranslation();

    return (
        <section id="education" className="editorial-shell editorial-section" aria-labelledby="education-title">
            <h2 id="education-title" className="editorial-heading">{t('navbar.education')}</h2>
            <ul className="grid gap-x-6 md:grid-cols-2">
                {academics.map((institution) => (
                    <li key={institution.id} className="trajectory-stop flex items-start gap-4 border-t border-[#252c3a] py-6">
                        <img src={institution.image} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-md bg-white object-contain p-2" />
                        <div>
                            <h3 className="text-lg font-semibold">{institution.description} ({institution.id.toUpperCase()})</h3>
                            <p className="mt-2 text-text/75">{t('education.' + institution.id, { defaultValue: institution.position })}</p>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="border-t border-[#252c3a] pt-6">
                <h3 className="text-lg font-semibold">{t('education.researchTitle')}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-text/75">{t('education.researchDescription')}</p>
            </div>
        </section>
    );
}
