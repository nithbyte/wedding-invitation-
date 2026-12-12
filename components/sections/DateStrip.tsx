import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

export default function DateStrip() {
  const d = wedding.date;
  const cells = [d.weekday.slice(0, 3), d.day, d.month.slice(0, 3), d.year];
  return (
    <section className="datestrip">
      <Reveal variant="fade"><p className="label">Save the date</p></Reveal>
      <div className="date-cells">
        {cells.map((c, i) => (
          <Reveal key={i} delay={i * 120} variant="zoom">
            <div className={`date-cell ${i === 1 ? "big" : ""}`}>{c}</div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={500}><p className="serif-body">at {d.time}</p></Reveal>
    </section>
  );
}
