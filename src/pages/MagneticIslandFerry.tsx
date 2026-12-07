import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import GuideQuickFacts from "@/components/GuideQuickFacts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Info,
  Ship,
  Car,
  ParkingCircle,
  Ticket,
  Clock,
  Bus,
  Luggage,
  Bike,
  Accessibility,
  Baby,
  Dog,
  CloudRain,
  AlertTriangle,
  HelpCircle,
  ListChecks,
  MapPin,
  ArrowRight,
} from "lucide-react";

const SITE = "https://www.townsvilleguide.com.au";
const PAGE_PATH = "/guides/magnetic-island-ferry";
const PAGE_URL = `${SITE}${PAGE_PATH}`;
const PAGE_TITLE = "Magnetic Island Ferry: Timetable, Fares & Terminal Guide";
const PAGE_DESCRIPTION =
  "Magnetic Island ferry from Townsville: first 5:30am (6:30am Sun), last 9:20pm (10:30pm Wed–Sat). Adult return $44 plus $2 fuel surcharge.";
const LAST_UPDATED = "7 December 2026";
const CHECKED = "Checked 30 November 2026";

const SEALINK = "https://www.sealink.com.au/magnetic-island/ferry-information";
const SEALINK_TIMETABLE = "https://www.sealink.com.au/magnetic-island/ferry-information/timetable";
const SEALINK_FARES = "https://www.sealink.com.au/magnetic-island/ferry-information/magnetic-island-ferry-fares/";
const SEALINK_STATUS = "https://www.sealink.com.au/magnetic-island/ferry-status/";
const SEALINK_CONTACT = "https://www.sealink.com.au/magnetic-island/contact-us";
const SEALINK_POLICIES = "https://www.sealink.com.au/magnetic-island/ferry-information/freight-animal-policies/";
const KINETIC_BUS = "https://www.wearekinetic.com/au/townsville";
const MI_FERRIES = "https://www.magneticislandferries.com.au/";
const MI_FERRIES_TIMETABLE = "https://www.magneticislandferries.com.au/timetable/";
const MI_FERRIES_FARES = "https://www.magneticislandferries.com.au/prices-fares/";
const MI_FERRIES_FAQ = "https://magneticislandferries.com.au/frequently-asked-questions/";
const MI_FERRIES_PARKING = "https://magneticislandferries.com.au/location-parking/";
const SEALINK_FUEL_LEVY = "https://www.sealink.com.au/magnetic-island/fuel-levy-surcharge/";
const TRANSLINK = "https://translink.com.au/";
const BOM = "http://www.bom.gov.au/qld/";

const FAQS = [
  {
    q: "How much is the ferry to Magnetic Island?",
    a: "On the SeaLink passenger ferry an adult ticket is $23.00 one way or $44.00 return, and a child (5–14) is $11.50 one way or $22.00 return, plus a temporary fuel surcharge of $1 per single trip or $2 per return. Walking on the Magnetic Island Ferries car ferry costs $18.50 one way or $37 return for an adult. Standard car fares start from $276 return. Checked 30 November 2026; confirm on the operators' fare pages.",
  },
  {
    q: "How long does the Magnetic Island ferry take?",
    a: "The SeaLink passenger ferry takes about 20 minutes from Breakwater Terminal to Nelly Bay. The Magnetic Island Ferries car ferry takes around 40 minutes from Ross Street, South Townsville.",
  },
  {
    q: "What time are the first and last ferries to Magnetic Island?",
    a: "On SeaLink's standard timetable the first passenger ferry leaves Townsville at 5:30am Monday to Saturday and 6:30am on Sunday. The last leaves Townsville at 9:20pm Sunday to Tuesday and 10:30pm Wednesday to Saturday. Public holidays differ. Checked 30 November 2026; check the current timetable for your date.",
  },
  {
    q: "Where does the Magnetic Island ferry leave from in Townsville?",
    a: "It depends on the ferry. SeaLink passenger ferries leave from Breakwater Terminal on Sir Leslie Thiess Drive. The Magnetic Island Ferries car ferry leaves from 39 Ross Street, South Townsville. Both arrive at Nelly Bay.",
  },
  {
    q: "Do you need to book the Magnetic Island ferry?",
    a: "Not on the SeaLink passenger ferry: tickets are not tied to a departure time, and SeaLink suggests arriving at least 20 minutes early. On the car ferry every vehicle must be pre-booked, and booking ahead is recommended for school holidays, long weekends and Christmas.",
  },
  {
    q: "Can you park at the Magnetic Island ferry terminal?",
    a: "Yes, at both. Breakwater Terminal charges $10.50 per 24 hours for a car, in a lit but unfenced car park used at your own risk. The Ross Street car park is $9.00 per calendar day, first come, first served. Checked 30 November 2026.",
  },
];

const CHECKLIST = [
  "Confirm the correct operator for your journey",
  "Confirm the correct Townsville terminal — Breakwater or Ross Street",
  "Confirm both your outward and return services",
  "Check current fares and booking conditions",
  "Check parking arrangements at your departure terminal",
  "Check island transport from Nelly Bay to your first destination",
  "Check luggage, bicycle, pet or mobility requirements",
  "Check the weather forecast and operator service notices",
  "Keep your booking details available for boarding",
];

