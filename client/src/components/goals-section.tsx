import { Bot, Award, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

export default function GoalsSection() {
  const goals = [
    {
      icon: Bot,
      title: "Frontend Engineer",
      description:
        "Become a professional frontend engineer who builds polished, accessible, and high-performance web interfaces.",
    },
    {
      icon: Award,
      title: "Master React and Next.js",
      description:
        "Strengthen React.js, learn Next.js deeply, and keep advancing TypeScript, component design, and frontend architecture.",
    },
    {
      icon: Lightbulb,
      title: "Open Source and Global Teams",
      description:
        "Contribute to open source, collaborate with international software teams, and keep improving UI/UX and accessibility.",
    },
  ];

  return (
    <section id="goals" className="py-20 bg-dark-800">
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
            Future Aspirations
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </motion.div>

        {/* Goals Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {goals.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-gradient-to-br from-primary-500/10 to-cyan-400/10 rounded-2xl border border-primary-500/20 hover:border-primary-500/40 transition-all duration-300 transform hover:scale-105"
              data-testid={`goal-${goal.title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="mb-6">
                <goal.icon className="text-primary-400 mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold text-primary-400 mb-4">
                  {goal.title}
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{goal.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Final Statement */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            My long-term goal is to keep building interactive frontend products,
            master modern React ecosystems, and create experiences that are fast,
            accessible, and genuinely useful.
          </p>

          <div className="inline-block bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-4 rounded-full">
            <span className="text-lg font-semibold text-white">
              Ready to build the future together?
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
