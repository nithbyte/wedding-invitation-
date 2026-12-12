import Reveal from "../Reveal";
import { Palace } from "../Art";
import { wedding } from "@/data/wedding";

export default function Location() {
  const v = wedding.venue;
  return (
    <section className="location pearl pearl--light">
      <Reveal><h2 className="serif-title">Location</h2></Reveal>
      <Reveal delay={120}><p className="script sub">{v.name}</p></Reveal>
      <Reveal delay={200}><p className="serif-body">{v.address}</p></Reveal>
      <Reveal delay={300} variant="zoom"><Palace /></Reveal>
      <Reveal delay={400}>
        <a className="btn" href={v.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
      </Reveal>
    </section>
  );
}
