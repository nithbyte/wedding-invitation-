import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

function toUtcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buildGoogleCalendarUrl() {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${wedding.groom} & ${wedding.bride}'s Wedding`,
    dates: `${toUtcStamp(start)}/${toUtcStamp(end)}`,
    location: `${wedding.venue.name}, ${wedding.venue.address}`,
    details: `${wedding.invitationLine} ${wedding.requestLine}\nLocation: ${wedding.venue.mapsUrl}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function DateStrip() {
  const d = wedding.date;
  const cells = [d.weekday.slice(0, 3), d.day, d.month.slice(0, 3), d.year];
  const googleUrl = buildGoogleCalendarUrl();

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

      <Reveal delay={620}>
        <div className="cal-actions">
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cal-btn"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Add to Google Calendar</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
