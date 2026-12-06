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

  return (
    <>

      <MapBackground />
      <Header />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <img className="editorial-texture editorial-texture-wave" src="/portfolio-blue-wave.png" alt="" width={1920} height={1080} loading="lazy" decoding="async" />
        <Contact />
        <footer className="editorial-shell flex flex-wrap items-center justify-between gap-4 border-t border-[#252c3a] py-6 text-sm text-text/75">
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
