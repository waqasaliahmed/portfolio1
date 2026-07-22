import { GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";

// Logos
import logo67 from "../asset/logo67.jpg";
import superiorCollegeLogo from "../asset/superior-college-logo.png";
import govtSchoolLogo from "../asset/govt-school-logo.png";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-cyan-400 bg-clip-text text-transparent mb-6">
            Education Journey
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">

          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 to-cyan-400"></div>

          {/* ===================== University ===================== */}
          <motion.div
            className="relative mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-dark-900 z-10"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="md:text-right md:pr-16">
                <div className="bg-gradient-to-r from-primary-500/20 to-cyan-400/20 p-1 rounded-xl">
                  <div className="bg-dark-800 p-6 rounded-xl">
                    <div className="flex items-center justify-center md:justify-end mb-3">
                      <GraduationCap className="text-primary-400 mr-2" size={24} />
                      <h3 className="text-2xl font-bold text-primary-400">Computer Science</h3>
                    </div>
                    <p className="text-xl font-semibold mb-2">COMSATS University Islamabad, Vehari Campus</p>
                    <p className="text-gray-400 mb-2">B.S. Computer Science</p>
                    <p className="text-gray-400 mb-2">Expected Graduation: January 2027</p>
                    <div className="flex items-center justify-center md:justify-end">
                      <Award className="text-primary-400 mr-2" size={20} />
                      <p className="text-primary-400 font-semibold">Relevant: Web Development, DSA, SE, DBMS, HCI, AI, OOP</p>
                    </div>
                    <p className="text-sm text-gray-400 mt-4">
                      Actively building skills in frontend engineering and practical software development.
                    </p>
                  </div>
                </div>
              </div>

              {/* COMSATS Logo */}
              <div className="md:pl-16 text-center">
                <div className="w-40 h-40 rounded-full border-4 border-primary-500 mx-auto shadow-lg shadow-primary-500/20 overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={logo67}
                    alt="COMSATS University Islamabad Logo"
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===================== Intermediate ===================== */}
          <motion.div
            className="relative mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-dark-900 z-10"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">

              {/* School Logo */}
              <div className="text-center md:pr-16 order-2 md:order-1">
                <div className="w-40 h-40 rounded-full border-4 border-primary-500 mx-auto shadow-lg shadow-primary-500/20 overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={superiorCollegeLogo}
                    alt="Superior Group of Colleges Logo"
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </div>

              <div className="md:pl-16 order-1 md:order-2">
                <div className="bg-gradient-to-r from-primary-500/20 to-cyan-400/20 p-1 rounded-xl">
                  <div className="bg-dark-800 p-6 rounded-xl">
                    <div className="flex items-center mb-3">
                      <GraduationCap className="text-primary-400 mr-2" size={24} />
                      <h3 className="text-2xl font-bold text-primary-400">Intermediate (ICS)</h3>
                    </div>
                    <p className="text-xl font-semibold mb-2">Superior Group of Colleges, Vehari</p>
                    <p className="text-gray-400 mb-2">ICS</p>
                    <div className="flex items-center">
                      <Award className="text-primary-400 mr-2" size={20} />
                      <p className="text-primary-400 font-semibold">Marks: 739/1100</p>
                    </div>
                    <p className="text-sm text-gray-400 mt-4">
                      Studied computer science fundamentals and built a strong base for web development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===================== Matriculation ===================== */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-dark-900 z-10"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="md:text-right md:pr-16">
                <div className="bg-gradient-to-r from-primary-500/20 to-cyan-400/20 p-1 rounded-xl">
                  <div className="bg-dark-800 p-6 rounded-xl">
                    <div className="flex items-center justify-center md:justify-end mb-3">
                      <GraduationCap className="text-primary-400 mr-2" size={24} />
                      <h3 className="text-2xl font-bold text-primary-400">Matriculation</h3>
                    </div>
                    <p className="text-xl font-semibold mb-2">Government High School 88/WB</p>
                    <p className="text-gray-400 mb-2">Science Subjects</p>
                    <div className="flex items-center justify-center md:justify-end">
                      <Award className="text-primary-400 mr-2" size={20} />
                      <p className="text-primary-400 font-semibold">Marks: 738/1100</p>
                    </div>
                    <p className="text-sm text-gray-400 mt-4">
                      Completed matriculation with science subjects.
                    </p>
                  </div>
                </div>
              </div>

              {/* School Logo */}
              <div className="md:pl-16 text-center">
                <div className="w-40 h-40 rounded-full border-4 border-primary-500 mx-auto shadow-lg shadow-primary-500/20 overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={govtSchoolLogo}
                    alt="Government High School Logo"
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
