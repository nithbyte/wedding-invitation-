// ✏️ Edit everything about the wedding here — no other file needs to change.

export const wedding = {
  groom: "Zayn",
  bride: "Nora",
  monogram: ["Z", "N"] as const,

  // Used by the countdown (include your timezone offset)
  dateISO: "2027-02-14T17:00:00+05:30",
  date: { weekday: "Sunday", day: "14", month: "February", year: "2027", time: "5:00 PM" },

  invitationLine: "Together with their families",
  requestLine: "request the pleasure of your company at the celebration of their marriage",

  photo: "/couple.svg", // replace with /couple.jpg
  photoCaption: "Two hearts, one story",

  venue: {
    name: "Grand Palace Hall",
    address: "Lake Road, Udaipur, Rajasthan",
    mapsUrl: "https://maps.google.com/?q=Udaipur+City+Palace",
  },

  schedule: [
    { time: "4:00 PM", title: "Guest Arrival", note: "Welcome drinks on the lawn" },
    { time: "5:00 PM", title: "The Ceremony", note: "Please be seated by 4:45" },
    { time: "7:00 PM", title: "Dinner", note: "Under the stars" },
    { time: "9:00 PM", title: "Dancing", note: "Until late" },
  ],

  dressCode: {
    title: "Pastel Formal",
    note: "Soft blush, champagne, lilac and ivory. Please avoid white.",
    palette: ["#f4cdd6", "#ecd5c4", "#d8d4ee", "#f6efe6"],
  },

  rsvpBy: "January 15, 2027",
  music: "/music.mp3", // drop an mp3 in /public — optional
};

export type Wedding = typeof wedding;
