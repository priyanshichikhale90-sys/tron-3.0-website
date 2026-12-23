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
  launch: null,          // Hackathon start, e.g. '2027-02-14T09:30:00+05:30'
  launchEnd: null,       // Optional: when building ends (used for the calendar entry)
  finale: null,          // Finale / demo day, e.g. '2027-02-16T16:00:00+05:30'
  registrationCloses: null, // e.g. '2027-02-07T23:59:00+05:30' (form closes automatically after this)
  timezoneLabel: null,   // Shown after times, e.g. 'IST'
  venue: null,           // e.g. 'Tarento Bengaluru, 4th floor' or 'Online'
  teamSize: null,        // e.g. 'Solo or teams of up to 4'

  prizes: {
    top: null,           // Used in the headline: "The best agent brings home ___."
    first: null,
    second: null,
    third: null
  },

  registration: {
    // Choose ONE way to collect registrations:
    // 1. endpoint: the form POSTs JSON { name, email, team, fde, source } here
    //    (e.g. a Power Automate / Google Apps Script / Formspree URL).
    endpoint: null,
    // 2. externalUrl: every Register button links out to this form instead
    //    (e.g. a Microsoft Forms or Google Forms link).
    externalUrl: null
  }
};
