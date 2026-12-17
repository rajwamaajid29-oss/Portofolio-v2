import { useState, useEffect } from "react";
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import {
  MapPin,
  Mail,
  Phone,
  Send,
} from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState(() => {
    try { return JSON.parse(localStorage.getItem("comments")) || []; } catch { return []; }
  });

  // SAVE COMMENTS
  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  // SUBMIT COMMENT
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !message) return;

    const newComment = {
      name,
      message,
      time: new Date().toLocaleString(),
    };

    setComments([newComment, ...comments]);

    setName("");
    setMessage("");
  };

  const info = [
    [MapPin, "Lokasi", "Depok, Indonesia"],
    [Mail, "Email", "rajwamaajid29@gmail.com"],
    [Phone, "WhatsApp", "+62 852 1263 3060"],
  ];
  const socials = [
    [FaInstagram, "Instagram", "https://www.instagram.com/rajt.zy/"],
    [FaLinkedin, "LinkedIn", "https://www.linkedin.com/in/rajwa-dhia-maajid-639201392/"],
    [FaGithub, "GitHub", "https://github.com/rajwamaajid29-oss"],
  ];
  return (
    <section id="contact" className="ss bg-ink text-slate-200 py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl sm:text-6xl">Contact</h2>
        <p className="mt-6 mb-16 max-w-md text-slate-400 leading-relaxed">Ada project atau ide yang mau didiskusikan? Silakan hubungi saya lewat kontak di bawah, atau tinggalkan pesan.</p>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-card p-6 sm:p-11">
            <div className="divide-y divide-white/10">
              {info.map(([Icon, label, value]) => (
                <div key={label} className="flex items-center gap-4 py-6">
                  <span className="grid place-items-center w-13 h-13 shrink-0 rounded-2xl border border-white/10"><Icon size={22} className="text-accent" /></span>
                  <div><p className="text-sm text-slate-400">{label}</p><p className="mt-1 font-semibold break-all">{value}</p></div>
                </div>
              ))}
            </div>
            <iframe title="Peta Depok" src="https://maps.google.com/maps?q=depok%20indonesia&z=13&output=embed" loading="lazy" className="mt-4 w-full h-52 rounded-2xl border border-white/10 map" />
            <div className="mt-9 flex flex-wrap items-center gap-2.5">
              <a href="https://wa.me/6285212633060" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-medium text-ink hover:bg-accent">
                <FaWhatsapp size={20} /> Chat via WhatsApp
              </a>
              {socials.map(([Icon, label, url]) => (
                <a key={label} aria-label={label} href={url} target="_blank" rel="noreferrer" className="grid place-items-center w-11 h-11 rounded-full border border-white/10 text-slate-400 hover:border-accent hover:text-accent"><Icon /></a>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-card p-6 sm:p-11">
            <h3 className="text-4xl">Comments</h3>
            <p className="mt-2 mb-8 text-slate-400">Tinggalkan pesan terbaikmu</p>
            <form onSubmit={handleSubmit}>
              <label className="block text-sm text-slate-400">Nama
                <input placeholder="Nama kamu" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border-b border-white/15 bg-ink p-4 outline-none focus:border-accent placeholder:text-slate-600 text-base text-slate-200" />
              </label>
              <label className="mt-5 block text-sm text-slate-400">Komentar
                <textarea rows={4} placeholder="Tulis komentar..." value={message} onChange={(e) => setMessage(e.target.value)} className="mt-2 w-full rounded-xl border-b border-white/15 bg-ink p-4 outline-none focus:border-accent placeholder:text-slate-600 text-base text-slate-200" />
              </label>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 font-medium text-ink hover:bg-accent">
                <Send size={18} /> Kirim Comment
              </button>
            </form>
            <div className="mt-9 max-h-80 space-y-3 overflow-y-auto">
              {comments.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 p-7 text-center text-slate-400">Belum ada komentar. Jadilah yang pertama.</p>}
              {comments.map((c, i) => (
                <div key={i} className="rounded-2xl border border-white/10 p-5">
                  <p className="text-accent">{c.name} <span className="ml-2 text-xs text-slate-400">{c.time}</span></p>
                  <p className="mt-1 break-words text-slate-400">{c.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
