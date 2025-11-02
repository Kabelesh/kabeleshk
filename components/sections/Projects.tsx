"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with payment integration, user authentication, and admin dashboard. Built with Next.js, TypeScript, and Stripe.",
      image: "https://placehold.co/600x400/6366f1/ffffff?text=E-Commerce+Platform",
      tags: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "https://placehold.co/600x400/6366f1/ffffff?text=Task+Management",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "An intuitive weather dashboard providing real-time weather data, forecasts, and interactive maps. Features beautiful UI and responsive design.",
      image: "https://placehold.co/600x400/6366f1/ffffff?text=Weather+Dashboard",
      tags: ["React", "API Integration", "Tailwind CSS"],
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description:
        "A comprehensive analytics platform for social media management with data visualization, reports, and insights dashboard.",
      image: "https://placehold.co/600x400/6366f1/ffffff?text=Analytics+Platform",
      tags: ["Next.js", "D3.js", "Express", "MongoDB"],
    },
  ];

  return (
    <section
      id="projects"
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
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
            A collection of projects showcasing my skills and experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-slate-100"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                  View Details →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
