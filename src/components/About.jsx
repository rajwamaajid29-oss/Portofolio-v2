import { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { GoRepo, GoVerified, GoPerson, GoLocation } from "react-icons/go";

import cvPdf from "../assets/cv.pdf";
import foto from "../assets/my.png";

// Angka naik dari 0 saat terlihat di layar
function Hitung({ sampai }) {
  const ref = useRef(null);
  const terlihat = useInView(ref, { once: true });
  const diam = useReducedMotion();

  useEffect(() => {
    if (!terlihat || diam) return;
    const jalan = animate(0, sampai, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => (ref.current.textContent = Math.round(v)),
    });
    return () => jalan.stop();
  }, [terlihat, diam, sampai]);

  return <span ref={ref}>{sampai}</span>;
}

export default function About() {
  const diam = useReducedMotion();
  // Ubah angkanya kalau proyek, sertifikat, atau usia bertambah
  const stats = [
    [6, "Total proyek", GoRepo],
    [3, "Total sertifikat", GoVerified],
    [17, "Tahun", GoPerson],
  ];

  return (
    <section id="about" className="ss bg-ink text-slate-200 py-24 px-5 sm:px-8 border-t border-white/10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[280px_1fr] gap-12 md:gap-16 items-start">
        <div className="group relative w-full max-w-[280px] mx-auto">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-1 rounded-3xl border border-accent/30 transition duration-500 group-hover:rotate-3 group-hover:translate-x-4 group-hover:border-accent/60" />
          <div className="relative overflow-hidden rounded-3xl transition duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-1">
          <motion.img
            initial={diam ? false : { clipPath: "inset(100% 0 0 0 round 1.5rem)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0 round 1.5rem)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            src={foto} alt="Foto Rajwa Dhia Maajid" className="block w-full aspect-square object-cover transition duration-700 ease-out group-hover:scale-110" />
          </div>
          <p className="absolute -left-3 bottom-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#151515]/85 px-3.5 py-2 text-xs font-medium text-[#f2f0ec] backdrop-blur-md transition duration-500 group-hover:-translate-x-1.5 group-hover:-translate-y-1">
            <GoLocation size={14} className="text-accent transition-transform duration-300 group-hover:-translate-y-0.5" /> Bogor, Indonesia
          </p>
          <span aria-hidden="true" className="absolute right-8 -bottom-1 size-3 rounded-full bg-accent transition duration-500 group-hover:scale-150" />
        </div>

        <div>
          <h2 className="!text-5xl text-slate-100">About Me</h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-400">
            Halo, saya Rajwa Dhia Maajid, seorang Fullstack Developer dari Bogor yang berfokus pada pembuatan website modern, cepat, responsive, dan interaktif. Saya suka membangun UI yang rapi, backend yang solid, dan pengalaman digital yang nyaman digunakan.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-8">
            {stats.map(([value, label, Icon]) => (
              <div key={label} className="spot lift rounded-2xl border border-white/10 bg-card p-3 sm:p-4">
                <dd className="text-3xl font-semibold leading-none text-slate-100"><Hitung sampai={value} /></dd>
                <dt className="mt-2 flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
                  <Icon size={14} aria-hidden="true" className="shrink-0" />
                  {label}
                </dt>
              </div>
            ))}
          </dl>

          <a href={cvPdf} download className="lift mt-9 inline-flex items-center gap-2 rounded-md border border-white/15 px-6 py-3 text-slate-200 hover:border-accent/50">
            <FaDownload size={14} /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
