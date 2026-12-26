import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Certificates"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // tutup menu saat halaman di-scroll
  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <nav className="fixed top-0 w-full bg-card/90 backdrop-blur-md text-slate-100 px-6 py-4 grid grid-cols-3 items-center z-50 border-b border-white/10">

      <a href="#home" onClick={() => setOpen(false)} className="font-serif text-xl tracking-wide text-accent justify-self-start">
        RDM
      </a>

      <div className="hidden md:flex gap-6 justify-self-center">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-accent transition">{l}</a>
        ))}
      </div>

      <div className="justify-self-end col-start-3 flex items-center gap-3">
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="px-5 py-2 rounded-full text-sm border border-accent text-accent hover:bg-accent hover:text-ink transition-colors"
        >
          Contact
        </a>
        {/* tombol menu, hanya muncul di layar kecil */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="md:hidden grid place-items-center size-10 text-accent"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden absolute inset-x-0 top-full flex flex-col bg-card border-b border-white/10 px-6 py-2">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="py-3 border-b border-white/5 last:border-0 hover:text-accent"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}