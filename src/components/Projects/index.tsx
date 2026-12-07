import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, Sparkles, X } from 'lucide-react';
import { FaJava } from "react-icons/fa";
import { SiVuedotjs, SiVite, SiReact, SiNextdotjs, SiTurso, SiMapbox, SiContentful, SiLaravel, SiMysql } from "react-icons/si";
import "./projects.css";

const technologyIcons = {
    "Vue": SiVuedotjs,
    "Vite": SiVite,
    "React": SiReact,
    "Next.js": SiNextdotjs,
    "Turso": SiTurso,
    "Antigravity": Sparkles,
    "Mapbox": SiMapbox,
    "Contentful": SiContentful,
    "Java": FaJava,
    "Laravel": SiLaravel,
    "MySQL": SiMysql,
};

const projectTechnologies = {
    pokedexgo: ["Vue", "Vite"],
    observatorio: ["React", "Next.js", "Turso", "Contentful", "Antigravity"],
    pegabus: ["React", "Next.js", "Turso", "Mapbox", "Antigravity"],
    plataformaecope: ["React"],
    ppbio: ["React"],
    willfall: ["Java"],
    buson: ["Laravel", "MySQL"],
} satisfies Record<string, (keyof typeof technologyIcons)[]>;

type Project = {
    id: keyof typeof projectTechnologies;
    title: string;
    description: string;
    problem: string;
    contribution?: string;
    features?: { title: string; description: string }[];
    icon?: string;
    image?: string;
    live?: string;
    repo?: string;
};

function ProjectArtwork({ project }: { project: Project }) {
    return (
        <div className="project-card-inner relative aspect-video w-full" aria-hidden="true">
            <div className="project-card-front absolute inset-0 flex items-center justify-center rounded-lg bg-[#162b56] p-6 text-center text-2xl font-bold text-white">
                {project.icon ? (
                    <img src={project.icon} alt="" className="h-24 w-3/4 object-contain brightness-0 invert" />
                ) : project.title}
            </div>
            <div className="project-card-back absolute inset-0 overflow-hidden rounded-lg bg-light-background">
                {project.image ? (
                    <img src={project.image} alt="" className="h-full w-full object-contain" />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <ExternalLink size={40} />
                    </div>
                )}
            </div>
        </div>
    );
}

function ProjectTechnologies({ project, label }: { project: Project; label: string }) {
    return (
        <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label={label}>
            {projectTechnologies[project.id].map((technology) => {
                const Icon = technologyIcons[technology];
                return (
                    <li key={technology} title={technology} className="grid h-9 w-9 place-items-center rounded-md border border-[#303a50] text-primary">
                        <Icon size={18} aria-hidden="true" />
                        <span className="sr-only">{technology}</span>
                    </li>
                );
            })}
        </ul>
    );
}

