import { motion, useTransform, type MotionValue } from "framer-motion";
import parts from "./car.json";

type Part = (typeof parts)[number];

const shapes = (p: Part, draw: boolean, delay: number) => {
  const anim = draw
    ? { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 2, delay, ease: "easeInOut" as const } }
    : {};
  return (
    <>
      {p.fill.map(([d, paint]) => <path key={d} d={d} fill={`url(#${paint})`} stroke="none" />)}
      {p.d.map((d) => <motion.path key={d} d={d} {...anim} />)}
      {p.wheels?.map((x) => (
        <g key={x} className="wheel">
          <circle cx={x} cy={255} r={65} fill="#15161a" /><circle cx={x} cy={255} r={40} fill="url(#metal)" /><circle cx={x} cy={255} r={30} fill="#1b1d22" /><circle cx={x} cy={255} r={9} fill="#5ee7ff" />
          <motion.path d={`M${x - 42} 255H${x + 42}M${x} 213V297M${x - 30} 225L${x + 30} 285M${x - 30} 285L${x + 30} 225`} {...anim} />
        </g>
      ))}
    </>
  );
};

function Flying({ part, i, progress }: { part: Part; i: number; progress: MotionValue<number> }) {
  // 0 to 1 while this part's share of the scroll passes; reverses on scroll up
  const t = useTransform(progress, [i / (parts.length + 0.5), (i + 0.85) / (parts.length + 0.5)], [0, 1]);
  const x = useTransform(t, [0, 1], [part.from[0], 0]);
  const y = useTransform(t, [0, 1], [part.from[1], 0]);
  const stroke = useTransform(t, [0, 0.8, 1], ["#5ee7ff", "#5ee7ff", "#8b93a1"]);
  return <motion.g style={{ x, y, opacity: t, stroke }}>{shapes(part, false, 0)}</motion.g>;
}

export default function Blueprint({ progress, focus }: { progress?: MotionValue<number>; focus?: string }) {
  return (
    <svg viewBox="60 40 920 330" className="car" role="img" aria-label="Line drawing of a Formula Student car">
      <defs>
        {[["paint", "#ffffff", "#aab4c6", "#3a4560"], ["carbon", "#4a505a", "#252930", "#101216"], ["metal", "#e2e6ec", "#8b929c", "#444a53"]].map(([id, a, b, c]) => (
          <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">{[a, b, c].map((color, n) => <stop key={n} offset={[0, 0.45, 1][n]} style={{ stopColor: id === "paint" ? `var(--paint${n}, ${color})` : color }} />)}</linearGradient>
        ))}
      </defs>
      <ellipse cx="500" cy="322" rx="440" ry="12" fill="#000" stroke="none" opacity="0.7" />
      {[1, 0, 2, 5, 4, 6, 3].map((i) => [parts[i], i] as const).map(([p, i]) =>
        progress ? <Flying key={p.name} part={p} i={i} progress={progress} /> : <g key={p.name} className={focus ? (focus === p.name ? "lit" : "dim") : ""}>{shapes(p, true, focus ? 0 : 0.6 + i * 0.3)}</g>
      )}
      {!progress && !focus && (
        <motion.g className="dims" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5, duration: 1 }}>
          <path d="M230 345 H770 M230 335 V355 M770 335 V355" />
          <text x="500" y="366">WHEELBASE</text>
          <path d="M370 215 L330 90 H230" /><text x="232" y="80">POWERTRAIN</text>
          <path d="M890 312 L900 160 H950" /><text x="880" y="148">FRONT WING</text>
        </motion.g>
      )}
    </svg>
  );
}
