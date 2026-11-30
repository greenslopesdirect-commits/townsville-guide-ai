import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import FoundingPartnerCTA from "@/components/FoundingPartnerCTA";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Compass, Info } from "lucide-react";

const SITE = "https://www.townsvilleguide.com.au";
const PATH = "/things-to-do";

const TITLE = "Things to Do in Townsville: Top Picks, Free & Family Ideas";
const DESCRIPTION =
  "Things to do in Townsville: The Strand, Castle Hill and a Magnetic Island day trip first, then free attractions, family days out and rainy-day ideas.";

const PATHWAYS = [
  { label: "First visit", to: "/first-time-in-townsville", name: "First Time in Townsville" },
  { label: "One day", to: "/townsville-in-one-day", name: "Townsville in One Day" },
  { label: "No car", to: "/townsville-without-a-car", name: "Townsville Without a Car" },
  { label: "Kids", to: "/townsville-with-kids", name: "Townsville with Kids" },
  { label: "Budget", to: "/guides/free-things", name: "Free Things to Do" },
  { label: "Hot weather", to: "/guides/beat-the-heat", name: "Beat the Heat" },
  { label: "With a dog", to: "/dog-friendly", name: "Dog-Friendly Townsville" },
];

const ATTRACTIONS = [
  {
    name: "The Strand",
    id: "the-strand",
    cost: "Free; food and the Tobruk Memorial Baths cost extra",
    time: "1–3 hours, longer with a swim",
    best: "Early morning or late afternoon",
    text: "Townsville's waterfront runs about 2.2 km along North Ward, with Magnetic Island across the water the whole way. It is a walk, a swim, a playground stop and a meal in one place: the Rockpool at the northern end and the Water Park in the middle are both free. Mornings are for swimming and coffee, evenings for dinner facing the sea. Most visitors come back more than once.",
    links: [
      { label: "Strand guide", to: "/the-strand" },
    ],
  },
  {
    name: "Castle Hill",
    id: "castle-hill",
    cost: "Free",
    time: "20–60 minutes by car; longer on foot",
    best: "Early morning or late afternoon",
    text: "The pink granite hill in the middle of the city is the quickest way to understand how Townsville fits together: the port, the suburbs, the bay and the island all at once. A sealed road goes to the summit lookouts, so walking is optional. The tracks are steep and exposed, and heat matters more than fitness if you go up on foot.",
    links: [
      { label: "Castle Hill guide", to: "/castle-hill" },
      { label: "Walking the tracks", to: "/guides/walking-castle-hill" },
    ],
  },
  {
    name: "Magnetic Island",
    id: "magnetic-island",
    cost: "SeaLink adult return $44 plus a $2 fuel levy (checked 30 November 2026); island transport extra",
    time: "A full day",
    best: "An early ferry; start any walk before the heat",
    text: "The best day trip from Townsville is a 20-minute passenger ferry away, with bays, a local bus and walking tracks through national park. Choose two or three places rather than trying to see them all. The Forts Walk is the one most people ask about, for wartime relics, views and a good chance of koalas.",
    links: [
      { label: "Day trip plan", to: "/guides/magnetic-island-day-trip" },
      { label: "Ferry guide", to: "/guides/magnetic-island-ferry" },
      { label: "Forts Walk", to: "/guides/forts-walk-magnetic-island" },
    ],
  },
  {
    name: "Jezzine Barracks and Kissing Point",
    id: "jezzine-barracks",
    cost: "Free",
    time: "1–2 hours",
    best: "Early morning or late afternoon",
    text: "At the northern end of The Strand, a former army base is now an open headland of boardwalks, military heritage, Indigenous interpretation and public art. It is the easiest way to add some history to a waterfront morning without a ticket or a car, and the shaded fenced playground helps if you have children with you.",
    links: [
      { label: "Jezzine Barracks guide", to: "/jezzine-barracks" },
      { label: "Townsville history", to: "/history" },
    ],
  },
  {
    name: "Riverway",
    id: "riverway",
    cost: "Free lagoons; lockers cost extra",
    time: "2–4 hours",
    best: "Morning, or late afternoon in hot weather",
    text: "Two large lagoons beside the Ross River in Thuringowa Central, shaded by rain trees and patrolled by lifeguards, with a gallery, library and parkland around them. This is where locals swim when the heat or stingers make the sea less appealing. Council opens the lagoons 6am to 8pm from November to April and 6am to 6pm from May to October.",
    links: [
      { label: "Riverway guide", to: "/riverway" },
    ],
  },
  {
    name: "Billabong Sanctuary",
    id: "billabong-sanctuary",
    cost: "Adults $54, children (4–16) $37, family of two adults and three children $152 (checked 30 November 2026)",
    time: "2–3 hours",
    best: "Early morning, when animals are more active",
    text: "A bush-setting wildlife park about 20 minutes south of the city, and the surest way to see Australian animals up close: kangaroos to feed, crocodile feeding shows and keeper talks. It opens 9am to 4pm every day except Christmas Day. A koala photo costs extra.",
    links: [
      { label: "Billabong Sanctuary guide", to: "/billabong-sanctuary" },
    ],
  },
  {
    name: "Queensland Museum Tropics",
    id: "museum",
    cost: "North Queensland galleries free; some exhibitions charge",
    time: "A couple of hours",
    best: "The middle of a hot day, or when it rains",
    text: "The city's main indoor attraction sits on Flinders Street beside Ross Creek and is open daily from 9am to 4pm. It is the obvious answer to a wet or sweltering afternoon, and the CBD's cafés are a short walk away.",
    links: [
      { label: "Museum visitor information", to: "https://www.museum.qld.gov.au/tropics/plan-your-visit" },
      { label: "More wet-weather ideas", to: "/guides/rainy-day-activities" },
    ],
  },
  {
    name: "Beaches beyond The Strand",
    id: "beaches",
    cost: "Free",
    time: "Half a day",
    best: "Early or late in the day",
    text: "Rowes Bay and Pallarenda are the quieter coast just north of the city, good for a long walk, a picnic and views back to Castle Hill. Check where it is safe to swim before you get in: marine stinger season typically runs from November to May.",
    links: [
      { label: "Townsville beaches", to: "/beaches" },
      { label: "Pallarenda", to: "/pallarenda-beach" },
      { label: "Rowes Bay", to: "/rowes-bay" },
      { label: "Stinger safety", to: "/guides/stinger-safety" },
    ],
  },
  {
    name: "Paluma",
    id: "paluma",
    cost: "Natural attractions mostly free; fuel and food extra",
    time: "Most of a day",
    best: "Cooler, drier months; check road and park conditions first",
    text: "Rainforest and cool mountain air about an hour and a half north, up a slow, winding range road. Pick one or two stops, fill up and buy supplies before the climb, and do not assume everything is open: road and park closures change what is possible.",
    links: [
      { label: "Paluma day trip guide", to: "/guides/paluma-day-trip" },
      { label: "More nature and walks", to: "/nature" },
    ],
  },
];

