import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

export default function Home() {
  return (
    <section
      id="home"
      className="relative pt-20 min-h-screen bg-ink text-slate-200 flex items-center px-6"
    >
      <div className="max-w-5xl mx-auto w-full">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-slate-500 mb-4"
        >
          Fullstack Developer di Bogor, Indonesia
        </motion.p>

        <h1
          className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[1.02] text-slate-100"
        >
          {["Rajwa", "Dhia", "Maajid"].map((kata, i) => (
            <span key={kata} className="inline-block overflow-hidden align-bottom pb-2 mr-[0.25em]">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {kata}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-5 text-lg md:text-xl text-slate-400"
        >
          <TypeAnimation
            className="gold-type"
            sequence={[
              "Software Engineer",
              2000,
              "Frontend Developer",
              2000,
              "Backend Developer",
              2000,
              "React & Laravel Enthusiast",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-slate-400 max-w-xl leading-relaxed"
        >
          Membangun website modern, cepat, dan nyaman digunakan — dari
          antarmuka sampai backend-nya.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex items-center gap-3 text-lg text-slate-500"
        >
          <a
            href="https://www.instagram.com/rajt.zy/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid place-items-center size-11 rounded-full border border-white/10 hover:text-slate-200 hover:border-white/25 transition-colors"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/in/rajwa-dhia-maajid-639201392/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid place-items-center size-11 rounded-full border border-white/10 hover:text-slate-200 hover:border-white/25 transition-colors"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/rajwamaajid29-oss"
            target="_blank"
            rel="noopener noreferrer"
            className="grid place-items-center size-11 rounded-full border border-white/10 hover:text-slate-200 hover:border-white/25 transition-colors"
          >
            <FaGithub />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-accent text-ink font-medium rounded-xl hover:bg-accent/80 transition-colors"
          >
            Lihat Proyek
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-white/15 text-slate-300 font-medium rounded-xl hover:border-white/40 transition-colors"
          >
            Hubungi Saya
          </a>
        </motion.div>
      </div>
    </section>
  );
}