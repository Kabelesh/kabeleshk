"use client";

import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      role: "Infrastructure Administrator",
      company: "Bosch Global Software Technologies Pvt. Ltd, Coimbatore",
      period: "Oct 2023 – Present",
      description: [
        "Provide 16/6 production support for IBM ELM applications and WebSphere Liberty",
        "Manage WebSphere Liberty environments (v24.0.0x & v25.0.0x) and ensure seamless application performance",
        "Apply IBM ELM upgrades (v7.0.2 & v7.0.3) with debug patches, test fixes, and iFixes, reducing recurring system errors",
        "Install, upgrade, and rollback WAS, IHS, and IHS PLG (v8.5.5.x & v9.0.5.x) to enhance reliability",
        "Configure and optimize Apache Traffic Server (v9.2.10) and HAProxy (v2.8.5 & v3.0.x) for load balancing and high availability",
        "Migrate infrastructure from Windows Server 2016 to 2019 to 2022, minimizing downtime",
      ],
    },
    {
      id: 2,
      role: "WebSphere Administrator",
      company: "TD Bank - Kyndryl India Pvt. Ltd, Bangalore",
      period: "Oct 2022 – Oct 2023",
      description: [
        "Provided 24/7 production support for IBM WAS ND, including implementation, testing, patching, and monitoring",
        "Installed, upgraded, and rolled back IBM WAS ND, Http Server, and PLG (v8.5.5.22 & v9.0.5.16) for stable production environments",
        "Installed and configured Java SDK versions (v8.0.7.15 & v8.0.7.20) to ensure performance and compatibility",
        "Applied critical iFix patches to IHS and IBM WAS ND to improve system reliability",
      ],
    },
    {
      id: 3,
      role: "Middleware Administrator",
      company: "Deutsche Bank - Tata Consultancy Services, Bangalore",
      period: "Aug 2019 – Sep 2022",
      description: [
        "Provided 24/7 production support for IBM WAS, IBM BPM, and IBM BAW, ensuring high availability",
        "Upgraded Java SDK from 1.8.0_211 to 1.8.0_271 to improve performance and compatibility",
        "Upgraded IBM BPM (v8.5.5 to v8.5.7) and migrated to IBM BAW v19.0.0.3, modernizing the platform",
        "Applied critical iFix patches, including Log4j vulnerability fixes and JDBC driver upgrades",
        "Updated SSL ciphers from TLS 1.0 to TLS 1.2 for security compliance",
        "Upgraded IBM BAW from v19.0.0.3 to v21.0.3, ensuring seamless platform enhancements",
      ],
    },
  ];

  return (
    <section
      id="experience"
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
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            My professional journey and key achievements
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2"></div>

            {/* Experience Items */}
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative mb-8 ${
                  index % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg transform md:-translate-x-1/2 -translate-x-2"></div>

                {/* Content Card */}
                <div className="ml-12 md:ml-0 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-xl font-bold text-slate-900">{exp.role}</h3>
                    <span className="text-primary-600 font-semibold text-sm mt-1 md:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-lg text-primary-600 font-medium mb-4">{exp.company}</p>
                  <ul className="list-disc list-inside space-y-2 text-slate-600">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
