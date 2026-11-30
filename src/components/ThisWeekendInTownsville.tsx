import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ExternalLink, MapPin } from "lucide-react";
import {
  COUNCIL_WHATS_ON_URL,
  THIS_WEEKEND,
  UPDATED_ON,
  formatUpdatedOn,
  type ThisWeekendData,
  type WeekendItem,
} from "@/data/thisWeekend";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Today's date in Townsville (Australia/Brisbane, no daylight saving) as YYYY-MM-DD. */
const todayInTownsville = (): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Australia/Brisbane",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

const formatDate = (iso: string, options: Intl.DateTimeFormatOptions): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-AU", { timeZone: "UTC", ...options });

/** "Fri 4 – Sun 6 December", or "Sat 31 October – Sun 1 November" across months. */
const formatWeekend = (from: string, to: string): string => {
  const sameMonth = from.slice(0, 7) === to.slice(0, 7);
  const day = (iso: string, withMonth: boolean) =>
    `${formatDate(iso, { weekday: "short" })} ${formatDate(iso, { day: "numeric" })}` +
    (withMonth ? ` ${formatDate(iso, { month: "long" })}` : "");
  return `${day(from, !sameMonth)} – ${day(to, true)}`;
};

/** Items under day headings. Anything that started earlier sits under the first day of the weekend. */
const groupByDay = (items: WeekendItem[], from: string): [string, WeekendItem[]][] => {
  const days = new Map<string, WeekendItem[]>();
  for (const item of items) {
    const started = item.start.slice(0, 10);
    const day = started > from ? started : from;
    days.set(day, [...(days.get(day) ?? []), item]);
  }
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b));
};

/** schema.org Event list for the items on show. */
const eventSchema = (items: WeekendItem[]) => ({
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

const isValidItem = (i: WeekendItem): boolean =>
  Boolean(i && i.name && i.place && i.time && i.start && /^https:\/\//.test(i.link));

/** Returns the items to show, or null when the data is empty, malformed or out of date. */
const currentWeekendItems = (data: ThisWeekendData, today: string): WeekendItem[] | null => {
  if (!ISO_DATE.test(data.from) || !ISO_DATE.test(data.to)) return null;
  if (today > data.to) return null;
  const items = data.items.filter(isValidItem);
  return items.length > 0 ? items : null;
};

const CouncilCalendarLink = ({ label }: { label: string }) => (
  <a
    href={COUNCIL_WHATS_ON_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline"
  >
    {label}
    <ExternalLink className="w-4 h-4" aria-hidden="true" />
  </a>
);

/**
 * Dated weekend section at the top of /events, driven entirely by src/data/thisWeekend.ts.
 *
 * It shows the items whenever today (Townsville time) is on or before the "to" date, in the
 * prerendered HTML and in the browser, and switches to the fallback once that date has passed.
 * The browser re-checks after mount, so a stale prerender corrects itself on the next visit.
 */
const ThisWeekendInTownsville = ({ data = THIS_WEEKEND }: { data?: ThisWeekendData }) => {
  // Computed during render so the prerendered HTML already contains the items (the build runs on or
  // before the "to" date); the effect below re-checks in the browser once today's date is known.
  const [items, setItems] = useState<WeekendItem[] | null>(() =>
    currentWeekendItems(data, todayInTownsville()),
  );

  useEffect(() => {
    setItems(currentWeekendItems(data, todayInTownsville()));
  }, [data]);

  const onTheStrand = items?.filter((i) => /\bThe Strand\b/.test(i.place)) ?? [];

  return (
    <section
      aria-labelledby="this-weekend"
      className="mb-8 rounded-xl border-2 border-primary/30 bg-primary/5 p-6"
    >
      <h2 id="this-weekend" className="text-2xl font-bold mb-1 flex items-center gap-2">
        <CalendarDays className="w-6 h-6 text-primary" aria-hidden="true" />
        {items ? `This weekend (${formatWeekend(data.from, data.to)})` : "This weekend in Townsville"}
      </h2>
      <p className="text-sm font-medium text-foreground mb-4">Last updated: {formatUpdatedOn(UPDATED_ON)}</p>

      {items ? (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(eventSchema(items)).replace(/</g, "\\u003c"),
            }}
          />
          <div className="space-y-6 mb-4">
            {groupByDay(items, data.from).map(([day, dayItems]) => (
              <div key={day}>
                <h3 className="text-lg font-semibold mb-3">
                  {formatDate(day, { weekday: "long" })} {formatDate(day, { day: "numeric", month: "long" })}
                </h3>
                <div className="space-y-4">
                  {dayItems.map((item) => (
                    <article key={`${item.name}-${item.time}`} className="rounded-xl border bg-card p-5">
                      <h4 className="font-semibold text-foreground mb-1.5">{item.name}</h4>
                      <p className="text-sm font-medium text-foreground">{item.time}</p>
                      <p className="text-sm text-muted-foreground flex items-start gap-1.5 mb-2">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                        {item.place}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{item.description}</p>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
                      >
                        More info
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {onTheStrand.length > 0 && (
            <p className="text-sm text-foreground mb-3">
              <strong>On The Strand this weekend:</strong>{" "}
              {onTheStrand.map((i) => `${i.name} (${i.time})`).join("; ")}. See{" "}
              <Link to="/the-strand" className="text-primary font-medium hover:underline">
                The Strand guide
              </Link>{" "}
              for the rest of the waterfront.
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Times and details can change, so confirm with the organiser before you go. Full listings:{" "}
            <CouncilCalendarLink label="What's On Townsville" />
          </p>
        </>
      ) : (
        <>
          <p className="text-muted-foreground leading-relaxed mb-3">
            Our weekend picks aren't up to date right now. The official council calendar lists
            what's on this weekend, including markets, sport, music and community events.
          </p>
          <CouncilCalendarLink label="See what's on at What's On Townsville" />
        </>
      )}
    </section>
  );
};

export default ThisWeekendInTownsville;
