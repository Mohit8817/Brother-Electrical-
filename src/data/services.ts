export type CategorySlug =
  | "electrical-work"
  | "plumbing-work"
  | "other-maintenance";

export interface ServiceItem {
  slug: string;
  title: string;
  hindiTitle: string;
  categorySlug: CategorySlug;
  categoryTitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  iconName: string;
  whatWeOffer: string[];
  commonProblems: string[];
  processSteps: string[];
  relatedSlugs: string[];
  seoKeywords: string[];
}

export interface ServiceCategory {
  slug: CategorySlug;
  title: string;
  hindiTitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  accentLabel: string;
  whatWeOffer: string[];
  commonProblems: string[];
  processSteps: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "electrical-work",
    title: "Electrical Services",
    hindiTitle: "बिजली का काम",
    shortDescription:
      "Complete home wiring, MCB & RCCB panels, DB boxes, fans, chandeliers, switchboards, inverter connections, and earthing across Lucknow.",
    fullDescription:
      "We handle residential and commercial electrical installations, upgrades, and fault repairs across Lucknow. From concealed new-house wiring and neatly labelled 3-phase DB boxes to chandelier mounting and short-circuit troubleshooting, every job is executed with safety and clean finishing.",
    image: "/images/mcb-db-box.jpeg",
    accentLabel: "Electrical Work • बिजली का काम",
    whatWeOffer: [
      "Complete new home wiring and old wiring replacement",
      "MCB, RCCB, isolator, and multi-circuit DB box installation",
      "Ceiling fans, exhaust fans, LED panels, and decorative chandeliers",
      "Modular switchboards, power sockets, and appliance points",
      "Inverter-battery wiring and dedicated backup circuit setup",
      "Earthing pit installation and voltage safety checks",
    ],
    commonProblems: [
      "Frequent MCB tripping or overheating main switches",
      "Sparking sockets, loose modular plates, and burnt wiring",
      "Flickering lights or voltage drops under heavy AC/geyser load",
      "Outdated or unsafe wiring in older Lucknow homes",
    ],
    processSteps: [
      "Share your electrical requirement by phone, WhatsApp, or enquiry form",
      "Schedule an on-site inspection in your Lucknow locality",
      "Complete neat wiring, installation, or fault rectification",
      "Load-test all circuits, switches, and safety breakers",
    ],
  },
  {
    slug: "plumbing-work",
    title: "Plumbing Services",
    hindiTitle: "प्लंबिंग के काम",
    shortDescription:
      "Water pipelines, bathroom fittings, taps & mixers, wash basins, toilet fittings, leakage repairs, motors, and overhead tank connections.",
    fullDescription:
      "Our Lucknow plumbing team delivers leak-free installations and dependable repairs for bathrooms, kitchens, utility areas, and terrace tanks. Whether you are fitting out a new bathroom or fixing a concealed pipe leak, we ensure durable joints and proper water pressure.",
    image: "/images/plumbing-basin.jpg",
    accentLabel: "Plumbing Work • प्लंबिंग के काम",
    whatWeOffer: [
      "CPVC, UPVC, and GI water pipeline installation & replacement",
      "Bathroom taps, wall mixers, diverters, and shower fittings",
      "Wash basin, vanity, and kitchen sink installation",
      "Western & Indian toilet seat fitting and flush tank repair",
      "Submersible motor, booster pump, and overhead tank connections",
      "Pipe leakage detection, joint sealing, and pressure restoration",
    ],
    commonProblems: [
      "Concealed or exposed water pipe leaks and wall dampness",
      "Dripping taps, jammed angle valves, and leaking mixers",
      "Low water pressure from overhead tanks or faulty pump lines",
      "Running flush tanks and loose wash basin drain traps",
    ],
    processSteps: [
      "Tell us about the leakage, fitting, or pipeline requirement",
      "Confirm a convenient visit slot in your Lucknow area",
      "Perform clean pipework, fitting, or seal replacement",
      "Run pressure and drainage checks to confirm zero leaks",
    ],
  },
  {
    slug: "other-maintenance",
    title: "Other Maintenance Services",
    hindiTitle: "अन्य मेंटेनेंस कार्य",
    shortDescription:
      "Office electrical setups, decorative & LED lighting, storage & instant geyser installation, and electrical fault checking in Lucknow.",
    fullDescription:
      "Beyond standard home wiring and plumbing, we support Lucknow homes, clinics, shops, and offices with decorative & architectural lighting, geyser installations, commercial workstation power setups, and thorough electrical fault diagnostics.",
    image: "/images/pendant-cove-lights.jpeg",
    accentLabel: "Featured Maintenance & Lighting • अन्य कार्य",
    whatWeOffer: [
      "Office workstation wiring, power distribution, and LED lighting",
      "Storage and instant water geyser wall-mounting & plumbing",
      "Comprehensive electrical fault checking and load balancing",
      "16A heavy-duty power sockets for geysers and appliances",
    ],
    commonProblems: [
      "Geyser tripping the MCB or leaking from inlet/outlet pipes",
      "Unbalanced office electrical phases and overloaded extension boards",
      "Intermittent power cuts inside specific rooms or cabins",
    ],
    processSteps: [
      "Book a visit for your home, shop, or office in Lucknow",
      "Inspect mounting, load capacity, or circuit fault points",
      "Complete installation or fault resolution cleanly",
      "Verify safe operation under full load",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  // Category 1: Electrical Work (11 services)
  {
    slug: "complete-home-wiring",
    title: "Complete Home Wiring",
    hindiTitle: "घर की पूरी वायरिंग",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "End-to-end concealed and surface electrical wiring for new houses, flats, and full home renovations in Lucknow.",
    fullDescription:
      "We plan and execute complete residential wiring layouts covering lighting circuits, 6A/16A power points, AC lines, inverter backup lines, and main distribution boards using proper wire gauges and colour coding.",
    image: "/images/hero-electrician.jpg",
    iconName: "Zap",
    whatWeOffer: [
      "Full house conduit laying and flame-retardant copper wiring",
      "Separate circuits for lighting, ACs, geysers, and kitchen appliances",
      "Dedicated inverter backup wiring to selected rooms and fans",
      "Neatly labelled main DB box with MCB and RCCB protection",
    ],
    commonProblems: [
      "Unplanned circuits causing frequent tripping when heavy appliances run",
      "Mixed phase/neutral wiring without proper colour coding",
      "Insufficient power sockets in bedrooms and modular kitchens",
    ],
    processSteps: [
      "Site walk-through and room-by-room point planning",
      "Conduit routing, wire pulling, and junction box termination",
      "DB box dressing, switchboard fixing, and earthing check",
      "Circuit-by-circuit continuity and load testing",
    ],
    relatedSlugs: ["new-electrical-wiring", "db-box-installation", "mcb-installation"],
    seoKeywords: ["Complete Home Wiring Lucknow", "House Electrician in Lucknow"],
  },
  {
    slug: "new-electrical-wiring",
    title: "New Electrical Wiring",
    hindiTitle: "नई वायरिंग",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Fresh electrical wiring for newly built rooms, floor extensions, shops, and interior fit-outs.",
    fullDescription:
      "Adding a new floor, renovating a shop, or setting up a new room? We install safe, clean new wiring lines with properly rated copper cables, conduits, and modular switchboards.",
    image: "/images/pendant-cove-lights.jpeg",
    iconName: "Cable",
    whatWeOffer: [
      "Concealed PVC conduit or neat surface casing-capping wiring",
      "AC, geyser, refrigerator, and chimney dedicated power lines",
      "False ceiling cove light and recessed spot wiring",
    ],
    commonProblems: [
      "Tapping heavy loads onto existing thin lighting wires",
      "Exposed loose wires during room extensions or shop fit-outs",
    ],
    processSteps: [
      "Assess load requirement and point locations",
      "Install conduits and pull properly rated wires",
      "Fit switchboards, test polarity, and hand over cleanly",
    ],
    relatedSlugs: ["complete-home-wiring", "old-wiring-repair", "switch-socket-repair"],
    seoKeywords: ["New Electrical Wiring Lucknow", "Home Electrical Repair Lucknow"],
  },
  {
    slug: "old-wiring-repair",
    title: "Old Wiring Repair",
    hindiTitle: "पुरानी वायरिंग की मरम्मत",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Safe repair and rewiring of ageing, brittle, or damaged residential electrical cables.",
    fullDescription:
      "Older homes in Lucknow often suffer from brittle insulation, loose twisted joints, and frequent overheating. We trace damaged segments, replace burnt wires, and upgrade weak joints to safe terminal connections.",
    image: "/images/hero-electrician.jpg",
    iconName: "Wrench",
    whatWeOffer: [
      "Faulty wire tracing and replacement of burnt or brittle cables",
      "Upgrading unsafe taped joints with proper connectors",
      "Replacing corroded switchboard internal loops",
    ],
    commonProblems: [
      "Burning smell near switchboards or junction boxes",
      "Mild electric shock on walls or appliances due to damaged insulation",
      "Dimming lights when other appliances turn on",
    ],
    processSteps: [
      "Inspect affected circuits and test insulation",
      "Pull out damaged cables and replace with fresh copper wire",
      "Verify voltage stability and zero leakage",
    ],
    relatedSlugs: ["short-circuit-troubleshooting", "electrical-fault-checking", "mcb-installation"],
    seoKeywords: ["Old Wiring Repair Lucknow", "Home Electrical Repair Lucknow"],
  },
  {
    slug: "mcb-installation",
    title: "MCB & RCCB Installation",
    hindiTitle: "MCB और RCCB इंस्टॉलेशन",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Installation and replacement of MCBs, RCCBs, and main isolators to protect your family and appliances.",
    fullDescription:
      "Properly rated Miniature Circuit Breakers (MCB) and Residual Current Circuit Breakers (RCCB) prevent short-circuit fires and electric shock hazards. We install single-pole, double-pole, and 3-phase breakers matched to your home's actual load.",
    image: "/images/mcb-db-box.jpeg",
    iconName: "ShieldAlert",
    whatWeOffer: [
      "Single-phase and 3-phase MCB installation & replacement",
      "RCCB / ELCB installation for earth-leakage shock protection",
      "Main isolator and changeover switch installation",
      "Proper amperage selection (6A, 16A, 32A, 63A) per circuit",
    ],
    commonProblems: [
      "Repeated MCB tripping under normal AC or geyser usage",
      "No RCCB protection in older distribution boards",
      "Burnt or jammed breaker switches that fail to trip",
    ],
    processSteps: [
      "Check connected appliance load and existing panel",
      "Install correctly rated MCB and RCCB units cleanly",
      "Test trip response and confirm balanced circuit load",
    ],
    relatedSlugs: ["db-box-installation", "short-circuit-troubleshooting", "earthing-work"],
    seoKeywords: ["MCB Installation in Lucknow", "RCCB Installation Lucknow"],
  },
  {
    slug: "db-box-installation",
    title: "DB Box Installation",
    hindiTitle: "DB बॉक्स इंस्टॉलेशन",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Clean, organized single-phase and 3-phase Distribution Board (DB) box setup with labelled circuits.",
    fullDescription:
      "A well-organized Distribution Board keeps your entire home's electrical system safe and easy to service. We install metal-clad and recessed DB boxes with neat busbars, neutral/earth links, ferrules, and clear circuit labels.",
    image: "/images/mcb-db-box.jpeg",
    iconName: "LayoutGrid",
    whatWeOffer: [
      "4-way, 8-way, 12-way, and 3-phase vertical DB box installation",
      "Neat wire dressing with lugs, neutral links, and earth bars",
      "Clear circuit labelling for rooms, ACs, geysers, and inverter",
    ],
    commonProblems: [
      "Tangled, unlabelled wires inside the main meter box",
      "Overheated busbars or loose neutral connections",
    ],
    processSteps: [
      "Mount DB enclosure flush or surface-level",
      "Terminate phase, neutral, and earth wires neatly",
      "Label every breaker and test all outgoing circuits",
    ],
    relatedSlugs: ["mcb-installation", "complete-home-wiring", "earthing-work"],
    seoKeywords: ["DB Box Installation Lucknow", "Electrician in Lucknow"],
  },
  {
    slug: "fan-light-installation",
    title: "Fan & Light Installation",
    hindiTitle: "फैन और लाइट लगाना",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Secure mounting and wiring for ceiling fans, BLDC fans, wall fans, exhaust fans, and LED lights.",
    fullDescription:
      "From standard and BLDC ceiling fans to bathroom exhausts, tube lights, and wall sconces, we ensure wobble-free mounting, proper down-rod clamping, and clean regulator/switch connections.",
    image: "/images/ceiling-fan.jpg",
    iconName: "Fan",
    whatWeOffer: [
      "Ceiling fan and BLDC energy-saving fan installation",
      "Kitchen and bathroom exhaust fan fitting",
      "LED tube lights, panel lights, and wall sconce mounting",
      "Fan regulator and capacitor replacement",
    ],
    commonProblems: [
      "Wobbling or noisy ceiling fans due to loose mounting",
      "Slow fan speed caused by weak capacitors or faulty regulators",
      "Flickering LED panels and loose wall fixtures",
    ],
    processSteps: [
      "Inspect ceiling hook, anchor fasteners, and point wiring",
      "Assemble and mount the fan or light fixture securely",
      "Connect regulator/switch and test smooth operation",
    ],
    relatedSlugs: ["chandelier-led-installation", "switch-socket-repair", "complete-home-wiring"],
    seoKeywords: ["Ceiling Fan Installation Lucknow", "Light Fitting Electrician Lucknow"],
  },
  {
    slug: "chandelier-led-installation",
    title: "Chandelier & LED Light Installation",
    hindiTitle: "झूमर और LED लाइट इंस्टॉलेशन",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Careful installation of crystal chandeliers, pendant lights, false ceiling LED strips, and facade lights.",
    fullDescription:
      "Decorative lighting requires both structural care and neat electrical work. We assemble and mount crystal chandeliers, hanging pendant lamps, wall sconces, cove LED strips, and exterior festive or architectural lighting.",
    image: "/images/crystal-chandelier.jpeg",
    iconName: "Sparkles",
    whatWeOffer: [
      "Crystal chandelier assembly and heavy-duty ceiling anchoring",
      "Dining & staircase pendant lights and decorative wall sconces",
      "False ceiling profile lights, cove LED strips, and drivers",
      "Exterior residential facade and balcony decorative lighting",
    ],
    commonProblems: [
      "Heavy chandeliers needing reinforced ceiling anchors",
      "Failing LED strip drivers or uneven brightness in false ceilings",
    ],
    processSteps: [
      "Verify ceiling support and driver/transformer placement",
      "Assemble fixture parts carefully and mount securely",
      "Test all lighting modes and clean up the workspace",
    ],
    relatedSlugs: ["fan-light-installation", "new-electrical-wiring", "switch-socket-repair"],
    seoKeywords: ["Chandelier Installation Lucknow", "LED Light Installation Lucknow"],
  },
  {
    slug: "switch-socket-repair",
    title: "Switch & Socket Repair",
    hindiTitle: "स्विच और सॉकेट रिपेयर",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Replacement of faulty modular switches, 6A/16A power sockets, dimmer regulators, and USB outlets.",
    fullDescription:
      "Loose or sparking sockets are a common fire hazard. We replace burnt 6A and 16A heavy-duty sockets, upgrade old boards to modular plates, and fix jammed switches cleanly.",
    image: "/images/hero-electrician.jpg",
    iconName: "ToggleRight",
    whatWeOffer: [
      "Modular switch, 6A socket, and 16A power socket replacement",
      "AC starter, geyser switch, and fridge power point repair",
      "Loose wall box tightening and cover plate replacement",
    ],
    commonProblems: [
      "Plugs fitting loosely or sparking when switched on",
      "Melted 16A sockets behind geysers, microwaves, or heaters",
      "Stuck or broken modular switches",
    ],
    processSteps: [
      "Isolate circuit power safely",
      "Replace damaged switch/socket and tighten wire terminals",
      "Test plug fit and load operation",
    ],
    relatedSlugs: ["short-circuit-troubleshooting", "electrical-fault-checking", "geyser-installation"],
    seoKeywords: ["Switch Socket Repair Lucknow", "Home Electrical Repair Lucknow"],
  },
  {
    slug: "short-circuit-troubleshooting",
    title: "Short Circuit Troubleshooting",
    hindiTitle: "शॉर्ट सर्किट की समस्या",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Fast, systematic tracing and repair of sudden short circuits, sparking wires, and power blackouts.",
    fullDescription:
      "When a short circuit trips your main breaker or cuts power to part of your home, guesswork is risky. We systematically isolate circuits, locate the exact fault point, repair damaged insulation, and restore safe power.",
    image: "/images/mcb-db-box.jpeg",
    iconName: "AlertTriangle",
    whatWeOffer: [
      "Urgent fault isolation across rooms and main distribution lines",
      "Testing with multimeter/clamp meter to pinpoint phase-neutral shorts",
      "Repairing burnt junction boxes, sockets, and appliance leads",
    ],
    commonProblems: [
      "Main MCB tripping immediately whenever switched back on",
      "Sudden power loss in specific rooms while others stay on",
      "Sparks or smoke from wall sockets or ceiling points",
    ],
    processSteps: [
      "Disconnect affected circuits and inspect DB box",
      "Trace and repair the exact short-circuit location",
      "Restore power step-by-step and verify safe load",
    ],
    relatedSlugs: ["electrical-fault-checking", "mcb-installation", "old-wiring-repair"],
    seoKeywords: ["Short Circuit Repair Lucknow", "Emergency Electrician in Lucknow"],
  },
  {
    slug: "inverter-battery-connection",
    title: "Inverter & Battery Connection",
    hindiTitle: "इन्वर्टर और बैटरी कनेक्शन",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Safe single-battery and double-battery inverter setup, changeover wiring, and backup point selection.",
    fullDescription:
      "We install home and office inverter systems with proper battery terminal tightening, dedicated charging sockets, and clean backup line distribution so essential lights, fans, and Wi-Fi stay on during power cuts.",
    image: "/images/mcb-db-box.jpeg",
    iconName: "BatteryCharging",
    whatWeOffer: [
      "Single and dual-battery inverter installation and cabling",
      "Selecting specific rooms, fans, lights, and router for backup",
      "Fixing inverter overload trips and charging socket issues",
    ],
    commonProblems: [
      "Inverter tripping on overload because heavy points are on backup",
      "Loose battery terminals causing poor backup or sparking",
      "Backup not reaching certain rooms or fans",
    ],
    processSteps: [
      "Position inverter and battery in a ventilated spot",
      "Connect mains input, battery leads, and backup phase wire",
      "Test mains-to-battery changeover smoothly",
    ],
    relatedSlugs: ["db-box-installation", "complete-home-wiring", "mcb-installation"],
    seoKeywords: ["Inverter Connection Lucknow", "Electrician in Lucknow"],
  },
  {
    slug: "earthing-work",
    title: "Earthing Work",
    hindiTitle: "अर्थिंग का काम",
    categorySlug: "electrical-work",
    categoryTitle: "Electrical Services",
    shortDescription:
      "Reliable chemical and copper-plate earthing installation and earth-leakage testing for home safety.",
    fullDescription:
      "Proper earthing protects family members from electric shocks on refrigerators, washing machines, geysers, and metal appliances while stabilizing voltage for sensitive electronics.",
    image: "/images/mcb-db-box.jpeg",
    iconName: "ShieldCheck",
    whatWeOffer: [
      "New residential & commercial earthing pit installation",
      "Copper/GI earth wire routing to the main DB box",
      "Earth-to-neutral voltage testing and socket earthing checks",
    ],
    commonProblems: [
      "Mild shock felt on geyser taps, washing machines, or PCs",
      "High earth-to-neutral voltage causing inverter/appliance errors",
    ],
    processSteps: [
      "Check existing earth continuity and voltage reading",
      "Install or service earthing pit and connect main earth bar",
      "Re-test earth-to-neutral voltage across sockets",
    ],
    relatedSlugs: ["mcb-installation", "db-box-installation", "electrical-fault-checking"],
    seoKeywords: ["Earthing Work Lucknow", "Home Electrical Safety Lucknow"],
  },

  // Category 2: Plumbing Work (9 services)
  {
    slug: "water-pipeline-installation",
    title: "Water Pipeline Installation",
    hindiTitle: "पानी की पाइपलाइन",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "New CPVC, UPVC, and PPR water supply pipeline installation for homes, kitchens, and bathrooms.",
    fullDescription:
      "We lay durable hot and cold water supply lines for new constructions, bathroom renovations, and terrace tank distributions using quality solvent-welded joints and proper wall clamping.",
    image: "/images/pipe-leak-repair.jpeg",
    iconName: "Pipette",
    whatWeOffer: [
      "Concealed bathroom and kitchen hot/cold CPVC piping",
      "Exterior terrace-to-ground UPVC down-take lines",
      "Valves, unions, and pressure-tested pipe joints",
    ],
    commonProblems: [
      "Rusted GI pipes causing low flow and muddy water",
      "Uneven water pressure between upper and lower floors",
    ],
    processSteps: [
      "Plan pipeline route, pipe sizes, and valve positions",
      "Cut, align, and solvent-weld pipes cleanly",
      "Pressure-test the entire line before concealing or handover",
    ],
    relatedSlugs: ["pipeline-repair", "water-tank-connection", "bathroom-fitting"],
    seoKeywords: ["Water Pipeline Installation Lucknow", "Plumbing Services in Lucknow"],
  },
  {
    slug: "tap-mixer-installation",
    title: "Tap & Mixer Installation",
    hindiTitle: "नल और मिक्सर इंस्टॉलेशन",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Clean installation and replacement of pillar cocks, bib taps, wall mixers, and kitchen sink faucets.",
    fullDescription:
      "Whether upgrading to a modern wall mixer or replacing a dripping kitchen tap, we install all types of bathroom and kitchen faucets with proper Teflon sealing and level alignment.",
    image: "/images/plumbing-basin.jpg",
    iconName: "Droplets",
    whatWeOffer: [
      "Kitchen sink mixers, pull-out faucets, and RO tap fitting",
      "Bathroom wall mixers, pillar cocks, health faucets, and angle valves",
      "Spindle and cartridge replacement for dripping taps",
    ],
    commonProblems: [
      "Constant dripping even after tightening the tap handle",
      "Leaking wall mixer joints or broken angle valves",
    ],
    processSteps: [
      "Shut off local supply valve and remove old fitting",
      "Clean threads, apply fresh seal tape, and mount new tap/mixer",
      "Open supply and check for zero drips under pressure",
    ],
    relatedSlugs: ["bathroom-fitting", "wash-basin-installation", "water-leakage-repair"],
    seoKeywords: ["Tap Mixer Installation Lucknow", "Plumber in Lucknow"],
  },
  {
    slug: "wash-basin-installation",
    title: "Wash Basin Installation",
    hindiTitle: "वॉश बेसिन लगाना",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Wall-hung, pedestal, and countertop wash basin mounting with waste pipe and bottle trap fitting.",
    fullDescription:
      "We install ceramic and countertop wash basins with level wall-anchoring, silicone edge sealing, pillar tap connection, and odour-blocking bottle traps.",
    image: "/images/plumbing-basin.jpg",
    iconName: "Bath",
    whatWeOffer: [
      "Wall-mounted, full/half pedestal, and table-top basin installation",
      "Waste coupling, bottle trap, and drain pipe connection",
      "Hot/cold angle valve and flexible connector setup",
    ],
    commonProblems: [
      "Water leaking underneath the basin from loose waste traps",
      "Wobbly wall-hung basins or bad drain odours",
    ],
    processSteps: [
      "Mark height and drill secure anchor bolts",
      "Mount basin, fit tap, waste coupling, and bottle trap",
      "Seal wall edges and test drainage flow",
    ],
    relatedSlugs: ["tap-mixer-installation", "bathroom-fitting", "water-leakage-repair"],
    seoKeywords: ["Wash Basin Installation Lucknow", "Bathroom Plumbing Lucknow"],
  },
  {
    slug: "toilet-fitting",
    title: "Toilet Fitting",
    hindiTitle: "टॉयलेट फिटिंग",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Western commode, wall-hung WC, Indian seat, and flush cistern installation & repair.",
    fullDescription:
      "We handle new Western and Indian toilet seat installations, floor-trap sealing, cistern internal mechanism repairs, and jet spray / health faucet connections.",
    image: "/images/plumbing-basin.jpg",
    iconName: "Wrench",
    whatWeOffer: [
      "Floor-mounted Western commode and Indian WC installation",
      "Flush tank, dual-flush valve, and float ball repair",
      "Jet spray, health faucet, and pan-collar sealing",
    ],
    commonProblems: [
      "Continuous water running inside the commode from flush tank",
      "Water seeping around the base of the toilet seat",
      "Slow or weak flush refill",
    ],
    processSteps: [
      "Inspect drain outlet alignment and water inlet",
      "Fix seat securely with waterproof base sealing",
      "Connect cistern and jet spray, then test flush",
    ],
    relatedSlugs: ["bathroom-fitting", "water-leakage-repair", "tap-mixer-installation"],
    seoKeywords: ["Toilet Fitting Lucknow", "Plumbing Services in Lucknow"],
  },
  {
    slug: "bathroom-fitting",
    title: "Bathroom Fitting",
    hindiTitle: "बाथरूम फिटिंग",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Complete bathroom sanitaryware, overhead shower, diverter, and accessory installation.",
    fullDescription:
      "Setting up a newly tiled bathroom or refreshing old fittings? We install overhead showers, concealed diverter plates, towel rods, soap dishes, taps, basins, and geyser connections in one coordinated visit.",
    image: "/images/plumbing-basin.jpg",
    iconName: "ShowerHead",
    whatWeOffer: [
      "Overhead shower, hand shower, and diverter trim installation",
      "Complete sanitaryware & bathroom accessory mounting",
      "Geyser inlet/outlet valves and concealed line finishing",
    ],
    commonProblems: [
      "Crooked fittings or tile cracking during drilling",
      "Low shower pressure due to clogged aerators or improper seals",
    ],
    processSteps: [
      "Mark exact tile-safe drill points",
      "Install all sanitaryware, showers, and accessories cleanly",
      "Test hot/cold flow and drainage across every outlet",
    ],
    relatedSlugs: ["tap-mixer-installation", "wash-basin-installation", "geyser-installation"],
    seoKeywords: ["Bathroom Fitting Lucknow", "Plumbing Services in Lucknow"],
  },
  {
    slug: "water-leakage-repair",
    title: "Water Leakage Repair",
    hindiTitle: "पानी की लीकेज ठीक करना",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Targeted repair for leaking pipes, damp bathroom walls, dripping valves, and overhead tank overflows.",
    fullDescription:
      "Even a small pipe leak can damage paint, plaster, and flooring. We locate the source of leaks in exposed or concealed lines, bathroom traps, and tank connections, and seal or replace the faulty section.",
    image: "/images/pipe-leak-repair.jpeg",
    iconName: "Droplet",
    whatWeOffer: [
      "Exposed and concealed pipe leak detection & repair",
      "Bathroom tile-joint and trap leakage resolution",
      "Overhead tank outlet, float valve, and overflow fixes",
    ],
    commonProblems: [
      "Wall dampness and peeling paint behind bathrooms or kitchens",
      "Constant water wastage from terrace tanks or pipe joints",
    ],
    processSteps: [
      "Trace the exact leak source by isolating lines",
      "Replace damaged pipe section, coupling, or washer",
      "Pressure-check to ensure the area stays dry",
    ],
    relatedSlugs: ["pipeline-repair", "water-pipeline-installation", "tap-mixer-installation"],
    seoKeywords: ["Water Leakage Repair Lucknow", "Plumber in Lucknow"],
  },
  {
    slug: "motor-pump-installation",
    title: "Motor & Water Pump Installation",
    hindiTitle: "मोटर और पंप इंस्टॉलेशन",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Installation, piping, and electrical connection for domestic water motors, booster pumps, and submersible pumps.",
    fullDescription:
      "We install and service domestic monoblock water motors, pressure booster pumps, and submersible borewell pumps—handling both the suction/delivery piping and the starter/float switch electrical connection.",
    image: "/images/submersible-pump.jpeg",
    iconName: "Gauge",
    whatWeOffer: [
      "Domestic monoblock and submersible water pump installation",
      "Non-return valve (NRV), union, and suction pipe fitting",
      "Pump starter, MCB, and automatic tank float-switch wiring",
    ],
    commonProblems: [
      "Motor running dry or losing suction prime",
      "Air lock in suction line or leaking pump union joints",
      "Pump tripping the electrical MCB",
    ],
    processSteps: [
      "Mount pump and fit suction/delivery pipes with NRV",
      "Wire starter/MCB and optional auto-cutoff float switch",
      "Prime and test water delivery to the overhead tank",
    ],
    relatedSlugs: ["water-tank-connection", "water-pipeline-installation", "mcb-installation"],
    seoKeywords: ["Water Motor Installation Lucknow", "Submersible Pump Service Lucknow"],
  },
  {
    slug: "water-tank-connection",
    title: "Water Tank Connection",
    hindiTitle: "टंकी कनेक्शन",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Overhead water tank installation, inlet/outlet nipple fitting, air vents, and automatic overflow control.",
    fullDescription:
      "We install rooftop plastic and multi-layer water tanks with leak-proof tank nipples, gate valves, air vent pipes, and automatic water-level controller floats.",
    image: "/images/submersible-pump.jpeg",
    iconName: "Container",
    whatWeOffer: [
      "Overhead tank placement, inlet, outlet, and drain line fitting",
      "Tank nipple sealing, gate valves, and union connections",
      "Automatic tank-full cutoff float valve or electric sensor setup",
    ],
    commonProblems: [
      "Water seeping from tank outlet nipples",
      "Tank overflowing daily due to faulty float valve",
      "Air-locked down-take pipes reducing bathroom pressure",
    ],
    processSteps: [
      "Drill clean openings and fit sealed tank nipples",
      "Connect supply, distribution, and air-vent pipes",
      "Fill and verify leak-free operation",
    ],
    relatedSlugs: ["motor-pump-installation", "water-pipeline-installation", "water-leakage-repair"],
    seoKeywords: ["Water Tank Connection Lucknow", "Plumbing Services in Lucknow"],
  },
  {
    slug: "pipeline-repair",
    title: "Pipeline Repair",
    hindiTitle: "पाइपलाइन रिपेयर",
    categorySlug: "plumbing-work",
    categoryTitle: "Plumbing Services",
    shortDescription:
      "Repair and replacement of cracked, burst, or clogged residential water supply and drainage pipelines.",
    fullDescription:
      "From burst outdoor UPVC lines to cracked bathroom CPVC elbows, we cut out damaged pipe segments and fit new couplings, unions, or bypass lines for lasting reliability.",
    image: "/images/pipe-leak-repair.jpeg",
    iconName: "Hammer",
    whatWeOffer: [
      "Burst or cracked UPVC, CPVC, and PVC pipe section replacement",
      "Kitchen and bathroom drain line blockage clearing",
      "Rusted GI pipe-to-CPVC transition repairs",
    ],
    commonProblems: [
      "Split outdoor water pipes from pressure surges or weather",
      "Slow-draining kitchen sinks and bathroom floor traps",
    ],
    processSteps: [
      "Shut off water supply and expose damaged pipe section",
      "Cut cleanly and install new solvent-welded pipe/couplings",
      "Cure joint and test under full water pressure",
    ],
    relatedSlugs: ["water-leakage-repair", "water-pipeline-installation", "water-tank-connection"],
    seoKeywords: ["Pipeline Repair Lucknow", "Plumber in Lucknow"],
  },

  // Category 3: Other Maintenance Work (3 services)
  {
    slug: "office-electrical-work",
    title: "Office Electrical Work",
    hindiTitle: "ऑफिस इलेक्ट्रिकल वर्क",
    categorySlug: "other-maintenance",
    categoryTitle: "Other Maintenance Services",
    shortDescription:
      "Workstation power points, LED panel lighting, DB load balancing, and electrical upkeep for Lucknow offices & shops.",
    fullDescription:
      "Keep your office, clinic, showroom, or coaching centre running smoothly. We handle workstation socket arrays, UPS/inverter distribution, LED ceiling lighting, and routine electrical fault maintenance.",
    image: "/images/pendant-cove-lights.jpeg",
    iconName: "Building2",
    whatWeOffer: [
      "Workstation modular power boxes and UPS backup circuits",
      "Commercial LED panel, track light, and signage wiring",
      "3-phase DB load balancing and periodic safety checks",
    ],
    commonProblems: [
      "Overloaded extension cords at employee desks",
      "Frequent phase tripping when office ACs and printers run together",
    ],
    processSteps: [
      "Survey office floor plan and equipment load",
      "Schedule work with minimal disruption to business hours",
      "Install, label, and test all office circuits",
    ],
    relatedSlugs: ["db-box-installation", "electrical-fault-checking", "mcb-installation"],
    seoKeywords: ["Office Electrical Work Lucknow", "Commercial Electrician Lucknow"],
  },
  {
    slug: "geyser-installation",
    title: "Geyser Installation",
    hindiTitle: "गीजर इंस्टॉलेशन",
    categorySlug: "other-maintenance",
    categoryTitle: "Other Maintenance Services",
    shortDescription:
      "Complete wall-mounting, inlet/outlet plumbing, and 16A power connection for storage and instant geysers.",
    fullDescription:
      "Geyser installation requires both plumbing precision and electrical safety. We mount 10L–25L storage geysers and instant water heaters securely on tiled walls, fit braided inlet/outlet hoses with safety pressure valves, and connect a dedicated 16A power point.",
    image: "/images/geyser-voltas.jpeg",
    iconName: "Flame",
    whatWeOffer: [
      "Storage (10L–25L) and instant geyser wall mounting",
      "Cold inlet, hot outlet flexible hose & non-return safety valve fitting",
      "16A heavy-duty power socket and MCB connection check",
      "Old geyser uninstallation and shifting",
    ],
    commonProblems: [
      "Geyser tripping the bathroom MCB due to weak 16A socket or element fault",
      "Water dripping from loose braided hoses or missing safety valve",
      "Loose wall fasteners on heavy water-filled tanks",
    ],
    processSteps: [
      "Check wall strength, water points, and 16A power socket",
      "Drill tile-safe anchor bolts and mount geyser level",
      "Connect inlet/outlet pipes, fill tank first, then test heating",
    ],
    relatedSlugs: ["bathroom-fitting", "switch-socket-repair", "mcb-installation"],
    seoKeywords: ["Geyser Installation in Lucknow", "Geyser Fitting Lucknow"],
  },
  {
    slug: "electrical-fault-checking",
    title: "Electrical Fault Checking",
    hindiTitle: "इलेक्ट्रिकल फॉल्ट चेकिंग",
    categorySlug: "other-maintenance",
    categoryTitle: "Other Maintenance Services",
    shortDescription:
      "Thorough diagnostic inspection for voltage fluctuations, earthing issues, hidden shorts, and tripping breakers.",
    fullDescription:
      "Unsure why your lights flicker, bills spike, or breakers trip randomly? We perform a structured diagnostic check of your main DB box, earthing, phase voltage, and individual room circuits to pinpoint the root cause.",
    image: "/images/hero-electrician.jpg",
    iconName: "SearchCheck",
    whatWeOffer: [
      "Full-home circuit continuity, voltage, and load testing",
      "Earth-leakage and neutral-fault diagnosis",
      "Thermal/loose-terminal inspection inside switchboards & DBs",
    ],
    commonProblems: [
      "Intermittent tripping with no obvious appliance fault",
      "Low or fluctuating voltage on specific phase lines",
      "Mild shock or buzzing sound from distribution panels",
    ],
    processSteps: [
      "Inspect main meter, DB box, and affected switchboards",
      "Measure voltage, current draw, and earth continuity",
      "Share clear findings and fix the identified fault",
    ],
    relatedSlugs: ["short-circuit-troubleshooting", "earthing-work", "mcb-installation"],
    seoKeywords: ["Electrical Fault Checking Lucknow", "Electrician in Lucknow"],
  },
];

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServicesByCategory(categorySlug: CategorySlug): ServiceItem[] {
  return SERVICES.filter((service) => service.categorySlug === categorySlug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is ServiceItem => Boolean(item));
}

export function getAllDetailSlugs(): string[] {
  return [
    ...SERVICE_CATEGORIES.map((c) => c.slug),
    ...SERVICES.map((s) => s.slug),
  ];
}
