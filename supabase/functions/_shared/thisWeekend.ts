/**
 * This weekend in Townsville: the ONLY file you edit each week.
 *
 * It drives the dated section at the top of /events (including its Event structured data), the page's
 * meta description, the "Last updated" line and the Townsville AI assistant
 * (supabase/functions/townsville-chat). It lives here so the assistant and the site read one copy.
 * Plain TypeScript with no imports, so Deno and Vite can both load it.
 *
 * Weekly steps:
 *   1. Check what's on at https://whatson.townsville.qld.gov.au/ and with organisers.
 *   2. Set UPDATED_ON to today, and `from` / `to` to the first and last day of the weekend.
 *   3. Replace `items`, in date order.
 *   4. Commit, publish, then redeploy the townsville-chat function.
 *
 * Each item:
 *   name, place, time (plain text), description (one sentence), link (https URL)
 *   start: "YYYY-MM-DDTHH:MM:00+10:00", or "YYYY-MM-DD" for a multi-day event with varying hours
 *   end:   same format, optional
 *   free:  true only if entry is free
 *
 * Rules:
 *   - Only list events you have checked against the council calendar or the organiser.
 *   - If `items` is empty, or today is after `to`, the page automatically shows a link to the
 *     council What's On calendar instead. It never shows old events as current.
 */

export interface WeekendItem {
  name: string;
  place: string;
  time: string;
  description: string;
  link: string;
  start: string;
  end?: string;
  free?: boolean;
}

export interface ThisWeekendData {
  /** First day of the weekend window, YYYY-MM-DD. */
  from: string;
  /** Last day the section should display, YYYY-MM-DD. */
  to: string;
  items: WeekendItem[];
}

export const COUNCIL_WHATS_ON_URL = "https://whatson.townsville.qld.gov.au/";

/**
 * Date these listings were last updated, YYYY-MM-DD. /events shows it in the "Last updated" line and
 * in the "About this guide" panel's "Last checked", so change it here when you change `items`.
 */
export const UPDATED_ON = "2026-11-30";

/** "9 November 2026" from a YYYY-MM-DD string. */
export const formatUpdatedOn = (iso: string = UPDATED_ON): string => {
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export const THIS_WEEKEND: ThisWeekendData = {
  from: "2026-12-04",
  to: "2026-12-06",
  items: [
    {
      name: "Strand Night Markets",
      place: "Strand Park, 37–43 The Strand, North Ward",
      time: "Fri 4 Dec, 5pm–9:30pm",
      description: "Free monthly night market on the waterfront with food, crafts and local stalls.",
      link: "https://whatson.townsville.qld.gov.au/events/strand-night-markets",
      start: "2026-12-04T17:00:00+10:00",
      end: "2026-12-04T21:30:00+10:00",
      free: true,
    },
    {
      name: "Stable in the City",
      place: "Four CBD hubs, starting at YWAM Youth Precinct, 312 Walker Street",
      time: "Thu 3 – Sat 5 Dec, 5:30pm–9pm",
      description: "A free Christmas trail through the city, with a nativity story, activities and a free shuttle between hubs.",
      link: "https://stablenq.com.au/stable-in-the-city",
      start: "2026-12-03T17:30:00+10:00",
      end: "2026-12-05T21:00:00+10:00",
      free: true,
    },
    {
      name: "Community Christmas Market",
      place: "280 Flinders Street (Northtown Building), Townsville City",
      time: "Mon 30 Nov – Sun 13 Dec; Fri 9am–4:30pm, Sat 9am–12pm, Sun 8am–1pm",
      description: "A pop-up Christmas market of local makers and small businesses in the CBD.",
      link: "https://www.togethertownsville.com.au/community-events/",
      start: "2026-11-30",
      end: "2026-12-13",
    },
    {
      name: "Townsville Fire v Adelaide Lightning",
      place: "Townsville Entertainment and Convention Centre",
      time: "Sat 5 Dec, 6pm",
      description: "The reigning champions host Adelaide in a WNBL home game.",
      link: "https://www.the-ville.com.au/whats-on/townsville-fire-26-27-season/",
      start: "2026-12-05T18:00:00+10:00",
    },
    {
      name: "Giant Christmas Party",
      place: "The Pavilion, The Ville Resort-Casino",
      time: "Sat 5 Dec, 7pm–12am",
      description: "Christmas dinner and dessert buffet with drinks package and live entertainment from Trent Bell; $199, 18+.",
      link: "https://www.the-ville.com.au/whats-on/giant-christmas-party/",
      start: "2026-12-05T19:00:00+10:00",
      end: "2026-12-06T00:00:00+10:00",
    },
    {
      name: "Willows Rotary Markets",
      place: "Willows Shopping Centre carpark, Kirwan",
      time: "Sun 6 Dec, 7:30am–11:30am",
      description: "Weekly Rotary market with fresh produce and stalls.",
      link: "https://townsville.qld.gov.au/about-townsville/shopping-and-markets",
      start: "2026-12-06T07:30:00+10:00",
      end: "2026-12-06T11:30:00+10:00",
    },
    {
      name: "Cotters Market",
      place: "Flinders Street, Townsville City",
      time: "Sun 6 Dec, 8:30am–1pm",
      description: "Townsville's weekly city market with produce, food and handmade goods.",
      link: "https://townsville.qld.gov.au/about-townsville/shopping-and-markets",
      start: "2026-12-06T08:30:00+10:00",
      end: "2026-12-06T13:00:00+10:00",
    },
    {
      name: "Magnetic Island Markets",
      place: "Horseshoe Bay foreshore, Magnetic Island",
      time: "Sun 6 Dec, 9am–2pm",
      description: "Weekly beachside market at Horseshoe Bay.",
      link: "https://whatson.townsville.qld.gov.au/events/magnetic-island-markets",
      start: "2026-12-06T09:00:00+10:00",
      end: "2026-12-06T14:00:00+10:00",
    },
    {
      name: "Carols by Candlelight",
      place: "Riverway Complex, 20 Village Boulevard, Thuringowa Central",
      time: "Sun 6 Dec, 4pm–8pm",
      description: "The council's free family carols night by the river.",
      link: "https://whatson.townsville.qld.gov.au/events/carols-by-candlelight",
      start: "2026-12-06T16:00:00+10:00",
      end: "2026-12-06T20:00:00+10:00",
      free: true,
    },
  ],
};
