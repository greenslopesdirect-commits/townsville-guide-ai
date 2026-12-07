import { formatUpdatedOn } from "@/data/thisWeekend";

export type VisitStatus = "personally-visited" | "partially-firsthand" | "research-based";

export interface OfficialSource {
  name: string;
  url: string;
}

export interface GuideTrustMeta {
  author: string;
  authorLocationText: string;
  visitStatus: VisitStatus;
  /** Optional wording that replaces the default visit-status sentence. */
  visitNote?: string;
  lastChecked: string;
  officialSourcesChecked: boolean;
  officialSources?: OfficialSource[];
}


/** Safe defaults — never claim firsthand experience unless explicitly confirmed. */
export const DEFAULT_GUIDE_TRUST: GuideTrustMeta = {
  author: "Duncan Ross",
  authorLocationText: "Townsville local since 2023",
  visitStatus: "research-based",
  lastChecked: "August 2026",
  officialSourcesChecked: false,
};

/**
 * Per-route overrides. Keys are route pathnames (no trailing slash).
 * Anything not listed here falls back to DEFAULT_GUIDE_TRUST.
 */
export const GUIDE_TRUST_BY_PATH: Record<string, Partial<GuideTrustMeta>> = {
  "/guides/rainy-day-activities": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand experience of Townsville's wet-season weather with current information from the Bureau of Meteorology, Townsville City Council, Queensland Government road and park services, and local attraction operators.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Bureau of Meteorology — Townsville forecast",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
      {
        name: "Bureau of Meteorology — Queensland warnings",
        url: "http://www.bom.gov.au/qld/warnings/",
      },
      {
        name: "Townsville Disaster Dashboard",
        url: "https://disaster.townsville.qld.gov.au/",
      },
      {
        name: "Queensland Traffic — road conditions",
        url: "https://qldtraffic.qld.gov.au/",
      },
      {
        name: "Queensland Parks and Wildlife Service — park alerts",
        url: "https://parks.desi.qld.gov.au/park-alerts",
      },
      {
        name: "Queensland Museum Tropics",
        url: "https://www.museum.qld.gov.au/museum-of-tropical-queensland",
      },
      {
        name: "Townsville CityLibraries",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/libraries",
      },
      {
        name: "Perc Tucker Regional Gallery — Townsville City Council",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/theatres-and-galleries/perc-tucker-regional-gallery",
      },
      {
        name: "Great Barrier Reef Marine Park Authority — Reef HQ redevelopment",
        url: "https://www.gbrmpa.gov.au/great-barrier-reef-aquarium",
      },
    ],
  },
  "/guides/beat-the-heat": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand experience of Townsville's tropical heat with current advice from Queensland Health, the Bureau of Meteorology, Townsville City Council and official emergency-information services.",
    lastChecked: "6 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Queensland Health — heat and health",
        url: "https://www.health.qld.gov.au/newsroom/features/how-to-beat-the-heat",
      },
      {
        name: "Queensland Government — heatwave preparation",
        url: "https://www.qld.gov.au/emergency/dealing-disasters/heatwave",
      },
      {
        name: "Bureau of Meteorology — Townsville forecast",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
      {
        name: "Bureau of Meteorology — heatwave service",
        url: "http://www.bom.gov.au/australia/heatwave/",
      },
      {
        name: "Townsville Disaster Dashboard",
        url: "https://disaster.townsville.qld.gov.au/",
      },
      {
        name: "Townsville City Council — pools and lagoons",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/pools",
      },
      {
        name: "Queensland Parks and Wildlife Service — park alerts",
        url: "https://parks.desi.qld.gov.au/park-alerts",
      },
      {
        name: "Queensland Traffic — road conditions",
        url: "https://qldtraffic.qld.gov.au/",
      },
      { name: "13 HEALTH (13 43 25 84)", url: "https://www.health.qld.gov.au/13health" },
    ],
  },

  "/guides/free-things": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's public spaces with current information from Townsville City Council, Queensland Government sources, attraction operators and official event organisers.",
    lastChecked: "6 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — The Strand",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-and-playgrounds/the-strand",
      },
      {
        name: "Townsville City Council — Riverway",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/riverway",
      },
      {
        name: "Townsville City Council — parks and playgrounds",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-and-playgrounds",
      },
      {
        name: "Townsville City Council — libraries",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/libraries",
      },
      {
        name: "Townsville City Council — parking",
        url: "https://www.townsville.qld.gov.au/roads-and-transport/parking",
      },
      {
        name: "Queensland Health — marine stingers",
        url: "https://www.health.qld.gov.au/news-events/news/marine-stingers-jellyfish-irukandji-box-safety-swimming-beaches",
      },
      { name: "Surf Life Saving Queensland — beach safety", url: "https://lifesaving.com.au/" },
      { name: "Bureau of Meteorology — Queensland warnings", url: "http://www.bom.gov.au/qld/warnings/" },
      {
        name: "Queensland Parks and Wildlife Service — park alerts",
        url: "https://parks.desi.qld.gov.au/park-alerts",
      },
    ],
  },
  "/townsville-with-kids": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines our family experience of living in Townsville with current information from Townsville City Council, attraction operators, Queensland Government sources and official transport and safety information.",
    lastChecked: "6 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — The Strand",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-and-playgrounds/the-strand",
      },
      {
        name: "Townsville City Council — parks and playgrounds",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-and-playgrounds",
      },
      {
        name: "Townsville City Council — Riverway",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/riverway",
      },
      { name: "Billabong Sanctuary", url: "https://billabongsanctuary.com.au/" },
      { name: "Museum of Tropical Queensland", url: "https://www.museum.qld.gov.au/mtq" },
      { name: "SeaLink Queensland — Magnetic Island ferry", url: "https://www.sealinkqld.com.au/" },
      { name: "Surf Life Saving Queensland — beach safety", url: "https://lifesaving.com.au/" },
      {
        name: "Queensland Health — marine stingers",
        url: "https://www.health.qld.gov.au/news-events/news/marine-stingers-jellyfish-irukandji-box-safety-swimming-beaches",
      },
      { name: "Bureau of Meteorology — Townsville warnings", url: "http://www.bom.gov.au/qld/" },
    ],
  },

  "/guides/paluma-day-trip": {
    visitStatus: "research-based",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Transport and Main Roads \u2014 Mount Spec Road reconstruction",
        url: "https://www.tmr.qld.gov.au/projects/mount-spec-road-reconstruction-works",
      },
      { name: "Queensland Traffic \u2014 current road conditions", url: "https://qldtraffic.qld.gov.au/" },
      {
        name: "Queensland Reconstruction Authority \u2014 Mount Spec Road permit restrictions update",
        url: "https://www.qra.qld.gov.au/news",
      },
      {
        name: "Queensland Parks \u2014 Paluma Range National Park alerts",
        url: "https://parks.qld.gov.au/parks/paluma-range/about",
      },
      {
        name: "Queensland Parks \u2014 Paluma Range National Park overview",
        url: "https://parks.desi.qld.gov.au/parks/paluma-range",
      },
      {
        name: "Queensland Parks \u2014 Paluma Range facilities (Big Crystal Creek, McClellands Lookout, Birthday Creek Falls)",
        url: "https://parks.qld.gov.au/parks/paluma-range/things-to-do",
      },
      {
        name: "Queensland Parks \u2014 water and swimming safety",
        url: "https://parks.qld.gov.au/before-you-visit/visit-with-care/water-safety",
      },
      {
        name: "Queensland Parks \u2014 domestic animals in national parks",
        url: "https://parks.desi.qld.gov.au/safety",
      },
      {
        name: "Bureau of Meteorology \u2014 Paluma forecast",
        url: "http://www.bom.gov.au/places/qld/paluma/",
      },
    ],
  },
  "/guides/walking-castle-hill": {
    visitStatus: "partially-firsthand",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Castle Hill lookout and walking tracks",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/popular-parks-and-playgrounds/parks/castle-hill-lookout-and-walking-tracks",
      },
      {
        name: "Townsville City Council — walking and cycling trails",
        url: "https://www.townsville.qld.gov.au/community-support/health-and-exercise/walking-and-cycling-trails",
      },
      {
        name: "Townsville City Council — news, closures and road information",
        url: "https://www.townsville.qld.gov.au/about-council/news-and-publications",
      },
    ],
  },
  "/townsville-without-a-car": {
    visitStatus: "partially-firsthand",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      { name: "Translink journey planner", url: "https://translink.com.au/" },
      { name: "Townsville Airport", url: "https://www.townsvilleairport.com.au/" },
      {
        name: "SeaLink Magnetic Island ferry information",
        url: "https://www.sealinkqld.com.au/",
      },
      { name: "Townsville City Council", url: "https://www.townsville.qld.gov.au/" },
    ],
  },
  "/townsville-in-one-day": {
    visitStatus: "partially-firsthand",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Museum of Tropical Queensland",
        url: "https://www.mtq.qm.qld.gov.au/",
      },
      {
        name: "Bureau of Meteorology — Townsville forecast",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
    ],
  },
  "/first-time-in-townsville": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local experience of living in Townsville with current information from Townsville City Council, Queensland Government sources, transport operators and local attractions.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Bureau of Meteorology — Townsville forecast",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
      {
        name: "Townsville Airport",
        url: "https://www.townsvilleairport.com.au/",
      },
    ],
  },
  "/castle-hill": {
    visitStatus: "personally-visited",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Castle Hill",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/popular-parks-and-playgrounds/parks/castle-hill-lookout-and-walking-tracks",
      },
    ],
  },
  "/little-crystal-creek-townsville": {
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Queensland Parks — Paluma Range National Park park alerts",
        url: "https://parks.qld.gov.au/parks/paluma-range/about",
      },
    ],
  },
  "/guides/forts-walk-magnetic-island": {
    visitStatus: "research-based",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Queensland Parks \u2014 Forts Walk, Magnetic Island National Park",
        url: "https://parks.qld.gov.au/parks/magnetic-island/journeys/forts-walk",
      },
      {
        name: "Queensland Parks \u2014 Magnetic Island National Park (Forts Junction access)",
        url: "https://parks.desi.qld.gov.au/parks/magnetic-island",
      },
      {
        name: "Queensland Parks \u2014 Magnetic Island park alerts",
        url: "https://parks.qld.gov.au/parks/magnetic-island/about",
      },
      {
        name: "Queensland Parks \u2014 visiting safely, Magnetic Island",
        url: "https://parks.qld.gov.au/parks/magnetic-island/visiting-safely",
      },
      {
        name: "Queensland Parks \u2014 nature, culture and history",
        url: "https://parks.desi.qld.gov.au/parks/magnetic-island/about/culture",
      },
      {
        name: "Translink \u2014 Route 250 and journey planner",
        url: "https://translink.com.au/",
      },
      {
        name: "Bureau of Meteorology \u2014 Townsville forecast",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
    ],
  },
  "/guides/magnetic-island-ferry": {
    visitStatus: "research-based",
    lastChecked: "30 November 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "SeaLink Queensland — Magnetic Island passenger ferry",
        url: "https://www.sealink.com.au/magnetic-island/ferry-information",
      },
      {
        name: "SeaLink Queensland — Magnetic Island ferry timetables",
        url: "https://www.sealink.com.au/magnetic-island/ferry-information/timetable",
      },
      {
        name: "SeaLink Queensland — fares and terminal parking",
        url: "https://www.sealink.com.au/magnetic-island/ferry-information/magnetic-island-ferry-fares/",
      },
      {
        name: "Magnetic Island Ferries — vehicle ferry",
        url: "https://www.magneticislandferries.com.au/",
      },
      {
        name: "Magnetic Island Ferries — timetable",
        url: "https://www.magneticislandferries.com.au/timetable/",
      },
      {
        name: "Magnetic Island Ferries — fares and bookings",
        url: "https://www.magneticislandferries.com.au/prices-fares/",
      },
      {
        name: "Translink — Route 250 and journey planner",
        url: "https://translink.com.au/",
      },
      {
        name: "Bureau of Meteorology — Queensland weather warnings",
        url: "http://www.bom.gov.au/qld/",
      },
    ],
  },
  "/guides/magnetic-island-day-trip": {
    visitStatus: "research-based",
    lastChecked: "30 November 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "SeaLink Queensland — Magnetic Island passenger ferry",
        url: "https://www.sealink.com.au/magnetic-island/ferry-information",
      },
      {
        name: "Magnetic Island Ferries — vehicle ferry",
        url: "https://www.magneticislandferries.com.au/",
      },
      {
        name: "Translink — bus services and timetables",
        url: "https://translink.com.au/",
      },
      {
        name: "Queensland Parks — Magnetic Island National Park",
        url: "https://parks.desi.qld.gov.au/parks/magnetic-island",
      },
      {
        name: "Beachsafe — beach and swimming safety information",
        url: "https://beachsafe.org.au/",
      },
      {
        name: "Bureau of Meteorology — Queensland weather warnings",
        url: "http://www.bom.gov.au/qld/",
      },
    ],
  },
  "/useful-contacts": {
    visitStatus: "research-based",
    visitNote:
      "This page uses current contact information from Townsville City Council, Queensland Health, Queensland Police, transport authorities and official emergency services.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      { name: "Townsville City Council", url: "https://www.townsville.qld.gov.au/" },
      { name: "Townsville Disaster Dashboard", url: "https://disaster.townsville.qld.gov.au/" },
      { name: "Queensland Health", url: "https://www.health.qld.gov.au/" },
      { name: "Queensland Police Service", url: "https://www.police.qld.gov.au/" },
      { name: "Queensland Traffic", url: "https://qldtraffic.qld.gov.au/" },
      { name: "Bureau of Meteorology — Queensland warnings", url: "http://www.bom.gov.au/qld/warnings/" },
    ],
  },
  "/reef-hq-townsville": {
    visitStatus: "research-based",
    visitNote:
      "This status page is based on current information from the Great Barrier Reef Aquarium and Great Barrier Reef Marine Park Authority, with visitor alternatives drawn from current Townsville attraction information.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Great Barrier Reef Aquarium — official site",
        url: "https://greatbarrierreefaquarium.au/",
      },
      {
        name: "Great Barrier Reef Marine Park Authority — Reef HQ redevelopment",
        url: "https://www.gbrmpa.gov.au/great-barrier-reef-aquarium",
      },
    ],
  },
  "/guides/stinger-safety": {
    visitStatus: "research-based",
    visitNote:
      "This safety guide is based on current advice from Queensland Government health and emergency sources, Townsville City Council, Surf Life Saving guidance and official marine-stinger information.",
    lastChecked: "20 October 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Beaches, lifeguards and marine stinger enclosures",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/beaches-and-coastal-management",
      },
      {
        name: "Queensland Government — Marine stingers",
        url: "https://www.qld.gov.au/emergency/safety/recreation/dangerous-marine",
      },
      {
        name: "Queensland Poisons Information Centre — 13 11 26",
        url: "https://www.poisonsinfo.health.qld.gov.au/about-us",
      },
      {
        name: "Surf Life Saving Australia — Beachsafe",
        url: "https://beachsafe.org.au/",
      },
      {
        name: "Surf Life Saving — marine stingers first aid",
        url: "https://lifesaving.com.au/safety-info/marine-stingers",
      },
      {
        name: "Townsville Disaster Dashboard",
        url: "https://disaster.townsville.qld.gov.au/",
      },
    ],
  },
  "/dog-friendly": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local dog-walking knowledge with current information from Townsville City Council and official Queensland animal and wildlife safety sources.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Dog off-leash areas",
        url: "https://www.townsville.qld.gov.au/community-support/pets-and-animals/off-leash-areas",
      },
      {
        name: "Townsville City Council — Responsible pet ownership and dog rules",
        url: "https://www.townsville.qld.gov.au/community-support/pets-and-animals/be-a-responsible-pet-owner",
      },
      {
        name: "Queensland Government — Be Crocwise",
        url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/crocodiles/becrocwise",
      },
      {
        name: "Bureau of Meteorology — Queensland tide predictions",
        url: "http://www.bom.gov.au/australia/tides/",
      },
      {
        name: "Townsville Disaster Dashboard",
        url: "https://disaster.townsville.qld.gov.au/",
      },
    ],
  },
  "/the-strand": {
    visitStatus: "personally-visited",
    lastChecked: "5 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Dog off-leash areas",
        url: "https://www.townsville.qld.gov.au/community-support/pets-and-animals/off-leash-areas",
      },
      {
        name: "Townsville City Council — The Strand facilities, pools and closures",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Beachsafe (Surf Life Saving Australia) — patrol and beach conditions",
        url: "https://beachsafe.org.au/",
      },
    ],
  },
  "/beaches": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's coastline with current information from Townsville City Council, Surf Life Saving Queensland and official Queensland safety sources.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — beaches and pools",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/beaches-and-coastal-management",
      },
      {
        name: "Surf Life Saving Queensland",
        url: "https://lifesaving.com.au/",
      },
      {
        name: "Beachsafe (Surf Life Saving Australia)",
        url: "https://beachsafe.org.au/",
      },
      {
        name: "Queensland Government — Be Crocwise",
        url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/crocodiles/becrocwise",
      },
      {
        name: "Bureau of Meteorology — Townsville",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
    ],
  },
  "/jezzine-barracks": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Jezzine Barracks and North Ward with current information from Townsville City Council and official heritage and visitor sources.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Jezzine Barracks",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/jezzine-barracks",
      },
      {
        name: "Army Museum North Queensland",
        url: "https://army.gov.au/community/engage-and-learn/army-museums/army-museum-north-queensland",
      },
      {
        name: "Bureau of Meteorology — Townsville",
        url: "http://www.bom.gov.au/qld/forecasts/townsville.shtml",
      },
    ],
  },
  "/riverway": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand familiarity with the Riverway precinct and the Ross River parklands with current information from Townsville City Council, CityLibraries Townsville and Pinnacles Gallery. Lagoon opening hours and facility availability change, so always check Council before travelling.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — Riverway",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/parks-beaches-and-community-venues/riverway",
      },
      {
        name: "Townsville City Council — Riverway Lagoons",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/sport-and-leisure/townsville-pools/riverway-lagoons",
      },
      {
        name: "CityLibraries Townsville",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/libraries",
      },
      {
        name: "Pinnacles Gallery — Townsville City Council",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/theatres-and-galleries/pinnacles-gallery",
      },
      {
        name: "Translink — journey planner",
        url: "https://translink.com.au/",
      },
    ],
  },
  "/food": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's main dining areas with current venue and visitor information. Restaurant hours, menus and operators can change, so check directly before travelling.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — markets and events",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Townsville Enterprise — visitor information",
        url: "https://www.townsvillenorthqueensland.com.au/",
      },
      {
        name: "Cotters Market (Townsville City)",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/markets",
      },
    ],
  },
  "/cowboys-stadium-guide": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines local visitor-planning knowledge with current information from Queensland Country Bank Stadium, Stadiums Queensland and official Cowboys sources. Event arrangements can change, so confirm details on the official event page before travelling.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Queensland Country Bank Stadium — official site",
        url: "https://www.queenslandcountrybankstadium.com.au/",
      },
      {
        name: "Stadiums Queensland — Queensland Country Bank Stadium",
        url: "https://stadiums.qld.gov.au/venues/queensland-country-bank-stadium",
      },
      {
        name: "North Queensland Cowboys — draw",
        url: "https://www.cowboys.com.au/draw/",
      },
    ],
  },
  "/events": {

    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines local visitor-planning knowledge with current information from official Townsville event, venue and organiser sources. Event dates and programmes change regularly, so confirm details with the official organiser before travelling.",
    lastChecked: formatUpdatedOn(),
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "What's On Townsville — official events calendar",
        url: "https://whatson.townsville.qld.gov.au/",
      },
      {
        name: "Queensland Country Bank Stadium",
        url: "https://www.queenslandcountrybankstadium.com.au/",
      },
      {
        name: "North Queensland Cowboys — draw",
        url: "https://www.cowboys.com.au/draw/",
      },
      {
        name: "Townsville City Council — markets",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/markets",
      },
    ],
  },
  "/great-barrier-reef-townsville": {
    visitStatus: "research-based",
    visitNote:
      "This guide is based on research and the operators' and agencies' own websites. It does not claim firsthand experience of the trips described. Tour prices, sites and departure times change, so confirm with the operator before booking.",
    lastChecked: "20 October 2026",
    officialSourcesChecked: true,
    officialSources: [
      { name: "Museum of Underwater Art", url: "https://www.moua.com.au/" },
      { name: "Adrenalin Snorkel and Dive", url: "https://www.adrenalindive.com.au/" },
      { name: "Yongala Dive", url: "https://www.yongaladive.com.au/" },
      {
        name: "Great Barrier Reef Marine Park Authority — environmental management charge",
        url: "https://www.gbrmpa.gov.au/access/environmental-management-charge",
      },
      {
        name: "Great Barrier Reef Marine Park Authority — responsible reef practices",
        url: "https://www.gbrmpa.gov.au/access/responsible-reef-practices",
      },
    ],
  },
  "/history": {
    visitStatus: "research-based",
    visitNote:
      "This is a short summary based on Queensland Heritage Register entries, Townsville City Council heritage material and the State Library of Queensland. Early dates differ slightly between sources. Images on this page are AI-generated illustrations, not photographs.",
    lastChecked: "20 October 2026",
    officialSourcesChecked: true,
    officialSources: [
      { name: "Queensland Heritage Register: Castle Hill", url: "https://apps.des.qld.gov.au/heritage-register/detail/?id=601218" },
      { name: "Queensland Heritage Register: Rosebank", url: "https://apps.des.qld.gov.au/heritage-register/detail/?id=600877" },
      { name: "Townsville City Council: history and heritage", url: "https://www.townsville.qld.gov.au/about-townsville/history-and-heritage" },
      { name: "State Library of Queensland: bombing of Townsville", url: "https://www.slq.qld.gov.au/blog/70th-anniversary-bombing-townsville-during-world-war-ii" },
    ],
  },
  "/townsville-airport": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines local visitor-planning knowledge with current information from Townsville Airport, airlines and official transport sources. Flight schedules, parking and airport services can change, so confirm details before travelling.",
    lastChecked: "20 October 2026",
    officialSourcesChecked: true,
    officialSources: [
      { name: "Townsville Airport", url: "https://www.townsvilleairport.com.au/" },
      {
        name: "Townsville Airport — transport options",
        url: "https://www.townsvilleairport.com.au/transport/transport-overview/transport-options",
      },
      { name: "Translink — Townsville public transport", url: "https://translink.com.au/" },
      { name: "Qantas", url: "https://www.qantas.com/" },
      { name: "Virgin Australia", url: "https://www.virginaustralia.com/" },
      { name: "Jetstar", url: "https://www.jetstar.com/" },
      { name: "Rex Airlines", url: "https://www.rex.com.au/" },
    ],
  },
  "/accessible-townsville": {
    visitStatus: "research-based",
    visitNote:
      "This guide combines local visitor-planning knowledge with current accessibility information from official Council, transport, venue and attraction sources. Accessibility varies by facility and may change, so confirm any feature that is essential to your visit directly with the venue or operator.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council — facilities and recreation",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation",
      },
      {
        name: "Translink — accessibility and travel information",
        url: "https://translink.com.au/travel-with-us/accessibility",
      },
      {
        name: "Townsville Airport — passenger information",
        url: "https://www.townsvilleairport.com.au/",
      },
      {
        name: "SeaLink Queensland — Magnetic Island ferry",
        url: "https://www.sealinkqld.com.au/",
      },
      {
        name: "Townsville Enterprise — official visitor information",
        url: "https://www.townsvillenorthqueensland.com.au/",
      },
    ],
  },
  "/suburbs": {

    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's main areas with current visitor, transport and local-area information. Suburb boundaries and services are less important for visitors than understanding how each area fits into a trip.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: false,
  },
  "/shopping": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's main shopping areas with current official centre and visitor information. Store tenants and trading hours change, so check directly before making a dedicated trip.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville Shopping Centre (formerly Stockland) — centre information",
        url: "https://www.townsvilleshoppingcentre.com.au/",
      },
      {
        name: "Castletown Shopping World",
        url: "https://www.castletown.com.au/",
      },
      {
        name: "Willows Shopping Centre",
        url: "https://www.willowsshoppingcentre.com.au/",
      },
      {
        name: "Townsville City Council — markets",
        url: "https://www.townsville.qld.gov.au/facilities-and-recreation/markets",
      },
    ],
  },
  "/nature": {

    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's outdoor areas with current information from Queensland Parks, Townsville City Council and official attraction and safety sources.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Queensland Parks and Wildlife Service — park alerts",
        url: "https://parks.desi.qld.gov.au/park-alerts",
      },
      {
        name: "Townsville City Council — parks and recreation",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Queensland Government — Crocwise safety",
        url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/crocodiles/becrocwise",
      },
      {
        name: "Surf Life Saving Queensland — beach safety",
        url: "https://lifesaving.com.au/",
      },
      {
        name: "Bureau of Meteorology — Townsville forecasts and warnings",
        url: "http://www.bom.gov.au/qld/",
      },
    ],
  },
  "/things-to-do": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville with current information from official attraction, Council, transport and visitor sources.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville City Council",
        url: "https://www.townsville.qld.gov.au/",
      },
      {
        name: "Townsville Enterprise — visitor information",
        url: "https://www.townsvillenorthqueensland.com.au/",
      },
      {
        name: "SeaLink Queensland — Magnetic Island ferry",
        url: "https://www.sealinkqld.com.au/",
      },
      {
        name: "Queensland Parks and Wildlife Service — park alerts",
        url: "https://parks.desi.qld.gov.au/park-alerts",
      },
      {
        name: "Translink — Townsville public transport",
        url: "https://translink.com.au/",
      },
    ],
  },
  "/accommodation": {
    visitStatus: "partially-firsthand",
    visitNote:
      "This guide combines firsthand local knowledge of Townsville's main accommodation areas with current visitor and property information. Hotel names, operators, prices and facilities can change, so check directly before booking.",
    lastChecked: "7 August 2026",
    officialSourcesChecked: true,
    officialSources: [
      {
        name: "Townsville Enterprise — official visitor information",
        url: "https://www.townsvillenorthqueensland.com.au/",
      },
      {
        name: "SeaLink Queensland — Magnetic Island ferry",
        url: "https://www.sealinkqld.com.au/",
      },
      {
        name: "Translink — Townsville public transport",
        url: "https://translink.com.au/",
      },
    ],
  },
};

