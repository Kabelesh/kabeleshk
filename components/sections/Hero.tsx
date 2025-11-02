"use client";

import { motion } from "framer-motion";

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-primary-50 section-padding pt-32"
    >
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-4"
            >
              Hi, I&apos;m{" "}
              <span className="text-primary-600 whitespace-nowrap">Kabelesh K</span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-3xl text-slate-600 mb-6"
            >
              Infrastructure and Middleware Administrator
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-slate-600 mb-8 max-w-xl"
            >
              Expert in managing IBM ELM, WebSphere Liberty, and WAS ND with 6+ years of experience in performance tuning, automation, and high availability deployments.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <button
                onClick={scrollToProjects}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                View Projects
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full blur-2xl opacity-30"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary-200 shadow-2xl">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Kabelesh K"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
