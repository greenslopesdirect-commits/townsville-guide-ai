import type { WeekendItem } from "@/data/thisWeekend";

/** schema.org Event list, shared by the weekend box and the "Also on around town" list on /events. */
export const eventSchema = (items: WeekendItem[]) => ({
  "@context": "https://schema.org",
  "@graph": items.map((i) => ({
    "@type": "Event",
    name: i.name,
    description: i.description,
    startDate: i.start,
    ...(i.end ? { endDate: i.end } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(i.free ? { isAccessibleForFree: true } : {}),
    ...(i.organizer ? { organizer: { "@type": "Organization", ...i.organizer } } : {}),
    location: {
      "@type": "Place",
      name: i.place,
      address: {
        "@type": "PostalAddress",
        streetAddress: i.place,
        addressLocality: "Townsville",
        addressRegion: "QLD",
        addressCountry: "AU",
      },
    },
    url: i.link,
  })),
});

/** The schema as a string that is safe inside a <script> tag. */
export const eventSchemaJson = (items: WeekendItem[]): string =>
  JSON.stringify(eventSchema(items)).replace(/</g, "\\u003c");
