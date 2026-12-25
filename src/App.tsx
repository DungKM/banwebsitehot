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
import { ScrollProgress } from './components/ui/Effects';
import SmoothScroll from './components/ui/SmoothScroll';
import FloatingContact from './components/FloatingContact';
import { SeasonProvider } from './season/SeasonContext';
import { LanguageProvider } from './i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
    <SeasonProvider>
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-white font-sans text-slate-700 antialiased selection:bg-brand-100 selection:text-slate-900">
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <main className="relative">
          <Hero />
          <TechMarquee />
          <Services />
          <Workflow />
          <Skills />
          <Benefits />
          <CustomWebsites />
          <Projects />
          <About />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </MotionConfig>
    </SeasonProvider>
    </LanguageProvider>
  );
}
