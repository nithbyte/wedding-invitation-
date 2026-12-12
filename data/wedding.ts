// ✏️ Edit everything about the wedding here — no other file needs to change.

export const wedding = {
  groom: "Ram",
  bride: "Nila",
  monogram: ["R", "N"] as const,

  // Used by the countdown (include your timezone offset)
  dateISO: "2027-02-14T17:00:00+05:30",
  date: { weekday: "Sunday", day: "14", month: "February", year: "2027", time: "5:00 PM" },

  invitationLine: "Together with their families",
  requestLine: "request the pleasure of your company at the celebration of their marriage",

  photo: "/couple.jpg", // replace with /couple.jpg
  photoCaption: "Two hearts, one story",
  scratchPhoto: true,

  venue: {
    name: "Thirumalai kovil",
    address: "Tenkasi, TamilNadu",
    mapsUrl: "https://www.google.com/maps/place/Thirumalai+Kumaraswamy+Temple/@9.0360018,77.2256062,17z/data=!4m16!1m9!3m8!1s0x3b0680c38527f187:0xe22e35dcb475df1c!2sThirumalai+Kumaraswamy+Temple!8m2!3d9.0360018!4d77.2256062!9m1!1b1!16s%2Fm%2F047dm0j!3m5!1s0x3b0680c38527f187:0xe22e35dcb475df1c!8m2!3d9.0360018!4d77.2256062!16s%2Fm%2F047dm0j?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  },

  schedule: [
    { time: "7:00 AM", title: "Marriage", note: "Sacred Muhurtham & vows at the temple" },
    { time: "8:00 AM", title: "Breakfast", note: "Traditional wedding feast served with love" },
    { time: "10:00 AM", title: "Photo Shoot", note: "Family portraits & candid memories" },
    { time: "5:00 PM", title: "Reception", note: "Evening dinner, music & celebrations" },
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
