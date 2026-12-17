import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const [light, setLight] = useState(() => {
    try { return localStorage.getItem("theme") === "light"; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch { /* abaikan */ }
  }, [light]);

  return (
    <nav className="fixed top-0 w-full bg-card/90 backdrop-blur-md text-slate-100 px-6 py-4 grid grid-cols-3 items-center z-50 border-b border-white/10">

      <a href="#home" className="font-serif text-xl tracking-wide text-accent justify-self-start">
        RDM
      </a>

      <div className="hidden md:flex gap-6 justify-self-center">
        <a href="#home" className="hover:text-accent transition">Home</a>
        <a href="#about" className="hover:text-accent transition">About</a>
        <a href="#skills" className="hover:text-accent transition">Skills</a>
        <a href="#projects" className="hover:text-accent transition">Projects</a>
        <a href="#certificates" className="hover:text-accent transition">Certificates</a>
      </div>

      <div className="justify-self-end col-start-3 flex items-center gap-3">
        <button onClick={() => setLight(!light)} aria-label={light ? "Mode malam" : "Mode terang"} className="p-2 text-accent">
          {light ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <a
        href="#contact"
        className="px-5 py-2 rounded-full text-sm border border-accent text-accent hover:bg-accent hover:text-ink transition-colors"
      >
        Contact
      </a>
      </div>

    </nav>
  );
}