const MISTAKES = [
  "Going to the wrong Townsville terminal",
  "Confusing the passenger and vehicle ferry crossing times",
  "Failing to book the vehicle ferry in advance",
  "Checking the outward ferry but not the return",
  "Relying on an old timetable screenshot",
  "Arriving without allowing time for parking and boarding",
  "Assuming island buses meet every ferry",
  "Failing to check luggage, bicycle, pet or accessibility requirements",
  "Planning the final return connection too tightly",
];

const RELATED = [
  { name: "Magnetic Island Day Trip", to: "/guides/magnetic-island-day-trip" },
  { name: "Forts Walk Magnetic Island", to: "/guides/forts-walk-magnetic-island" },
  { name: "Townsville Without a Car", to: "/townsville-without-a-car" },
  { name: "First Time in Townsville", to: "/first-time-in-townsville" },
  { name: "Townsville in One Day", to: "/townsville-in-one-day" },
  { name: "Townsville Airport", to: "/townsville-airport" },
  { name: "Townsville with Kids", to: "/townsville-with-kids" },
  { name: "Accessible Townsville", to: "/accessible-townsville" },
  { name: "Dog-Friendly Townsville", to: "/dog-friendly" },
  { name: "Beat the Heat", to: "/guides/beat-the-heat" },
  { name: "Rainy Day Activities", to: "/guides/rainy-day-activities" },
];

/** SeaLink standard timetable. `*` = may not operate on public holidays. */
const SEALINK_TIMES = [
  ["Mon–Sat*", "5:30am", "6:00am"],
  ["Daily*", "6:30am", "7:00am"],
  ["Mon–Sat", "7:00am", "7:45am"],
  ["Daily", "7:45am", "8:25am"],
  ["Daily", "8:45am", "9:30am"],
  ["Daily", "9:30am", "10:05am"],
  ["Daily", "10:30am", "11:05am"],
  ["Daily", "11:40am", "12:15pm"],
  ["Daily", "1:00pm", "1:35pm"],
  ["Daily", "2:15pm", "3:00pm"],
  ["Daily", "3:50pm", "4:30pm"],
  ["Daily", "4:30pm", "5:10pm"],
  ["Mon–Fri*", "5:25pm", "6:00pm"],
  ["Daily", "6:00pm", "6:35pm"],
  ["Daily", "7:30pm", "8:00pm"],
  ["Daily", "9:20pm", "10:00pm"],
  ["Wed–Sat*", "10:30pm", "11:00pm"],
];

const ISLAND_TRANSPORT = [
  {
    name: "Isle Hire",
    href: "https://www.islehire.com.au/",
    note: "Car hire, including MINI Cooper convertibles. Says it is the closest car rental to the Nelly Bay ferry terminal on foot.",
  },
  {
    name: "M.I. Rentals & Jeeps on Maggie",
    href: "https://www.mirentals.net.au/",
    note: "Car hire, including topless Jeep Wranglers, plus hatchbacks and sedans.",
  },
  {
    name: "Best of Magnetic Car Hire",
    href: "https://bestofmagnetic.com/magnetic-island-car-hire/",
    note: "Island car hire, including hatchbacks and child and booster seats.",
  },
  {
    name: "Magnetic Island Roaming",
    href: "https://magneticislandroaming.com.au/",
    note: "Pedal-assist e-bike hire, plus electric mopeds.",
  },
];

const SEALINK_FARE_ROWS = [
  { ticket: "Adult", oneWay: "$23.00", ret: "$44.00" },
  { ticket: "Adult (bought on the SeaLink app)", oneWay: "—", ret: "$41.50" },
  { ticket: "Child (5–14 years)", oneWay: "$11.50", ret: "$22.00" },
  { ticket: "Concession", oneWay: "$11.50", ret: "$22.00" },
  { ticket: "Student", oneWay: "$15.00", ret: "$29.50" },
  { ticket: "Family (2 adults + up to 3 children)", oneWay: "—", ret: "$95.00" },
];

const MIF_WALKON_ROWS = [
  { ticket: "Adult", oneWay: "$18.50", ret: "$37" },
  { ticket: "Student (uni/15–17 yrs) and Defence", oneWay: "$14.00", ret: "$28" },
  { ticket: "Child (4–14 years)", oneWay: "$10.50", ret: "$21" },
  { ticket: "Pensioner and Senior", oneWay: "$10.50", ret: "$21" },
  { ticket: "Infant (0–3 years)", oneWay: "Free", ret: "Free" },
  { ticket: "Family (2 adults + up to 3 children)", oneWay: "$45", ret: "$90" },
];

