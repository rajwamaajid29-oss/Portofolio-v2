import { useState, useEffect } from "react";

import sertiBackend from "../assets/serti backend.jpeg";
import sertiDatabase from "../assets/serti database.jpeg";
import sertiFrontend from "../assets/serti web frontend.jpeg";

import sertiBackendBack from "../assets/Belakang Serti Backend.png";
import sertiDatabaseBack from "../assets/Belakang Serti Database.png";
import sertiFrontendBack from "../assets/Belakang Serti Frontend.png";

export default function Certificates() {
  const [selected, setSelected] = useState(null);
  const [side, setSide] = useState(0);
  const [zoom, setZoom] = useState(false); // tampilan sertifikat layar penuh
  const flip = () => setSide((v) => 1 - v);
  const open = (c) => { setSelected(c); setSide(0); };

  useEffect(() => {
    if (!selected) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (zoom) setZoom(false);
        else setSelected(null);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") flip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, zoom]);

  const certificates = [
    {
      title: "Backend Development",
      desc: "PHP, OOP, Laravel MVC & Filament Admin Dashboard",
      details:
        "Sertifikat ini membuktikan kemampuan dalam pengembangan backend menggunakan PHP dan framework Laravel, mulai dari dasar sintaks hingga penerapan struktur MVC, relasi database dengan Eloquent, sampai pembuatan dashboard admin menggunakan Filament.",
      skills: [
        "Memahami dasar sintaks PHP",
        "Memahami konsep dasar OOP di PHP",
        "Menggunakan sistem kontrol versi Git",
        "Memahami struktur MVC project Laravel",
        "Mengatur route dan controller Laravel",
        "Instalasi & mengatur dashboard admin menggunakan Filament",
        "Membuat migrasi & database Laravel",
        "Mendesign Eloquent Relationship",
        "Membuat CRUD menggunakan Filament",
        "Menyesuaikan tabel dan form Filament",
      ],
      image: sertiBackend,
      imageBack: sertiBackendBack,
      issuer: "SMK Skill Village Islamic School",
      year: "2025",
    },
    {
      title: "Database Engineering",
      desc: "Database, SQL, Relasi Tabel & Query Optimization",
      details:
        "Sertifikat ini membuktikan pemahaman tentang perancangan basis data, mulai dari konsep dasar dan jenis database, penulisan query SQL (DDL & DML), perancangan relasi antar tabel, penerapan join statement, hingga pemahaman constraint dan indexing data.",
      skills: [
        "Mengenal konsep dasar dan jenis Database",
        "Menggunakan dasar SQL Data Definition Language",
        "Menggunakan dasar SQL Data Manipulation Language",
        "Mendesign relasi antar tabel database",
        "Menerapkan Join Statement antar tabel",
        "Memahami jenis Constraint & Indexing data",
      ],
      image: sertiDatabase,
      imageBack: sertiDatabaseBack,
      issuer: "SMK Skill Village Islamic School",
      year: "2025",
    },
    {
      title: "Frontend Development",
      desc: "HTML, CSS, Responsive Design & Framework CSS",
      details:
        "Sertifikat ini menunjukkan kemampuan membangun antarmuka web menggunakan HTML dan CSS, mulai dari dasar-dasar markup dan styling, penerapan responsive design, pemahaman layout modern dalam CSS, penggunaan framework CSS, hingga penggunaan sistem kontrol versi Git.",
      skills: [
        "Menggunakan dasar HTML",
        "Menerapkan dasar CSS",
        "Memahami responsive design dasar website",
        "Memahami layout modern dalam CSS",
        "Menggunakan manfaat framework CSS",
        "Menggunakan sistem kontrol versi Git",
      ],
      image: sertiFrontend,
      imageBack: sertiFrontendBack,
      issuer: "SMK Skill Village Islamic School",
      year: "2025",
    },
  ];

  return (
    <section id="certificates" className="ss bg-ink text-slate-200 py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl sm:text-6xl">Certificates</h2>
        <p className="mt-6 mb-16 max-w-md text-slate-400 leading-relaxed">Sertifikat dan pencapaian yang menunjukkan pengalaman belajar saya di bidang frontend, backend, dan database.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {certificates.map((c) => (
            <button key={c.title} onClick={() => open(c)} className="spot lift rounded-3xl border border-white/10 bg-card overflow-hidden text-left flex flex-col transition duration-300">
              <div className="w-full bg-ink p-4">
                <img src={c.image} alt={c.title} className="w-full aspect-[7/5] object-contain rounded-lg bg-transparent" />
              </div>
              <div className="p-7">
                <p className="text-sm text-slate-400">{c.issuer} · {c.year}</p>
                <h3 className="mt-3 text-3xl">{c.title}</h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">{c.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-ink/95" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
            className="relative grid lg:grid-cols-[3fr_2fr] w-full max-w-7xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/10 bg-card">
            <button aria-label="Tutup" onClick={() => setSelected(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/10 hover:border-accent bg-card">✕</button>
            <div className="bg-ink p-5 sm:p-7 flex flex-col justify-center">
              <button type="button" onClick={() => setZoom(true)} aria-label="Lihat sertifikat layar penuh" style={{ outline: "none" }}>
                <img src={side ? selected.imageBack : selected.image} alt={selected.title} className="w-full max-h-[65vh] object-contain rounded-xl bg-transparent" />
              </button>
              <div className="mt-6 flex justify-center items-center gap-3">
                <button aria-label="Sebelumnya" onClick={flip} className="w-10 h-10 rounded-full border border-white/10 hover:border-accent">‹</button>
                <div className="flex rounded-full border border-white/10 p-1">
                  {["Tampak depan", "Tampak belakang"].map((label, i) => (
                    <button key={label} onClick={() => setSide(i)} className={`rounded-full px-4 py-2 text-sm ${side === i ? "bg-accent text-ink" : "text-slate-400"}`}>{label}</button>
                  ))}
                </div>
                <button aria-label="Berikutnya" onClick={flip} className="w-10 h-10 rounded-full border border-white/10 hover:border-accent">›</button>
              </div>
            </div>
            <div className="p-7 sm:p-9">
              <p className="pr-12 text-sm text-slate-400">{selected.issuer} · {selected.year}</p>
              <h3 className="mt-2 text-4xl">{selected.title}</h3>
              <p className="mt-7 text-sm font-medium leading-relaxed text-slate-300">{selected.details}</p>
              <h4 className="mt-8 mb-4 text-lg font-semibold text-accent">Kompetensi</h4>
              <ul className="space-y-3 text-sm font-medium text-slate-300">
                {selected.skills.map((k) => (
                  <li key={k} className="flex gap-3"><span className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-accent" />{k}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {selected && zoom && (
        <div role="dialog" aria-modal="true" onClick={() => setZoom(false)} className="fixed inset-0 z-[60] flex items-center justify-center bg-black p-3 sm:p-6">
          <img src={side ? selected.imageBack : selected.image} alt={selected.title} className="w-full h-full object-contain" />
          <button type="button" aria-label="Tutup gambar" className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/20 bg-card text-slate-100">✕</button>
        </div>
      )}
    </section>
  );
}