/** Routes that are guide articles and should show the trust panel. */
export const GUIDE_PATHS: string[] = [
  "/guides/paluma-day-trip",
  "/first-time-in-townsville",
  "/townsville-in-one-day",
  "/townsville-without-a-car",
  "/guides/beat-the-heat",
  "/guides/magnetic-island-day-trip",
  "/guides/magnetic-island-ferry",
  "/guides/forts-walk-magnetic-island",
  "/guides/free-things",
  "/guides/rainy-day-activities",
  "/guides/stinger-safety",
  "/guides/sunset-walks",
  "/jezzine-barracks",
  "/guides/walking-castle-hill",
  "/cowboys-stadium-guide",
  "/north-shore-townsville",
  "/beaches/saunders-beach",
  "/pallarenda-beach",
  "/rowes-bay",
  "/townsville-with-kids",
  "/the-strand",
  "/riverway",
  "/billabong-sanctuary",
  "/castle-hill",
  "/little-crystal-creek-townsville",
  "/great-barrier-reef-townsville",
  "/reef-hq-townsville",
  "/useful-contacts",
  "/townsville-airport",
  "/dog-friendly",
  "/shopping",
  "/events",
  "/nature",
  "/moving-to-townsville",
  "/suburbs",
  "/accessible-townsville",
  "/beaches",
  "/things-to-do",
  "/food",
  "/accommodation",
  "/history",
];

const normalise = (path: string) => (path !== "/" ? path.replace(/\/+$/, "") : path);

export const isGuidePath = (path: string) => GUIDE_PATHS.includes(normalise(path));

export const getGuideTrust = (path: string): GuideTrustMeta => ({
  ...DEFAULT_GUIDE_TRUST,
  ...(GUIDE_TRUST_BY_PATH[normalise(path)] ?? {}),
});
