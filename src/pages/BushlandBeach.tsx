import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Dog, ShieldAlert, TreePine, Users, Quote, Bus, Waves } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import StingerSeasonNote from "@/components/StingerSeasonNote";

const COUNCIL_PARK = "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/popular-parks-and-playgrounds/parks/peggy-banfield-park";
const COUNCIL_DOGS = "https://www.townsville.qld.gov.au/community-support/pets-and-animals/off-leash-areas";
const COUNCIL_NETS = "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/lifeguard-hours-and-stinger-nets";
const TIDES = "https://www.msq.qld.gov.au/tides";
const BUS_233 = "https://jp.translink.com.au/plan-your-journey/timetables/bus/V/233";

const faqs = [
  {
    q: "Is Bushland Beach good for swimming?",
    a: "Treat it as a walking beach rather than a swimming beach. Townsville City Council lists no lifeguards and no stinger nets at Bushland Beach. For a netted swim, Council puts stinger nets at The Strand, Pallarenda, Balgal Beach, and Horseshoe Bay and Picnic Bay on Magnetic Island.",
  },
  {
    q: "Is Bushland Beach dog-friendly?",
    a: "Yes, with a distinction. Peggy Banfield Park has two fully fenced off-leash areas, one for all dogs and one for small dogs only, with seating in both. The beach itself is not on Council's list of off-leash areas, so keep your dog on a lead on the sand.",
  },
  {
    q: "What is there to do at Bushland Beach?",
    a: "Walk the wide sand around low tide, then use Peggy Banfield Park: junior and senior playgrounds, a basketball court, a skate park, an exercise trail, a sports field, barbecues and shaded seating. It's a local foreshore rather than a visitor attraction.",
  },
  {
    q: "How does Bushland Beach compare to Saunders Beach or Pallarenda?",
    a: "Bushland Beach is the most suburban of the three, with a large council park attached to a residential community. Saunders Beach, further north, is quieter, and like Bushland has no lifeguards or stinger nets. Pallarenda is closer to the city, has stinger nets in season and has Council's off-leash dog beach.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.townsvilleguide.com.au/" },
        { "@type": "ListItem", position: 2, name: "Beaches", item: "https://www.townsvilleguide.com.au/beaches" },
        { "@type": "ListItem", position: 3, name: "Bushland Beach", item: "https://www.townsvilleguide.com.au/bushland-beach" },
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
};

