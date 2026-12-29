import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const pendingMarket = {
  driver: null,
  good: null,
  concours: null,
  marketNote: null,
  sources: [],
  sourceLinks: [],
  caveats: [],
  comps: [],
  valuationStatus: "pending",
  asOf: null,
};

const VALUATION_SLUGS = {
  "1990-mercedes-benz-190e-2-5-16-evolution-ii": "1990-mercedes-benz-190e-evo-ii",
  "1994-bmw-850csi": "1994-bmw-850csi",
  "1994-mercedes-benz-e500": "1994-mercedes-benz-e500",
  "1992-lancia-delta-hf-integrale-evoluzione": "1992-lancia-delta-hf-integrale-evo",
  "1993-porsche-911-turbo-3-6": "1993-porsche-911-turbo-36",
  "1999-nissan-skyline-gtr-v-spec": "1999-nissan-skyline-gtr-v-spec",
  "1997-acura-nsx": "1997-acura-honda-nsx",
  "1994-toyota-supra-turbo": "1994-toyota-supra-turbo",
  "1995-mazda-rx-7": "1995-mazda-rx-7",
  "1987-buick-gnx": "1987-buick-gnx",
  "1996-dodge-viper-gts": "1996-dodge-viper-gts",
  "1991-gmc-syclone": "1991-gmc-syclone",
};

function tier(source) {
  return {
    min: source.min,
    max: source.max,
    label: source.label,
    basis: source.basis,
  };
}

function masterPack(folder, specId) {
  const n = specId.replace("-", "");
  return {
    sizes: {
      desktop: `/wallpapers/${folder}/${n}_desktop_2560x1440.png`,
      mobile: `/wallpapers/${folder}/${n}_mobile_1080x1920.png`,
      socialSquareOr4x5: `/wallpapers/${folder}/${n}_card_1080x1350.jpg`,
      ogThumb: `/wallpapers/${folder}/${n}_og_1200x630.jpg`,
    },
    downloads: {
      desktop: `${n}_desktop_2560x1440.png`,
      mobile: `${n}_mobile_1080x1920.png`,
      socialSquareOr4x5: `${n}_card_1080x1350.jpg`,
      ogThumb: `${n}_og_1200x630.jpg`,
    },
  };
}

function masterSpec(folder, id, label, name, finish, wheels, details) {
  return { id, label, name, finish, wheels, details, ...masterPack(folder, id) };
}

