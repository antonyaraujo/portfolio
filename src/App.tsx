import { useTranslation } from "react-i18next";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";

import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { SocialLinks } from "./components/SocialLinks";

export default function App() {
  const { t, i18n } = useTranslation();

  return (
    <>


      <Header />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <div className="profile-grid editorial-shell">
          <Education />
          <Skills />
          <section id="interests" className="profile-interests editorial-section" aria-labelledby="interests-title">
            <img src="/tordo.svg" width="92" height="92" className="float-right ml-4 mb-3 w-16 sm:w-24"
              alt={i18n.resolvedLanguage === "pt" ? "Tordo de Jogos Vorazes" : "The Hunger Games Mockingjay"} />
            <h2 id="interests-title" className="editorial-heading">{t('interests.title')}</h2>
            <p className="max-w-3xl leading-relaxed text-text/75">{t('interests.description')}</p>
          </section>
        </div>
        <Contact />
        <footer className="site-footer editorial-shell flex flex-wrap items-center justify-between gap-4 border-t border-black/20 py-6 text-sm text-text/75">
          <a href="#top" className="hover:text-primary">antony.dev</a>

          <SocialLinks />
        </footer>
      </main>
    </>
  )
}
