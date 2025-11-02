"use client";

import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="section-padding bg-white"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg blur-2xl opacity-20"></div>
              <img
                src="https://placehold.co/400x400/6366f1/ffffff?text=Profile"
                alt="Kabelesh K Profile"
                className="relative w-full h-full rounded-lg object-cover shadow-xl border-4 border-primary-100"
              />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg text-slate-600 leading-relaxed">
              I&apos;m Kabelesh K, an Infrastructure and Middleware Administrator with 6+ years of experience 
              managing IBM ELM, WebSphere Liberty, and WAS ND. I specialize in performance tuning, 
              automation, and high availability deployments across hybrid environments.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Throughout my career, I&apos;ve been recognized for solving critical production issues and 
              optimizing enterprise middleware stacks. I&apos;m highly adaptive, a quick learner, with excellent 
              interpersonal, technical, and communication skills that enable me to work effectively in 
              challenging technical environments.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              I hold certifications in IBM WebSphere Network Deployment 9 - Level 3 Administration, 
              WebSphere Application Server V8.5.5 Problem Determination, and OpenShift 4. My expertise 
              spans across various middleware tools, DevOps practices, and monitoring solutions that 
              ensure optimal system performance and reliability.
            </p>
            <div className="pt-4">
              <a
                href="/resume/Resume.pdf"
                download="Resume.pdf"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
