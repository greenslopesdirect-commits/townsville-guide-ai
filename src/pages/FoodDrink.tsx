import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import GuideQuickFacts from "@/components/GuideQuickFacts";
import FoundingPartnerCTA from "@/components/FoundingPartnerCTA";
import LocalInsightCard from "@/components/LocalInsightCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertTriangle,
  Baby,
  Building2,
  Car,
  Coffee,
  Coins,
  MapPin,
  Ship,
  Sun,
  Umbrella,
  UtensilsCrossed,
  Waves,
} from "lucide-react";

import jamImage from "@/assets/jam-corner-townsville.webp";
import saltImage from "@/assets/a-touch-of-salt-restaurant-townsville.webp";
import longboardImage from "@/assets/longboard-bar-and-grill-restaurant-townsville.webp";
import juliettesImage from "@/assets/Juliette's-Gelateria-townsville.webp";
import cbarImage from "@/assets/cbar-townsville.webp";

const SITE = "https://www.townsvilleguide.com.au";
const PATH = "/food";

const TITLE = "Restaurants in Townsville: Best Places to Eat by Area";
const DESCRIPTION =
  "Restaurants in Townsville by area: Strand waterfront cafés, CBD breakfast spots, Palmer Street dinners and family dining, plus hours and booking tips.";

