// Fixed site copy taken from the RED company portfolio (2026).

export const company = {
  name: "RED Façade Engineering",
  short: "RED",
  expansion: "Resilient Envelope Design",
  tagline: "Design. Engineering. Consultancy.",
  intro:
    "Resilient Envelope Design: integrating design intent, technical performance and constructability.",
  mission:
    "Deliver technically robust, sustainable and buildable façade solutions that protect design intent and long-term performance.",
  vision:
    "Become a trusted specialist partner for challenging building projects across regional and international markets.",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
] as const;

export const stats = [
  { value: "20+", label: "Years of leadership experience" },
  { value: "25", label: "Featured project references" },
  { value: "15", label: "Technical publications" },
];

export const experienceNote =
  "Experience figures and project references relate to the professional portfolio of RED leadership, not company incorporation history. Projects listed were not commissioned directly to RED.";

export const services = [
  {
    title: "Façade design & engineering",
    summary: "System concepts, curtain walls, glazing, cladding and complex geometry.",
    points: [
      "Façade system concepts and options",
      "Unitised and stick curtain walls",
      "Structural glass and overhead glazing",
      "Rainscreen and stone cladding",
      "Skylights, domes and complex geometry",
    ],
  },
  {
    title: "Performance engineering",
    summary: "Structural, thermal, acoustic, air and water performance review.",
    points: [
      "Glass, framing, bracket and anchor checks",
      "Thermal performance and condensation risk",
      "Acoustic performance (up to STC 60 systems)",
      "Air and water tightness strategy",
      "Movement, tolerances and interfaces",
    ],
  },
  {
    title: "Technical documentation",
    summary: "Design reports, specifications, details and shop drawing reviews.",
    points: [
      "Façade design reports",
      "Technical specifications",
      "Typical and interface details",
      "Shop drawing and calculation review",
      "Tender and procurement schedules",
    ],
  },
  {
    title: "BIM & digital delivery",
    summary: "LOD 300–400, parametric components and multidisciplinary coordination.",
    points: [
      "LOD 300 and LOD 400 façade models",
      "Revit families and parametric components",
      "Clash review and model coordination",
      "Model-based shop drawing development",
    ],
  },
  {
    title: "Construction & quality assurance",
    summary: "Mock-ups, factory and site inspections, materials and testing reviews.",
    points: [
      "Performance mock-ups (PMU) and testing",
      "Factory and site inspections",
      "Material and sample approvals",
      "Field testing, NCRs and close-out",
    ],
  },
  {
    title: "Design & project management",
    summary: "Design coordination, programme, scope, value engineering and change control.",
    points: [
      "Design coordination and review gates",
      "Programme, scope and cost control",
      "Value engineering and cost optimisation",
      "Variations and change control",
    ],
  },
];

export const methodology = [
  { title: "Assess & define", text: "Brief, site constraints, performance criteria and risks." },
  { title: "Concept & schematic", text: "System options, feasibility and preliminary details." },
  { title: "Detailed design & tender", text: "Coordinated details, reports and specifications." },
  { title: "Construction support", text: "BIM, shop drawings, materials, mock-ups and testing." },
  { title: "Handover & operation", text: "Close-out, access and maintenance considerations." },
];

export const expertise = [
  "Façade design & engineering",
  "Project management & coordination",
  "Structural, thermal and acoustic review",
  "Material & product research",
  "Design reports",
  "Technical specification",
  "Value engineering & cost optimisation",
  "BIM & digital façade modelling",
  "Quality control & site inspections",
  "Sustainability & energy efficiency",
  "Mock-up testing and inspection",
];

export type OrgChart = {
  key: string;
  label: string;
  title: string;
  description: string;
  lead: { role: string; text: string };
  middle: Array<{ role: string; text: string }>;
  team: Array<{ role: string; text: string }>;
  note: string;
};

