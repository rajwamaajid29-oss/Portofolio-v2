import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaravel,
  FaFigma,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";

import { SiMysql, SiPhp, SiFirebase, SiSupabase } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 size={24} className="text-orange-500" /> },
    { name: "CSS3", icon: <FaCss3Alt size={24} className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs size={24} className="text-yellow-400" /> },
    { name: "React.js", icon: <FaReact size={24} className="text-cyan-400" /> },
    { name: "Laravel", icon: <FaLaravel size={24} className="text-red-500" /> },
    { name: "PHP", icon: <SiPhp size={24} className="text-indigo-400" /> },
    { name: "MySQL", icon: <SiMysql size={24} className="text-blue-400" /> },
    { name: "Firebase", icon: <SiFirebase size={24} className="text-amber-400" /> },
    { name: "Supabase", icon: <SiSupabase size={24} className="text-emerald-400" /> },
    { name: "Figma", icon: <FaFigma size={24} className="text-pink-500" /> },
    { name: "GitHub", icon: <FaGithub size={24} className="text-slate-300" /> },
    { name: "Bootstrap", icon: <FaBootstrap size={24} className="text-purple-400" /> },
  ];

  const groups = [
    ["Frontend", "Antarmuka yang rapi dan responsive", ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"]],
    ["Backend", "Logika aplikasi di sisi server", ["PHP", "Laravel", "Firebase", "Supabase"]],
    ["Database", "Penyimpanan dan relasi data", ["MySQL"]],
    ["Tools", "Desain dan kolaborasi", ["Figma", "GitHub"]],
  ];

  return (
    <section id="skills" className="ss bg-ink text-slate-200 py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl sm:text-6xl">Skills</h2>
        <p className="mt-6 mb-16 max-w-md text-slate-400 leading-relaxed">Bahasa dan tools yang biasa saya pakai untuk membangun sebuah website, dari sisi tampilan sampai ke database-nya.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {groups.map(([title, note, names]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-card spot lift p-8">
              <h3 className="text-4xl">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">{note}</p>
              <ul className="mt-9 flex flex-wrap gap-3.5">
                {names.map((n, i) => (
                  <motion.li
                    key={n}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                  >
                    <span className="flex items-center gap-4 lift hover:border-accent/35 rounded-full border border-white/10 bg-ink px-5 py-3.5 text-sm font-semibold">
                      {skills.find((s) => s.name === n).icon}{n}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}