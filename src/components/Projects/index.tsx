import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";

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

function ProjectTechnologies({ project, label }: { project: Project; label: string }) {
    return (
        <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label={label}>
            {projectTechnologies[project.id].map((technology) => {
                const Icon = technologyIcons[technology];
                return (
                    <li key={technology} title={technology} className="grid h-9 w-9 place-items-center rounded-md border border-black/20 text-primary">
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

    return (
        <section id="projects" className="editorial-shell editorial-section">
            <div>
                <h2 className="editorial-heading">
                     {t('projects.title')}
                </h2>
                {editorialProjects.map(({ project, index }) => (
                    <article id={"project-" + project.id} key={project.id} className="featured-project">
                        <img src={project.image} alt="" loading="lazy" className="featured-project-image" />
                        <div className="featured-project-copy">
                            <p className="eyebrow">{t("projects.tag")}</p>
                            <h3 className="text-4xl font-bold tracking-tight sm:text-5xl">{project.title}</h3>
                            <p className="mt-3 max-w-sm leading-relaxed text-text/75">{project.description}</p>
                            <ProjectTechnologies project={project} label={t("projects.technologies")} />
                            <button type="button" className="editorial-button mt-5 rounded-lg" aria-haspopup="dialog" onClick={() => openProject(index)}>
                                {t("projects.viewDetails")} <ArrowUpRight size={17} aria-hidden="true" />
                            </button>
                        </div>
                    </article>
                ))}
                <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => !editorialProjects.some((feature) => feature.index === index) && (
                        <div key={project.id} className="project-tile">
                            <button
                                type="button"
                                aria-label={project.title}
                                aria-haspopup="dialog"
                                className="project-card block w-full rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                                onClick={() => openProject(index)}
                            >
                                <span className="preview">
                                    <img src={project.image} loading="lazy" alt={project.title}/>
                                </span>
                                <span className="tile-title">{project.title}<ArrowUpRight size={22}/></span>
                            </button>
                            <div className="project-tile-copy">
                                <p className="text-sm leading-relaxed text-text/75">{project.problem}</p>
                                <ProjectTechnologies project={project} label={t("projects.technologies")} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <dialog
                ref={dialogRef}
                aria-labelledby="project-dialog-title"
                aria-describedby="project-dialog-description"
                onClose={() => setSelectedIndex(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
                className="project-dialog m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-md border border-slate-300 bg-background text-text shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
            >
                <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-300 bg-background px-5 py-3 sm:px-8">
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
                <div className="px-5 py-6 text-base leading-relaxed text-text/80 sm:px-8">
                    <p id="project-dialog-description" className="max-w-[68ch]">{selectedProject?.description}</p>
                    {selectedProject?.image && (
                        <img src={selectedProject.image} alt="" className="mt-5 max-h-[38dvh] w-full rounded-lg border border-slate-300 bg-slate-200 object-contain" />
                    )}
                    {selectedProject && (
                        <dl className="mt-6 grid gap-5 rounded-lg bg-white p-4 sm:grid-cols-2 sm:p-5">
                            <div>
                                <dt className="font-semibold text-text">{t("projects.problem")}</dt>
                                <dd className="mt-1">{selectedProject.problem}</dd>
                            </div>
                            {selectedProject.contribution && (
                                <div>
                                    <dt className="font-semibold text-text">{t("projects.contribution")}</dt>
                                    <dd className="mt-1">{selectedProject.contribution}</dd>
                                </div>
                            )}
                        </dl>
                    )}
                    {selectedProject?.features?.length ? (
                        <section className="mt-7 border-t border-slate-300 pt-5" aria-labelledby="project-features-title">
                            <h4 id="project-features-title" className="font-semibold text-text">{t("projects.features")}</h4>
                            <ul className="mt-3 max-w-[68ch] list-disc space-y-3 pl-5 marker:text-slate-500">
                                {selectedProject.features.map(({ title, description }) => (
                                    <li key={title}><strong className="text-text">{title}</strong>{" "}{description}</li>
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
