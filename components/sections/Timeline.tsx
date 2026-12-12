import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

export default function Timeline() {
  return (
    <section className="timeline">
      <Reveal><h2 className="script title">The Day</h2></Reveal>
      <ol className="tline">
        {wedding.schedule.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={i * 120} variant={i % 2 ? "right" : "left"}>
              <div className="tl-item">
                <span className="tl-time">{s.time}</span>
                <span className="tl-dot" />
                <div>
                  <p className="tl-title">{s.title}</p>
                  <p className="tl-note">{s.note}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
