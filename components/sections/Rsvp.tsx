"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

export default function Rsvp() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="rsvp">
      <Reveal><h2 className="script title">Will you join us?</h2></Reveal>
      <Reveal delay={100}><p className="label">Kindly reply by {wedding.rsvpBy}</p></Reveal>

      {state === "done" ? (
        <div className="thanks">
          <p className="script">Thank you!</p>
          <p className="serif-body">We can&apos;t wait to celebrate with you.</p>
        </div>
      ) : (
        <Reveal delay={200}>
          <form className="form" onSubmit={submit}>
            <input name="name" placeholder="Your full name" required />
            <div className="choice">
              <label><input type="radio" name="attending" value="yes" defaultChecked /><span>Joyfully accept</span></label>
              <label><input type="radio" name="attending" value="no" /><span>Regretfully decline</span></label>
            </div>
            <select name="guests" defaultValue="1">
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
            </select>
            <textarea name="message" rows={3} placeholder="A note for the couple (optional)" />
            <button className="btn" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send RSVP"}
            </button>
            {state === "error" && <p className="err">Something went wrong — please try again.</p>}
          </form>
        </Reveal>
      )}
    </section>
  );
}
