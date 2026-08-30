import { Download, Mail, Github, Linkedin, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Typewriter from "./typewriter";
import profileNew from "../asset/pent-coat.jpg";

export default function HeroSection() {
  const typewriterWords = [
    "Frontend Developer",
    "React.js Developer",
    "Problem Solver",
    "AI Enthusiast",
    "TypeScript Developer",
    "Responsive UI Builder",
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-100/30 via-transparent to-cyan-100/30"></div>

      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-72 h-72 rounded-full bg-primary-500/5 blur-3xl"
          animate={{
            x: [0, 80, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ top: "15%", left: "10%" }}
        />
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ bottom: "15%", right: "10%" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-primary-600 to-cyan-600 bg-clip-text text-transparent">
              Waqas Ali
            </span>
          </motion.h1>

          <motion.div
            className="text-2xl md:text-3xl font-medium mb-8 h-20 flex items-center justify-center md:justify-start"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className="text-zinc-800 mr-2">I'm a </span>
            <Typewriter
              words={typewriterWords}
              className="bg-gradient-to-r from-primary-600 to-cyan-600 bg-clip-text text-transparent font-semibold"
            />
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-zinc-700 mb-8 leading-relaxed max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
          >
            I am a Computer Science student passionate about web development and artificial intelligence.
            I enjoy building modern, responsive websites and solving real-world problems through technology.
            Currently, I am learning HTML, CSS, JavaScript, Python, React, and Node.js while continuously improving my development skills.
          </motion.p>

          {/* Buttons and Social Links */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Download Resume Button */}
            <a href="/Waqas_Ali_Resume.pdf" download="Waqas_Ali_Resume.pdf">
              <Button className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary-500/25">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </a>

            {/* Contact Button */}
            <Button
              variant="outline"
              onClick={scrollToContact}
              className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white bg-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              data-testid="contact-button"
            >
              <Mail className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>

            {/* Quick Social Icons */}
            <div className="flex gap-3 mt-4 sm:mt-0 sm:ml-4">
              <a
                href="https://github.com/waqasali"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full border border-zinc-300 bg-white flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all duration-300 hover:shadow-md"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/waqas-ali-34a6ab380/"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full border border-zinc-300 bg-white flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all duration-300 hover:shadow-md"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://wa.me/923136127287"
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 rounded-full border border-zinc-300 bg-white flex items-center justify-center text-zinc-700 hover:text-primary-600 hover:border-primary-600 transition-all duration-300 hover:shadow-md"
                aria-label="WhatsApp"
              >
                <MessageSquare size={20} />
              </a>
            </div>
          </motion.div>

          {/* Metrics Grid */}
          <motion.div
            className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-zinc-200 text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col">
              <span className="text-primary-600 font-bold text-lg md:text-xl">Vehari</span>
              <span className="text-zinc-500 text-xs md:text-sm">Punjab, Pakistan</span>
            </div>
            <a
              href="https://wa.me/923136127287"
              target="_blank"
              rel="noreferrer noopener"
              className="flex flex-col hover:text-primary-600 transition-colors"
            >
              <span className="text-primary-600 font-bold text-lg md:text-xl">+92 313 6127287</span>
              <span className="text-zinc-500 text-xs md:text-sm">WhatsApp</span>
            </a>
            <div className="flex flex-col">
              <span className="text-primary-600 font-bold text-lg md:text-xl">AI & ML</span>
              <span className="text-zinc-500 text-xs md:text-sm">Current Focus</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Hero Image */}
        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="relative"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-cyan-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <img
              src={profileNew}
              alt="Waqas Ali - Professional Profile"
              className="relative z-10 w-80 h-80 rounded-full object-cover border-4 border-white shadow-2xl shadow-primary-500/10"
              data-testid="profile-image"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
