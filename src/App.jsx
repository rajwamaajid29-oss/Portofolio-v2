import { useState, useEffect } from "react";
import { MotionConfig, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Intro from "./components/Intro"; // 🔥 TAMBAH INI
import Footer from "./components/Footer";

const Reveal = ({ children }) => (
  <motion.div initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
    {children}
  </motion.div>
);

// sorotan halus mengikuti kursor di kartu
const spot = (e) => {
  const el = e.target.closest(".spot");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - r.left}px`);
  el.style.setProperty("--y", `${e.clientY - r.top}px`);
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2500); // durasi intro
  }, []);

  return (
    <>
      {loading && <Intro />}

      {!loading && (
        <MotionConfig reducedMotion="user"><div className="bg-ink" onPointerMove={spot}>
          <Cursor />
          <Navbar />
          <Home />
          <Reveal><About /></Reveal>
          <Reveal><Skills /></Reveal>
          <Reveal><Projects /></Reveal>
          <Reveal><Certificates /></Reveal>
          <Reveal><Contact /></Reveal>
          <Footer />
        </div></MotionConfig>
      )}
    </>
  );
}

export default App;