export function Projects() {
    const { t } = useTranslation();
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const projects = t('projects.items', { returnObjects: true }) as Project[];
    const editorialProjects = ["pegabus"].flatMap((id) => {
        const index = projects.findIndex((project) => project.id === id);
        return index < 0 ? [] : [{ project: projects[index], index }];
    });
    const openProject = (index: number) => {
        setSelectedIndex(index);
        dialogRef.current?.showModal();
    };

    const selectedProject = selectedIndex === null ? null : projects[selectedIndex];

    const sectionVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        },
    };

    const itemVariants: Variants = {
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
    };

    return (
        <section id="projects" className="editorial-shell editorial-section">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={sectionVariants}
               >
                <motion.h2
                    variants={itemVariants}
                    className="editorial-heading">
                     {t('projects.title')}
                </motion.h2>
                {editorialProjects.map(({ project, index }) => (
                    <motion.article id={"project-" + project.id} key={project.id} variants={itemVariants} className="featured-project">
                        <img src={project.image} alt="" loading="lazy" className="featured-project-image" />
                        <div className="featured-project-copy">
                            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h3>
                            <p className="mt-3 max-w-sm leading-relaxed text-text/75">{project.description}</p>
                            <ProjectTechnologies project={project} label={t("projects.technologies")} />
                            <button type="button" className="editorial-button mt-5 rounded-lg" aria-haspopup="dialog" onClick={() => openProject(index)}>
                                {t("projects.viewDetails")} <ArrowUpRight size={17} aria-hidden="true" />
                            </button>
                        </div>
                    </motion.article>
                ))}
                <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => !editorialProjects.some((feature) => feature.index === index) && (
                        <motion.div key={project.id} variants={itemVariants} className="project-tile">
                            <button
                                type="button"
                                aria-label={project.title}
                                aria-haspopup="dialog"
                                className="project-card block w-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                                onClick={() => openProject(index)}
                            >
                                <ProjectArtwork project={project} />
                            </button>
                            <div className="project-tile-copy">
                                <h3>{project.title}</h3>
                                <ProjectTechnologies project={project} label={t("projects.technologies")} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <dialog
                ref={dialogRef}
                aria-labelledby="project-dialog-title"
                aria-describedby="project-dialog-description"
                onClose={() => setSelectedIndex(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                className="project-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-xl border border-slate-300 bg-slate-100 text-slate-900 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
            >
                <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-300 bg-slate-100 px-5 py-3 sm:px-8">
                    <h3 id="project-dialog-title" className="py-1.5 text-xl font-bold sm:text-2xl">{selectedProject?.title}</h3>
                    <button
                        type="button"
                        aria-label={t('projects.close')}
                        onClick={() => dialogRef.current?.close()}
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-lg hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                        <X size={22} aria-hidden="true" />
                    </button>
                </header>
                <div className="px-5 py-6 text-base leading-relaxed text-slate-700 sm:px-8">
                    <p id="project-dialog-description" className="max-w-[68ch]">{selectedProject?.description}</p>
                    {selectedProject?.image && (
                        <img src={selectedProject.image} alt="" className="mt-5 max-h-[38dvh] w-full rounded-lg border border-slate-300 bg-slate-200 object-contain" />
                    )}
                    {selectedProject && (
                        <dl className="mt-6 grid gap-5 rounded-lg bg-white p-4 sm:grid-cols-2 sm:p-5">
                            <div>
                                <dt className="font-semibold text-slate-900">{t("projects.problem")}</dt>
                                <dd className="mt-1">{selectedProject.problem}</dd>
                            </div>
                            {selectedProject.contribution && (
                                <div>
                                    <dt className="font-semibold text-slate-900">{t("projects.contribution")}</dt>
                                    <dd className="mt-1">{selectedProject.contribution}</dd>
                                </div>
                            )}
                        </dl>
                    )}
                    {selectedProject?.features?.length ? (
                        <section className="mt-7 border-t border-slate-300 pt-5" aria-labelledby="project-features-title">
                            <h4 id="project-features-title" className="font-semibold text-slate-900">{t("projects.features")}</h4>
                            <ul className="mt-3 max-w-[68ch] list-disc space-y-3 pl-5 marker:text-slate-500">
                                {selectedProject.features.map(({ title, description }) => (
                                    <li key={title}><strong className="text-slate-900">{title}</strong>{" "}{description}</li>
                                ))}
                            </ul>
                        </section>
                    ) : null}
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                        {(selectedProject?.live || selectedProject?.repo) && (
                            <a href={selectedProject.live || selectedProject.repo} target="_blank" rel="noopener noreferrer" className="editorial-button rounded-lg">
                                {t('projects.viewProject')}
                                <ExternalLink size={18} aria-hidden="true" />
                            </a>
                        )}
                        {selectedProject?.live && selectedProject.repo && (
                            <a href={selectedProject.repo} target="_blank" rel="noopener noreferrer" aria-label={t('projects.viewRepository')} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                                <Github size={24} aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
            </dialog>
        </section>
    );
}