export const orgCharts: OrgChart[] = [
  {
    key: "design",
    label: "Design",
    title: "Design organisation",
    description: "Dedicated design resources for concept development, technical detailing and BIM coordination.",
    lead: { role: "Design Director", text: "Overall design leadership" },
    middle: [
      { role: "Design Manager", text: "Design planning and coordination" },
      { role: "Senior Façade Architect", text: "Concepts, interfaces and design intent" },
      { role: "BIM / Digital Design Lead", text: "Digital coordination and model control" },
    ],
    team: [
      { role: "Concept Designers", text: "Architectural studies and visual development" },
      { role: "Technical Detailers", text: "Details, sections and drawing packages" },
      { role: "BIM Modellers", text: "LOD development and clash coordination" },
      { role: "Material & Sample Coordinator", text: "Samples, finishes and approvals" },
    ],
    note: "Representative design structure. Roles may be combined or expanded depending on project size and programme.",
  },
  {
    key: "engineering",
    label: "Engineering",
    title: "Engineering organisation",
    description: "Façade engineering resources for structural, performance and testing requirements.",
    lead: { role: "Engineering Director", text: "Technical authority and compliance oversight" },
    middle: [
      { role: "Lead Façade Engineer", text: "System engineering and interfaces" },
      { role: "Structural Engineering Lead", text: "Glass, framing, brackets and anchors" },
      { role: "Performance Engineering Lead", text: "Thermal, acoustic and envelope physics" },
    ],
    team: [
      { role: "Design Engineers", text: "Calculations and system development" },
      { role: "PMU / Testing Engineer", text: "Mock-ups, testing and validation" },
      { role: "Computational / BIM Engineer", text: "Analysis support and digital workflows" },
      { role: "Code & Fire Compliance", text: "Standards, specifications and review" },
    ],
    note: "Representative engineering structure. Specialist analysis resources are assigned according to project complexity.",
  },
  {
    key: "consultancy",
    label: "Consultancy",
    title: "Consultancy organisation",
    description: "Advisory and client-facing resources for reports, specifications and technical reviews.",
    lead: { role: "Consultancy Director", text: "Strategic advisory and client liaison" },
    middle: [
      { role: "Project Manager", text: "Programme, scope and deliverables" },
      { role: "Technical Review Lead", text: "Design review and peer checking" },
      { role: "Specification & Sustainability Lead", text: "Specifications, codes and ESG alignment" },
    ],
    team: [
      { role: "Due Diligence / Peer Review", text: "Independent assessments and reviews" },
      { role: "Condition Assessment", text: "Forensic, diagnostic and remedial advice" },
      { role: "Tender / Procurement Support", text: "Technical schedules and bid review" },
      { role: "Client Coordination & Reporting", text: "Meetings, workshops and reporting" },
    ],
    note: "Representative consultancy structure. Resources are tailored to the advisory scope and procurement route.",
  },
  {
    key: "site",
    label: "Site supervision",
    title: "Site supervision organisation",
    description: "Construction-stage resources for quality assurance, coordination, testing and close-out.",
    lead: { role: "Site Supervision Lead", text: "Resident façade engineering oversight" },
    middle: [
      { role: "Senior Site Façade Engineer", text: "Daily technical supervision" },
      { role: "QA / QC Lead", text: "Compliance, inspections and records" },
      { role: "Interface Coordination Lead", text: "Trades, access and installation interfaces" },
    ],
    team: [
      { role: "Site Inspectors", text: "Installation surveillance and punch lists" },
      { role: "Material / Mock-up Inspector", text: "MIR, samples and mock-up verification" },
      { role: "Testing & Commissioning", text: "Field testing and performance verification" },
      { role: "NCR / Handover Reporting", text: "Close-out, reporting and documentation" },
    ],
    note: "Representative site supervision structure. Staffing levels vary by site progress, work fronts and contractor packages.",
  },
];

