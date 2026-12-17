import { useState } from "react";
import { motion } from "framer-motion";
import Projects from "./Projects";
import Certificates from "./Certificates";

const tabs = [["projects", "Proyek", Projects], ["certificates", "Sertifikat", Certificates]];

export default function Showcase() {
  const [tab, setTab] = useState("projects");
  const Content = tabs.find(([id]) => id === tab)[2];

  return (
    <div id="karya" className="ss bg-[#0f141a] pt-24 scroll-mt-20 [&_section]:pt-10 [&_section]:border-t-0">
      <div className="flex justify-center">
        <div className="flex rounded-full border border-white/10 bg-[#171e27] p-1.5">
          {tabs.map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} aria-pressed={tab === id}
              className={`relative px-7 py-2.5 rounded-full transition-colors ${tab === id ? "text-slate-950" : "text-slate-400 hover:text-slate-100"}`}>
              {tab === id && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-[#8ab4f8]" />}
              <span className="relative font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Content />
      </motion.div>
    </div>
  );
}
