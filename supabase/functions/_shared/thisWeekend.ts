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
export const UPDATED_ON = "2026-12-07";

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
  from: "2026-12-11",
  to: "2026-12-13",
  items: [
    {
      name: "Townsville Fire v Southside Melbourne Flyers",
      place: "Townsville Entertainment and Convention Centre",
      time: "Fri 11 Dec, 6pm",
      description: "The Fire take on the Flyers in a WNBL home game.",
      link: "https://tecc.net.au/event/townsville-fire-26-27-season/",
      start: "2026-12-11T18:00:00+10:00",
    },
    {
      name: "Christmas Lights Trail",
      place: "Flinders Street and Victoria Bridge, Townsville CBD",
      time: "Fri 11 – Sat 26 Dec, 6:45pm–11pm nightly",
      description: "A free self-guided trail of lights, projections, music and interactive installations through the city each evening.",
      link: "https://whatson.townsville.qld.gov.au/events/christmas-lights-trail",
      start: "2026-12-11T18:45:00+10:00",
      end: "2026-12-26T23:00:00+10:00",
      free: true,
    },
    {
      name: "Townsville City Lights",
      place: "Townsville CBD (Flinders Street, Sacred Heart Cathedral, St James Cathedral and more)",
      time: "Tue 1 – Thu 31 Dec",
      description: "Window displays, a Gratitude Tree and lit-up churches to wander past around the CBD all December.",
      link: "https://stablenq.com.au/townsville-city-lights",
      start: "2026-12-01",
      end: "2026-12-31",
    },
    {
      name: "Perc Tucker Regional Gallery exhibitions",
      place: "Perc Tucker Regional Gallery",
      time: "Until Sun 17 Jan 2027",
      description: "Four exhibitions, including EV2 Sportswear: The Short Family Collection and Young Indigenous Printmakers, are open with no booking needed.",
      link: "https://www.townsville.qld.gov.au/facilities-and-recreation/theatres-and-galleries/perc-tucker-regional-gallery/exhibitions",
      start: "2026-12-11",
      end: "2027-01-17",
    },
    {
      name: "Willows Rotary Markets",
      place: "Willows Shopping Centre, Kirwan",
      time: "Sun 13 Dec, 7:30am–11:30am",
      description: "The weekly Sunday morning market, free entry.",
      link: "https://willowsshoppingcentre.com.au/?p=11372",
      start: "2026-12-13T07:30:00+10:00",
      end: "2026-12-13T11:30:00+10:00",
      free: true,
    },
    {
      name: "Cotters Market",
      place: "Flinders Street, Townsville CBD",
      time: "Sun 13 Dec",
      description: "The regular Sunday market of local food, produce and crafts in the city.",
      link: "https://www.townsville.qld.gov.au/about-townsville/shopping-and-markets",
      start: "2026-12-13",
    },
    {
      name: "Magnetic Island Markets",
      place: "Horseshoe Bay foreshore, Magnetic Island",
      time: "Sun 13 Dec, 9am–2pm",
      description: "The weekly Sunday market on the beachfront at Horseshoe Bay.",
      link: "https://whatson.townsville.qld.gov.au/events/magnetic-island-markets",
      start: "2026-12-13T09:00:00+10:00",
      end: "2026-12-13T14:00:00+10:00",
    },
    {
      name: "Cotters Twilight Markets",
      place: "Flinders Street, Townsville CBD",
      time: "Sun 13 Dec, 4:30pm–8pm",
      description: "An evening market with stalls, food trucks, live entertainment and a visit from Santa, where the Christmas Lights Trail officially launches.",
      link: "https://whatson.townsville.qld.gov.au/events/christmas-lights-trail",
      start: "2026-12-13T16:30:00+10:00",
      end: "2026-12-13T20:00:00+10:00",
    },
  ],
};
