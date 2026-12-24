import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Blueprint from "./Blueprint";
import { cars, departments, partFor } from "./content";

// Hero "camera": the car turns toward the mouse or finger
export function Camera({ children }: { children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 60, damping: 15 }), rotateX = useSpring(y, { stiffness: 60, damping: 15 });
  useEffect(() => {
    const move = (e: PointerEvent) => { x.set((e.clientX / innerWidth - 0.5) * 36); y.set((0.5 - e.clientY / innerHeight) * 24); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div className="camera" style={{ rotateX, rotateY, transformPerspective: 900 }}>{children}</motion.div>;
}

// Loading screen, cursor and optional click sound
export function Extras() {
  const [loading, setLoading] = useState(true);
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const x = useMotionValue(-50), y = useMotionValue(-50), scale = useSpring(1);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 2200); return () => clearTimeout(t); }, []);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 6); y.set(e.clientY - 6);
      scale.set((e.target as Element).closest("a,button") ? 3 : 1);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y, scale]);
  // Magnetic buttons
  useEffect(() => {
    const pull = (e: PointerEvent) => document.querySelectorAll<HTMLElement>(".cta").forEach((b) => {
      const r = b.getBoundingClientRect(), dx = e.clientX - r.x - r.width / 2, dy = e.clientY - r.y - r.height / 2;
      b.style.translate = Math.hypot(dx, dy) < 110 ? `${dx * 0.2}px ${dy * 0.2}px` : "0 0";
    });
    addEventListener("pointermove", pull);
    return () => removeEventListener("pointermove", pull);
  }, []);
  useEffect(() => {
    if (!sound) return;
    const click = (e: MouseEvent) => {
      const ctx = audio.current;
      if (!ctx || !(e.target as Element).closest("a,button")) return;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "square"; osc.frequency.value = 180;
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.08);
    };
    addEventListener("click", click);
    return () => removeEventListener("click", click);
  }, [sound]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            {["SYSTEM INITIALIZING", "CHASSIS ........... COMPLETE", "SUSPENSION ........ COMPLETE", "POWERTRAIN ........ COMPLETE", "AERODYNAMICS ..... COMPLETE", "ELECTRONICS ...... COMPLETE", "VEHICLE READY"].map((l, i) => (
              <motion.span key={l} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.25 }}>{l}</motion.span>
            ))}
            <Blueprint />
            <strong>SAE MNNIT · FORMULA STUDENT TEAM</strong>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="cursor" style={{ x, y, scale }} />
      <button className="mute" aria-pressed={sound} onClick={() => { audio.current ??= new AudioContext(); setSound(!sound); }}>Sound {sound ? "on" : "off"}</button>
    </>
  );
}

export function Departments() {
  const [active, setActive] = useState(departments[0][0]);
  const info = departments.find(([n]) => n === active)!;
  return (
    <section id="departments" className="block">
      <h2>Departments</h2>
      <div className="tabs">{departments.map(([n]) => <button key={n} aria-pressed={n === active} onClick={() => setActive(n)}>{n}</button>)}</div>
      <p>{info[1]}</p>
      <Blueprint key={active} focus={partFor[active]} />
    </section>
  );
}

// Horizontal car history: drag, swipe or use the arrows
export function Garage() {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const [open, setOpen] = useState(cars.length - 1);
  const slide = (d: number) => track.current?.scrollBy({ left: d * 300, behavior: "smooth" });
  return (
    <section id="garage" className="block">
      <h2>The garage</h2>
      <button className="arrow" onClick={() => slide(-1)} aria-label="Scroll left">←</button>
      <button className="arrow" onClick={() => slide(1)} aria-label="Scroll right">→</button>
      <div className="track" ref={track}
        onPointerDown={(e) => { if (e.pointerType === "mouse") drag.current = e.clientX; }}
        onPointerMove={(e) => { if (drag.current !== null) { track.current!.scrollLeft -= e.clientX - drag.current; drag.current = e.clientX; } }}
        onPointerUp={() => (drag.current = null)} onPointerLeave={() => (drag.current = null)}>
        {cars.map((c, i) => <button key={c.name} aria-pressed={i === open} onClick={() => setOpen(i)}>{c.name}<span>→</span></button>)}
      </div>
      <motion.dl key={open} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}>
        {cars[open].facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </motion.dl>
    </section>
  );
}
