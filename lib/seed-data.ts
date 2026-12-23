// Starting content for the database, taken from the two RED portfolios.
// Used only by `npm run db:seed`; after that, everything is edited in /admin.

type SeedImage = { file: string; width: number; height: number; caption?: string };

export type SeedProject = {
  slug: string;
  title: string;
  location: string;
  category: "DESIGN_ENGINEERING" | "CONTRACTING" | "CONSULTANCY";
  scope: string;
  role?: string;
  summary?: string;
  challenge?: string;
  solutions?: string[];
  featured?: boolean;
  images: SeedImage[];
};

const consultancy = (
  slug: string,
  title: string,
  location: string,
  size: [number, number],
): SeedProject => ({
  slug,
  title,
  location,
  category: "CONSULTANCY",
  scope: "Façade consultancy, design reports and technical specification",
  role: "Façade consultant",
  summary:
    "Consultancy assignment covering façade design reports and technical specifications, carried out by RED leadership in a prior professional role.",
  images: [{ file: slug, width: size[0], height: size[1] }],
});

export const seedProjects: SeedProject[] = [
  {
    slug: "burj-khalifa-development",
    title: "Burj Khalifa Development: Podium & Office Annex",
    location: "Dubai, UAE",
    category: "DESIGN_ENGINEERING",
    scope: "Podium and office annex: curtain wall to stone cladding interfaces",
    role: "Façade design and engineering",
    summary:
      "Detailing of the interface between the stone cladding and the unitised curtain wall sill at the Podium and Office Annex of the Burj Khalifa development.",
    challenge:
      "The interface between the stone cladding and the unitised curtain wall sill details at the Podium and Office Annex presents several common challenges, including differential movement, waterproofing failures, thermal bridging and constructability issues.",
    solutions: [
      "Provide a flexible movement joint between the stone cladding and the curtain wall.",
      "Use drained and ventilated cavities instead of relying on sealants.",
      "Ensure proper thermal breaks to avoid condensation and heat loss.",
      "Design a clear drainage path from the curtain wall sill through the stone cladding.",
      "Allow for adjustable fixings to accommodate construction tolerances.",
    ],
    featured: true,
    images: [
      { file: "burj-khalifa-development", width: 937, height: 511, caption: "Office annex, podium and main entrance façade" },
      { file: "burj-khalifa-development-sill-detail", width: 346, height: 520, caption: "Vertical sill detail: stone cladding to unitised curtain wall interface" },
      { file: "burj-khalifa-development-section", width: 423, height: 636, caption: "Interface section study" },
    ],
  },
  {
    slug: "fairmont-al-bahr-hotel",
    title: "Fairmont Al Bahr Hotel",
    location: "Abu Dhabi, UAE",
    category: "DESIGN_ENGINEERING",
    scope: "13 m structural glass wall with concealed support",
    role: "Façade design and engineering",
    summary:
      "A 13-metre structural glass wall designed to read as one clear plane, with no visible patches, fittings or structural support.",
    challenge:
      "Design a 13-metre structural glass wall without visible patches, fittings or structural support. The primary concerns were stability against wind and seismic forces, managing deflection and thermal expansion, and achieving a seamless appearance without compromising safety.",
    solutions: [
      "Laminated glass fins on SGP interlayer, 32 mm to 50 mm minimum thickness.",
      "Low-iron glass to minimise tint and enhance transparency.",
      "Anti-reflective coating for improved optical clarity.",
      "Toggle clips on structural silicone butt joints to eliminate visible metal elements.",
      "A concealed stainless steel structural support system.",
      "Flexible silicone joints to absorb movement.",
    ],
    featured: true,
    images: [
      { file: "fairmont-al-bahr-hotel", width: 497, height: 292, caption: "Fairmont Al Bahr Hotel, Abu Dhabi" },
      { file: "fairmont-al-bahr-hotel-glass-fin-sketch", width: 585, height: 448, caption: "Isometric view: glass fin and concealed stainless steel support" },
      { file: "fairmont-al-bahr-hotel-glass-wall", width: 393, height: 645, caption: "Low-iron structural glass wall" },
      { file: "fairmont-al-bahr-hotel-horizontal-detail", width: 701, height: 451, caption: "Horizontal typical details: vision glass" },
    ],
  },
  {
    slug: "world-trade-centre-doha",
    title: "World Trade Centre Doha",
    location: "Doha, Qatar",
    category: "DESIGN_ENGINEERING",
    scope: "Inclined overhead glazing and copper soffit cladding",
    role: "Façade design and engineering",
    summary:
      "Soffit glazing and cladding in a 0.7 mm copper sheet sandwich panel, fixed through spider arms and fittings, on a coastal site in Doha.",
    challenge:
      "Design soffit glazing and cladding made of 0.7 mm copper sheet sandwich panels fixed through spider arms and fittings. The façade is located along the coastline of Doha.",
    solutions: [
      "The system supports its own weight while resisting wind uplift and lateral forces; because the soffit is inclined, wind suction effects are significant.",
      "Different materials expand at different rates, so gaps and flexible joints were allowed for.",
      "Tempered laminated double-glazed units to withstand loads and provide safety.",
      "Copper cladding with adequate stiffness to prevent bending and oil canning.",
      "Coated or fritted overhead glass to control light diffusion and unwanted glare.",
    ],
    featured: true,
    images: [
      { file: "world-trade-centre-doha", width: 525, height: 470, caption: "Actual installation of panels" },
      { file: "world-trade-centre-doha-section", width: 729, height: 486, caption: "Horizontal section details" },
      { file: "world-trade-centre-doha-glass-cladding", width: 835, height: 556, caption: "Horizontal glass and cladding details" },
      { file: "world-trade-centre-doha-3d", width: 473, height: 341, caption: "CAD-generated 3D simulation" },
    ],
  },
  {
    slug: "qatar-national-library",
    title: "Qatar National Library",
    location: "Doha, Qatar",
    category: "DESIGN_ENGINEERING",
    scope: "BIM leadership, curved glazing, LOD 300–400",
    role: "BIM lead",
    summary:
      "BIM delivery of the façade package, from planning and coordination through LOD 300 and LOD 400 models to curved glass installation.",
    challenge:
      "Building Information Modelling (BIM), newly introduced to the AEC sector at the time (2011), was required for the façade project.",
    solutions: [
      "Spearheaded the planning, execution and coordination of the BIM requirements.",
      "Developed the LOD 300 and LOD 400 models, including family creation, modelling and clash review.",
    ],
    featured: true,
    images: [
      { file: "qatar-national-library", width: 525, height: 470, caption: "Completed curved glazing" },
      { file: "qatar-national-library-revit-model", width: 619, height: 439, caption: "Revit-generated BIM model" },
      { file: "qatar-national-library-bracket-family", width: 438, height: 343, caption: "Revit-generated bracket family" },
      { file: "qatar-national-library-shop-drawing", width: 666, height: 472, caption: "Shop drawing details" },
      { file: "qatar-national-library-elevation", width: 571, height: 406, caption: "Façade elevation and section" },
      { file: "qatar-national-library-installation", width: 422, height: 310, caption: "Curved glass installation" },
    ],
  },
  {
    slug: "city-walk-dubai",
    title: "City Walk",
    location: "Dubai, UAE",
    category: "DESIGN_ENGINEERING",
    scope: "Skylight spanning independent buildings",
    role: "Façade design and engineering",
    summary:
      "A skylight that spans several independent buildings, designed to accommodate differential movement and settlement while staying weathertight.",
    challenge:
      "Because the skylight spans multiple independent buildings, differential movement had to be considered: the buildings and skylight materials expand and contract at different rates with temperature. Each building can also settle differently over time. As the buildings move independently, the integrated gutter and downspout needed flexible joints, with seals that do not deteriorate over time.",
    solutions: [
      "A hinged connection at one end, allowing independent movement in all directions.",
      "A fixed, rigid connection at the other end to carry the loads.",
      "A modular panel system on a flexible aluminium substructure.",
      "Expansion gaskets and overlapping panels to keep the skylight weathertight while allowing movement.",
    ],
    featured: true,
    images: [
      { file: "city-walk-dubai", width: 525, height: 470, caption: "City Walk, Dubai" },
      { file: "city-walk-dubai-skylight-section", width: 843, height: 474, caption: "Building skylight section" },
      { file: "city-walk-dubai-skylight-detail", width: 447, height: 670, caption: "Typical skylight detail on a flexible aluminium frame" },
      { file: "city-walk-dubai-expansion-detail", width: 637, height: 358, caption: "Expansion detail" },
      { file: "city-walk-dubai-movement-detail", width: 604, height: 340, caption: "Movement detail" },
    ],
  },
  {
    slug: "meraas-box-park-dome",
    title: "Geodesic Dome, MERAAS Box Park",
    location: "Dubai, UAE",
    category: "DESIGN_ENGINEERING",
    scope: "Concealed nodes and acoustic panels (STC 60 target)",
    role: "Façade design and engineering",
    summary:
      "A geodesic dome with concealed framing and node connections, clad in high-performance acoustic panels targeting STC 60.",
    challenge:
      "Design a geodesic dome structure with concealed framing and node connections. The system had to be designed with high-performance acoustic panels (STC 60).",
    solutions: [
      "To reach STC 60, dense multilayer panels with acoustic insulation of 80–150 kg/m³ and more than 100 mm thick.",
      "A white solid aluminium outer sheet and a black perforated aluminium inner sheet fastened to the steel frame and nodes, decoupled so sound vibration does not travel through the structure.",
      "A viscoelastic soundproofing membrane between layers, converting sound vibration into heat and damping noise across a wide frequency range.",
      "All gaps sealed with acoustic sealant and gaskets to prevent leaks.",
    ],
    images: [
      { file: "meraas-box-park-dome", width: 525, height: 470, caption: "Installed panels, nodes and frame" },
      { file: "meraas-box-park-dome-acoustic-section", width: 1111, height: 625, caption: "Acoustic panel section detail" },
      { file: "meraas-box-park-dome-node", width: 395, height: 318, caption: "Steel node to frame connection" },
    ],
  },
  {
    slug: "kl-118-tower",
    title: "KL-118 Tower Development",
    location: "Kuala Lumpur, Malaysia",
    category: "DESIGN_ENGINEERING",
    scope: "Supertall unitised curtain wall, spire, podium and rainscreen",
    role: "Lead Designer, then Project Design Manager",
    summary:
      "Design management at supertall scale: unitised curtain wall, spire, podium, rainscreen, BMU interfaces, PMU development and production coordination.",
    challenge:
      "Appointed Lead Designer, then promoted to Project Design Manager, to oversee system development, shop drawings, BIM works, material submissions, production in China, and design management and coordination with the project team in Malaysia.",
    solutions: [
      "Led the system development, preparing sketches for the unitised curtain wall, corners, interfaces, BMU, spire, podium façade and rainscreen system.",
      "Reviewed shop drawing submissions, production details and BIM works.",
      "Led the PMU design and development.",
      "Managed scope changes, costs, schedules and variation orders.",
    ],
    featured: true,
    images: [
      { file: "kl-118-tower", width: 817, height: 560, caption: "Installed panels at level 90" },
      { file: "kl-118-tower-l118", width: 801, height: 305, caption: "Installed panels at level 118" },
      { file: "kl-118-tower-stack-joint", width: 774, height: 553, caption: "Typical stack joint detail" },
      { file: "kl-118-tower-mullion", width: 492, height: 738, caption: "Typical mullion detail" },
    ],
  },
  {
    slug: "al-mas-tower",
    title: "Al Mas Tower",
    location: "Dubai, UAE",
    category: "CONTRACTING",
    scope: "Podium corner canopy",
    role: "Contractor-side technical support",
    summary: "Shop drawing development for the corner canopy of the podium.",
    images: [{ file: "al-mas-tower", width: 327, height: 470 }],
  },
  {
    slug: "sharjah-sail-tower",
    title: "Sharjah Sail Tower",
    location: "Sharjah, UAE",
    category: "CONTRACTING",
    scope: "Tower corner interfaces",
    role: "Contractor-side technical support",
    summary: "Development of shop drawings for the corner interfaces of the tower façade.",
    images: [{ file: "sharjah-sail-tower", width: 326, height: 465 }],
  },
  {
    slug: "al-salam-tecom",
    title: "Al Salam TECOM",
    location: "Dubai, UAE",
    category: "CONTRACTING",
    scope: "Unitised curtain wall and perforated panels",
    role: "Contractor-side technical support",
    summary:
      "Development of shop drawings for the tower's unitised curtain wall and the perforated panels of the podium façade.",
    images: [{ file: "al-salam-tecom", width: 300, height: 456 }],
  },
  {
    slug: "burjuman-mall",
    title: "BurJuman Mall",
    location: "Dubai, UAE",
    category: "CONTRACTING",
    scope: "Glass walls, rainscreen and skylights",
    role: "Contractor-side technical support",
    summary: "Development of shop drawings for glass walls, rainscreen cladding and skylights.",
    images: [{ file: "burjuman-mall", width: 322, height: 415 }],
  },
  {
    slug: "nakheel-mall",
    title: "Nakheel Mall",
    location: "Dubai, UAE",
    category: "CONTRACTING",
    scope: "Glass wall system design",
    role: "Contractor-side technical support",
    summary: "Development of the system design for the glass walls.",
    images: [{ file: "nakheel-mall", width: 340, height: 395 }],
  },
  {
    slug: "adcb-building",
    title: "ADCB Building",
    location: "United Arab Emirates",
    category: "CONTRACTING",
    scope: "Stick curtain wall and rainscreen",
    role: "Contractor-side technical support",
    summary: "Development of shop drawings for the stick curtain wall and rainscreen cladding.",
    images: [{ file: "adcb-building", width: 306, height: 427 }],
  },
  consultancy("cosmic-gate-neom", "Cosmic Gate, NEOM", "Saudi Arabia", [410, 232]),
  consultancy("aramco-dammam-stadium", "ARAMCO Dammam Stadium", "Saudi Arabia", [410, 232]),
  consultancy("cadolini-plasmon-complex", "Cadolini Plasmon Complex", "Italy", [410, 232]),
  consultancy("ski-village-neom", "Ski Village, NEOM", "Saudi Arabia", [410, 232]),
  consultancy("prince-faisal-bin-fahd-stadium", "Prince Faisal Bin Fahd Stadium", "Saudi Arabia", [410, 232]),
  consultancy("alpha-bank-refurbishment", "Alpha Bank Refurbishment", "Greece", [410, 232]),
  consultancy("naval-row-criterion", "Naval Row Criterion", "London, United Kingdom", [394, 650]),
  consultancy("qiddiya-entertainment-complex", "Qiddiya Entertainment Complex", "Saudi Arabia", [410, 232]),
  consultancy("indorama-tower", "Indorama Tower", "Dubai, UAE", [376, 593]),
  consultancy("dubai-canal-tower", "Dubai Canal Tower", "Dubai, UAE", [419, 602]),
  consultancy("omniyat-north-island", "OMNIYAT North Island", "Dubai, UAE", [466, 601]),
  consultancy("arada-downtown-hotel", "ARADA Downtown Hotel", "Dubai, UAE", [505, 605]),
];

