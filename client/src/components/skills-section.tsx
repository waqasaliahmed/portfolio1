import { Code, Server, Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      skills: [
        "HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Tailwind CSS", "Bootstrap", "Responsive Design", "CSS Flexbox", "CSS Grid"
      ]
    },
    {
      icon: Server,
      title: "Tools",
      skills: [
        "Git", "GitHub", "VS Code", "Figma", "Vite", "npm", "Postman"
      ]
    },
    {
      icon: Brain,
      title: "Currently Learning",
      skills: [
        "Next.js", "Framer Motion", "Redux Toolkit", "React Query", "UI/UX Design", "Accessibility (WCAG)"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-dark-800">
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
            Technical Expertise
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <category.icon
                  className="text-4xl text-primary-400 mb-4 mx-auto"
                  size={48}
                />
                <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    className="bg-gradient-to-r from-primary-500/20 to-cyan-400/20 hover:from-primary-500/30 hover:to-cyan-400/30 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-primary-500/30"
                    data-testid={`skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.05 }}
                    viewport={{ once: true }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
