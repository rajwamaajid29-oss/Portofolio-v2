import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import { ease } from "./motion";

export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Title({ children, sub }) {
  return (
    <div className="mb-14 md:mb-20">
      <h2 className="overflow-hidden pb-2 font-serif text-5xl leading-none md:text-7xl">
        <motion.span
          className="block"
          initial={{ y: "105%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          {children}
        </motion.span>
      </h2>
      {sub && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl leading-relaxed text-mute">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

// Efek magnetik halus, hanya aktif di perangkat dengan mouse
export function Magnetic({ children, strength = 0.22, className = "inline-block" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e) => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const b = ref.current.getBoundingClientRect();
    x.set((e.clientX - b.left - b.width / 2) * strength);
    y.set((e.clientY - b.top - b.height / 2) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave} className={className}>
      {children}
    </motion.div>
  );
}

// Floating particles ringan: berhenti saat di luar layar, statis jika reduced motion
export function Particles({ count = 44 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = innerWidth < 768 ? 20 : count;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, raf = 0, visible = true;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.00005, vy: -(Math.random() * 0.00007 + 0.00002), a: Math.random() * 0.5 + 0.15,
    }));
    const size = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx * 16; p.y += p.vy * 16;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(233,169,59,${p.a})`;
        ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    size();
    draw();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", size);
    };
  }, [count]);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