export const seedPublications: Array<{ year: number; title: string; outlet: string; url: string }> = [
  { year: 2022, title: "Roof Light Design: Things to Consider", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/roof-light-design-things-consider-cris-fadel/" },
  { year: 2022, title: "Understanding Glass Breakage", outlet: "WFM Media", url: "https://wfmmedia.com/understanding-glass-breakage/" },
  { year: 2022, title: "Understanding the Embodied Carbon in Building Façades", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/understanding-embodied-carbon-building-facades-cris-fadel/" },
  { year: 2023, title: "Tips for Shop Drawing Review", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/tips-shop-drawing-reviews-cris-fadel/" },
  { year: 2023, title: "Effect of Climatic Loads on IGU", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/effect-climatic-loads-igu-cris-fadel/" },
  { year: 2023, title: "Building Façade: Aesthetics and Functions", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/building-facade-aesthetics-functions-cris-fadel/" },
  { year: 2023, title: "The Significance of the Vapour Control Layer (VCL) in Curtain Wall Systems", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/significance-vapor-control-barrier-vcl-curtain-wall-systems-fadel-1f/" },
  { year: 2024, title: "Fire-Rated vs Combustible Materials", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/fire-rated-vs-combustible-materials-crisanto-fadel-pvidf/" },
  { year: 2024, title: "Heat Transfer Mechanisms Through Façades", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/heat-transfer-mechanisms-through-facades-crisanto-fadel-6vskf/" },
  { year: 2024, title: "Fenestration 101: WWR and WFR", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/fenestration-101-wwr-wfr-crisanto-fadel-taltf/" },
  { year: 2024, title: "BS vs ASTM Standards for Façade Engineering", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/bs-vs-astm-standards-fa%25C3%25A7ade-engineering-crisanto-fadel-g8ouf/" },
  { year: 2025, title: "Façade Engineering and the Sustainable Development Goals", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/facade-engineering-sustainability-development-goals-sdg-fadel-huz8f/" },
  { year: 2025, title: "Structural Behaviour of Façades", outlet: "WFM Media", url: "https://wfmmedia.com/structural-behaviour-of-facades/" },
  { year: 2025, title: "Understanding Bent Glass", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/understanding-bent-glass-crisanto-fadel-lqatf/" },
  { year: 2025, title: "Simplicity is Sustainability: Rethinking Complex Façade Design", outlet: "LinkedIn", url: "https://www.linkedin.com/pulse/simplicity-sustainability-rethinking-complex-facade-design-fadel-wo24f/" },
];

export const seedSettings = {
  email: "contact@redfacade.com",
  projectsEmail: "projects@redfacade.com",
  phone: "+971 50 582 8605",
  location: "United Arab Emirates",
  linkedinUrl: "",
  notifyEmail: "",
};
