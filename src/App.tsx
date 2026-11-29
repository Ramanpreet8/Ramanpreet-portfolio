import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ThemeFloatingControl } from './components/ThemeFloatingControl';
import { UpdatesSection } from './components/UpdatesSection';
import { ThemeProvider } from './context/ThemeContext';
import { profile } from './content/profile';

export default function App() {
  const year = new Date().getFullYear();

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <UpdatesSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <footer className="border-t border-border py-8">
          <div className="mx-auto max-w-6xl px-4 text-sm text-muted sm:px-6">
            © {year} {profile.name} · {profile.footerLocation}
          </div>
        </footer>

        <ThemeFloatingControl />
      </MotionConfig>
    </ThemeProvider>
  );
}
