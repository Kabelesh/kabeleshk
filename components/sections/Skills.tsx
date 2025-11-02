"use client";

import { motion } from "framer-motion";

const Skills = () => {
  const skills = [
    { name: "IBM ELM", icon: "🔷" },
    { name: "WebSphere Liberty", icon: "🔵" },
    { name: "WAS ND", icon: "💼" },
    { name: "IBM BPM & BAW", icon: "⚙️" },
    { name: "UrbanCode Deploy", icon: "🚀" },
    { name: "OpenShift", icon: "📦" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "☸️" },
    { name: "Splunk", icon: "📊" },
    { name: "New Relic", icon: "📈" },
    { name: "ServiceNow", icon: "🎫" },
    { name: "Shell Scripting", icon: "💻" },
    { name: "Linux", icon: "🐧" },
    { name: "Windows", icon: "🪟" },
    { name: "IHS", icon: "🌐" },
    { name: "HAProxy", icon: "⚖️" },
    { name: "Apache JMeter", icon: "🔧" },
    { name: "Oracle", icon: "🗄️" },
  ];

  return (
    <section
      id="skills"
      className="section-padding bg-gradient-to-br from-primary-50 to-white"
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
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100"
            >
              <div className="text-center">
                <div className="text-4xl mb-3">{skill.icon}</div>
                <h3 className="text-sm font-semibold text-slate-700">{skill.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
