import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Activities from './components/Activities';
import Contact from './components/Contact';

function App() {
  return (
    <ThemeProvider>
      {/* Sticky pill nav (appears after hero scroll) */}
      <Navbar />

      {/* ── LANDING PAGE: Prisma cinematic hero ──────── */}
      <Hero />

      {/* ── BODY: Portfolio content (Inter font) ─────── */}
      <div style={{ fontFamily: "'Inter', sans-serif" }}>
        <About />
        <Skills />
        <Projects />
        <Activities />
        <Contact />
      </div>
    </ThemeProvider>
  );
}

export default App;
