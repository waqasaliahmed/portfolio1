import { Code, Server, Brain } from "lucide-react";
import { motion } from "framer-motion";

export default function SkillsSection() {
  const skillCategories = [
    {
      icon: Code,
      title: "Frontend Development",
      skills: [
        "HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "CSS Grid & Flexbox", "Responsive Design"
      ]
    },
    {
      icon: Server,
      title: "Backend & Programming",
      skills: [
        "Node.js", "Express.js", "MongoDB", "MySQL", "Python", "C++", "Java"
      ]
    },
    {
      icon: Brain,
      title: "Tools & Core Domains",
      skills: [
        "Git / GitHub", "VS Code", "AI / ML"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-zinc-50">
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
                  className="text-4xl text-primary-600 mb-4 mx-auto"
                  size={48}
                />
                <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    className="bg-gradient-to-r from-primary-500/10 to-cyan-400/10 hover:from-primary-500/20 hover:to-cyan-400/20 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border border-primary-500/20 text-zinc-800 shadow-sm"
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
