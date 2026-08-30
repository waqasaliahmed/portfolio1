import { useState, useEffect, useRef } from "react";
import { Github, Play, X, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Project screenshots imports
import wellness360Img from "../asset/wellness_360_mockup.jpg";
import wellnessPdfImg from "../asset/wellness_pdf_mockup.jpg";
import skillwareImg from "../asset/skillware_mockup.jpg";
import biometricImg from "../asset/biometric_mockup.jpg";
import weatherImg from "../asset/flutter-app.jpg";
import propertyImg from "../asset/property_mockup.jpg";
import artisanImg from "../asset/artisan_mockup.jpg";
import compilerImg from "../asset/compiler_mockup.jpg";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  images: string[];
  features: string[];
  tags: string[];
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isPaused, setIsPaused] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  const filterTags = ["All", "React", "Python", "JavaScript", "Flutter", "PWA", "AI"];

  const projects: Project[] = [
    {
      title: "Wellness 360 (Sehatti)",
      description: "A privacy-first, bilingual employee wellbeing survey with AI-personalised results and a downloadable PDF report.",
      longDescription: "Wellness 360 by Sehatti is a bilingual (English/Arabic) health and wellbeing assessment application. Built as a responsive PWA, it captures employee demographic data and walks them through a 14-question survey across 6 wellness dimensions. The results are scored client-side and sent anonymously to an AI engine that generates personalized 'quick wins'. Users can download a beautiful 9-page PDF report generated directly in the browser. It features a complete RTL layout when Arabic is chosen.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Claude AI API", "jsPDF", "PWA"],
      githubUrl: "",
      demoUrl: "",
      images: [wellness360Img, wellnessPdfImg],
      features: [
        "Fully bilingual English and Arabic support with proper RTL styling",
        "Stateless client-side scoring logic calculating Overall Wellbeing Index",
        "Direct Anthropic Claude AI API integration for personalized recommendations",
        "Browser-based multi-page branded PDF report generation with charts",
        "Test mode fallback banner for seamless user experience during offline states"
      ],
      tags: ["PWA", "JavaScript", "AI"]
    },
    {
      title: "Artisan Connect Flutter App",
      description: "A local service hiring mobile app built with Flutter, allowing customers to book vetted professionals.",
      longDescription: "Artisan Connect is a cross-platform mobile application designed to connect local service professionals (electricians, plumbers, carpenters) with neighborhood customers. Built using Flutter and Dart, it features customer rating/review feedback loops, profile portfolios, real-time booking scheduling slots, and secure client-side database mapping.",
      technologies: ["Flutter", "Dart", "Firebase", "Google Maps API", "SQLite"],
      githubUrl: "",
      demoUrl: "",
      images: [artisanImg],
      features: [
        "Clean, interactive Flutter dashboard displaying local service experts",
        "Artisan profiles showing verified portfolios and feedback reviews",
        "Integrated booking slot calendars and reservation tracking",
        "Local database mapping for customer history and booking details"
      ],
      tags: ["Flutter"]
    },
    {
      title: "Skillware Replica",
      description: "A professional frontend landing page website inspired by Skillware, rebuilt with HTML, CSS, and JS.",
      longDescription: "Skillware Replica is a clean, modern corporate IT services website. It replicates the premium design of Skillware with custom animations, a mobile-responsive design, a sticky header, interactive accordion FAQ blocks, and vanilla JS contact form validation. The codebase serves as a pristine landing page showcase.",
      technologies: ["HTML5", "CSS3", "JavaScript", "CSS Grid", "Flexbox", "Responsive Design"],
      githubUrl: "https://github.com/waqasaliahmed/skillware-replica",
      demoUrl: "",
      images: [skillwareImg],
      features: [
        "Semantic HTML5 page structure and modern CSS layout systems",
        "Responsive, mobile-first design with a sticky nav bar",
        "Custom FAQ accordions built using vanilla JS",
        "Client-side form validation for contact forms",
        "Smooth scroll transitions across all major page divisions"
      ],
      tags: ["JavaScript"]
    },
    {
      title: "Math X Mini Compiler",
      description: "A C#-based compiler toolkit featuring lexical analyzer token tables and visual syntax tree graphing.",
      longDescription: "Math X Mini Compiler is a desktop-based compiler toolkit designed to execute lexical analysis and syntactic parsing for mathematical operations. Built with a rich C# Windows Forms UI, it captures raw code feeds, analyzes them to separate tokens and lexemes (lexical analyzer), maps their categories, and builds the visual syntax hierarchy structure tree.",
      technologies: ["C#", ".NET Windows Forms", "Lexer Parsing", "Visual Tree Graphs"],
      githubUrl: "https://github.com/waqasaliahmed/portfolio",
      demoUrl: "",
      images: [compilerImg],
      features: [
        "Real-time code parsing panel with auto-scanning compilation loops",
        "Detailed Lexer token classification list representing variables and operators",
        "Custom visual parser tree graphing generator",
        "Error validation reporting syntax mistakes directly in-line"
      ],
      tags: ["Python", "AI"]
    },
    {
      title: "Continuous Biometric System",
      description: "A final-year project that verifies the user by capturing a face picture after specific intervals, terminating sessions on verification failure.",
      longDescription: "This final-year project verifies the user by capturing a picture of the user's face after a specific time interval. If verification succeeds, the session continues; otherwise, the session ends and the user is logged out automatically. Designed to secure sensitive systems from unauthorized eyes when left unattended.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "Python", "OpenCV", "Face API"],
      githubUrl: "https://github.com/waqasaliahmed/portfolio",
      demoUrl: "",
      images: [biometricImg],
      features: [
        "Automated background camera capture at configurable intervals",
        "Local and server-side facial verification using computer vision algorithms",
        "Auto-logout and session termination on face mismatch or face absence",
        "Dashboard metrics tracking login attempts and security logs"
      ],
      tags: ["React", "Python", "AI"]
    },
    {
      title: "Flutter Weather App",
      description: "Developed a user-friendly interface that improved engagement by 30% and delivered a cleaner experience for weather information.",
      longDescription: "A cross-platform mobile application that fetches real-time weather details from external APIs and presents forecasts inside a sleek, responsive interface. Designed with dynamic weather animations, charts showing temperature fluctuations, and localized settings.",
      technologies: ["Flutter", "Dart", "REST API", "OpenWeatherMap API", "Charts"],
      githubUrl: "",
      demoUrl: "",
      images: [weatherImg],
      features: [
        "Dynamic UI changing color gradients based on current weather conditions",
        "Multi-city weather forecasts and real-time alerts",
        "Sleek charts displaying weekly temperature fluctuations",
        "Bilingual localization and unit customization"
      ],
      tags: ["Flutter"]
    },
    {
      title: "Property Management System",
      description: "Implemented efficient property management software solutions designed to simplify operations and improve workflow.",
      longDescription: "A comprehensive management system that simplifies tenant screening, lease tracking, maintenance requests, and rent payments. Features a robust dashboard presenting occupancy rates, financial metrics, and task checklists for property managers.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      githubUrl: "",
      demoUrl: "",
      images: [propertyImg],
      features: [
        "Interactive dashboard displaying real-time financial insights and rent status",
        "Tenant management module with onboarding and rent history logs",
        "Maintenance request ticket system with status tracking and priority queues",
        "Lease document management and renewal tracking"
      ],
      tags: ["React"]
    }
  ];

  // Reset image index when project changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedProject]);

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(project => project.tags.includes(activeFilter));

  // Seamless Infinite Auto-Scroll Marquee Logic
  useEffect(() => {
    const el = rowRef.current;
    if (!el || filteredProjects.length === 0) return;

    let animationFrameId: number;
    let scrollSpeed = 0.7; // pixels per frame

    const scroll = () => {
      if (!isPaused) {
        el.scrollLeft += scrollSpeed;
        const halfWidth = el.scrollWidth / 3;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, filteredProjects]);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setActiveImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setActiveImageIndex((prev) =>
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  // Duplicate list three times to achieve seamless wrapping
  const duplicatedProjects = [...filteredProjects, ...filteredProjects, ...filteredProjects];

  return (
    <section id="projects" className="py-20 bg-white relative border-t border-zinc-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-cyan-500 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            Hover over a card to pause the auto-scroll, and click to view running screenshots and details.
          </p>
        </motion.div>

        {/* Filter Toolbox */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {filterTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeFilter === tag
                  ? "bg-gradient-to-r from-primary-600 to-cyan-500 text-white border-transparent shadow-md scale-105"
                  : "bg-white text-zinc-700 border-zinc-200 hover:border-primary-500 hover:text-primary-600 shadow-sm"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal One-Line Auto-Scroll Showcase */}
      <div className="relative w-full">
        {/* Left & Right Fade Masks for Premium Look */}
        <div className="absolute left-0 top-0 bottom-0 z-10 w-8 md:w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 z-10 w-8 md:w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        {/* Scrolling Row */}
        <div
          ref={rowRef}
          className="flex gap-6 overflow-x-auto py-8 px-4 scrollbar-none select-none cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {duplicatedProjects.map((project, index) => (
            <motion.div
              key={`${project.title}-${index}`}
              className="w-[290px] md:w-[355px] bg-white rounded-2xl overflow-hidden hover:transform hover:scale-[1.02] hover:shadow-xl transition-all duration-300 cursor-pointer border border-zinc-200 group flex flex-col justify-between shadow-sm flex-shrink-0"
              onClick={() => setSelectedProject(project)}
              whileHover={{ y: -5 }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-[16/10] bg-zinc-50 border-b border-zinc-100">
                <img
                  src={project.images[0]}
                  alt={`${project.title} - Project Thumbnail`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable="false"
                />
                <div className="absolute inset-0 bg-zinc-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                    <Info size={16} />
                    View Details
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-zinc-900 group-hover:text-primary-600 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2.5 py-0.5 bg-primary border border-primary-500/10 rounded-full text-xs font-semibold text-primary-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-0.5 bg-cyan-50 border border-cyan-500/10 rounded-full text-xs font-semibold text-cyan-700">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* View Details Prompt */}
                  <div className="flex justify-between items-center text-xs text-primary-600 font-bold group-hover:underline">
                    <span>Learn More & View Run State</span>
                    <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Projects Showcase Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-zinc-950/60 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Body */}
            <motion.div
              className="relative w-full max-w-5xl bg-white border border-zinc-200 rounded-2xl overflow-y-auto max-h-[90vh] shadow-2xl z-10 text-left flex flex-col"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 z-20 w-10 h-10 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-900 hover:border-zinc-300 hover:bg-zinc-200 transition-all duration-300"
              >
                <X size={20} />
              </button>

              <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
                {/* Left Column: Image Gallery/Carousel */}
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] bg-zinc-50 rounded-xl overflow-hidden border border-zinc-200 group shadow-md">
                    <img
                      src={selectedProject.images[activeImageIndex]}
                      alt={`${selectedProject.title} screenshot ${activeImageIndex + 1}`}
                      className="w-full h-full object-cover"
                    />

                    {selectedProject.images.length > 1 && (
                      <>
                        <button
                          onClick={handlePrevImage}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-zinc-200 flex items-center justify-center text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-500 hover:text-white hover:border-transparent shadow-md"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={handleNextImage}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-zinc-200 flex items-center justify-center text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-500 hover:text-white hover:border-transparent shadow-md"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Thumbnails Row */}
                  {selectedProject.images.length > 1 && (
                    <div className="flex gap-2.5 overflow-x-auto py-1">
                      {selectedProject.images.map((img, thumbIdx) => (
                        <button
                          key={thumbIdx}
                          onClick={() => setActiveImageIndex(thumbIdx)}
                          className={`w-20 aspect-[16/10] rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                            activeImageIndex === thumbIdx
                              ? "border-primary-500 scale-105 shadow-sm"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={img}
                            alt="thumbnail"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Descriptions & Details */}
                <div className="flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-cyan-600 bg-clip-text text-transparent mb-4 pr-10">
                      {selectedProject.title}
                    </h3>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProject.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary border border-primary-500/10 rounded-full text-xs font-semibold text-primary-700 shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-primary-600 font-bold text-sm uppercase tracking-wider mb-1.5">Overview</h4>
                        <p className="text-zinc-700 text-sm md:text-base leading-relaxed">
                          {selectedProject.longDescription}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-primary-600 font-bold text-sm uppercase tracking-wider mb-2">Key Features</h4>
                        <ul className="list-disc list-outside pl-5 text-zinc-600 text-sm space-y-1.5">
                          {selectedProject.features.map((feat, featIdx) => (
                            <li key={featIdx}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-100">
                    {selectedProject.githubUrl ? (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="border-zinc-300 text-zinc-700 hover:bg-zinc-50 flex-grow sm:flex-grow-0 bg-white"
                      >
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled
                        className="border-zinc-200 text-zinc-400 bg-zinc-50 cursor-not-allowed flex-grow sm:flex-grow-0"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code is Private
                      </Button>
                    )}

                    {selectedProject.demoUrl ? (
                      <Button
                        size="sm"
                        asChild
                        className="bg-gradient-to-r from-primary-600 to-cyan-500 hover:from-primary-700 hover:to-cyan-600 text-white flex-grow sm:flex-grow-0 shadow-sm"
                      >
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        disabled
                        className="bg-zinc-100 text-zinc-400 cursor-not-allowed flex-grow sm:flex-grow-0"
                      >
                        <Play className="mr-2 h-4 w-4" />
                        No Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
