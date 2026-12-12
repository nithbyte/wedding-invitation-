import { Corner } from "../Art";
import Petals from "../Petals";
import { wedding } from "@/data/wedding";

export default function Hero() {
  return (
    <section className="hero pearl pearl--light">
      <Petals />
      <div className="card">
        <Corner className="tl" /><Corner className="tr" /><Corner className="bl" /><Corner className="br" />
        <p className="label hero-a">{wedding.invitationLine}</p>
        <h1 className="names">
          <span className="script name hero-b">{wedding.groom}</span>
          <span className="amp hero-c">&amp;</span>
          <span className="script name hero-d">{wedding.bride}</span>
        </h1>
        <p className="serif-body hero-e">{wedding.requestLine}</p>
        <div className="divider hero-f"><span /></div>
        <p className="label hero-f">{wedding.date.weekday}, {wedding.date.day} {wedding.date.month} {wedding.date.year}</p>
        <p className="scroll-cue hero-g">Scroll<span /></p>
      </div>
    </section>
  );
}
