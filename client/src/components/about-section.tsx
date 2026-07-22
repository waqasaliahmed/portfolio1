import { motion } from "framer-motion";
//import profileImagePath from "@assets/b6d49343-f6ef-46b2-8de9-c73f546dded9_1755833600739.jpg";
import profileNew from "../asset/sitting.jpg";
export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-dark-800">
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

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <motion.div
            className="space-y-6 text-lg text-gray-300 leading-relaxed"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p>
              I am a passionate Computer Science student with a strong interest in
              Frontend Web Development. I specialize in creating responsive,
              interactive, and visually appealing web applications using modern
              technologies such as React.js, TypeScript, JavaScript, HTML5, CSS3,
              and Tailwind CSS.
            </p>

            <p>
              I enjoy turning creative ideas into real-world user interfaces that
              provide excellent user experiences across all devices. Writing clean,
              maintainable code and learning new technologies are part of my daily
              routine.
            </p>

            <p>
              As I continue growing as a developer, my goal is to work on impactful
              projects, collaborate with talented teams, and build products that
              people enjoy using.
            </p>

            <p className="text-primary-400 font-semibold text-xl">
              Frontend development is where I want to build my career.
            </p>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-500 to-cyan-400 rounded-2xl blur-xl opacity-20"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ repeat: Infinity, duration: 4 }}
              ></motion.div>
              <img
                src={profileNew}
                alt="Waqas Ali in professional setting"
                className="relative z-10 rounded-2xl shadow-2xl shadow-primary-500/20 max-w-sm w-full"
                data-testid="about-image"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