const RELATED = [
  { name: "First Time in Townsville", to: "/first-time-in-townsville", text: "Orientation and planning for a first visit." },
  { name: "Townsville in One Day", to: "/townsville-in-one-day", text: "A realistic single-day itinerary." },
  { name: "The Strand", to: "/the-strand", text: "Waterfront, Rockpool, Water Park and beaches." },
  { name: "Castle Hill", to: "/castle-hill", text: "Townsville's main lookout, by car or on foot." },
  { name: "Magnetic Island Day Trip", to: "/guides/magnetic-island-day-trip", text: "Planning a full island day." },
  { name: "Townsville with Kids", to: "/townsville-with-kids", text: "Family days out, water play and wildlife." },
  { name: "Free Things to Do", to: "/guides/free-things", text: "No-cost options across the city." },
  { name: "Townsville Without a Car", to: "/townsville-without-a-car", text: "What works on foot, bus and ferry." },
  { name: "Riverway", to: "/riverway", text: "Free lagoons, parkland and a gallery." },
  { name: "Jezzine Barracks", to: "/jezzine-barracks", text: "Free heritage and coastal walking at Kissing Point." },
  { name: "Townsville Beaches", to: "/beaches", text: "Which beaches suit swimming, walking or a picnic." },
  { name: "Beat the Heat", to: "/guides/beat-the-heat", text: "How to structure a comfortable hot day." },
  { name: "Rainy Day Activities", to: "/guides/rainy-day-activities", text: "Indoor and wet-weather options." },
  { name: "Paluma Day Trip", to: "/guides/paluma-day-trip", text: "Rainforest, lookouts and the mountain drive." },
  { name: "Dog-Friendly Townsville", to: "/dog-friendly", text: "Off-leash areas, dog beaches and pet-friendly cafés." },
  { name: "Reef HQ Status", to: "/reef-hq-townsville", text: "Current closure status for the Great Barrier Reef Aquarium." },
];

