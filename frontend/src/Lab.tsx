import { useState } from "react";
import parts from "./car.json";
import { departments, email } from "./content";

const views = { Assembled: 0, Exploded: 0.7, "X-ray": 0 };
const liveries = { "Silver blue": ["#ffffff", "#aab4c6", "#3a4560"], "Electric blue": ["#8fb4ff", "#2f6bff", "#0d2466"], "Race red": ["#ff8a8a", "#d4101e", "#56040a"], "Stealth": ["#6b707a", "#2b2f37", "#0c0d10"] };

export function CarLab() {
  const [view, setView] = useState<keyof typeof views>("Assembled");
  const [spread, setSpread] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [livery, setLivery] = useState("Silver blue");
  const paint = (name: keyof typeof liveries) => {
    setLivery(name);
    liveries[name].forEach((c, i) => document.documentElement.style.setProperty(`--paint${i}`, c));
  };

  return (
    <section id="lab" className="block">
      <p className="tag">Car lab · tap any part</p>
      <h2>Take control of the car</h2>
      <div className="tabs">{(Object.keys(views) as (keyof typeof views)[]).map((v) => <button key={v} aria-pressed={v === view} onClick={() => { setView(v); setSpread(views[v]); }}>{v}</button>)}</div>
      <label className="tag">Pull apart <input type="range" min="0" max="1" step="0.01" value={spread} onChange={(e) => setSpread(+e.target.value)} /></label>
      <svg viewBox="-60 -90 1140 450" className={`car lab ${view === "X-ray" ? "xray" : ""}`}>
        {[1, 0, 2, 5, 4, 6, 3].map((i) => {
          const p = parts[i];
          return (
            <g key={p.name} className={pick === null ? "" : pick === i ? "lit" : "dim"} onClick={() => setPick(i)} style={{ translate: `${p.from[0] * spread}px ${p.from[1] * spread}px` }}>
              {p.fill.map(([d, f]) => <path key={d} d={d} fill={`url(#${f})`} stroke="none" />)}
              {p.d.map((d) => <path key={d} d={d} />)}
              {p.wheels?.map((x) => (
                <g key={x}>
                  <circle cx={x} cy={255} r={65} fill="#15161a" />
                  <circle cx={x} cy={255} r={38} fill="url(#metal)" />
                  <circle cx={x} cy={255} r={10} fill="#5ee7ff" />
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      <div className="tabs">{parts.map((p, i) => <button key={p.name} aria-pressed={pick === i} onClick={() => setPick(pick === i ? null : i)}>{p.name}</button>)}</div>
      {pick !== null && <div className="glass"><h3>{parts[pick].name}</h3><p>{parts[pick].text}</p></div>}
      <p className="tag">Livery: {livery}</p>
      <div className="tabs">{(Object.keys(liveries) as (keyof typeof liveries)[]).map((n) => <button key={n} aria-label={n} aria-pressed={n === livery} onClick={() => paint(n)}><span className="swatch" style={{ background: liveries[n][1] }} /></button>)}</div>
    </section>
  );
}

const questions: [string, [string, string][]][] = [
  ["What do you enjoy most?", [["Designing in CAD", "Chassis"], ["Circuits and code", "Electronics"], ["Building by hand", "Manufacturing"]]],
  ["Pick a problem to solve", [["Make it corner faster", "Suspension"], ["Cut through the air", "Aerodynamics"], ["Get more drive", "Powertrain"]]],
  ["Choose your workspace", [["Simulation screen", "Aerodynamics"], ["Electronics bench", "Electronics"], ["Workshop floor", "Manufacturing"]]],
];

export function Quiz() {
  const [answers, setAnswers] = useState<string[]>([]);
  const done = answers.length === questions.length;
  const count = (d: string) => answers.filter((a) => a === d).length;
  // Ties go to the latest answer
  const result = [...answers].reverse().sort((a, b) => count(b) - count(a))[0];
  return (
    <section id="quiz" className="block">
      <p className="tag">Find your department · {Math.min(answers.length + 1, 3)} / 3</p>
      {done ? (
        <>
          <h2>Try {result}</h2>
          <p>{departments.find(([n]) => n === result)?.[1]}</p>
          <div className="tabs">
            <a className="cta" href={`mailto:${email}?subject=Joining ${result}`}>Apply for {result}</a>
            <button onClick={() => setAnswers([])}>Retake</button>
          </div>
        </>
      ) : (
        <>
          <h2>{questions[answers.length][0]}</h2>
          <div className="tabs">{questions[answers.length][1].map(([label, d]) => <button key={label} onClick={() => setAnswers([...answers, d])}>{label}</button>)}</div>
        </>
      )}
    </section>
  );
}
