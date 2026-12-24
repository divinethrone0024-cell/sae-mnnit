import { MotionConfig, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Camera, Departments, Extras, Garage } from "./Interactive";
import Archive from "./Archive";
import { CarLab, Quiz } from "./Lab";
import Blueprint from "./Blueprint";
import parts from "./car.json";
import { email, timeline } from "./content";

gsap.registerPlugin(ScrollTrigger);

const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
    {children}
  </motion.div>
);

function Build() {
  const ref = useRef<HTMLElement>(null);
  const scrollYProgress = useMotionValue(0);
  useEffect(() => {
    const trigger = ScrollTrigger.create({ trigger: ref.current, start: "top top", end: "bottom bottom", onUpdate: (s) => scrollYProgress.set(s.progress) });
    return () => trigger.kill();
  }, [scrollYProgress]);
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [step, setStep] = useState(0);
  useMotionValueEvent(smooth, "change", (v) => setStep(Math.max(0, Math.min(parts.length - 1, Math.floor(v * (parts.length + 0.5))))));
  const reduced = useReducedMotion();

  return (
    <section id="build" ref={ref} className={reduced ? "" : "build"}>
      <div className="sticky">
        <p className="tag">Assembly · 0{step + 1} / 0{parts.length}</p>
        <ol className="steps">{parts.map((p, i) => <li key={p.name} className={i === step ? "on" : ""}>{p.name}</li>)}</ol>
        {reduced ? <Blueprint /> : <Blueprint progress={smooth} />}
        {(reduced ? parts : [parts[step]]).map((p) => (
          <div key={p.name} className="caption glass"><h2>{p.name}</h2><p>{p.text}</p></div>
        ))}
      </div>
    </section>
  );
}

const Rows = ({ rows }: { rows: string[][] }) => (
  <ul>{rows.map(([name, text], i) => <li key={name}><Reveal delay={i * 0.05}><div className="row"><h3>{name}</h3><p>{text}</p></div></Reveal></li>)}</ul>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      <Extras />
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <nav>
        <a href="#top" className="logo"><i />SAE <b>MNNIT</b></a>
        <div><a href="#lab">Car lab</a><a href="#build">Car</a><a href="#about">About</a><a href="#departments">Teams</a><a href="#garage">History</a><a href="#gallery">Gallery</a><a href="#join">Join</a></div>
      </nav>

      <header id="top" className="hero">
        <div className="title">
          <p className="tag">SAE MNNIT · Formula Student</p>
          <h1>Engineering<br />Performance</h1>
          <p>Designed by students.<br />Built to perform.</p>
          <a className="cta" href="#build">Enter the workshop</a>
        </div>
        <div className="shot"><Camera><Blueprint /></Camera></div>
        <aside className="glass chart">
          <p className="tag">Telemetry · demo data</p>
          <svg viewBox="0 0 300 80"><motion.path d="M0 50H30L45 42L70 18L100 40L125 30L150 70L180 30L215 24L245 48L270 34L300 48" fill="none" stroke="#5ee7ff" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.4, duration: 2 }} /></svg>
        </aside>
        <div className="glass strip">
          {[["07", "Car systems"], ["06", "Departments"], ["05", "Build stages"]].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </header>

      <div className="flag" aria-hidden="true" />
      <Build />
      <div className="flag" aria-hidden="true" />

      <CarLab />
      <section id="about" className="block">
        <Reveal><h2>Students who build what they draw.</h2></Reveal>
        <Reveal delay={0.15}><p>SAE MNNIT is where students turn classroom engineering into a working vehicle. Our approach: design with a reason, test with data, and improve every season.</p></Reveal>
      </section>
      <Departments />
      <Garage />
      <Archive />
      <section className="block"><h2>From sketch to start line</h2><Rows rows={timeline} /></section>
      <Quiz />
      <section id="join" className="block">
        <Reveal><h2>Build the future with us</h2><p>All branches and first-time builders are welcome. Learn CAD, simulation, fabrication, electronics and sponsorship work across our departments.</p><a className="cta" href={`mailto:${email}`}>Apply by email</a></Reveal>
      </section>
      <footer>SAE MNNIT · <a href={`mailto:${email}`}>{email}</a></footer>
    </MotionConfig>
  );
}
