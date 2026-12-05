import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { SocialLinks } from "./components/SocialLinks";

export default function App() {

  return (
    <>

      <Header />

      <main className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <footer className="editorial-shell flex flex-wrap items-center justify-between gap-4 border-t border-[#252c3a] py-6 text-sm text-text/75">
          <a href="#top" className="hover:text-primary">antony.dev</a>
          <SocialLinks />
        </footer>
      </main>
    </>
  )
}
