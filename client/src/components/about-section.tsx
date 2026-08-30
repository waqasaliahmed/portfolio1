import { motion } from "framer-motion";
export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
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
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Text Section */}
          <motion.div
            className="space-y-6 text-lg text-zinc-700 leading-relaxed text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p>
              I am a Computer Science student who enjoys turning ideas into useful interfaces.
              My interest in frontend development comes from a love for design, interactivity,
              and building websites that feel smooth on every device.
            </p>

            <p>
              I am currently strengthening my skills in HTML, CSS, JavaScript, Python, React,
              and Node.js while also exploring artificial intelligence and machine learning.
            </p>

            <p>
              As I continue growing as a developer, my goal is to work on impactful
              projects, collaborate with talented teams, and build products that
              people enjoy using.
            </p>

            <div className="pt-4">
              <span className="inline-block bg-gradient-to-r from-primary-500 to-cyan-400 bg-clip-text text-transparent font-bold text-2xl">
                Frontend development is where I want to build my career.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
