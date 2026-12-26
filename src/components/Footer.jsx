import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

const links = ["About", "Skills", "Projects", "Certificates", "Contact"];

const socials = [
  [FaGithub, "GitHub", "https://github.com/rajwamaajid29-oss"],
  [FaLinkedin, "LinkedIn", "https://www.linkedin.com/in/rajwa-dhia-maajid-639201392/"],
  [FaInstagram, "Instagram", "https://www.instagram.com/rajt.zy/"],
  [FaWhatsapp, "WhatsApp", "https://wa.me/6285212633060"],
];

const serif = { fontFamily: '"Instrument Serif", serif' };

export default function Footer() {
  return (
    <footer
      className="relative bg-ink text-slate-400 px-5 sm:px-8"
      style={{ fontFamily: '"Hanken Grotesk", sans-serif' }}
    >
      {/* garis emas tipis sebagai pembatas */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

      <div className="max-w-5xl mx-auto py-14 flex flex-col items-center text-center">
        <a href="#home" style={serif} className="text-4xl text-slate-100">
          Rajwa Dhia Maajid<span className="text-accent">.</span>
        </a>
        <p className="mt-3 text-sm">Membangun website dari antarmuka sampai backend.</p>

        <nav aria-label="Footer" className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-300">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-accent transition-colors">
              {l}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex gap-3">
          {socials.map(([Icon, label, url]) => (
            <a
              key={label}
              href={url}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="lift grid place-items-center size-11 rounded-full border border-white/10 hover:bg-accent hover:border-accent hover:text-ink"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto border-t border-white/10 py-6 flex items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Rajwa Dhia Maajid</p>
        <a href="#home" className="flex items-center gap-2 hover:text-accent transition-colors">
          Kembali ke atas <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}