const VENUE_AREAS = [
  {
    area: "The Strand and North Ward",
    id: "where-strand",
    venues: [
      {
        name: "C Bar",
        known: "Waterside café and restaurant on the Gregory Street headland, for breakfast, coffee and a modern Australian dinner.",
        price: "$$ · about $20–40 a head",
        street: "80 Gregory Street",
        map: "https://www.google.com/maps/search/?api=1&query=C+Bar+Townsville",
        image: cbarImage,
      },
      {
        name: "Longboard Bar & Grill",
        known: "Lively beachfront dining on a sunny deck, with surfboards on the walls and modern Australian plates.",
        price: "$$ · about $20–40 a head",
        street: "The Strand Headlands, 80 Gregory Street",
        map: "https://www.google.com/maps/search/?api=1&query=Longboard+Bar+%26+Grill+Townsville",
        image: longboardImage,
      },
      {
        name: "Juliette's Gelateria",
        known: "Gelato and coffee in Strand Park, the classic stop after a walk or a swim.",
        price: "Price not listed",
        street: "Strand Park, corner of Landsborough Street",
        map: "https://www.google.com/maps/search/?api=1&query=Juliette%27s+Gelateria+The+Strand+Townsville",
        image: juliettesImage,
      },
      {
        name: "Shorehouse",
        known: "Asian-style dining facing the water: betel leaf, pork belly bao and its own butter chicken curry.",
        price: "$$$ · about $40–100 a head",
        street: "118 The Strand",
        map: "https://www.google.com/maps/search/?api=1&query=Shorehouse+Townsville",
      },
      {
        name: "The Watermark",
        known: "Modern Australian food with water views, trading late into the evening.",
        price: "$$ · about $20–60 a head",
        street: "72–74 The Strand",
        map: "https://www.google.com/maps/search/?api=1&query=The+Watermark+Townsville",
      },
      {
        name: "Seaview Hotel",
        known: "Wood-fired pizza and pub food in a casual room with a beer garden.",
        price: "$$ · about $20–40 a head",
        street: "56 The Strand",
        map: "https://www.google.com/maps/search/?api=1&query=Seaview+Hotel+Townsville",
      },
      {
        name: "Harold's Seafood",
        known: "Fish and chips to carry across the road and eat on the foreshore.",
        price: "$$ · about $20–40 a head",
        street: "5/58 The Strand",
        map: "https://www.google.com/maps/search/?api=1&query=Harold%27s+Seafood+The+Strand+Townsville",
      },
    ],
  },
  {
    area: "CBD and Flinders Street",
    id: "where-cbd",
    venues: [
      {
        name: "A Touch of Salt",
        known: "Polished modern Australian dining with plenty of outdoor seating by Ross Creek. A special-occasion choice.",
        price: "$$$ · about $60–160 a head",
        street: "86–124 Ogden Street",
        map: "https://www.google.com/maps/search/?api=1&query=A+Touch+of+Salt+Townsville",
        image: saltImage,
      },
      {
        name: "The Balcony",
        known: "A long-standing spot for all-day breakfast and lunch in an old building looking over the street.",
        price: "$$ · about $20–40 a head",
        street: "287 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=The+Balcony+Restaurant+Townsville",
      },
      {
        name: "Townsville Brewing Co",
        known: "House craft beers, tasting plates and pub meals inside the old post office, known locally as The Brewery.",
        price: "$$ · about $20–40 a head",
        street: "252 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=Townsville+Brewing+Co",
      },
      {
        name: "Shaw & Co.",
        known: "Steakhouse in City Lane, known for steaks such as wagyu rump, with duck also popular.",
        price: "$$$ · about $60–140 a head",
        street: "383 Flinders Street (City Lane)",
        map: "https://www.google.com/maps/search/?api=1&query=Shaw+and+Co+Townsville",
      },
      {
        name: "Wild Rice Laos & Thai Cuisine",
        known: "Unfussy Lao and Thai cooking: Vientiane chicken, pad thai and more.",
        price: "$$ · about $40–60 a head",
        street: "1/235 Flinders Street East",
        map: "https://www.google.com/maps/search/?api=1&query=Wild+Rice+Laos+%26+Thai+Townsville",
      },
      {
        name: "Bistro Sol",
        known: "Modern Australian lunch and dinner, with hibachi skewers and reef fish among its signature dishes.",
        price: "$$ · about $20–100 a head",
        street: "409 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=Bistro+Sol+Townsville",
      },
      {
        name: "The Docks",
        known: "Drinks and food on a pontoon, as close to the water as the CBD gets.",
        price: "$$$ · about $40–120 a head",
        street: "108 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=The+Docks+Townsville",
      },
      {
        name: "Rambutan Rooftop",
        known: "A Mediterranean-style rooftop bar and restaurant on the third floor of Rambutan Resort.",
        price: "Price not listed",
        street: "113–119 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=Rambutan+Resort+Townsville",
      },
      {
        name: "Hooch and Fellow",
        known: "A well-regarded cocktail bar in the Queens Building, for before or after dinner.",
        price: "$$ · about $20–80 a head",
        street: "181 Flinders Street",
        map: "https://www.google.com/maps/search/?api=1&query=Hooch+and+Fellow+Townsville",
      },
    ],
  },
  {
    area: "Palmer Street, South Townsville",
    id: "where-palmer",
    venues: [
      {
        name: "JAM Corner",
        known: "Creative modern Australian food and tasting menus, served through the day.",
        price: "$$$ · about $40–160 a head",
        street: "1 Palmer Street",
        map: "https://www.google.com/maps/search/?api=1&query=Jam+Corner+Townsville",
        image: jamImage,
      },
      {
        name: "Cactus Jack's",
        known: "Busy Mexican dining room full of memorabilia, for fajitas, nachos and margaritas.",
        price: "$$ · about $40–60 a head",
        street: "21 Palmer Street",
        map: "https://www.google.com/maps/search/?api=1&query=Cactus+Jack%27s+Palmer+Street+Townsville",
      },
      {
        name: "Copper Bar & Grill",
        known: "Bar and grill at the Grand Hotel, with a strong cocktail list.",
        price: "$$ · about $40–60 a head",
        street: "8 Palmer Street",
        map: "https://www.google.com/maps/search/?api=1&query=Copper+Bar+%26+Grill+Townsville",
      },
      {
        name: "Palmer's Bar and Kitchen",
        known: "Casual modern Australian meals at the start of the strip.",
        price: "$$ · about $20–40 a head",
        street: "12 Palmer Street",
        map: "https://www.google.com/maps/search/?api=1&query=Palmer%27s+Bar+and+Kitchen+South+Townsville",
      },
      {
        name: "Harbourfront Hotel",
        known: "Waterfront terrace with a view across Ross Creek.",
        price: "$$ · about $20–40 a head",
        street: "69 Palmer Street",
        map: "https://www.google.com/maps/search/?api=1&query=Harbourfront+Hotel+Palmer+Street+Townsville",
      },
    ],
  },
  {
    area: "Northern suburbs",
    id: "where-north",
    venues: [
      {
        name: "hyve.",
        known: "Bushland Beach café known for its coffee and breakfasts, including eggs Benedict with smoked salmon.",
        price: "$$ · about $20–40 a head",
        street: "289 Mount Low Parkway, Bushland Beach",
        map: "https://www.google.com/maps/search/?api=1&query=hyve+cafe+Bushland+Beach",
      },
      {
        name: "Bushland Beach Tavern",
        known: "Local pub with an outdoor area and classics such as crumbed steak and salt and pepper calamari.",
        price: "$$ · about $20–40 a head",
        street: "70 Livistonia Close, Bushland Beach",
        map: "https://www.google.com/maps/search/?api=1&query=Bushland+Beach+Tavern",
      },
      {
        name: "North Shore Tavern",
        known: "Big suburban pub with wood-fired pizzas and a kids' area.",
        price: "$$ · about $20–40 a head",
        street: "37 Main Street, Burdell",
        map: "https://www.google.com/maps/search/?api=1&query=North+Shore+Tavern+Burdell",
      },
      {
        name: "Millie J & Co",
        known: "Coffee, meals and cakes at North Shore Marketplace.",
        price: "$$ · about $20–40 a head",
        street: "20–38 Main Street, Burdell",
        map: "https://www.google.com/maps/search/?api=1&query=Millie+J+%26+Co+North+Shore",
      },
    ],
  },
];

