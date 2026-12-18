import { motion, AnimatePresence } from "framer-motion";

import webAngkatan from "../assets/web angkatan.png";
import posQrcode from "../assets/pos qrcode.png";
import webLukis from "../assets/web lukis.png";
import bankSampah from "../assets/bank sampah.png";

export default function Projects() {
  const projects = [
    {
      title: "Class Memories Website",
      category: "Web",
      desc: "A digital platform designed to preserve junior high school memories, bringing together moments, stories, and memories in one place.",
      tech: ["HTML", "CSS", "JavaScript", "Firebase"],
      image: webAngkatan,
      code: "https://rajwamaajid29-oss.github.io/web-Rajwa/",
    },
    {
      title: "QR-Based Point of Sale System",
      category: "Web",
      desc: "A web-based POS system that simplifies the ordering process through QR code scanning, digital menus, and efficient order management.",
      tech: ["Laravel", "React.JS", "MySQL"],
      image: posQrcode,
      code: "https://rajwamaajid29-oss.github.io/React-Gw/",
    },
    {
      title: "Art Portfolio & Booking Platform",
      category: "Web",
      desc: "A portfolio website showcasing artwork and painting services, featuring an online booking system to make customer inquiries and reservations easier.",
      tech: ["HTML", "CSS", "JS"],
      image: webLukis,
      code: "https://rajwamaajid29-oss.github.io/Portfolio-Tiara/",
    },
    {
      title: "Digital Waste Bank Management System",
      category: "Laravel",
      desc: "A digital waste bank management application designed to streamline waste collection, transaction records, and administrative processes.",
      tech: ["Laravel", "PHP", "MySQL"],
      image: bankSampah,
      code: "https://github.com/ThoriqMuplihFarikhin/trash-bank-1",
    },
  ];


  return (
    <section
      id="projects"
      className="ss bg-ink text-slate-200 py-24 px-6 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="font-serif text-6xl text-slate-100 mb-4"
        >
          Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-slate-400 leading-relaxed max-w-xl mb-10"
        >
          Beberapa project yang pernah saya buat, dari website portfolio,
          aplikasi Laravel, sampai desain UI/UX.
        </motion.p>

        {/* GRID — 3 ACROSS */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {projects.map((project, i) => (
              <motion.div
                layout
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`spot group lift border border-white/10 rounded-3xl overflow-hidden  transition-colors`}
              >
                {/* IMAGE — "View Project" diam di tengah lewat overlay, tidak ikut cursor */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition duration-700"
                  />

                  {project.code && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-slate-100 text-ink rounded-full text-sm font-medium hover:scale-105 transition"
                      >
                        View Project
                      </a>
                    </div>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-2xl text-slate-100 mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs rounded-full border border-white/10 text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}