export const leader = {
  name: "Crisanto Fadel",
  title: "Lead Façade Consultant · Project Director",
  photo: "/images/team/crisanto-fadel.jpg",
  regions: "Middle East, Asia, Europe, North America and East Africa",
  credentials: [
    { short: "MCIBSE", long: "Member, Chartered Institution of Building Services Engineers" },
    { short: "MSFE", long: "Member, Society of Façade Engineers" },
    { short: "Assoc. AIA", long: "Associate, American Institute of Architects" },
    { short: "PMP", long: "Project Management Professional; member of the PMI UAE Chapter" },
    { short: "LEED AP BD+C", long: "LEED Accredited Professional, Building Design + Construction" },
    { short: "LEED GA", long: "LEED Green Associate" },
  ],
  education: [
    "Master of Business Administration (MBA)",
    "Master of Program Management",
    "B.S. Architecture",
    "B.S. Civil Engineering",
  ],
  bio: [
    "Crisanto Fadel is a designer, engineer, consultant and project manager with more than 20 years of professional experience in the façade engineering and construction industry. He has designed and managed some of the world's most iconic and complex façade projects, bringing together technical expertise, leadership and project management.",
    "He holds an MBA and is certified in PMP and LEED AP. He is an Associate of the American Institute of Architects (AIA) and a Member of the Society of Façade Engineers (MSFE). His understanding of façade systems, materials, structural systems, energy efficiency and international building codes lets him deliver innovation, quality and efficiency on every project.",
    "His work runs from concept through tender and construction support. He specialises in envelope performance, structural and building physics coordination, specification, system validation, complex glazing, mock-up testing and practical site delivery.",
  ],
  recentRoles: [
    {
      project: "Bishoftu International Airport",
      place: "Ethiopia",
      period: "2025",
      role: "Senior Façade Consultant",
      text: "Engineering leadership, system strategy and technical review for a major terminal, roof and canopies.",
    },
    {
      project: "DIFC Zabeel Phase 1",
      place: "UAE",
      period: "2024",
      role: "Façade engineering and technical support",
      text: "Concept strategy, typology validation, performance criteria and maintainability for a mixed-use district.",
    },
    {
      project: "Trojena Slope Residences",
      place: "KSA",
      period: "2023",
      role: "Façade engineering support",
      text: "System strategy, criteria, preliminary structural, thermal and acoustic review for a mountain hotel and residences.",
    },
    {
      project: "KL-118 Tower",
      place: "Malaysia",
      period: "2016–2022",
      role: "Project Design Manager",
      text: "Design leadership, system validation, design risk and site coordination for the unitised curtain wall.",
    },
  ],
  involvement: [
    "Bishoftu International Airport, Ethiopia",
    "DIFC Zabeel Phase 1, Dubai",
    "Trojena Slope Residences, KSA",
    "Burj Khalifa, Dubai",
    "World Trade Centre, Qatar",
    "National Library, Qatar",
    "City Walk, Dubai",
    "The Address, Dubai",
    "Nakheel Mall, Dubai",
    "BurJuman Mall Refurbishment, Dubai",
    "MERAAS Box Park Dome, Dubai",
    "WKT Kowloon Station, Hong Kong",
    "KL-118, Malaysia",
    "China Medical Clinic, Taiwan",
    "NEOM Assets, KSA",
    "ARAMCO Dammam Stadium, KSA",
    "Cadolini Complex, Italy",
    "New York Museum, USA",
    "Alpha Bank, Greece",
    "Iconic Tower, Dubai",
    "Indorama, Dubai",
    "Dubai Canal Tower",
    "North Island, Dubai",
    "Arada Downtown Hotel, Dubai",
  ],
};

export const researchThemes = [
  "Glass breakage and climatic loads",
  "Vapour control and heat transfer",
  "Embodied carbon and sustainability",
  "Structural behaviour and bent glass",
  "Façade standards and technical reviews",
];

export type WorkSample = { file: string; title: string; width: number; height: number };

export const workSamples: Array<{ title: string; text: string; items: WorkSample[] }> = [
  {
    title: "Architectural hand sketches",
    text: "Freehand studies of form, composition and architectural character.",
    items: [
      { file: "architectural-perspective", title: "Architectural perspective", width: 574, height: 383 },
      { file: "tower-study", title: "Tower study", width: 352, height: 627 },
      { file: "classical-study", title: "Classical architectural study", width: 403, height: 604 },
    ],
  },
  {
    title: "Façade engineering sketches",
    text: "Conceptual studies of system interfaces, connections and envelope detailing.",
    items: [
      { file: "interface-study", title: "Interface study", width: 515, height: 462 },
      { file: "vertical-detail", title: "Vertical detail", width: 320, height: 610 },
      { file: "section-study", title: "Section study", width: 301, height: 456 },
      { file: "connection-study", title: "Connection study", width: 512, height: 362 },
    ],
  },
  {
    title: "Technical system development",
    text: "Selected hand-developed and annotated façade engineering details.",
    items: [
      { file: "stone-cladding-unitized-curtain-wall", title: "Stone cladding / unitised curtain wall", width: 804, height: 536 },
      { file: "overhead-glazing-cladding", title: "Overhead glazing / cladding", width: 683, height: 457 },
      { file: "acoustic-panel-section", title: "Acoustic panel section", width: 1001, height: 563 },
    ],
  },
  {
    title: "Shop drawings & BIM",
    text: "Construction-oriented documentation and coordinated digital models.",
    items: [
      { file: "kl-118-stack-joint", title: "KL-118 stack joint", width: 1001, height: 799 },
      { file: "kl-118-mullion", title: "KL-118 mullion", width: 977, height: 602 },
      { file: "revit-bim-model", title: "Revit BIM model, Qatar National Library", width: 504, height: 359 },
      { file: "revit-bracket-family", title: "Revit bracket family", width: 407, height: 318 },
      { file: "shop-drawing-detail", title: "Shop drawing detail", width: 478, height: 339 },
    ],
  },
];

export const enquiryServices = [
  ...services.map((s) => s.title),
  "Peer review / due diligence",
  "Something else",
];
