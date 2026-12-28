/*
 * TRON 3.0: event facts. Edit this file only.
 * ------------------------------------------------------------------
 * Every value left as null shows on the site as "TBA" (to be announced).
 * Nothing on the page invents a date, place or prize: fill these in when
 * they are confirmed and the whole site updates, including the live
 * countdown, the calendar download and the registration-closed state.
 *
 * Dates: ISO format with your timezone offset, e.g. '2027-02-14T09:30:00+05:30'.
 */
window.TRON_CONTENT = {
  launch: '2027-01-05T10:00:00+05:30',          // Hackathon start, e.g. '2027-02-14T09:30:00+05:30'
  launchEnd: '2027-01-09T12:30:00+05:30',       // Optional: when building ends (used for the calendar entry)
  finale: '2027-01-09T10:00:00+05:30',          // Finale / demo day, e.g. '2027-02-16T16:00:00+05:30'
  registrationOpens: '2026-12-28T00:00:00+05:30', // until this moment every Register button shows the opening date; then the form opens by itself
  registrationCloses: '2027-01-04T23:59:59+05:30', // e.g. '2027-02-07T23:59:00+05:30' (form closes automatically after this)
  timezoneLabel: null,   // Shown after times, e.g. 'IST'
  venue: null,           // e.g. 'Tarento Bengaluru, 4th floor' or 'Online'
  teamSize: '2 to 3 people + AI',         // e.g. 'Solo or teams of up to 4'

  prizes: {
    top: '₹25,000',           // Used in the headline: "The best agent brings home ___."
    first: '₹25,000',
    second: '₹20,000',
    third: '₹15,000',
    note: 'Prizes are per team. Every participant also gets a Tron T-shirt and goodies.'
  },

  registration: {
    // Until one of these is filled in, every Register button says "Registration opens soon."
    // Choose ONE way to collect registrations:
    // 1. endpoint: the form POSTs JSON { name, email, team, fde, source } here
    //    (e.g. a Power Automate / Google Apps Script / Formspree URL).
    endpoint: null,
    // 2. externalUrl: every Register button links out to this form instead
    //    (e.g. a Microsoft Forms or Google Forms link).
    externalUrl: 'https://forms.cloud.microsoft/r/9yjw6DEjwg'
  }
};
