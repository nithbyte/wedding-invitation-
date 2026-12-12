"use client";

import { useEffect, useRef, useState } from "react";
import Envelope from "./Envelope";
import MusicToggle from "./MusicToggle";
import Hero from "./sections/Hero";
import DateStrip from "./sections/DateStrip";
import Photo from "./sections/Photo";
import Countdown from "./sections/Countdown";
import Location from "./sections/Location";
import Timeline from "./sections/Timeline";
import DressCode from "./sections/DressCode";
import Rsvp from "./sections/Rsvp";
import { wedding } from "@/data/wedding";

export default function Invitation() {
  const [opened, setOpened] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  // Lock scrolling until the envelope is opened
  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
  }, [opened]);

  // Must run inside the tap handler — phones only allow audio after a user gesture
  const startMusic = () => {
    audio.current?.play().then(() => setPlaying(true)).catch(() => { });
  };
  const toggleMusic = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => { });
    else { a.pause(); setPlaying(false); }
  };

  return (
    <>
      <audio ref={audio} src={wedding.music} loop preload="auto" />
      {!introDone && (
        <Envelope onTap={startMusic} onOpened={() => setOpened(true)} onDone={() => setIntroDone(true)} />
      )}
      <main className={`stage ${opened ? "is-open" : ""}`}>
        <Hero />
        <DateStrip />
        <Photo />
        <Countdown />
        <Location />
        <Timeline />
        {/* <DressCode /> */}
        <Rsvp />
        <footer className="footer">
          <p className="script">{wedding.groom} &amp; {wedding.bride}</p>
          <p className="label">{wedding.date.day} · {wedding.date.month} · {wedding.date.year}</p>
        </footer>
      </main>
      {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </>
  );
}