const PATHWAYS = [
  { label: "Waterfront", to: "/the-strand", name: "Strand / North Ward" },
  { label: "Breakfast", to: "/things-to-do", name: "CBD / North Ward" },
  { label: "Nice dinner", to: "/directory?category=eat-drink", name: "Palmer Street / CBD" },
  { label: "With kids", to: "/townsville-with-kids", name: "The Strand" },
  { label: "Without a car", to: "/townsville-without-a-car", name: "Strand / CBD / Palmer Street" },
  { label: "Before the ferry", to: "/guides/magnetic-island-ferry", name: "Palmer Street / CBD" },
  { label: "Budget", to: "/guides/free-things", name: "Cafés, takeaway and markets" },
  { label: "Hot weather", to: "/guides/beat-the-heat", name: "Shaded or indoor dining" },
  { label: "Rain", to: "/guides/rainy-day-activities", name: "Cafés and indoor precincts" },
];

const RELATED = [
  { name: "The Strand", to: "/the-strand", text: "The waterfront precinct most visitor meals sit near." },
  { name: "First Time in Townsville", to: "/first-time-in-townsville", text: "Where to base yourself and how to plan a first visit." },
  { name: "Townsville Without a Car", to: "/townsville-without-a-car", text: "Walkable areas, including most central dining." },
  { name: "Townsville with Kids", to: "/townsville-with-kids", text: "Family-friendly areas and how to time meals." },
  { name: "Things to Do", to: "/things-to-do", text: "The main activity hub to build meals around." },
  { name: "Magnetic Island Day Trip", to: "/guides/magnetic-island-day-trip", text: "Plan the island day, then eat on your return." },
  { name: "Magnetic Island Ferry", to: "/guides/magnetic-island-ferry", text: "Crossings and timings for pre- or post-ferry meals." },
  { name: "Castle Hill", to: "/castle-hill", text: "Plan food before or after the lookout." },
  { name: "Jezzine Barracks", to: "/jezzine-barracks", text: "Coastal heritage with North Ward dining nearby." },
  { name: "Riverway", to: "/riverway", text: "Riverside parkland with food options nearby." },
  { name: "Beat the Heat", to: "/guides/beat-the-heat", text: "How to time outdoor eating on hot days." },
  { name: "Rainy Day Activities", to: "/guides/rainy-day-activities", text: "Indoor options when the weather changes plans." },
];

const MISTAKES = [
  "Assuming every restaurant opens every day — many close one or two days a week.",
  "Relying on old Google listings or blog posts for opening hours.",
  "Expecting cafés to serve dinner; many Townsville cafés are daytime businesses.",
  "Not checking kitchen closing times, which can be earlier than the venue's own closing time.",
  "Driving across the city for every meal instead of eating near where you already are.",
  "Treating Palmer Street as the only dining area in Townsville.",
  "Overlooking the CBD for breakfast and coffee.",
  "Heading to Paluma without checking current food options or taking water and supplies.",
  "Not booking popular weekend dinners when you have a fixed plan or a group.",
  "Assuming dietary requirements can always be handled on the spot without contacting the venue.",
];

