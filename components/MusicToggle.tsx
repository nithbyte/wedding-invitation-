"use client";

export default function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button className={`music ${playing ? "is-playing" : ""}`} onClick={onToggle}
      aria-label={playing ? "Pause music" : "Play music"}>
      <span /><span /><span /><span />
    </button>
  );
}