const BushlandBeach = () => {
  return (
    <>
      <SEOHead
        title="Bushland Beach, Townsville: Low Tide, Dogs & Swimming"
        description="Bushland Beach, Townsville: low-tide sand, Peggy Banfield Park's playgrounds, BBQs and fenced dog areas, parking, bus 233 and stinger season."
        canonical="https://www.townsvilleguide.com.au/bushland-beach"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-neutral-50 pb-20">
        {/* Hero Section (image intentionally omitted — awaiting a genuine Bushland Beach photo) */}
        <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16">
          <div className="container mx-auto max-w-4xl px-4 text-white">
            <Link to="/beaches" className="inline-flex items-center text-sm text-gray-300 hover:text-primary mb-4 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Beaches
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Bushland Beach, Townsville</h1>
            <p className="text-xl text-gray-200">Low-tide sand, dogs and swimming on the northern foreshore</p>
          </div>
        </div>

        <div className="container mx-auto max-w-4xl px-4 mt-8 relative z-30">
          <StingerSeasonNote className="mb-6" />
          <section className="rounded-xl border-2 border-primary/30 bg-primary/5 p-5 mb-6" aria-labelledby="quick-answer">
            <h2 id="quick-answer" className="text-lg font-bold text-foreground mb-2">Quick answer</h2>
            <ul className="list-disc pl-5 space-y-1 text-foreground leading-relaxed">
              <li><strong>Swimming:</strong> not recommended. Council lists no lifeguards and no stinger nets.</li>
              <li><strong>Dogs:</strong> two fenced off-leash areas in <a href={COUNCIL_DOGS} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Peggy Banfield Park</a>; the beach is not an off-leash area.</li>
              <li><strong>Stingers:</strong> season runs November to May, and <a href={COUNCIL_NETS} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">no net is installed here</a>.</li>
              <li><strong>Tides:</strong> walk around low tide; <a href={TIDES} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">check tide times</a>.</li>
            </ul>
          </section>
          {/* Quick Chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
              <Dog className="h-3 w-3" /> Dog-Friendly Park
            </span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              Suburban & Local
            </span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
              Car Recommended
            </span>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Bushland+Beach+Townsville+QLD"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-8"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Get Directions
          </a>

          {/* Intro */}
          <section className="mb-8">
            <p className="text-lg text-foreground leading-relaxed">
              Bushland Beach is a residential coastal community on the northern edge of Townsville,
              one of the city's Northern Beaches. This guide covers the beach itself: the wide
              sand at low tide, Peggy Banfield Park, dog rules, how to get there, and why this is not
              the place for a swim (no lifeguards, no stinger nets). It's a
              suburban foreshore rather than a visitor destination — the appeal is the local beach
              lifestyle: a grassed foreshore, an easy walk, somewhere to eat a picnic, and open
              coastal views that are especially good in the late afternoon. For more ideas, see our guide to <Link to="/things-to-do" className="text-primary hover:underline">things to do in Townsville</Link>.
            </p>
          </section>

          {/* Main Content */}
          <div className="space-y-8">
            {/* Peggy Banfield Park */}
            <section className="bg-white dark:bg-card rounded-xl border p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <Users className="w-5 h-5 text-primary" aria-hidden="true" /> Peggy Banfield Park
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The park at 11 Lionel Turner Drive is the reason many families come to Bushland
                Beach. It is big enough to fill a morning on its own, and the junior playground was
                built to be inclusive: concrete paths lead onto rubber softfall, and a fenced
                section has ground-level play panels alongside slides, rockers and swings.
              </p>
              <h3 className="font-semibold text-foreground mb-2">Facilities</h3>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
                <li><strong className="text-foreground">Toilets:</strong> yes, including accessible toilets</li>
                <li><strong className="text-foreground">Barbecues and picnics:</strong> barbecues, shelters, benches and picnic seating</li>
                <li><strong className="text-foreground">Shade:</strong> shaded seating areas and shelters; bring a hat for the open ground and the beach</li>
                <li><strong className="text-foreground">Play:</strong> junior and senior playgrounds with a sit-in spinner, seesaw, play towers and climbing ropes</li>
                <li><strong className="text-foreground">Sport:</strong> basketball court, skate park, sports field, exercise trail and equipment, bike path</li>
                <li><strong className="text-foreground">Access:</strong> concrete pathways and wheelchair access</li>
                <li><strong className="text-foreground">Parking:</strong> off-street parking at the park</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                Source:{" "}
                <a href={COUNCIL_PARK} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  Council's Peggy Banfield Park page
                </a>
                . Larger events can be booked through Council's open space bookings.
              </p>
            </section>

            {/* Dog rules */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <Dog className="w-5 h-5 text-primary" aria-hidden="true" /> Dog Rules
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Off the lead is allowed inside the two fenced areas at Peggy Banfield Park: one
                for dogs generally and a separate one for small dogs only. The beach itself is not
                one of Council's off-leash areas, so dogs stay on a lead on the sand.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-3">
                <li>Leash your dog before entering the off-leash area and when leaving it</li>
                <li>Keep it under effective or voice control at all times</li>
                <li>Clean up and use the bins; fill any holes your dog digs</li>
                <li>Remove a dog that becomes aggressive or bothers others</li>
              </ul>
              <p className="text-sm text-muted-foreground">
                <a href={COUNCIL_DOGS} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  Council off-leash areas and rules
                </a>
                . For a beach where dogs can run free, see Pallarenda in our{" "}
                <Link to="/dog-friendly" className="text-primary underline underline-offset-2">
                  dog-friendly guide
                </Link>
                .
              </p>
            </section>

            {/* Tides */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <Waves className="w-5 h-5 text-primary" aria-hidden="true" /> Best Tides to Visit
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Come around low tide. The water pulls a long way back here and leaves a broad, firm
                flat that is easy to walk. Near high tide there is far less sand to use.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Tide times shift every day, so look up Townsville in{" "}
                <a href={TIDES} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  Maritime Safety Queensland's tide tables
                </a>{" "}
                before you drive out. On a long walk, watch for the water returning, and aim for
                early morning or late afternoon in the hotter months.
              </p>
            </section>

            {/* Getting there */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <Bus className="w-5 h-5 text-primary" aria-hidden="true" /> Getting There and Parking
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                <strong className="text-foreground">By car:</strong> Bushland Beach is north of the
                city, reached by Mount Low Parkway off the Bruce Highway. Set your map to Peggy
                Banfield Park, 11 Lionel Turner Drive, and use the park's off-street parking.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">By bus:</strong> Translink{" "}
                <a href={BUS_233} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  route 233
                </a>{" "}
                runs between Townsville Shopping Centre in Aitkenvale and Bushland Beach, via North
                Shore. It has stops on Mount Low Parkway, including near Lionel Turner Drive. Check
                the timetable for your day, especially for the trip home.
              </p>
            </section>

            {/* Duncan's Local Tip */}
            <section className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <Quote className="w-6 h-6 text-amber-700 mt-1 shrink-0" />
                <div>
                  <h2 className="text-lg font-bold mb-2 text-amber-900">Duncan's Local Tip</h2>
                  <p className="text-amber-900/90 leading-relaxed text-sm">
                    The fenced off-leash area at Peggy Banfield Park is where my dog gets a proper run.
                  </p>
                </div>
              </div>
            </section>

            {/* Swimming Safety */}
            <section className="rounded-xl border-2 border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900/60 p-5 md:p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-300" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">Swimming and Stinger Season</h2>
                  <p className="text-foreground/80 leading-relaxed mb-3">
                    <strong>No lifeguards and no stinger nets.</strong> That is{" "}
                    <a href={COUNCIL_NETS} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                      Council's current listing
                    </a>{" "}
                    for Bushland Beach. Stinger season runs from November to May, and marine
                    stingers can be present outside those months too, so stay out of the water in
                    season.
                  </p>
                  <p className="text-foreground/80 leading-relaxed">
                    Estuarine crocodiles live in parts of the Townsville region's coast, so be
                    croc-wise near creeks and murky water. If you want a swim, choose a netted
                    beach and read our{" "}
                    <Link to="/guides/stinger-safety" className="underline font-medium">
                      Stinger Safety guide
                    </Link>{" "}
                    first.
                  </p>
                </div>
              </div>
            </section>

            {/* Northern Beaches Context */}
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-foreground">
                <TreePine className="w-5 h-5 text-primary" aria-hidden="true" /> Part of the Northern Beaches
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bushland Beach sits alongside{" "}
                <Link to="/beaches/saunders-beach" className="text-primary underline underline-offset-2">
                  Saunders Beach
                </Link>
                , Toolakea, Toomulla and Balgal Beach along the coast north of the city. These
                suburbs are more spread out, residential and car-dependent than the central
                waterfront, and suit quieter coastal outings or longer local stays rather than
                a rushed first-time itinerary. If you're weighing it up against a move rather than
                a visit, our{" "}
                <Link to="/suburbs" className="text-primary underline underline-offset-2">
                  Suburbs Guide
                </Link>{" "}
                and{" "}
                <Link to="/moving-to-townsville" className="text-primary underline underline-offset-2">
                  Moving to Townsville
                </Link>{" "}
                guide cover it as a residential option too.
              </p>
            </section>

            {/* Nearby Guides */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-foreground">Nearby Guides</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/beaches/saunders-beach" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">Saunders Beach</h3>
                  <p className="text-sm text-muted-foreground">Sleepy northern beach community, further up the coast.</p>
                </Link>
                <Link to="/north-shore-townsville" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">North Shore Townsville</h3>
                  <p className="text-sm text-muted-foreground">The suburb & lifestyle guide for Townsville's north.</p>
                </Link>
                <Link to="/dog-friendly" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">Dog-Friendly Townsville</h3>
                  <p className="text-sm text-muted-foreground">Off-leash parks, dog cafés & pet-friendly stays.</p>
                </Link>
                <Link to="/beaches" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">Townsville Beaches</h3>
                  <p className="text-sm text-muted-foreground">The full comparison of every beach in the city.</p>
                </Link>
                <Link to="/guides/stinger-safety" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">Stinger & Safety Guide</h3>
                  <p className="text-sm text-muted-foreground">Current net status, season dates & first aid.</p>
                </Link>
                <Link to="/moving-to-townsville" className="block bg-card rounded-xl p-5 shadow-sm border hover:border-primary hover:shadow-md transition">
                  <h3 className="font-semibold mb-1 text-foreground">Moving to Townsville</h3>
                  <p className="text-sm text-muted-foreground">Suburbs, jobs and settling-in essentials.</p>
                </Link>
              </div>
            </section>

            {/* FAQ */}
            <section className="bg-card rounded-xl p-6 border">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-semibold text-foreground mb-1">{f.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Map Button */}
            <div className="flex justify-center pt-4">
              <Button asChild size="lg" className="w-full md:w-auto">
                <a href="https://www.google.com/maps/search/?api=1&query=Peggy+Banfield+Park+Bushland+Beach" target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 w-4 h-4" /> Open in Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BushlandBeach;
