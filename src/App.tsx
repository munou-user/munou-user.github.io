import { useLanguage } from './i18n/languageState'
import { Footer } from './layout/Footer'
import { Navbar } from './layout/Navbar'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  const { t } = useLanguage()
  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.ui.skipLink}
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
