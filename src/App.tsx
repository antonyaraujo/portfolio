import { useTranslation } from "react-i18next";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MapBackground } from "./components/Background/MapBackground";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { SocialLinks } from "./components/SocialLinks";

export default function App() {
  const { t } = useTranslation();

  return (
    <>

      <MapBackground />
      <Header />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <div className="profile-grid editorial-shell">
          <Education />
          <Skills />
          <section className="profile-interests editorial-section" aria-labelledby="interests-title">
            <h2 id="interests-title" className="editorial-heading">{t('interests.title')}</h2>
            <p className="max-w-3xl leading-relaxed text-text/75">{t('interests.description')}</p>
          </section>
        </div>
        <Contact />
        <footer className="site-footer editorial-shell flex flex-wrap items-center justify-between gap-4 border-t border-[#252c3a] py-6 text-sm text-text/75">
          <a href="#top" className="hover:text-primary">antony.dev</a>
          <a href="https://www.openstreetmap.org/copyright" className="text-xs text-text/65 hover:text-primary">
            © OpenStreetMap contributors
          </a>
          <SocialLinks />
        </footer>
      </main>
    </>
  )
}