const AT_A_GLANCE = [
  { label: "Operator", passenger: "SeaLink North Queensland", vehicle: "Magnetic Island Ferries (the only vehicle ferry to the island)" },
  {
    label: "Departs Townsville",
    passenger: "Breakwater Terminal, Sir Leslie Thiess Drive, Townsville QLD 4810",
    vehicle: "39 Ross Street, South Townsville (off Palmer Street) — a different terminal from Breakwater",
  },
  { label: "Arrives", passenger: "Nelly Bay", vehicle: "Harbour Drive, Nelly Bay Marina" },
  { label: "Crossing time", passenger: "About 20 minutes", vehicle: "Around 40 minutes each way" },
  {
    label: "How often",
    passenger:
      "Up to 17 return services a day. From Townsville: first 5:30am Mon–Sat (6:30am Sun), last 9:20pm Sun–Tue and 10:30pm Wed–Sat.",
    vehicle:
      "Fewer sailings, and times differ by day: about every two hours at weekends, roughly hourly on weekdays.",
  },
  {
    label: "Parking",
    passenger:
      "$10.50 per 24 hours for a car. Lit but not fenced, so vehicles are left at your own risk; SeaLink points to the Metro Quays car park for lock-up parking.",
    vehicle:
      "$9.00 per calendar day, first-come first-served, described by the operator as safe and secure. Car park gate hours: Mon–Fri 4:45am–7:30pm, Sat–Sun 6:00am–7:30pm.",
  },
  {
    label: "Do you need to book?",
    passenger:
      "No. SeaLink says you can turn up: tickets are not tied to a departure time. Arrive at least 20 minutes before departure.",
    vehicle:
      "Yes for any vehicle — every vehicle must be pre-booked. Walk-on passengers are welcome, but booking ahead is strongly recommended in school holidays, long weekends and Christmas.",
  },
];

const ExternalLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
    {children}
  </a>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 text-muted-foreground leading-relaxed list-disc pl-5">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