const faqs = [
  {
    q: "What is the best area for restaurants in Townsville?",
    a: "It depends on the meal. Palmer Street is the strongest single restaurant strip for dinner, the CBD is best for breakfast, coffee and independent restaurants, and The Strand and North Ward are best for waterfront and casual meals.",
  },
  {
    q: "Where should first-time visitors eat in Townsville?",
    a: "Keep most meals close to The Strand and North Ward, the CBD and Palmer Street. Those three areas cover breakfast through dinner and avoid unnecessary driving. See our first time in Townsville guide for how to plan the rest of the trip.",
  },
  {
    q: "Where is the best waterfront dining in Townsville?",
    a: "The Strand and North Ward. Venues along the foreshore and around the Gregory Street headland give you sea views, breeze and easy access from a Strand walk. It suits breakfast, casual lunch and evening meals.",
  },
  {
    q: "Where is good for breakfast in Townsville?",
    a: "The CBD and North Ward have the widest choice, with waterfront cafés along The Strand as the more scenic option. Many cafés operate mainly during daytime hours, so check current opening times before travelling.",
  },
  {
    q: "Is Palmer Street good for restaurants?",
    a: "Yes — it is the most concentrated restaurant precinct in Townsville and a common choice for dinner, couples and visitors staying in South Townsville. It is also convenient before or after a Magnetic Island ferry crossing.",
  },
  {
    q: "Where can families eat in Townsville?",
    a: "The Strand and North Ward suit families best, because meals can be combined with playgrounds, waterfront walking and swimming. Casual venues, cafés and pubs are generally the easiest with children.",
  },
  {
    q: "Where can you eat in Townsville without a car?",
    a: "The Strand, North Ward, the CBD and Palmer Street all work on foot from central accommodation, and Palmer Street is a short trip across the river from the CBD. Our without-a-car guide covers getting between them.",
  },
  {
    q: "Do you need to book restaurants in Townsville?",
    a: "Not always, but it is worth booking popular dinners on Friday and Saturday nights, during events, and for larger groups. Booking also confirms the venue is trading that day.",
  },
  {
    q: "Are there vegetarian and vegan options in Townsville?",
    a: "Yes. Many cafés and restaurants list vegetarian options and some offer vegan and gluten-free choices, but menus and kitchen practices change. For allergies or cross-contamination concerns, contact the venue directly before visiting.",
  },
  {
    q: "What time do restaurants close in Townsville?",
    a: "There is no single closing time. Cafés often finish earlier in the day than visitors expect, and kitchens can close before the venue itself. Check the venue's current hours on the day you plan to eat.",
  },
  {
    q: "Where should you eat before or after Magnetic Island?",
    a: "Palmer Street, South Townsville and the CBD are the most practical areas around the Breakwater ferry terminal. Check the ferry guide for crossing times so you are not rushing a meal.",
  },
  {
    q: "Are there good cafés in Townsville?",
    a: "Yes — the city has a solid independent café scene spread across the CBD, North Ward and inner suburbs such as West End, rather than one single coffee precinct.",
  },
];

