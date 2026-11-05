/* ══════════════════════════════════════════════════════════════════════════════
   App — Composición raíz del portafolio
   Blueprint "Hamza Structure · Violet Identity"
   Orden: Hero → Marquee → About → Experience → Projects → Skills → Contact
   ══════════════════════════════════════════════════════════════════════════════ */
import useReveal from './hooks/useReveal.js';
import Backdrop from './components/Backdrop.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';

const App = () => {
  useReveal();

  return (
    <>
      <Backdrop />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
};

export default App;
