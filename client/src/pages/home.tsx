import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import GoalsSection from "@/components/goals-section";
import ContactSection from "@/components/contact-section";
//import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-primary-50 text-dark-50">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GoalsSection />
        
        <ContactSection />
      </main>
      <footer className="bg-white border-t border-zinc-200 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-xl font-bold bg-gradient-to-r from-primary-500 to-cyan-400 bg-clip-text text-transparent mb-2">
            Waqas Ali
          </div>
          <p className="text-zinc-600 text-sm mb-4">
            Frontend Developer • React.js Developer • AI Enthusiast
          </p>
          <p className="text-zinc-400 text-xs">
            © 2026 Waqas Ali. All rights reserved. Built with passion and purpose.
          </p>
        </div>
      </footer>
    </div>
  );
}
