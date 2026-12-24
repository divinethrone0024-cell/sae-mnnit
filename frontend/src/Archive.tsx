import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cars, gallery, projects, sponsors, team } from "./content";

const Tiles = ({ items, note }: { items: string[]; note: string }) => (
  <div className="tiles">{items.map((t, i) => <div key={i}><h3>{t}</h3><p>{note}</p></div>)}</div>
);

function Compare() {
  const [pick, setPick] = useState([0, cars.length - 1]);
  return (
    <section className="block">
      <h2>Vehicle evolution</h2>
      <div className="compare">
        {pick.map((car, side) => (
          <div key={side} className="glass">
            <select aria-label={`Vehicle ${side + 1}`} value={car} onChange={(e) => setPick(pick.map((p, i) => (i === side ? +e.target.value : p)))}>
              {cars.map((c, i) => <option key={c.name} value={i}>{c.name}</option>)}
            </select>
            <AnimatePresence mode="wait">
              <motion.dl key={car} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {cars[car].facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                <div><dt>Design changes</dt><dd>Add your notes</dd></div>
              </motion.dl>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(gallery[0]);
  return (
    <section id="gallery" className="block">
      <h2>Gallery</h2>
      <div className="track">
        {gallery.map((g) => (
          <button key={g.title} onClick={() => { setOpen(g); dialog.current?.showModal(); }}>
            {g.image && <img src={g.image} alt="" loading="lazy" />}{g.title}
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={open.title}>
        {open.image ? <img src={open.image} alt={open.title} /> : <p>{open.title}: photos coming soon</p>}
        <form method="dialog"><button>Close</button></form>
      </dialog>
    </section>
  );
}

export default function Archive() {
  return (
    <>
      <Compare />
      <section className="block"><h2>Engineering projects</h2><Tiles items={projects} note="Sample project" /></section>
      <Gallery />
      <section className="block"><h2>The team</h2><Tiles items={team} note="Sample member" /></section>
      <section className="block"><h2>Partners</h2><Tiles items={sponsors} note="Sample partner" /></section>
    </>
  );
}
