import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

function toUtcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function buildCalendarLinks() {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const startUtc = toUtcStamp(start);
  const endUtc = toUtcStamp(end);

  const title = `${wedding.groom} & ${wedding.bride}'s Wedding`;
  const location = `${wedding.venue.name}, ${wedding.venue.address}`;
  const details = `${wedding.invitationLine} ${wedding.requestLine}\nLocation: ${wedding.venue.mapsUrl}`;

  const googleParams = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${startUtc}/${endUtc}`,
    location,
    details,
  });

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//Save the Date//EN",
    "BEGIN:VEVENT",
    `UID:${startUtc}-${wedding.groom.toLowerCase()}-${wedding.bride.toLowerCase()}@wedding`,
    `DTSTAMP:${startUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return {
    googleUrl: `https://calendar.google.com/calendar/render?${googleParams.toString()}`,
    icsUrl: `data:text/calendar;charset=utf-8,${encodeURIComponent(icsLines)}`,
    icsFilename: `${wedding.groom.toLowerCase()}-${wedding.bride.toLowerCase()}-wedding.ics`,
  };
}

export default function DateStrip() {
  const d = wedding.date;
  const cells = [d.weekday.slice(0, 3), d.day, d.month.slice(0, 3), d.year];
  const { googleUrl, icsUrl, icsFilename } = buildCalendarLinks();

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
          <a href={icsUrl} download={icsFilename} className="cal-ics">
            Apple / Outlook (.ics)
          </a>
        </div>
      </Reveal>
    </section>
  );
}