const faqs = [
  {
    q: "What are the best things to do in Townsville?",
    a: "The Strand, Castle Hill and a day trip to Magnetic Island are the three experiences most visitors remember. After those, Jezzine Barracks, Riverway, Billabong Sanctuary and a Paluma day trip round out a strong few days. Most of the best options are free.",
  },
  {
    q: "How many days do you need in Townsville?",
    a: "Three to four days suits a first visit. Two days covers the waterfront, Castle Hill and Magnetic Island. A third and fourth day let you add Riverway, Billabong Sanctuary, a museum or a Paluma day trip without rushing.",
  },
  {
    q: "What can you do in Townsville for free?",
    a: "The Strand, Castle Hill, Riverway lagoons, Jezzine Barracks, the beaches and the walking paths between them all cost nothing. Our free things to do guide has the full list.",
  },
  {
    q: "What can families do in Townsville?",
    a: "The Strand Water Park and Rockpool, the Riverway lagoons, Billabong Sanctuary and a Magnetic Island day are the reliable family options, along with playgrounds along the waterfront. See our Townsville with kids guide for planning around nap times and heat.",
  },
  {
    q: "Do you need a car to see Townsville?",
    a: "Not for a short stay. The Strand, North Ward, Jezzine Barracks and the CBD work well on foot, and the Magnetic Island ferry leaves from the city. A car becomes useful for Riverway, Billabong Sanctuary, Pallarenda and regional day trips. Our Townsville without a car guide covers what is realistic.",
  },
  {
    q: "What is the best day trip from Townsville?",
    a: "Magnetic Island, by a clear margin — a short ferry crossing, beaches, walks and wildlife in one day. Paluma is the best alternative if you would rather have rainforest, cooler air and lookouts than the coast.",
  },
  {
    q: "What can you do in Townsville when it rains?",
    a: "Queensland Museum Tropics, galleries, libraries, shopping centres, the cinema and long café stops all work. Light rain rarely stops a Strand walk. Our rainy day activities guide has the detail.",
  },
  {
    q: "What are the best things to do in hot weather?",
    a: "Start outdoors early, swim through the middle of the day at the Riverway lagoons, the Rockpool or the Strand Water Park, take an indoor break in the afternoon, then head back outside in the early evening. Our beat the heat guide explains the pattern.",
  },
  {
    q: "Is Magnetic Island worth visiting?",
    a: "Yes. It is the strongest single experience in the region and works well as a full day rather than a quick stop. Plan a couple of bays and one walk, such as the Forts Walk, instead of trying to see the whole island.",
  },
  {
    q: "What are the best beaches in Townsville?",
    a: "The Strand is the easiest and best set up for visitors, with Pallarenda and Rowes Bay quieter alternatives. Beaches vary in how suitable they are for swimming, so check our beaches guide and the marine stinger safety guide first.",
  },
  {
    q: "Is Reef HQ open?",
    a: "No. The Great Barrier Reef Aquarium, formerly known as Reef HQ, is closed for redevelopment and is not currently available to visitors. See our Reef HQ status page for the current position.",
  },
];

