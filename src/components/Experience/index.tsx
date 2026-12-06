import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export function Experience() {
    const { t } = useTranslation();

    const sectionVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
    };

    return (
        <section id="experience" className="editorial-shell editorial-section">
            <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
               >
                <motion.h2
                    variants={itemVariants}
                    className="editorial-heading">
                    {t('experiences.title')}
                </motion.h2>
                <div>
                    {(t('experiences.items', { returnObjects: true }) as { position: string; date: string; description: string; decision: string }[]).map((item, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.03,
                                boxShadow: '0 0 25px rgba(88, 136, 255, 0.24)',
                                transition: { duration: 0.3 }
                            }}
                            className="trajectory-stop border-t border-[#252c3a] py-6">
                            <div className="flex flex-col md:flex-row justify-between gap-2 mb-3">
                                <h3 className="text-xl font-semibold text-text">{item.position}</h3>
                                <p className="text-sm text-primary">{item.date}</p>
                            </div>
                            <p className="max-w-3xl leading-relaxed text-text/75">{item.description}</p>
                            <p className="mt-4 max-w-3xl border-l border-primary/50 pl-4 text-sm leading-relaxed text-text/80">
                                <strong className="text-primary">{t("experiences.decision")}</strong>{" "}{item.decision}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
