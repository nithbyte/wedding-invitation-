import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

export default function Photo() {
  return (
    <section className="photo pearl">
      <Reveal variant="zoom">
        <div className="oval">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wedding.photo} alt={`${wedding.groom} and ${wedding.bride}`} />
        </div>
      </Reveal>
      <Reveal delay={200}><p className="script caption">{wedding.photoCaption}</p></Reveal>
    </section>
  );
}