const ThingsToDo = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical={PATH}
      ogType="article"
      ogImage="https://www.townsvilleguide.com.au/things-to-do-strand-rockpool-1600.webp"
    />
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: "Best Things to Do in Townsville",
              description: DESCRIPTION,
              mainEntityOfPage: `${SITE}${PATH}`,
              author: { "@type": "Person", name: "Duncan Ross" },
              publisher: { "@type": "Organization", name: "Townsville Guide" },
              dateModified: "2026-11-30",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: "Things to Do", item: `${SITE}${PATH}` },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        })}
      </script>
    </Helmet>

    <div className="container mx-auto px-4 py-8 max-w-4xl animate-fade-in">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
        <Compass className="w-4 h-4" aria-hidden="true" />
        Activity discovery hub
      </div>

      <h1 className="text-3xl md:text-4xl font-bold mb-4">Things to Do in Townsville</h1>

      <p className="text-lg text-muted-foreground leading-relaxed mb-4">
        If you only do three things in Townsville, walk The Strand, go up Castle Hill and spend a
        day on Magnetic Island. The rest builds on that core.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        Each attraction below has what it is, what it costs, how long to allow, when to go and a
        link to the detailed guide. Three to four days is comfortable for a first visit.
      </p>

      <figure className="mb-8">
        <img
          src="/things-to-do-strand-rockpool-1000.webp"
          srcSet="/things-to-do-strand-rockpool-640.webp 640w, /things-to-do-strand-rockpool-1000.webp 1000w, /things-to-do-strand-rockpool-1600.webp 1600w"
          sizes="(min-width: 896px) 896px, 100vw"
          alt="The Rockpool at the northern end of The Strand in Townsville, with palm trees, Kissing Point rising behind the pool and Magnetic Island across the water"
          className="w-full h-[260px] md:h-[460px] object-cover rounded-xl"
          width={1600}
          height={900}
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <figcaption className="text-xs text-muted-foreground italic text-center mt-2 px-4">
          Photo: Depositphotos
        </figcaption>
      </figure>

      <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Budgeting a weekend?</strong> Use the{" "}
          <Link to="/weekend-cost-calculator" className="text-primary font-semibold hover:underline">
            Weekend Cost Calculator
          </Link>{" "}
          for a rough estimate of transport, food and activity costs.
        </p>
        <Link
          to="/weekend-cost-calculator"
          className="shrink-0 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Estimate my weekend
        </Link>
      </div>

      <section className="mb-12" aria-labelledby="main-attractions">
        <h2 id="main-attractions" className="text-2xl font-bold mb-6">The main attractions</h2>
        <div className="space-y-8">
          {ATTRACTIONS.map((x) => (
            <article key={x.id}>
              <h3 id={x.id} className="text-xl font-semibold mb-2">{x.name}</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">{x.text}</p>
              <dl className="text-sm space-y-1 mb-3">
                <div><dt className="inline font-semibold text-foreground">Cost: </dt><dd className="inline text-muted-foreground">{x.cost}</dd></div>
                <div><dt className="inline font-semibold text-foreground">Time needed: </dt><dd className="inline text-muted-foreground">{x.time}</dd></div>
                <div><dt className="inline font-semibold text-foreground">Best time: </dt><dd className="inline text-muted-foreground">{x.best}</dd></div>
              </dl>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {x.links.map((l) =>
                  l.to.startsWith("/") ? (
                    <Link key={l.to} to={l.to} className="text-primary font-medium hover:underline">{l.label} →</Link>
                  ) : (
                    <a key={l.to} href={l.to} target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline">{l.label} →</a>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Info className="w-6 h-6 text-primary" aria-hidden="true" /> What is not currently
          available?
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          The Great Barrier Reef Aquarium, formerly known as Reef HQ, is closed for redevelopment
          and is not currently available to visitors. See our{" "}
          <Link to="/reef-hq-townsville" className="text-primary hover:underline">
            Reef HQ status page
          </Link>{" "}
          for the current position and indoor alternatives. Going out to the reef itself is a
          separate trip: see{" "}
          <Link to="/great-barrier-reef-townsville" className="text-primary hover:underline">
            the Great Barrier Reef from Townsville
          </Link>
          .
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Common planning mistakes</h2>
        <ul className="space-y-2 text-muted-foreground">
          {[
            "Trying to do too much in one day.",
            "Treating Magnetic Island as a quick stop rather than a full day.",
            "Attempting the Castle Hill walking tracks in peak heat.",
            "Assuming every beach is suitable for swimming.",
            "Treating Paluma as a short suburban outing.",
            "Overlooking the free attractions, which include some of the best ones.",
            "Driving back and forth across the city instead of grouping nearby places.",
            "Ignoring wet-season weather and road conditions.",
            "Assuming a car is required for every activity.",
          ].map((m) => (
            <li key={m} className="flex items-start gap-2">
              <span className="text-primary font-bold leading-6" aria-hidden="true">
                •
              </span>
              <span className="leading-relaxed">{m}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Compass className="w-6 h-6 text-primary" aria-hidden="true" /> Plan your Townsville visit
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PATHWAYS.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="block bg-card rounded-xl p-4 border hover:border-primary hover:shadow-md transition"
            >
              <span className="text-xs uppercase tracking-wide text-muted-foreground">
                {p.label}
              </span>
              <span className="mt-1 flex items-center gap-1.5 font-semibold text-foreground">
                {p.name}
                <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="text-muted-foreground leading-relaxed mt-4">
          For official weather, road, park and transport information before you set out, see our{" "}
          <Link to="/useful-contacts" className="text-primary hover:underline">
            useful contacts page
          </Link>
          .
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border/40">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="mb-4">
        <h2 className="text-2xl font-bold mb-4">Related guides</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATED.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="block bg-card rounded-xl p-5 border hover:border-primary hover:shadow-md transition"
            >
              <h3 className="font-semibold text-foreground mb-1 flex items-center gap-1.5">
                {r.name}
                <ArrowRight className="w-4 h-4 text-primary" aria-hidden="true" />
              </h3>
              <p className="text-sm text-muted-foreground">{r.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>

    <FoundingPartnerCTA />
  </>
);

export default ThingsToDo;
