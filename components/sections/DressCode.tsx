import Reveal from "../Reveal";
import { Corner } from "../Art";
import { wedding } from "@/data/wedding";

export default function DressCode() {
  const d = wedding.dressCode;
  return (
    <section className="dress pearl">
      <div className="card card--slim">
        <Corner className="tl" /><Corner className="tr" /><Corner className="bl" /><Corner className="br" />
        <Reveal><h2 className="serif-title">Dress Code</h2></Reveal>
        <Reveal delay={120}><p className="script sub">{d.title}</p></Reveal>
        <div className="swatches">
          {d.palette.map((c, i) => (
            <Reveal key={c} delay={200 + i * 100} variant="zoom">
              <span className="swatch" style={{ background: c }} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={600}><p className="serif-body">{d.note}</p></Reveal>
      </div>
    </section>
  );
}
