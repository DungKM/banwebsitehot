import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Benefits from './components/Benefits';
import Projects from './components/Projects';
import CustomWebsites from './components/CustomWebsites';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Background, CursorGlow, ScrollProgress } from './components/ui/Effects';
import SmoothScroll from './components/ui/SmoothScroll';
import PageBuilder from './components/ui/PageBuilder';
import FloatingContact from './components/FloatingContact';
import { LanguageProvider } from './i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-ink-950 font-sans text-slate-300 antialiased selection:bg-cyan-400/30 selection:text-white">
        <SmoothScroll />
        <Background />
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <TechMarquee />
          <About />
          <Services />
          <Skills />
          <Benefits />
          <CustomWebsites />
          <Projects />
          <Workflow />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
        <PageBuilder />
      </div>
    </MotionConfig>
    </LanguageProvider>
  );
}
