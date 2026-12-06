import { useTranslation } from "react-i18next";
import { motion, Variants } from "framer-motion";
import { stacks } from "../../constants/stacks";

export function Skills() {
    const { t } = useTranslation();

    const sectionVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 }
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
    };

    return (
        <section id="skills" className="editorial-shell editorial-section">
            <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
               >
                <motion.h2
                    variants={itemVariants}
                    className="editorial-heading">
                    {t('stacks.title')}
                </motion.h2>
                <motion.p variants={itemVariants} className="mb-6 max-w-3xl leading-relaxed text-text/75">
                    {t('stacks.foundation')}
                </motion.p>
                <motion.ul
                    variants={sectionVariants}
                    className="flex flex-wrap gap-2">
                    {stacks.map(({ stack, icone: Icon }) => (
                        <motion.li
                            key={stack}
                            title={stack}
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.1,
                                y: -5,
                                backgroundColor: "rgba(0, 255, 149, 0.1)",
                                boxShadow: "0 0 15px rgba(0, 255, 149, 0.2)",
                                transition: { duration: 0.3 }
                            }}
                            className="grid h-12 w-12 place-items-center border border-[#303a50] text-text">
                            <Icon size={24} aria-hidden="true" />
                            <span className="sr-only">{stack}</span>
                        </motion.li>
                    ))}
                </motion.ul>
            </motion.div>
        </section>
    );
}