const MagneticIslandFerry = () => {
  return (
    <>
      <SEOHead
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        canonical={PAGE_URL}
        ogType="article"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: PAGE_TITLE,
            dateModified: "2026-12-07",
            description: PAGE_DESCRIPTION,
            author: { "@type": "Person", name: "Duncan Ross" },
            publisher: { "@type": "Organization", name: "Townsville Guide" },
            mainEntityOfPage: PAGE_URL,
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              {
                "@type": "ListItem",
                position: 2,
                name: "Magnetic Island Day Trip",
                item: `${SITE}/guides/magnetic-island-day-trip`,
              },
              { "@type": "ListItem", position: 3, name: "Magnetic Island Ferry Guide", item: PAGE_URL },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          })}
        </script>
      </Helmet>

      <article className="container mx-auto max-w-4xl px-4 py-10 md:py-14">
        <div className="space-y-12">
          {/* 1. Hero */}
          <header className="space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">
              Magnetic Island Ferry from Townsville
            </h1>
            <p className="text-lg text-foreground leading-relaxed">
              Passenger ferries leave Townsville from 5:30am Monday to Saturday (6:30am Sunday). The
              last is 9:20pm, or 10:30pm Wednesday to Saturday. A SeaLink adult return is $44 plus a
              $2 fuel surcharge. The first and Wednesday-to-Saturday late services may not run on
              public holidays.
            </p>
            <p className="text-sm text-muted-foreground">
              Prices and times checked 7 December 2026:{" "}
              <ExternalLink href={SEALINK_TIMETABLE}>SeaLink timetable</ExternalLink>,{" "}
              <ExternalLink href={SEALINK_FARES}>fares</ExternalLink> and{" "}
              <ExternalLink href={SEALINK_FUEL_LEVY}>fuel surcharge</ExternalLink>.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Two ferries cross from Townsville to Magnetic Island, from two different terminals.
              Walking on? Take the SeaLink passenger ferry from Breakwater Terminal: about 20
              minutes to Nelly Bay. Taking the car? Magnetic Island Ferries leaves from Ross
              Street in South Townsville: around 40 minutes, and the vehicle must be booked.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Below are the timetable, fares, parking and what to do when you step off. Planning
              the island part of the day? See our{" "}
              <Link to="/guides/magnetic-island-day-trip" className="text-primary hover:underline">
                Magnetic Island day trip plan
              </Link>{" "}
              and the{" "}
              <Link to="/guides/forts-walk-magnetic-island" className="text-primary hover:underline">
                Forts Walk guide
              </Link>
              .
            </p>
            <p className="text-sm text-muted-foreground">Updated {LAST_UPDATED}</p>
            <img
              src="/magnetic-island-guide.webp"
              alt="Magnetic Island ferry terminal building beside the water, with the vehicle marshalling area in the foreground"
              className="rounded-xl shadow-lg w-full h-[280px] md:h-[440px] object-cover"
              width={1600}
              height={900}
              loading="eager"
              decoding="async"
            />
          </header>

          {/* Quick answer: what people searching "magnetic island ferry" want */}
          <section className="space-y-4" aria-labelledby="quick-answer">
            <h2 id="quick-answer" className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <Ship className="w-6 h-6 text-primary" aria-hidden="true" />
              Magnetic Island Ferry at a Glance
            </h2>
            <p className="text-sm text-muted-foreground">
              {CHECKED}. Details come from the operators' own websites, linked below each table.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold text-foreground"> </TableHead>
                    <TableHead className="font-semibold text-foreground">Passenger ferry</TableHead>
                    <TableHead className="font-semibold text-foreground">Car (vehicle) ferry</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {AT_A_GLANCE.map((row) => (
                    <TableRow key={row.label}>
                      <TableCell className="font-medium text-foreground align-top">{row.label}</TableCell>
                      <TableCell className="text-muted-foreground align-top">{row.passenger}</TableCell>
                      <TableCell className="text-muted-foreground align-top">{row.vehicle}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm text-muted-foreground">
              Official pages: <ExternalLink href={SEALINK_TIMETABLE}>SeaLink timetable</ExternalLink> ·{" "}
              <ExternalLink href={SEALINK_FARES}>SeaLink fares and parking</ExternalLink> ·{" "}
              <ExternalLink href={MI_FERRIES_TIMETABLE}>Magnetic Island Ferries timetable and booking</ExternalLink> ·{" "}
              <ExternalLink href={MI_FERRIES_FAQ}>Magnetic Island Ferries FAQs</ExternalLink>
            </p>
            <p className="text-sm text-muted-foreground">
              Booking the car ferry? Book only through magneticislandferries.com.au or its team on (07) 4796 9300;
              the operator has warned about a fraudulent website posing as the company.
            </p>
          </section>

          {/* 2. Current-information notice */}
          <Alert>
            <Info className="h-4 w-4" aria-hidden="true" />
            <AlertTitle>Check Before You Travel</AlertTitle>
            <AlertDescription>
              <p className="mb-2">
                Ferry timetables, fares, parking arrangements, boarding requirements and service
                notices can change. Confirm your outward and return journeys directly with the
                correct ferry operator before travelling.
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                <Button asChild variant="outline" size="sm">
                  <a href={SEALINK} target="_blank" rel="noopener noreferrer">
                    SeaLink passenger ferry
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={MI_FERRIES} target="_blank" rel="noopener noreferrer">
                    Magnetic Island Ferries (vehicle ferry)
                  </a>
                </Button>
              </div>
            </AlertDescription>
          </Alert>

          {/* Timetable summary */}
          <section className="space-y-4" aria-labelledby="timetable">
            <h2 id="timetable" className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary" aria-hidden="true" />
              Magnetic Island Ferry Timetable
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              This is SeaLink's standard passenger timetable between Breakwater Terminal and Nelly
              Bay. {CHECKED}. Times can change without notice, so{" "}
              <ExternalLink href={SEALINK_TIMETABLE}>check the current timetable</ExternalLink> before
              you travel.
            </p>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold text-foreground">Days</TableHead>
                    <TableHead className="font-semibold text-foreground">Leaves Townsville</TableHead>
                    <TableHead className="font-semibold text-foreground">Leaves Magnetic Island</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SEALINK_TIMES.map(([days, out, back]) => (
                    <TableRow key={out}>
                      <TableCell className="font-medium text-foreground">{days}</TableCell>
                      <TableCell className="text-muted-foreground">{out}</TableCell>
                      <TableCell className="text-muted-foreground">{back}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm text-muted-foreground">
              * May not operate on public holidays. Christmas Day, Boxing Day (26 and 28 December
              2026) and New Year's Day 2027 run special timetables, listed on SeaLink's timetable
              page. On Christmas Day there are only five sailings each way, the last leaving the
              island at 4:30pm.
            </p>
            <h3 className="text-xl font-semibold text-foreground">Car ferry sailings</h3>
            <p className="text-muted-foreground leading-relaxed">
              Magnetic Island Ferries publishes a live schedule rather than a fixed timetable. When
              we checked on 30 November 2026, the weekend of 5–6 December showed six sailings each
              way: from Townsville every two hours from 7am to 5pm, and from the island every two
              hours from 8am to 6pm. Weekdays from 30 November to 9 December had more, mostly hourly, from 5am out
              of Townsville and until 6pm from the island.{" "}
              <ExternalLink href={MI_FERRIES_TIMETABLE}>Check the current car ferry schedule</ExternalLink>{" "}
              for your date.
            </p>
          </section>

          {/* 3. Quick comparison */}
          <section className="space-y-4" aria-labelledby="comparison">
            <h2
              id="comparison"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Ship className="w-6 h-6 text-primary" aria-hidden="true" />
              Passenger Ferry or Vehicle Ferry?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">SeaLink passenger ferry</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "Best for foot passengers",
                      "Departs from Breakwater Terminal, Townsville",
                      "Arrives at the Nelly Bay ferry terminal",
                      "Approximately 20-minute crossing",
                      "Useful for visitors using buses, taxis, tours or walking after arrival",
                      "Paid terminal parking is available nearby",
                      "Check the current timetable and fares before booking",
                    ]}
                  />
                </CardContent>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Magnetic Island vehicle ferry</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "Best for visitors taking a car, motorcycle or other vehicle",
                      "Departs from Ross Street, South Townsville",
                      "Arrives at Nelly Bay",
                      "Approximately 40-minute crossing",
                      "Vehicle booking is essential",
                      "Walk-on passengers are also accepted",
                      "Check current vehicle restrictions, fares and boarding instructions",
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Choose the passenger ferry when travelling without a vehicle. Choose the vehicle ferry
              when the flexibility of taking a car justifies the additional booking, cost and travel
              time.
            </p>
          </section>

          {/* 4. Quick Facts */}
          <GuideQuickFacts />

          {/* 5. Passenger ferry */}
          <section className="space-y-4" aria-labelledby="passenger-ferry">
            <h2
              id="passenger-ferry"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Ship className="w-6 h-6 text-primary" aria-hidden="true" />
              SeaLink Passenger Ferry
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The SeaLink passenger ferry is the one most day-trippers want. It leaves from
              Breakwater Terminal, takes about 20 minutes and arrives at the Nelly Bay ferry
              terminal. Tickets are not tied to a departure time, so you can catch whichever
              sailing suits you and stay out longer if the afternoon is too good to leave. Toilets
              are on board and at both terminals. SeaLink's phone number is 1300 624 443.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={SEALINK} target="_blank" rel="noopener noreferrer">
                  SeaLink Magnetic Island ferry
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={SEALINK_TIMETABLE} target="_blank" rel="noopener noreferrer">
                  SeaLink timetable
                </a>
              </Button>
            </div>
          </section>

          {/* 6. Breakwater Terminal */}
          <section className="space-y-4" aria-labelledby="breakwater">
            <h2
              id="breakwater"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <MapPin className="w-6 h-6 text-primary" aria-hidden="true" />
              Breakwater Terminal in Townsville
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Breakwater Terminal is on Sir Leslie Thiess Drive, Townsville QLD 4810. It is not
              the car ferry terminal, which is across Ross Creek in South Townsville.
            </p>
            <Bullets
              items={[
                "Townsville ticket office: 6am–6pm Monday to Saturday, 6am–4:30pm Sunday, 6:45am–4:30pm public holidays; outside those hours buy online or on board",
                "Boarding starts about 15 minutes before departure; SeaLink recommends arriving at least 20 minutes early",
                "Card-operated luggage lockers are inside the terminal, available during opening hours",
                "From Townsville Airport it is about a 10 to 15 minute taxi ride, or book Townsville City Shuttle ahead",
              ]}
            />
            <div className="flex flex-wrap gap-4">
              <Link to="/townsville-airport" className="text-primary font-medium hover:underline">
                Townsville Airport guide →
              </Link>
              <Link to="/townsville-without-a-car" className="text-primary font-medium hover:underline">
                Townsville Without a Car →
              </Link>
            </div>
          </section>

          {/* 7. Vehicle ferry */}
          <section className="space-y-4" aria-labelledby="vehicle-ferry">
            <h2
              id="vehicle-ferry"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Car className="w-6 h-6 text-primary" aria-hidden="true" />
              Magnetic Island Vehicle Ferry
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Magnetic Island Ferries runs the vehicle service from 39 Ross Street, South
              Townsville (off Palmer Street). The crossing takes around 40 minutes to Harbour
              Drive at the Nelly Bay Marina. The Townsville office is open 6:30am–5pm daily.
            </p>
            <Bullets
              items={[
                "Every vehicle must be pre-booked; a walk-on ticket does not let you bring a vehicle aboard",
                "Walk-on passengers are also accepted",
                "Cars, motorbikes, caravans, trailers and larger vehicles can be booked; a trailer, caravan or boat is charged as an extra",
                "Declare fittings such as a tow bar, bike rack, roof box or bull bar, because they can move you into a higher fare category",
                "Your booking confirmation includes a QR code, which is your ticket",
              ]}
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={MI_FERRIES} target="_blank" rel="noopener noreferrer">
                  Magnetic Island Ferries
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={MI_FERRIES_TIMETABLE} target="_blank" rel="noopener noreferrer">
                  Vehicle ferry timetable
                </a>
              </Button>
            </div>
          </section>

          {/* 8. Should you take a car */}
          <section className="space-y-4" aria-labelledby="take-a-car">
            <h2
              id="take-a-car"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Car className="w-6 h-6 text-primary" aria-hidden="true" />
              Is Taking a Car Worth It?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">A car may be worthwhile when</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "Travelling with young children or substantial equipment",
                      "Visiting several bays in one trip",
                      "Wanting flexibility away from bus routes",
                      "Staying overnight",
                      "Carrying mobility equipment",
                      "Visiting when waiting outdoors may be uncomfortable",
                    ]}
                  />
                </CardContent>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">A car may not be necessary when</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "Making a simple day trip",
                      "Using the island bus",
                      "Joining a tour",
                      "Focusing on two or three main locations",
                      "Staying near Nelly Bay",
                      "Avoiding the additional vehicle-ferry cost and booking process",
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/guides/magnetic-island-day-trip"
                className="text-primary font-medium hover:underline"
              >
                Magnetic Island Day Trip guide →
              </Link>
              <Link to="/townsville-without-a-car" className="text-primary font-medium hover:underline">
                Townsville Without a Car →
              </Link>
            </div>
          </section>

          {/* 9. Booking and boarding */}
          <section className="space-y-4" aria-labelledby="booking">
            <h2
              id="booking"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Ticket className="w-6 h-6 text-primary" aria-hidden="true" />
              Booking Tips
            </h2>
            <Bullets
              items={[
                "Foot passengers do not need to pre-book SeaLink, but buying online or in the app saves queuing; the adult return is cheaper in the app",
                "Book the car ferry both ways before you book island accommodation in school holidays, long weekends or over Christmas",
                "Booking or changing a car ferry trip online has no service fee; a $15 fee applies when the operator's team does it for you",
                "Car ferry bookings cannot be edited within 30 minutes of departure, and cancelling that late gets no refund or credit",
                "Compare sailings before you choose: the car ferry price can differ from one departure to the next",
              ]}
            />
          </section>

          {/* 10. Fares */}
          <section className="space-y-4" aria-labelledby="fares">
            <h2
              id="fares"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Ticket className="w-6 h-6 text-primary" aria-hidden="true" />
              Ferry Fares
            </h2>
            <p className="text-sm text-muted-foreground">{CHECKED}. Fares changed on 1 February 2026 and can change again, so confirm on the operator's page before you travel.</p>
            <h3 className="text-xl font-semibold text-foreground">SeaLink passenger ferry fares</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold text-foreground">Ticket</TableHead>
                    <TableHead className="font-semibold text-foreground">One way</TableHead>
                    <TableHead className="font-semibold text-foreground">Return</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SEALINK_FARE_ROWS.map((r) => (
                    <TableRow key={r.ticket}>
                      <TableCell className="font-medium text-foreground">{r.ticket}</TableCell>
                      <TableCell className="text-muted-foreground">{r.oneWay}</TableCell>
                      <TableCell className="text-muted-foreground">{r.ret}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm text-muted-foreground">
              A temporary fuel surcharge applies from 1 June 2026: $1.00 per single trip, $2.00 per return and $4.00 per family ticket
              (<ExternalLink href={SEALINK_FUEL_LEVY}>SeaLink fuel levy page</ExternalLink>). Standard tickets are valid for six months from first travel.
              Regulars can buy a 10-trip flexi ticket ($140 adult, plus the surcharge).
            </p>
            <h3 className="text-xl font-semibold text-foreground">Magnetic Island Ferries walk-on passengers</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold text-foreground">Ticket</TableHead>
                    <TableHead className="font-semibold text-foreground">One way</TableHead>
                    <TableHead className="font-semibold text-foreground">Return</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MIF_WALKON_ROWS.map((r) => (
                    <TableRow key={r.ticket}>
                      <TableCell className="font-medium text-foreground">{r.ticket}</TableCell>
                      <TableCell className="text-muted-foreground">{r.oneWay}</TableCell>
                      <TableCell className="text-muted-foreground">{r.ret}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <h3 className="text-xl font-semibold text-foreground">Taking a car on the vehicle ferry</h3>
            <p className="text-muted-foreground leading-relaxed">
              Standard car fares start from $276 return. The fare covers the vehicle and up to five people travelling in it, including the
              driver, and your fare category is set by your vehicle's make and model plus fittings such as a tow bar or bike rack. Prices vary by
              sailing and vehicle size, from $103 one way. The cheaper Magnetic Saver sailings are online-only, for vehicles up to 6.0 m long
              and 3.5 tonnes, and cannot be combined with other offers. Peak-season surcharges apply in school holidays and long weekends,
              including from 11 December 2026. The booking system shows the exact price for your vehicle and sailing before you pay.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={SEALINK_FARES} target="_blank" rel="noopener noreferrer">
                  Check passenger-ferry fares
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={MI_FERRIES_FARES} target="_blank" rel="noopener noreferrer">
                  Check vehicle-ferry fares
                </a>
              </Button>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Prices shown on Townsville Guide should never replace the operator's booking price.
            </p>
          </section>

          {/* 11. Return planning */}
          <section className="space-y-4" aria-labelledby="return-first">
            <h2
              id="return-first"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Clock className="w-6 h-6 text-primary" aria-hidden="true" />
              Choose the Return Ferry First
            </h2>
            <Bullets
              items={[
                "Identify a realistic return service before leaving Townsville",
                "Check how long it will take to get back to Nelly Bay from your furthest stop",
                "Include bus, taxi, parking or walking time in that estimate",
                "Allow a buffer for delays",
                "Recheck service notices during the day",
                "Avoid planning around the last possible service unless you are prepared for the consequences of missing it",
              ]}
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={SEALINK_TIMETABLE} target="_blank" rel="noopener noreferrer">
                  Passenger ferry timetable
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={SEALINK_STATUS} target="_blank" rel="noopener noreferrer">
                  SeaLink live service status
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={MI_FERRIES_TIMETABLE} target="_blank" rel="noopener noreferrer">
                  Vehicle ferry timetable
                </a>
              </Button>
            </div>
          </section>

          {/* 12. Parking */}
          <section className="space-y-4" aria-labelledby="parking">
            <h2
              id="parking"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <ParkingCircle className="w-6 h-6 text-primary" aria-hidden="true" />
              Parking at the Townsville Ferry Terminals
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Breakwater Terminal (passenger ferry)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "Car: $10.50 per 24 hours",
                      "Motorhome: $15.50; car with trailer or caravan: $19.00 per 24 hours",
                      "Lit but not fenced, so vehicles are left at your own risk",
                      "For lock-up parking SeaLink points to Metro Quays car park, a public bus ride or 20-minute walk away",
                    ]}
                  />
                </CardContent>
              </Card>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Ross Street (car ferry terminal)</CardTitle>
                </CardHeader>
                <CardContent>
                  <Bullets
                    items={[
                      "$9.00 per calendar day or part of a day; pay at the office",
                      "First come, first served, with very limited room for caravans and trailers",
                      "Gates: Monday to Friday 4:45am–7:30pm; weekends and public holidays 6am–7:30pm",
                      "Handy if you are walking on the car ferry and leaving your car in town",
                    ]}
                  />
                </CardContent>
              </Card>
            </div>
            <p className="text-sm text-muted-foreground">
              {CHECKED}: <ExternalLink href={SEALINK_FARES}>SeaLink parking rates</ExternalLink> ·{" "}
              <ExternalLink href={MI_FERRIES_PARKING}>Ross Street location and parking</ExternalLink>
            </p>
          </section>

          {/* 13. Arriving at Nelly Bay */}
          <section className="space-y-4" aria-labelledby="nelly-bay">
            <h2
              id="nelly-bay"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <MapPin className="w-6 h-6 text-primary" aria-hidden="true" />
              Arriving at Nelly Bay
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Both services arrive at Nelly Bay. The car ferry docks at Harbour Drive, Nelly Bay
              Marina, and Magnetic Island Ferries asks walk-on passengers leaving the island to wait
              at the picnic table area near the top of the ramp.
            </p>
            <Bullets
              items={[
                "A local bus links the island's four main bays and connects with the ferries (Kinetic runs the Magnetic Island bus)",
                "Bikes, scooters and hire cars are available on the island; book ahead in busy periods",
                "SeaLink's Nelly Bay ticket office opens 7:30am–4pm Monday to Saturday and 8:15am–2:30pm Sunday",
                "With one day, pick your first stop before you land: the Forts Walk is best early, before the heat",
              ]}
            />
            <div className="flex flex-wrap gap-4">
              <Link
                to="/guides/magnetic-island-day-trip"
                className="text-primary font-medium hover:underline"
              >
                Magnetic Island Day Trip →
              </Link>
              <Link
                to="/guides/forts-walk-magnetic-island"
                className="text-primary font-medium hover:underline"
              >
                Forts Walk on Magnetic Island →
              </Link>
            </div>
          </section>

          {/* 14. Island buses */}
          <section className="space-y-4" aria-labelledby="island-bus">
            <h2
              id="island-bus"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Bus className="w-6 h-6 text-primary" aria-hidden="true" />
              Connecting With the Island Bus
            </h2>
            <Bullets
              items={[
                "Kinetic runs the local bus, which links the four main bays and connects with the ferries",
                "Use the current Translink journey planner for live routes and times",
                "Service frequency varies through the day",
                "Include waiting time in your itinerary — not every ferry has a matching bus",
                "Check payment methods and fares before travelling",
              ]}
            />
            <p className="text-muted-foreground leading-relaxed">
              <ExternalLink href={TRANSLINK}>Translink journey planner and timetables</ExternalLink>{" "}
              · <ExternalLink href={KINETIC_BUS}>Kinetic Townsville bus information</ExternalLink>
            </p>
          </section>

          {/* Getting around: hire cars, topless cars, e-bikes */}
          <section className="space-y-4" aria-labelledby="getting-around">
            <h2
              id="getting-around"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Car className="w-6 h-6 text-primary" aria-hidden="true" />
              Getting Around: Hire Cars, Topless Cars and E-Bikes
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              If you arrive on foot you can still hire wheels on the island instead of relying on the bus. These island businesses
              describe their own services on their websites (we link to each; check them for current prices, hours and hire conditions):
            </p>
            <ul className="space-y-2 text-muted-foreground leading-relaxed list-disc pl-5">
              {ISLAND_TRANSPORT.map((b) => (
                <li key={b.name}>
                  <ExternalLink href={b.href}>{b.name}</ExternalLink> — {b.note}
                </li>
              ))}
            </ul>
          </section>

          {/* 15. Luggage */}
          <section className="space-y-4" aria-labelledby="luggage">
            <h2
              id="luggage"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Luggage className="w-6 h-6 text-primary" aria-hidden="true" />
              Luggage and Equipment
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              On SeaLink, carry only what you can take aboard in one trip. Each piece should be no
              more than 20kg and about 100 × 50 × 40cm. Prams and mobility aids are allowed in
              addition to luggage, and one space per sailing is set aside for a registered mobility
              scooter. Gas bottles, scuba tanks and fuel cannot be carried.{" "}
              <ExternalLink href={SEALINK_POLICIES}>SeaLink travel policies</ExternalLink>. Ask the car
              ferry operator directly about unusual loads.
            </p>
          </section>

          {/* 16. Bicycles */}
          <section className="space-y-4" aria-labelledby="bicycles">
            <h2
              id="bicycles"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Bike className="w-6 h-6 text-primary" aria-hidden="true" />
              Taking a Bicycle
            </h2>
            <Bullets
              items={[
                "SeaLink carries bikes, e-bikes and scooters as carry-on items on the outer decks, only if there is deck space",
                "Limits are 30kg and 180 × 50 × 130cm; bicycle trailers are not permitted",
                "Electric bikes and scooters must be switched off aboard, and cannot be charged on SeaLink vessels or terminals",
                "Think about the island's hills and the heat before choosing a bike over the bus",
              ]}
            />
          </section>

          {/* 17. Accessibility */}
          <section className="space-y-4" aria-labelledby="accessibility">
            <h2
              id="accessibility"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Accessibility className="w-6 h-6 text-primary" aria-hidden="true" />
              Accessibility and Mobility Needs
            </h2>
            <Bullets
              items={[
                "Boarding arrangements differ by vessel and operator",
                "Discuss mobility-aid dimensions and assistance requirements before travelling",
                "Vehicle travel suits some visitors but is not automatically accessible for everyone",
                "Island buses, taxis, paths and beaches have separate accessibility considerations",
                "Confirm the complete journey, not only the ferry crossing",
              ]}
            />
            <Link to="/accessible-townsville" className="text-primary font-medium hover:underline">
              Accessible Townsville →
            </Link>
          </section>

          {/* 18. Children */}
          <section className="space-y-4" aria-labelledby="children">
            <h2
              id="children"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Baby className="w-6 h-6 text-primary" aria-hidden="true" />
              Travelling With Children
            </h2>
            <Bullets
              items={[
                "Allow extra time for parking and boarding",
                "Keep children supervised around terminals, ramps and vessels",
                "Bring water, snacks and sun protection",
                "Plan toilet stops before and after the crossing",
                "Avoid an overly ambitious island itinerary",
                "Check pram and luggage arrangements with the operator",
                "Choose the return ferry before the day begins",
              ]}
            />
            <Link to="/townsville-with-kids" className="text-primary font-medium hover:underline">
              Townsville with Kids →
            </Link>
          </section>

          {/* 19. Dogs */}
          <section className="space-y-4" aria-labelledby="dogs">
            <h2
              id="dogs"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <Dog className="w-6 h-6 text-primary" aria-hidden="true" />
              Taking a Dog on the Ferry
            </h2>
            <Bullets
              items={[
                "Pet rules vary between the two ferry operators",
                "Conditions may differ for foot passengers and vehicle passengers",
                "National park restrictions apply across much of Magnetic Island",
                "Beaches and public areas have separate rules",
                "Confirm both the ferry journey and every planned island destination",
              ]}
            />
            <Link to="/dog-friendly" className="text-primary font-medium hover:underline">
              Dog-Friendly Townsville →
            </Link>
          </section>

          {/* 20. Weather */}
          <section className="space-y-4" aria-labelledby="weather">
            <h2
              id="weather"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <CloudRain className="w-6 h-6 text-primary" aria-hidden="true" />
              Weather, Delays and Service Changes
            </h2>
            <Bullets
              items={[
                "Severe weather may affect ferry services",
                "Operators may change or cancel departures",
                "Check operator notices and Bureau of Meteorology warnings",
                "Build flexibility into your return plan",
                "Follow crew instructions at all times",
                "Townsville Guide cannot guarantee that any service will operate",
              ]}
            />
            <p className="text-muted-foreground leading-relaxed">
              <ExternalLink href={BOM}>Bureau of Meteorology — Queensland warnings</ExternalLink> ·{" "}
              <Link to="/guides/rainy-day-activities" className="text-primary hover:underline">
                Rainy Day Activities
              </Link>
            </p>
          </section>

          {/* Local tips */}
          <section className="space-y-4" aria-labelledby="local-tips">
            <h2
              id="local-tips"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <MapPin className="w-6 h-6 text-primary" aria-hidden="true" />
              Local Tips for the Crossing
            </h2>
            <ul className="space-y-2 text-muted-foreground leading-relaxed list-disc pl-5">
              <li>
                Breakwater Terminal is on Sir Leslie Thiess Drive; Ross Street is in South
                Townsville, across Ross Creek. Putting the wrong one into your maps app is the
                classic mix-up.
              </li>
              <li>
                SeaLink publishes a <ExternalLink href={SEALINK_STATUS}>live service status page</ExternalLink>.
                Check it on the morning you travel, especially in the wet season or when the wind is up.
              </li>
              <li>
                The Townsville ticket office closes before the last sailings, but tickets can be
                bought online or on board outside office hours (see SeaLink's{" "}
                <ExternalLink href={SEALINK_CONTACT}>terminal opening hours</ExternalLink>).
              </li>
              <li>
                SeaLink adds extra late sailings on some big concert nights; they are listed on its
                timetable page when they apply.
              </li>
              <li>
                Decide how you will get from Nelly Bay to your first stop before you board, as
                buses do not match every sailing.
              </li>
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link to="/things-to-do" className="text-primary font-medium hover:underline">
                Things to do in Townsville →
              </Link>
              <Link to="/townsville-airport" className="text-primary font-medium hover:underline">
                Townsville Airport →
              </Link>
            </div>
          </section>

          {/* 21. Common mistakes */}
          <section className="space-y-4" aria-labelledby="mistakes">
            <h2
              id="mistakes"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <AlertTriangle className="w-6 h-6 text-primary" aria-hidden="true" />
              Common Mistakes
            </h2>
            <Bullets items={MISTAKES} />
          </section>

          {/* 22. FAQ */}
          <section className="space-y-4" aria-labelledby="faq">
            <h2
              id="faq"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <HelpCircle className="w-6 h-6 text-primary" aria-hidden="true" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <Card key={f.q}>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* 23. Checklist */}
          <section className="space-y-4" aria-labelledby="checklist">
            <h2
              id="checklist"
              className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2"
            >
              <ListChecks className="w-6 h-6 text-primary" aria-hidden="true" />
              Quick Planning Checklist
            </h2>
            <Card>
              <CardContent className="p-5">
                <p className="text-muted-foreground mb-3">Before leaving for the terminal:</p>
                <Bullets items={CHECKLIST} />
              </CardContent>
            </Card>
          </section>

          {/* 24. Related guides */}
          <section className="space-y-4" aria-labelledby="related">
            <h2 id="related" className="text-2xl md:text-3xl font-bold text-foreground">
              Related Townsville Guides
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {RELATED.map((g) => (
                <Link key={g.to} to={g.to} className="group">
                  <Card className="h-full transition-shadow hover:shadow-md">
                    <CardContent className="p-4 flex items-center justify-between gap-3">
                      <span className="font-medium text-foreground group-hover:text-primary">
                        {g.name}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 text-muted-foreground flex-shrink-0"
                        aria-hidden="true"
                      />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
};

export default MagneticIslandFerry;