const FoodDrink = () => (
  <>
    <SEOHead title={TITLE} description={DESCRIPTION} canonical={PATH} ogType="article" />
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: "Best Places to Eat in Townsville",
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
                { "@type": "ListItem", position: 2, name: "Things to Do", item: `${SITE}/things-to-do` },
                { "@type": "ListItem", position: 3, name: "Food in Townsville", item: `${SITE}${PATH}` },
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
        <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
        Food and dining hub
      </div>

      <h1 className="text-3xl md:text-4xl font-bold mb-4">
        Restaurants &amp; Places to Eat in Townsville
      </h1>

      <p className="text-lg text-muted-foreground leading-relaxed mb-4">
        Looking for restaurants in Townsville city? There is no single restaurant strip, so eating
        well is mostly about choosing the right area for the meal: the waterfront around{" "}
        <Link to="/the-strand" className="text-primary hover:underline">
          The Strand
        </Link>{" "}
        and North Ward, the CBD and Flinders Street, Palmer Street in South Townsville, and a
        scattering of worthwhile suburban cafés, pubs and restaurants beyond them.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-8">
        This page is a planning hub rather than a directory. It covers where each area works best,
        what to expect by meal type, how to eat well as a family, a couple, a budget traveller or
        someone without a car, and what to check before you travel. Venues change often in a city
        this size, so treat individual examples as starting points and confirm current hours
        directly.
      </p>

      <section className="mb-10 rounded-xl border bg-muted/40 p-5 md:p-6" aria-labelledby="eat-quick-answer">
        <h2 id="eat-quick-answer" className="text-xl font-bold mb-3">
          Where to eat in Townsville at a glance
        </h2>
        <ul className="space-y-2 text-muted-foreground leading-relaxed list-disc pl-5">
          <li>
            <strong className="text-foreground">Dinner:</strong> Palmer Street in South Townsville is
            the most concentrated restaurant precinct, with JAM Corner and Cactus Jack's both on
            it.
          </li>
          <li>
            <strong className="text-foreground">Breakfast and coffee:</strong> the CBD and North Ward
            have the widest choice, such as The Balcony in the CBD.
          </li>
          <li>
            <strong className="text-foreground">Waterfront meals:</strong> The Strand, including C
            Bar, Longboard Bar &amp; Grill and Juliette's Gelateria.
          </li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Many Townsville cafés are daytime businesses and kitchens can close before the venue does,
          so check hours before you go.
        </p>
      </section>

      <GuideQuickFacts className="mb-10" />

      {/* Named venues by area */}
      <section className="mb-12" aria-labelledby="where-to-eat">
        <h2 id="where-to-eat" className="text-2xl font-bold mb-2">Where to eat</h2>
        <p className="text-muted-foreground mb-2">
          Checked 30 November 2026: each place below was listed as trading. This is a spread across
          areas and budgets, not a ranking.
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          Price guide: $$ is roughly mid-range and $$$ a bigger night out. The per-head ranges are what
          Google users report, so treat them as a guide and check the menu.
        </p>
        <div className="space-y-10">
          {VENUE_AREAS.map(({ area, id, venues }) => (
            <div key={id}>
              <h3 id={id} className="text-xl font-semibold mb-4">{area}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {venues.map((v) => (
                  <article key={v.name} className="rounded-xl border bg-card overflow-hidden">
                    {"image" in v && v.image && (
                      <img src={v.image} alt={`${v.name} in Townsville`} loading="lazy" className="w-full h-40 object-cover" />
                    )}
                    <div className="p-5">
                      <h4 className="font-semibold text-foreground">{v.name}</h4>
                      <p className="text-xs font-medium text-primary mt-1">{v.price}</p>
                      <p className="text-sm text-muted-foreground mt-2">{v.known}</p>
                      <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" /> {v.street}
                      </p>
                      <a href={v.map} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline mt-2 inline-block">
                        View on map
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Where should you eat */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-2">Which area suits your meal?</h2>
        <p className="text-muted-foreground mb-6">
          Four broad areas cover almost every visitor meal. Pick by what you are already doing that
          day.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <Waves className="w-5 h-5 text-primary" aria-hidden="true" /> The Strand / North Ward
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              The strongest area for waterfront atmosphere, breakfast, coffee, casual lunch, family
              meals and relaxed evening dining. Venues sit along or just back from the foreshore, so
              a meal slots naturally either side of a{" "}
              <Link to="/the-strand" className="text-primary hover:underline">
                Strand
              </Link>{" "}
              walk, a swim or playground time with{" "}
              <Link to="/townsville-with-kids" className="text-primary hover:underline">
                kids
              </Link>
              . Gregory Street and the northern end of the precinct hold much of the choice.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" aria-hidden="true" /> CBD / Flinders Street
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Best understood as pockets rather than one continuous restaurant strip: café clusters,
              laneway spots, independent restaurants, bars and pubs spread across the city centre.
              It is the easiest area for breakfast and specialty coffee, works well for lunch, and
              suits visitors combining food with museums, galleries and CBD walking from our{" "}
              <Link to="/things-to-do" className="text-primary hover:underline">
                things to do
              </Link>{" "}
              hub. Dinner options exist, but fewer venues trade late than in a larger city.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-primary" aria-hidden="true" /> Palmer Street /
              South Townsville
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              The most concentrated restaurant precinct in the city, and the usual answer for
              dinner, couples and a nicer meal. It suits anyone staying nearby, and it is practical
              before or after a{" "}
              <Link to="/guides/magnetic-island-ferry" className="text-primary hover:underline">
                Magnetic Island ferry
              </Link>{" "}
              crossing or a full{" "}
              <Link to="/guides/magnetic-island-day-trip" className="text-primary hover:underline">
                island day trip
              </Link>
              . Weekend evenings are the busiest, so book if your plans are fixed.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <Car className="w-5 h-5 text-primary" aria-hidden="true" /> Suburban and local spots
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Townsville also has good cafés, pubs and restaurants well outside the visitor areas —
              West End, the inner north, and the growing suburbs further out. These are more
              relevant if you have a car or a longer stay. On a short first visit, they are usually
              not worth the drive; see our{" "}
              <Link to="/first-time-in-townsville" className="text-primary hover:underline">
                first-time visitor guide
              </Link>{" "}
              for how locals actually move around.
            </p>
          </div>
        </div>
      </section>

      {/* By meal */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Coffee className="w-6 h-6 text-primary" aria-hidden="true" /> Best places to eat by meal
        </h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-1">Breakfast and coffee</h3>
            <p className="text-muted-foreground leading-relaxed">
              Start with North Ward and The Strand for a waterfront breakfast, or the CBD for the
              widest café choice. Selected local cafés in the inner suburbs are worth it if you have
              a car. Many Townsville cafés run primarily as daytime businesses, so plan breakfast and
              brunch early rather than late.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-1">Casual lunch</h3>
            <p className="text-muted-foreground leading-relaxed">
              Cafés, pubs, waterfront venues and CBD lunch spots all work. Takeaway is a genuinely
              good option here — a picnic on the foreshore, at{" "}
              <Link to="/jezzine-barracks" className="text-primary hover:underline">
                Jezzine Barracks
              </Link>{" "}
              or at{" "}
              <Link to="/riverway" className="text-primary hover:underline">
                Riverway
              </Link>{" "}
              often beats sitting indoors.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-1">Dinner</h3>
            <p className="text-muted-foreground leading-relaxed">
              Think in four categories rather than a ranking. Casual dinner suits pubs and family
              venues across all areas. Waterfront dining sits on The Strand. A nicer dinner points to
              Palmer Street or the CBD. A special occasion usually means Palmer Street or a
              riverfront venue, booked ahead.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-1">Coffee</h3>
            <p className="text-muted-foreground leading-relaxed">
              Good coffee is spread across the CBD, North Ward and inner suburbs such as West End
              rather than concentrated in one place. Roasters and cafés change, so ask locally rather
              than chasing a single "best" cup.
            </p>
          </div>
        </div>
      </section>

      {/* Traveller type */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Dining by traveller type</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" aria-hidden="true" /> First-time visitors
            </h3>
            <p className="text-sm text-muted-foreground">
              Keep most meals around The Strand and North Ward, the CBD and Palmer Street. It removes
              most driving from the trip. See{" "}
              <Link to="/first-time-in-townsville" className="text-primary hover:underline">
                first time in Townsville
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <Baby className="w-4 h-4 text-primary" aria-hidden="true" /> With kids
            </h3>
            <p className="text-sm text-muted-foreground">
              The Strand and North Ward first: casual venues, outdoor space and meals you can pair
              with playgrounds, walking and swimming. See{" "}
              <Link to="/townsville-with-kids" className="text-primary hover:underline">
                Townsville with kids
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" aria-hidden="true" /> Without a car
            </h3>
            <p className="text-sm text-muted-foreground">
              The Strand, North Ward, the CBD and Palmer Street cover you on foot or with a short
              trip. See{" "}
              <Link to="/townsville-without-a-car" className="text-primary hover:underline">
                Townsville without a car
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-primary" aria-hidden="true" /> Couples and a
              nicer dinner
            </h3>
            <p className="text-sm text-muted-foreground">
              Palmer Street is the usual starting point, with CBD restaurants and selected waterfront
              venues as alternatives depending on the mood and the night.
            </p>
          </div>

          <div className="rounded-xl border bg-card p-5 sm:col-span-2">
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              <Coins className="w-4 h-4 text-primary" aria-hidden="true" /> Budget-conscious visitors
            </h3>
            <p className="text-sm text-muted-foreground">
              Cafés, pub meals, takeaway, markets and a supermarket picnic on the foreshore all work
              well here, and the weather usually cooperates. Pair them with{" "}
              <Link to="/guides/free-things" className="text-primary hover:underline">
                free things to do
              </Link>{" "}
              for a low-cost day.
            </p>
          </div>
        </div>
      </section>

      {/* Around attractions */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Eating around major attractions</h2>
        <div className="space-y-5">
          <div>
            <h3 className="font-semibold mb-1">The Strand</h3>
            <p className="text-sm text-muted-foreground">
              The widest convenient choice sits around North Ward, Gregory Street and the Strand
              precinct itself. See the{" "}
              <Link to="/the-strand" className="text-primary hover:underline">
                Strand guide
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Castle Hill</h3>
            <p className="text-sm text-muted-foreground">
              There is no dining precinct at the summit, so plan food before or after the visit —
              North Ward or the CBD are both close. See{" "}
              <Link to="/castle-hill" className="text-primary hover:underline">
                Castle Hill
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Jezzine Barracks</h3>
            <p className="text-sm text-muted-foreground">
              North Ward and Strand dining is a short walk away, which makes a coastal visit easy to
              combine with breakfast or lunch. See{" "}
              <Link to="/jezzine-barracks" className="text-primary hover:underline">
                Jezzine Barracks
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Magnetic Island ferry</h3>
            <p className="text-sm text-muted-foreground">
              Palmer Street, South Townsville and the CBD are all practical before or after a
              crossing. Check timings in the{" "}
              <Link to="/guides/magnetic-island-ferry" className="text-primary hover:underline">
                ferry guide
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Riverway</h3>
            <p className="text-sm text-muted-foreground">
              There are food and shopping options nearby, and a picnic beside the lagoons works well.
              Operators in the precinct change, so check what is currently trading. See{" "}
              <Link to="/riverway" className="text-primary hover:underline">
                Riverway
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Paluma</h3>
            <p className="text-sm text-muted-foreground">
              Do not assume food will be available on the day you visit. Check current options before
              leaving and carry water and supplies. See the{" "}
              <Link to="/guides/paluma-day-trip" className="text-primary hover:underline">
                Paluma day trip guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Local food experiences */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-3">Local food experiences</h2>
        <p className="text-muted-foreground leading-relaxed mb-3">
          Some of the better food experiences here are not restaurant meals. Weekend markets,
          bakeries, independent cafés, takeaway eaten on the foreshore and picnic-style meals all fit
          the climate and the way the city is laid out. Tropical and North Queensland produce turns
          up seasonally at markets and on local menus.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Cotters Market runs in the city centre and is the best known of the local markets, but
          market schedules change with events, weather and the season — check the{" "}
          <a
            href="https://www.townsville.qld.gov.au/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Townsville City Council
          </a>{" "}
          listings for current dates and times before planning a morning around one.
        </p>
      </section>

      {/* Where Duncan actually goes */}
      <section className="mb-12">
        <LocalInsightCard title="Where Duncan Actually Goes">
          <p>
            Not a ranked "best of" list — just two places Duncan and his family genuinely use.
            Twin City Hotel is one he considers very good value, and his kids enjoy it. Tony's
            Pizza is another he genuinely orders from and recommends. There are plenty of other
            good options across the city — see Where to eat above for a wider spread — but these
            are the two he would mention if you asked him directly.
          </p>
        </LocalInsightCard>
      </section>

      {/* Dietary */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-3">Dietary requirements</h2>
        <p className="text-muted-foreground leading-relaxed">
          Vegetarian options are common across cafés and restaurants, and vegan and gluten-free
          choices appear on plenty of menus, particularly in the CBD and North Ward. Many Townsville
          venues cater for common dietary requirements, but menus and kitchen practices change. For
          allergies or cross-contamination concerns, contact the venue directly before visiting — do
          not rely on a menu photo or a review.
        </p>
      </section>

      {/* Booking and hours */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-3">Booking and opening-hour reality</h2>
        <ul className="space-y-2 text-muted-foreground list-disc pl-5">
          <li>Opening days vary by venue, and many close at least one day a week.</li>
          <li>Cafés often finish earlier in the day than visitors expect.</li>
          <li>Kitchens can stop serving well before the venue itself closes.</li>
          <li>Friday and Saturday evenings are the busiest, especially on Palmer Street.</li>
          <li>Public holidays, events and stadium nights change trading and demand.</li>
          <li>Check current hours on the day, and book when your plans are fixed or you have a group.</li>
        </ul>
      </section>

      {/* Heat and rain */}
      <section className="mb-12">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
              <Sun className="w-5 h-5 text-primary" aria-hidden="true" /> Eating in hot weather
            </h2>
            <p className="text-sm text-muted-foreground">
              Breakfast and early lunch are comfortable outdoors; shaded or air-conditioned venues
              are the sensible choice through the middle of the day, and evening waterfront dining is
              usually pleasant. Keep drinking water regardless. See{" "}
              <Link to="/guides/beat-the-heat" className="text-primary hover:underline">
                Beat the Heat
              </Link>
              .
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
              <Umbrella className="w-5 h-5 text-primary" aria-hidden="true" /> Eating when it rains
            </h2>
            <p className="text-sm text-muted-foreground">
              A long café stop, a proper lunch or an indoor precinct becomes one of the most flexible
              wet-weather activities in the city. See{" "}
              <Link to="/guides/rainy-day-activities" className="text-primary hover:underline">
                Rainy Day Activities
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Combinations */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Food and activity combinations</h2>
        <ul className="space-y-2 text-muted-foreground list-disc pl-5">
          <li>
            Early{" "}
            <Link to="/the-strand" className="text-primary hover:underline">
              Strand
            </Link>{" "}
            walk, then breakfast on the waterfront.
          </li>
          <li>
            <Link to="/jezzine-barracks" className="text-primary hover:underline">
              Jezzine Barracks
            </Link>{" "}
            in the morning, then lunch in North Ward.
          </li>
          <li>
            <Link to="/castle-hill" className="text-primary hover:underline">
              Castle Hill
            </Link>{" "}
            at sunset, then dinner in the CBD or on Palmer Street.
          </li>
          <li>Museum and CBD wandering, broken up with lunch or coffee in the city centre.</li>
          <li>
            <Link to="/guides/magnetic-island-day-trip" className="text-primary hover:underline">
              Magnetic Island
            </Link>{" "}
            return ferry, then dinner on Palmer Street.
          </li>
          <li>
            <Link to="/riverway" className="text-primary hover:underline">
              Riverway
            </Link>{" "}
            swimming, then a casual meal nearby.
          </li>
          <li>
            <Link to="/pallarenda-beach" className="text-primary hover:underline">
              Pallarenda
            </Link>{" "}
            with takeaway or a picnic packed beforehand.
          </li>
        </ul>
      </section>

      {/* Mistakes */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-primary" aria-hidden="true" /> Common food-planning
          mistakes
        </h2>
        <ul className="space-y-2 text-muted-foreground list-disc pl-5">
          {MISTAKES.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>

      {/* Pathways */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Plan by dining need</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {PATHWAYS.map((p) => (
            <Link
              key={p.label}
              to={p.to}
              className="group flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 hover:border-primary/40 transition-colors"
            >
              <span className="text-sm font-medium text-foreground">{p.label}</span>
              <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                {p.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Townsville food questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <div className="mb-12">
        <FoundingPartnerCTA />
      </div>

      {/* Related */}
      <section className="mb-4">
        <h2 className="text-2xl font-bold mb-6">Related guides</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {RELATED.map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className="group block rounded-xl border bg-card p-5 hover:border-primary/40 transition-colors"
            >
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {r.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{r.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  </>
);

export default FoodDrink;
