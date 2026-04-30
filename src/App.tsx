import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutMe } from "./components/AboutMe";
import { AboutSection } from "./components/AboutSection";
import { TechStack } from "./components/TechStack";
import { Portfolio } from "./components/Portfolio";
import { CTFHackathons } from "./components/CTFHackathons";
import { DinoGameModal } from "./components/DinoGameModal";
import { ContactModal } from "./components/ContactModal";

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <Header 
        onContactClick={() => setIsContactModalOpen(true)} 
        onGameClick={() => setIsGameModalOpen(true)}
      />

      <div className="relative z-10">
        <div id="hero">
          <HeroSection
            onProjectsClick={scrollToProjects}
            onContactClick={() => setIsContactModalOpen(true)}
          />
        </div>
        <div id="about">
          <AboutMe />
        </div>
        <div id="skills">
          <AboutSection />
          <TechStack />
        </div>
        <Portfolio />
        <CTFHackathons />

        <footer className="py-12 px-4 border-t border-border/50">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-muted-foreground font-mono text-sm">
              © 2026 Павел Шумков. Превращаю данные в возможности ✨
            </p>
          </div>
        </footer>
      </div>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
      <DinoGameModal
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
      />
    </div>
  );
}