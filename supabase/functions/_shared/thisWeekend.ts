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
 *   organizer: { name, url? }, only when an official page names who runs it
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
  /** Only when the organiser is named on an official page. */
  organizer?: { name: string; url?: string };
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
export const UPDATED_ON = "2026-12-16";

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
  from: "2026-12-18",
  to: "2026-12-20",
  items: [
    {
      name: "Christmas Lights Trail",
      organizer: { name: "Townsville City Council", url: "https://www.townsville.qld.gov.au/" },
      place: "Flinders Street and Victoria Bridge, Townsville CBD",
      time: "Fri 11 – Sat 26 Dec, 6:45pm–11pm nightly",
      description: "A free self-guided trail of lights, projections, festive music and interactive installations through the city each evening.",
      link: "https://whatson.townsville.qld.gov.au/events/christmas-lights-trail",
      start: "2026-12-11T18:45:00+10:00",
      end: "2026-12-26T23:00:00+10:00",
      free: true,
    },
    {
      name: "Teen Spirit Vol 9 youth open mic",
      organizer: { name: "The Warehouse Townsville", url: "https://warehousetownsville.com.au/" },
      place: "The Warehouse Bandroom, 743 Flinders Street",
      time: "Fri 18 Dec, 6pm–9:30pm",
      description: "A free all-ages open mic for performers under 21, with sign-ups from 6pm to 6:30pm and under-18s needing an adult with them.",
      link: "https://tickets.oztix.com.au/outlet/event/7986c24e-00be-4c6f-818f-2c86d4c1e654",
      start: "2026-12-18T18:00:00+10:00",
      end: "2026-12-18T21:30:00+10:00",
      free: true,
    },
    {
      name: "Christmas Actually",
      organizer: { name: "Townsville Civic Theatre" },
      place: "Townsville Civic Theatre, South Townsville",
      time: "Sat 19 Dec, 7:30pm–9pm",
      description: "Naomi Price leads a live concert of the songs from Love Actually, recommended for ages 15 and up, with tickets from $47.70 to $69.",
      link: "https://whatson.townsville.qld.gov.au/events/christmas-actually-theatre-season-2026",
      start: "2026-12-19T19:30:00+10:00",
      end: "2026-12-19T21:00:00+10:00",
    },
    {
      name: "Willows Rotary Markets",
      organizer: { name: "Townsville Rotary Markets", url: "https://townsvillerotarymarkets.com.au/" },
      place: "Willows Shopping Centre, Kirwan",
      time: "Sun 20 Dec, 7:30am–11:30am",
      description: "The weekly Sunday morning market with fresh produce, food and gift stalls, and free entry.",
      link: "https://willowsshoppingcentre.com.au/the-rotary-markets-every-sunday/",
      start: "2026-12-20T07:30:00+10:00",
      end: "2026-12-20T11:30:00+10:00",
      free: true,
    },
    {
      name: "Cotters Christmas Market",
      place: "Flinders Square, Flinders Street, Townsville CBD",
      time: "Sun 20 Dec, 8am–1pm",
      description: "A free Sunday morning market with handmade gifts, live music, Christmas crafts and family activities.",
      link: "https://whatson.townsville.qld.gov.au/events/cotters-christmas-market",
      start: "2026-12-20T08:00:00+10:00",
      end: "2026-12-20T13:00:00+10:00",
      free: true,
    },
    {
      name: "Magnetic Island Sunday Markets",
      place: "Horseshoe Bay foreshore, Magnetic Island",
      time: "Sun 20 Dec, 9am–2pm",
      description: "A free beachfront market at Horseshoe Bay with handmade goods, food and live local music.",
      link: "https://whatson.townsville.qld.gov.au/events/magnetic-island-sunday-markets",
      start: "2026-12-20T09:00:00+10:00",
      end: "2026-12-20T14:00:00+10:00",
      free: true,
    },
  ],
};