const cars = [
  {
    slug: "1990-mercedes-benz-190e-evo-ii",
    year: 1990,
    make: "Mercedes-Benz",
    model: "190E 2.5-16 Evolution II",
    shortName: "190E Evo II",
    chassis: "W201",
    continent: "Europe",
    status: "featured",
    statusLabel: "Featured Drop",
    engine: "2.5L inline-4 16-valve (M102)",
    factoryHp: 235,
    factoryHpUnit: "PS",
    factoryHpDisplay: "235 PS",
    productionVolume: 502,
    productionNote: "Homologation run, 1990",
    drivetrain: "Rear-wheel drive",
    transmission: "5-speed manual",
    summary:
      "The last and most extreme W201 homologation sedan: flared arches, a tall rear wing, and a 2.5-litre 16-valve built for the DTM.",
    heroImage: "/wallpapers/1990-mercedes-190e-evo2/spec02_desktop_2560x1440.png",
    cardImage: "/wallpapers/1990-mercedes-190e-evo2/spec02_card_1080x1350.jpg",
    specs: [
      masterSpec(
        "1990-mercedes-190e-evo2",
        "spec-01",
        "SPEC 01",
        "Obsidian Mono",
        "Gloss obsidian black, monochrome brightwork deleted",
        "Forged gunmetal monoblocks",
        "Blacked-out Evolution II aero, smoked lamps, wet-studio stance.",
      ),
      masterSpec(
        "1990-mercedes-190e-evo2",
        "spec-02",
        "SPEC 02",
        "Midnight Emerald Mesh",
        "Deep midnight emerald over the factory Evo II body",
        "Champagne-gold mesh with polished lips",
        "The page signature: dark green paint, gold mesh, red caliper flash.",
      ),
      masterSpec(
        "1990-mercedes-190e-evo2",
        "spec-03",
        "SPEC 03",
        "Satin Anthracite DTM",
        "Satin anthracite with a motorsport stance",
        "Dark DTM-style forged wheels",
        "Track-leaning aero emphasis, satin finish, restrained bright metal.",
      ),
    ],
    market: pendingMarket,
    article: {
      dek: "A 502-car homologation sedan that still reads as a touring car with number plates.",
      history: [
        "Mercedes-Benz built the 190E 2.5-16 Evolution II to keep the W201 competitive in the Deutsche Tourenwagen Meisterschaft. The road car exists because the rulebook demanded a production counterpart: 502 examples, completed in 1990, each carrying the wider arches, adjustable front splitter, and the tall rear wing that made the Evo II unmistakable beside an ordinary 190E.",
        "Under the bonnet sits the 2.5-litre 16-valve four, developed with Cosworth’s cylinder-head work and tuned here to 235 PS. The car is rear-drive, five-speed, and deliberately narrow in character: short wheelbase, high-revving engine, and a chassis that rewards precision more than theatre. Collectors treat it as the closing chapter of the 190E Cosworth line and as one of the last compact Mercedes built around a racing homologation brief.",
        "Pre2K Rebuilt treats the Evo II as a silhouette first. The arches, the wing, and the upright greenhouse stay. The reinterpretation lives in finish, wheel design, and a darker studio light — the same language as the live Pre2K Rebuilt page.",
      ],
      factorySpecs: [
        { label: "Chassis", value: "W201" },
        { label: "Engine", value: "2,463 cc inline-4, 16-valve" },
        { label: "Power", value: "235 PS (173 kW) at 7,200 rpm" },
        { label: "Torque", value: "245 Nm at 5,000 rpm" },
        { label: "Gearbox", value: "5-speed manual" },
        { label: "Drive", value: "Rear-wheel drive" },
        { label: "0–100 km/h", value: "approx. 7.1 s (factory figure)" },
        { label: "Top speed", value: "approx. 250 km/h" },
        { label: "Production", value: "502 units, 1990" },
      ],
      visualBreakdownIntro:
        "Three studio specs keep the Evolution II body intact and change the finish, wheel, and stance language.",
      buyersGuide: [
        "Confirm the car is a genuine Evolution II, not a later 2.5-16 with replica arches and wing. Chassis documentation, the homologation plaque, and matching body stampings matter more than a fresh respray.",
        "The 16-valve engine rewards documented cam-chain, head, and cooling work. Ask for compression or leak-down figures and evidence that the car has not been run hot.",
        "Original aero is expensive to replace. Check the splitter, wing mounts, and arch lips for crash repair, and look under the car for jacking damage on the sills.",
      ],
      inspection: [
        "Rust in the rear arches, jacking points, and front subframe mounts",
        "Wing and splitter authenticity versus replica body kits",
        "Manual gearbox synchros and differential noise",
        "Electrical faults in the period climate and instrument cluster",
        "Service history for the timing chain and cylinder head",
      ],
    },
  },
  {
    slug: "1994-bmw-850csi",
    year: 1994,
    make: "BMW",
    model: "850CSi",
    shortName: "850CSi",
    chassis: "E31",
    continent: "Europe",
    status: "featured",
    statusLabel: "Featured Drop",
    engine: "5.6L V12 (S70B56)",
    factoryHp: 380,
    factoryHpUnit: "PS",
    factoryHpDisplay: "380 PS",
    productionVolume: 1510,
    productionNote: "850CSi total, 1992–1996",
    drivetrain: "Rear-wheel drive",
    transmission: "6-speed manual",
    summary:
      "BMW’s long-nose V12 coupe in its sharpest factory form: S70 engine, six-speed manual, and a quieter, more serious brief than the standard 850i.",
    heroImage: "/wallpapers/1994-bmw-850csi-e31/spec02_desktop_2560x1440.png",
    cardImage: "/wallpapers/1994-bmw-850csi-e31/spec02_card_1080x1350.jpg",
    specs: [
      masterSpec(
        "1994-bmw-850csi-e31",
        "spec-01",
        "SPEC 01",
        "Cosmos Monoblock",
        "Cosmos black metallic, shadowline trim",
        "Forged monoblocks in dark metal",
        "Clean grand-tourer stance, smoked glass, no extra wing.",
      ),
      masterSpec(
        "1994-bmw-850csi-e31",
        "spec-02",
        "SPEC 02",
        "Oxford Green Mesh",
        "Deep oxford green over the E31 coupe body",
        "Gold mesh with polished lips",
        "The same dark-green and champagne language as the 190E page car.",
      ),
      masterSpec(
        "1994-bmw-850csi-e31",
        "spec-03",
        "SPEC 03",
        "Frozen Graphite GT",
        "Frozen graphite satin",
        "Bronze-graphite forged GT wheels",
        "A firmer front lip and a more planted grand-touring stance.",
      ),
    ],
    market: pendingMarket,
    article: {
      dek: "The E31 at full factory intent: a 5.6-litre V12, a six-speed manual, and 1,510 cars.",
      history: [
        "The 8 Series arrived as BMW’s technology flagship: pop-up lamps, a long bonnet, and a cabin built around high-speed travel. The 850CSi is the version enthusiasts still name first. BMW M fitted the S70B56, a 5.6-litre V12 rated at 380 PS, and paired it with a six-speed manual. Production ran from 1992 to 1996 and stopped at 1,510 cars.",
        "Where a standard 850i can feel like a heavy luxury coupe, the CSi was specified as the driver’s car in the range: firmer suspension, quicker steering, and an engine that prefers to be worked rather than left in a tall gear. It remains a grand tourer, not a homologation special, and that is the point. The silhouette is formal. The mechanical specification is not.",
        "For 1994 the CSi sits in the middle of the run, which is the year this drop uses. Pre2K Rebuilt keeps the E31’s long deck and slim glasshouse, then rebuilds the finish around dark paint, mesh or monoblock wheels, and studio light that belongs to a night garage rather than a period brochure.",
      ],
      factorySpecs: [
        { label: "Chassis", value: "E31" },
        { label: "Engine", value: "5,576 cc V12, S70B56" },
        { label: "Power", value: "380 PS (280 kW) at 5,300 rpm" },
        { label: "Torque", value: "550 Nm at 4,000 rpm" },
        { label: "Gearbox", value: "6-speed manual" },
        { label: "Drive", value: "Rear-wheel drive" },
        { label: "0–100 km/h", value: "approx. 6.0 s (factory figure)" },
        { label: "Top speed", value: "250 km/h, electronically limited" },
        { label: "Production", value: "1,510 units, 1992–1996" },
      ],
      visualBreakdownIntro:
        "The E31 body stays stock in proportion. Each spec changes paint, wheel, and how hard the coupe sits on the studio floor.",
      buyersGuide: [
        "The S70 is a specialist engine. Budget for a marque expert, not a general workshop, and insist on records for cooling, VANOS-related work where applicable, and oil leaks.",
        "E31 electronics age poorly: check the seat modules, lighting, onboard computer, and the pop-up or later lamp mechanisms depending on market.",
        "A manual CSi is the car most collectors want. Confirm the gearbox is original to the car and that the clutch and dual-mass behaviour have been assessed recently.",
      ],
      inspection: [
        "Cooling system, radiator, and valley leaks on the V12",
        "Rear subframe and trailing-arm bush wear",
        "Corrosion at jacking points, battery tray, and boot floor",
        "Dashboard cracking and pixel loss in the instrument cluster",
        "Accident repair along the long front clip and rear quarters",
      ],
    },
  },
  {
    slug: "1999-nissan-skyline-gtr-v-spec",
    year: 1999,
    make: "Nissan",
    model: "Skyline GT-R V-Spec",
    shortName: "GT-R V-Spec",
    chassis: "BNR34",
    continent: "Asia",
    status: "featured",
    statusLabel: "Featured Drop",
    engine: "2.6L twin-turbo inline-6 (RB26DETT)",
    factoryHp: 280,
    factoryHpUnit: "PS",
    factoryHpDisplay: "280 PS",
    productionVolume: 11578,
    productionNote: "BNR34 GT-R total, 1999–2002; V-Spec is a factory trim within that run",
    drivetrain: "ATTESA E-TS all-wheel drive",
    transmission: "6-speed manual",
    summary:
      "The last Skyline GT-R of the twentieth century: RB26, ATTESA, and a V-Spec chassis set up for the circuit rather than the boulevard.",
    heroImage: "/wallpapers/1999-nissan-skyline-gtr-bnr34/spec02_desktop_2560x1440.png",
    cardImage: "/wallpapers/1999-nissan-skyline-gtr-bnr34/spec02_card_1080x1350.jpg",
    specs: [
      masterSpec(
        "1999-nissan-skyline-gtr-bnr34",
        "spec-01",
        "SPEC 01",
        "Midnight Purple Nismo",
        "Deep midnight purple with a dark studio stance",
        "Bronze TE37-style forged wheels with red calipers",
        "The page signature: purple paint, bronze spokes, and the R34 nose kept intact.",
      ),
      masterSpec(
        "1999-nissan-skyline-gtr-bnr34",
        "spec-02",
        "SPEC 02",
        "Jet Black TE37",
        "Jet black over the BNR34 coupe body",
        "Bronze TE37 wheels with red calipers",
        "A darker companion to Spec 01: black paint, the same bronze wheel language, wet-studio floor.",
      ),
      masterSpec(
        "1999-nissan-skyline-gtr-bnr34",
        "spec-03",
        "SPEC 03",
        "Stealth Graphite GT",
        "Stealth graphite satin",
        "Bronze multi-spoke GT wheels",
        "A quieter grand-touring finish, graphite paint, and a planted R34 stance.",
      ),
    ],
    market: pendingMarket,
    article: {
      dek: "The last Skyline GT-R of the twentieth century: RB26, ATTESA, and a V-Spec chassis in three studio finishes.",
      history: [
        "Nissan launched the R34 Skyline GT-R in 1999 as the successor to the R33. The BNR34 kept the RB26DETT twin-turbo inline-six, officially rated at 280 PS under the period gentleman’s agreement, and the ATTESA E-TS all-wheel-drive system. The V-Spec added a firmer chassis, revised aerodynamics, and, on later cars, the ATTESA E-TS Pro hardware that serious drivers still specify by name.",
        "Total BNR34 GT-R production across 1999–2002 is widely documented at 11,578 cars. The V-Spec is a factory trim inside that run, not a separate model line. This page uses 1999 because that is the first model year and the year that closes the pre-2000 brief.",
        "Pre2K Rebuilt keeps the BNR34 nose, the wide rear, and the V-Spec stance, then rebuilds the finish around midnight purple, jet black, and stealth graphite, with bronze wheels and studio light that belongs to a night garage rather than a period brochure.",
      ],
      factorySpecs: [
        { label: "Chassis", value: "BNR34" },
        { label: "Engine", value: "2,568 cc twin-turbo inline-6, RB26DETT" },
        { label: "Power", value: "280 PS (206 kW) at 6,800 rpm, official rating" },
        { label: "Torque", value: "392 Nm at 4,400 rpm" },
        { label: "Gearbox", value: "6-speed Getrag manual" },
        { label: "Drive", value: "ATTESA E-TS all-wheel drive" },
        { label: "Production", value: "11,578 BNR34 GT-R, 1999–2002" },
        { label: "Trim", value: "V-Spec, 1999 launch year" },
      ],
      visualBreakdownIntro:
        "Three studio specs keep the BNR34 body intact and change the finish, wheel, and stance language.",
      buyersGuide: [
        "Confirm BNR34 identity, V-Spec equipment, and a documented import path if the car is outside Japan. Grey-market history should be complete, not implied.",
        "The RB26 needs evidence of oil-pump, cooling, and boost-control care. Modified cars can be excellent; undocumented modifications are a different purchase.",
        "Rust is less the story than accident repair, underbody scrapes, and replaced aero. Check the rear diffuser, side skirts, and the condition of the ATTESA hardware.",
      ],
      inspection: [
        "RB26 oil leaks, smoke, and boost consistency",
        "ATTESA transfer and rear differential noise",
        "Chassis tags, VIN plates, and V-Spec equipment list",
        "Replacement body panels and aftermarket aero fitment",
        "Service records for timing belt, water pump, and clutch",
      ],
    },
  },
  upcoming({
    slug: "1994-mercedes-benz-e500",
    year: 1994,
    make: "Mercedes-Benz",
    model: "E500",
    shortName: "E500",
    chassis: "W124",
    continent: "Europe",
    engine: "5.0L V8 (M119)",
    factoryHp: 326,
    factoryHpUnit: "PS",
    factoryHpDisplay: "326 PS",
    productionVolume: 10479,
    productionNote: "500E / E500 total, 1990–1995",
    drivetrain: "Rear-wheel drive",
    transmission: "4-speed automatic",
    summary:
      "Porsche-assembled wide-body sleeper: a 5.0-litre V8 in a W124 that still looks like a taxi until the arches give it away.",
    dek: "Upcoming Europe drop. Factory brief is locked; concept wallpapers are not yet published.",
    history: [
      "The 500E, later badged E500, was engineered with Porsche and assembled at Zuffenhausen. Mercedes supplied the W124 structure; the wider front wings, deeper stance, and M119 V8 turned a sober sedan into a discreet autobahn car. From the 1994 model year the car wore the E500 name.",
      "Total 500E and E500 production is documented at 10,479 cars across 1990–1995. The 1994 E500 is the reference year for this roster: 326 PS, four-speed automatic in most markets, and the last full year before the run closed.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "W124" },
      { label: "Engine", value: "4,973 cc V8, M119" },
      { label: "Power", value: "326 PS" },
      { label: "Assembly", value: "Porsche, Zuffenhausen" },
      { label: "Production", value: "10,479 units, 500E / E500" },
    ],
    buyersGuide: [
      "Confirm Porsche assembly documentation and matching drivetrain numbers.",
      "Inspect the wiring harness, which is a known age item on the M119.",
      "Check the self-levelling rear suspension and the condition of the wide front wings.",
    ],
    inspection: [
      "M119 wiring harness degradation",
      "Rear self-levelling suspension leaks",
      "Rust at jacking points and rear arches",
      "Climate-control and instrument faults",
    ],
  }),
  upcoming({
    slug: "1992-lancia-delta-hf-integrale-evo",
    year: 1992,
    make: "Lancia",
    model: "Delta HF Integrale Evo",
    shortName: "Delta Integrale Evo",
    chassis: "831",
    continent: "Europe",
    engine: "2.0L turbo inline-4",
    factoryHp: 210,
    factoryHpUnit: "PS",
    factoryHpDisplay: "210 PS",
    productionVolume: 5000,
    productionNote: "Integrale Evoluzione, commonly cited run of about 5,000",
    drivetrain: "Permanent all-wheel drive",
    transmission: "5-speed manual",
    summary:
      "Box-flare rally homologation: a turbo four, permanent four-wheel drive, and the Evoluzione body that closed Lancia’s Group A story.",
    dek: "Upcoming Europe drop. The 1992 Evoluzione is on the roster; studio specs are still unpublished.",
    history: [
      "The Delta HF Integrale carried Lancia through the last years of Group A rallying. The 1992 Evoluzione widened the track, revised the arches, and kept the 2.0-litre turbo four at about 210 PS with permanent all-wheel drive.",
      "These cars are now judged as much on originality as on pace. Replica arches and later Evo II parts are common, so the buyer’s work is identification first.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "831" },
      { label: "Engine", value: "1,995 cc turbo inline-4" },
      { label: "Power", value: "210 PS, Evoluzione" },
      { label: "Drive", value: "Permanent all-wheel drive" },
      { label: "Gearbox", value: "5-speed manual" },
    ],
    buyersGuide: [
      "Separate a genuine Evoluzione from a later car or a replica wide-body.",
      "Inspect the transmission, viscous couplings, and turbo for heat damage.",
      "Italian bodywork of this era needs a lift inspection, not a walk-around.",
    ],
    inspection: [
      "Sill, floor, and rear-arch corrosion",
      "Turbo, intercooler, and boost plumbing",
      "All-wheel-drive coupling wear",
      "Interior plastics and switchgear",
    ],
  }),
  upcoming({
    slug: "1993-porsche-911-turbo-36",
    year: 1993,
    make: "Porsche",
    model: "911 Turbo 3.6",
    shortName: "911 Turbo 3.6",
    chassis: "964",
    continent: "Europe",
    engine: "3.6L turbo flat-6",
    factoryHp: 360,
    factoryHpUnit: "PS",
    factoryHpDisplay: "360 PS",
    productionVolume: 3660,
    productionNote: "964 Turbo 3.6, commonly cited 1993–1994 total",
    drivetrain: "Rear-wheel drive",
    transmission: "5-speed manual",
    summary:
      "The last air-cooled 911 Turbo of its generation: wide hips, a whale-tail, and 360 PS from the 3.6-litre turbo flat-six.",
    dek: "Upcoming Europe drop. Concept wallpapers will land on this record when the studio files are ready.",
    history: [
      "For 1993 Porsche moved the 964 Turbo to a 3.6-litre engine rated at 360 PS. The car kept rear-wheel drive and a five-speed manual, and it closed the air-cooled Turbo line before the 993.",
      "Collectors separate the 3.6 from the earlier 3.3. The later car is the one this roster names, and the inspection list is the usual 964 Turbo list: boost, heat, and accident repair under a wide body.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "964" },
      { label: "Engine", value: "3.6-litre turbo flat-6" },
      { label: "Power", value: "360 PS" },
      { label: "Drive", value: "Rear-wheel drive" },
      { label: "Gearbox", value: "5-speed manual" },
    ],
    buyersGuide: [
      "Confirm 3.6 Turbo specification rather than a Carrera with Turbo panels.",
      "Ask for boost, compression, and oil-leak history.",
      "Wide-body accident repair is expensive; inspect panel gaps and underseal.",
    ],
    inspection: [
      "Turbocharger and wastegate behaviour",
      "Oil leaks at the engine and heat exchangers",
      "Rear suspension and bush wear",
      "Evidence of track use or crash repair",
    ],
  }),
  upcoming({
    slug: "1997-acura-honda-nsx",
    year: 1997,
    make: "Acura / Honda",
    model: "NSX",
    shortName: "NSX",
    chassis: "NA1 / NA2",
    continent: "Asia",
    engine: "3.2L V6 (C32B, 1997 manual)",
    factoryHp: 290,
    factoryHpUnit: "hp",
    factoryHpDisplay: "290 hp",
    productionVolume: 18000,
    productionNote: "Approximate first-generation NSX total, 1990–2005",
    drivetrain: "Rear-wheel drive",
    transmission: "6-speed manual",
    summary:
      "Mid-engine aluminium coupe: the 1997 manual car brought the 3.2-litre V6 and a six-speed gearbox to the NSX.",
    dek: "Upcoming Asia drop. Factory figures are on the record; concept wallpapers are not yet published.",
    history: [
      "Honda built the NSX as a mid-engine aluminium sports car with everyday manners. For 1997 the manual car received the 3.2-litre C32B and a six-speed gearbox, rated at 290 hp in US Acura specification.",
      "First-generation production across 1990–2005 is commonly placed near 18,000 cars. This roster uses 1997 because that is the year the manual NSX gained the larger engine.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "NA1 / NA2" },
      { label: "Engine", value: "3.2-litre V6, C32B, 1997 manual" },
      { label: "Power", value: "290 hp, US manual specification" },
      { label: "Drive", value: "Rear-wheel drive, mid-engine" },
      { label: "Gearbox", value: "6-speed manual" },
    ],
    buyersGuide: [
      "Confirm 1997 manual specification and the 3.2-litre engine.",
      "Aluminium body repair needs a specialist; look for poor panel fit.",
      "Snap-ring and gearbox history should be documented on earlier cars; still ask on a 1997.",
    ],
    inspection: [
      "Body repair quality on aluminium panels",
      "Engine oil leaks and cooling",
      "Clutch and gearbox behaviour",
      "Targa roof seals and interior wear",
    ],
  }),
  upcoming({
    slug: "1994-toyota-supra-turbo",
    year: 1994,
    make: "Toyota",
    model: "Supra Turbo",
    shortName: "Supra Turbo",
    chassis: "A80",
    continent: "Asia",
    engine: "3.0L twin-turbo inline-6 (2JZ-GTE)",
    factoryHp: 320,
    factoryHpUnit: "hp",
    factoryHpDisplay: "320 hp",
    productionVolume: null,
    productionNote: "A80 generation; year-specific turbo volume not locked in this file",
    drivetrain: "Rear-wheel drive",
    transmission: "6-speed manual",
    summary:
      "The A80 twin-turbo: a 2JZ-GTE, a long bonnet, and the coupe that became the default 1990s Japanese grand tourer.",
    dek: "Upcoming Asia drop. US-market 1994 turbo figures are listed; wallpapers are still unpublished.",
    history: [
      "The fourth-generation Supra arrived for 1993. The turbo car used the 2JZ-GTE. In US specification the 1994 turbo was rated at 320 hp; Japanese cars of the period carried the official 280 PS rating.",
      "This record uses the 1994 US turbo figure because that is the car most North American readers mean by “1994 Supra Turbo,” while the chassis remains a Japanese design. Year-specific production is left open until a verified figure is entered.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "A80 / JZA80" },
      { label: "Engine", value: "2JZ-GTE twin-turbo inline-6" },
      { label: "Power", value: "320 hp, US 1994 turbo specification" },
      { label: "Drive", value: "Rear-wheel drive" },
      { label: "Gearbox", value: "6-speed manual on the enthusiast specification" },
    ],
    buyersGuide: [
      "Separate a genuine turbo car from a non-turbo with later badges.",
      "Ask what remains of the sequential twin-turbo hardware.",
      "Modified 2JZ cars need a build sheet, not a dyno claim alone.",
    ],
    inspection: [
      "Turbo hardware and boost leaks",
      "Rear subframe and differential mounts",
      "Targa or roof condition",
      "Wiring from aftermarket engine management",
    ],
  }),
  upcoming({
    slug: "1995-mazda-rx-7",
    year: 1995,
    make: "Mazda",
    model: "RX-7",
    shortName: "RX-7",
    chassis: "FD3S",
    continent: "Asia",
    engine: "1.3L twin-rotor (13B-REW)",
    factoryHp: 255,
    factoryHpUnit: "hp",
    factoryHpDisplay: "255 hp",
    productionVolume: null,
    productionNote: "FD generation; year-specific volume not locked in this file",
    drivetrain: "Rear-wheel drive",
    transmission: "5-speed manual",
    summary:
      "The FD3S rotary: sequential turbos, a short wheelbase, and the last RX-7 shape sold before the turn of the century.",
    dek: "Upcoming Asia drop. US 1995 output is listed; studio specs are still unpublished.",
    history: [
      "The FD RX-7 is the third-generation car, launched in the early 1990s around the 13B-REW sequential twin-turbo rotary. US 1995 cars were rated at 255 hp.",
      "These cars reward careful ownership and punish neglected cooling and apex seals. The roster keeps the 1995 US figure until a market-specific verified sheet replaces it.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "FD3S" },
      { label: "Engine", value: "13B-REW twin-rotor" },
      { label: "Power", value: "255 hp, US 1995 specification" },
      { label: "Drive", value: "Rear-wheel drive" },
    ],
    buyersGuide: [
      "Compression or a rotary specialist inspection is not optional.",
      "Confirm sequential turbo operation, not a converted single-turbo car, unless that conversion is the point of the purchase.",
      "Cooling-system neglect shows up quickly on an FD.",
    ],
    inspection: [
      "Rotary compression and hot-start behaviour",
      "Cooling system and oil metering",
      "Turbo control and vacuum plumbing",
      "Rust at the rear arches and battery area",
    ],
  }),
  upcoming({
    slug: "1987-buick-gnx",
    year: 1987,
    make: "Buick",
    model: "GNX",
    shortName: "GNX",
    chassis: "G-Body",
    continent: "North America",
    engine: "3.8L turbo V6",
    factoryHp: 276,
    factoryHpUnit: "hp",
    factoryHpDisplay: "276 hp",
    productionVolume: 547,
    productionNote: "GNX total, 1987",
    drivetrain: "Rear-wheel drive",
    transmission: "4-speed automatic",
    summary:
      "The factory black turbo Buick: 547 cars, a 3.8-litre turbo V6, and the Grand National’s final, numbered form.",
    dek: "Upcoming North America drop. The GNX is on the roster; concept wallpapers are not yet published.",
    history: [
      "Buick closed the Grand National story in 1987 with the GNX, developed with ASC/McLaren. Official output was 276 hp from the turbocharged 3.8-litre V6, and production stopped at 547 cars.",
      "The GNX is already a dark-palette factory car. A Pre2K Rebuilt treatment has to respect that: black paint, fender vents, and a cabin that was never trying to be European.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "G-Body" },
      { label: "Engine", value: "3.8-litre turbo V6" },
      { label: "Power", value: "276 hp official" },
      { label: "Torque", value: "360 lb-ft official" },
      { label: "Production", value: "547 units, 1987" },
    ],
    buyersGuide: [
      "Confirm GNX identity, plaque, and matching numbers. Grand Nationals are often dressed as GNX cars.",
      "The turbo V6 needs a documented fuel, ignition, and cooling history.",
      "Original wheels, vents, and interior trim are part of the car’s value.",
    ],
    inspection: [
      "Frame and body-mount condition",
      "Turbo, intercooler, and fuel system",
      "Automatic transmission behaviour",
      "Authenticity of GNX-specific parts",
    ],
  }),
  upcoming({
    slug: "1996-dodge-viper-gts",
    year: 1996,
    make: "Dodge",
    model: "Viper GTS",
    shortName: "Viper GTS",
    chassis: "SR II",
    continent: "North America",
    engine: "8.0L V10",
    factoryHp: 450,
    factoryHpUnit: "hp",
    factoryHpDisplay: "450 hp",
    productionVolume: null,
    productionNote: "GTS coupe introduced for 1996; first-year volume not locked in this file",
    drivetrain: "Rear-wheel drive",
    transmission: "6-speed manual",
    summary:
      "The blue coupe with the white stripes in factory form, here named for its launch year: 8.0-litre V10, 450 hp, and a roof the roadster never had.",
    dek: "Upcoming North America drop. Launch-year factory figures are listed; wallpapers are still unpublished.",
    history: [
      "Dodge added the Viper GTS coupe for 1996. The 8.0-litre V10 was rated at 450 hp, and the coupe gave the Viper a fixed roof, a double-bubble cabin, and a different brief from the earlier roadster.",
      "First-year production is left blank in this file until a verified figure is supplied. The mechanical specification is not in doubt: V10, six-speed manual, rear-wheel drive.",
    ],
    factorySpecs: [
      { label: "Chassis", value: "SR II" },
      { label: "Engine", value: "8.0-litre V10" },
      { label: "Power", value: "450 hp" },
      { label: "Torque", value: "490 lb-ft" },
      { label: "Gearbox", value: "6-speed manual" },
    ],
    buyersGuide: [
      "Confirm GTS coupe specification and launch-year equipment.",
      "Side-exit heat and cabin temperature are part of ownership; inspect exhaust and heat shielding.",
      "Accident repair on the composite body needs documentation.",
    ],
    inspection: [
      "V10 oil leaks and cooling",
      "Clutch and six-speed wear",
      "Composite body repair",
      "Electrical faults and window operation",
    ],
  }),
  upcoming({
    slug: "1991-gmc-syclone",
    year: 1991,
    make: "GMC",
    model: "Syclone",
    shortName: "Syclone",
    chassis: "Syclone",
    continent: "North America",
    engine: "4.3L turbo V6",
    factoryHp: 280,
    factoryHpUnit: "hp",
    factoryHpDisplay: "280 hp",
    productionVolume: 2995,
    productionNote: "1991 Syclone production",
    drivetrain: "All-wheel drive",
    transmission: "4-speed automatic",
    summary:
      "A turbocharged, all-wheel-drive compact pickup built to embarrass sports cars: 280 hp, 2,995 trucks, one model year.",
    dek: "Upcoming North America drop. The 1991 Syclone is on the roster; studio specs are still unpublished.",
    history: [
      "GMC built the Syclone for 1991 as a turbocharged, all-wheel-drive compact pickup with a 4.3-litre V6 rated at 280 hp. Production is documented at 2,995 trucks.",
      "It belongs on a pre-2000 roster because the brief was performance, not utility. The inspection list is truck-specific: bed, frame, and the all-wheel-drive hardware under a body that was never meant to be rare until it was.",
    ],
    factorySpecs: [
      { label: "Engine", value: "4.3-litre turbo V6" },
      { label: "Power", value: "280 hp" },
      { label: "Torque", value: "360 lb-ft" },
      { label: "Drive", value: "All-wheel drive" },
      { label: "Production", value: "2,995 units, 1991" },
    ],
    buyersGuide: [
      "Confirm Syclone identity and the turbo all-wheel-drive specification.",
      "Inspect the frame, bed, and cab mounts.",
      "The turbo V6 and automatic need the same documented care as any forced-induction truck of the period.",
    ],
    inspection: [
      "Frame and bed corrosion",
      "Turbo and intercooler condition",
      "All-wheel-drive transfer hardware",
      "Interior and gauge-cluster originality",
    ],
  }),
];

