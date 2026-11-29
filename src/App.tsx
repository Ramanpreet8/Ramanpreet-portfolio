import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ThemeFloatingControl } from './components/ThemeFloatingControl';
import { UpdatesSection } from './components/UpdatesSection';
import { StaticGradientFallback } from './components/three/StaticGradientFallback';
import { ThemeProvider } from './context/ThemeContext';
import { profile } from './content/profile';

const LazyHeroCanvas = lazy(() => import('./components/three/HeroCanvas'));

export default function App() {
  const year = new Date().getFullYear();

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Suspense fallback={<StaticGradientFallback />}>
          <LazyHeroCanvas />
        </Suspense>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <UpdatesSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <footer className="relative z-10 border-t border-border bg-bg pb-20 pt-8 sm:pb-10">
          <div className="mx-auto max-w-6xl px-4 text-sm text-muted sm:px-6">
            © {year} {profile.name} · {profile.footerLocation}
          </div>
        </footer>

        <ThemeFloatingControl />
      </MotionConfig>
    </ThemeProvider>
  );
}
