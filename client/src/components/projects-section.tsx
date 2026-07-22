import { Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A modern personal portfolio built with React and Tailwind CSS showcasing my skills, projects, education, and contact information with a responsive and clean design.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "Vite"],
      githubUrl: "https://github.com/waqasaliahmed/portfolio",
      demoUrl: "",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      title: "Wellness 360",
      description:
        "A responsive healthcare web application that helps users monitor their wellness through an intuitive interface, AI-powered assistance, and a clean dashboard experience.",
      technologies: ["React.js", "Tailwind CSS", "TypeScript"],
      githubUrl: "",
      demoUrl: "",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      title: "Restaurant Landing Page",
      description:
        "A modern restaurant website featuring responsive layouts, smooth scrolling, interactive sections, and visually engaging UI components.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      githubUrl: "",
      demoUrl: "",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      title: "E-Commerce Frontend",
      description:
        "A responsive shopping website interface with product listings, category filtering, shopping cart UI, and modern responsive layouts.",
      technologies: ["React.js", "Tailwind CSS", "JavaScript"],
      githubUrl: "",
      demoUrl: "",
      image:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
    {
      title: "Weather App",
      description:
        "A weather forecasting application that fetches real-time weather information using an external API and presents it through a clean, responsive interface.",
      technologies: ["React.js", "REST API", "CSS"],
      githubUrl: "",
      demoUrl: "",
      image:
        "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-cyan-400 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Here are some of my projects which  showcase my technical skills and
            problem-solving approach
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-dark-800 to-dark-700 rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/20 border border-primary-500/20"
              data-testid={`project-${project.title
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - Project Screenshot`}
                  className="w-full aspect-[16/9] object-cover md:aspect-[4/3] lg:aspect-[16/9] transition-transform duration-300 hover:scale-110"
                />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-400 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-500/20 border border-primary-500/30 rounded-full text-xs font-medium text-primary-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center">
                  {/* Github Button */}
                  {project.githubUrl ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-primary-400 hover:text-primary-300 hover:bg-primary-500/10"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`github-${project.title
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled
                      className="text-gray-500 cursor-not-allowed"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </Button>
                  )}

                  {/* Demo Button */}
                  {project.demoUrl ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-gray-400 hover:text-primary-400 hover:bg-primary-500/10"
                      data-testid={`demo-${project.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Play className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled
                      className="text-gray-500 cursor-not-allowed"
                    >
                      <Play className="mr-2 h-4 w-4" />
                      Demo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