function upcoming(input) {
  return {
    ...input,
    status: "upcoming",
    statusLabel: "Upcoming Drop",
    heroImage: null,
    cardImage: null,
    specs: [],
    market: pendingMarket,
    article: {
      dek: input.dek,
      history: input.history,
      factorySpecs: input.factorySpecs,
      visualBreakdownIntro:
        "Concept Spec 01, Spec 02, and Spec 03 wallpapers are not published for this car yet. The record is ready for a multi-size pack.",
      buyersGuide: input.buyersGuide,
      inspection: input.inspection,
    },
  };
}

const valuations = JSON.parse(
  await readFile(path.resolve(import.meta.dirname, "..", "data", "market-valuations.json"), "utf8"),
);
const valuationsBySlug = new Map(
  valuations.cars.map((car) => [VALUATION_SLUGS[car.id], car]),
);

const file = {
  schemaVersion: 1,
  updated: "2026-12-25",
  valuationPolicy:
    "Verified December 2026 USD Driver, Good, and Concours ranges come from the Pre2K Rebuilt Market Desk. Ranges use realized sales and published guides. Asking prices, unsold high bids, and non-USD sales are excluded.",
  lastVerified: "Last Verified: December 2026 — Pre2K Rebuilt Market Desk",
  cars: cars.map((car) => {
    const verified = valuationsBySlug.get(car.slug);
    const market = verified
      ? {
          driver: tier(verified.tiers.driver),
          good: tier(verified.tiers.good),
          concours: tier(verified.tiers.concours),
          marketNote: verified.market_note,
          sources: verified.typical_sources,
          sourceLinks: verified.sources,
          caveats: verified.caveats,
          comps: verified.verified_comps,
          valuationStatus: "verified",
          asOf: verified.as_of,
        }
      : pendingMarket;
    const next = { ...car, market };
    if (!next.dek) return next;
    const { dek, history, factorySpecs, buyersGuide, inspection, ...rest } = next;
    void dek;
    void history;
    void factorySpecs;
    void buyersGuide;
    void inspection;
    return rest;
  }),
};

const out = path.resolve(import.meta.dirname, "..", "data", "cars.json");
await writeFile(out, `${JSON.stringify(file, null, 2)}\n`);
console.log(`wrote ${out} (${file.cars.length} cars)`);
