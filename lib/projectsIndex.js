// Numbered project list used on the home page and /projects.
// cover paths are relative to /public.
export const projectsIndex = [
  {
    num: "01",
    title: "Intelligent Real-Time Illumination System",
    short: "IRIS",
    blurb:
      "An autonomous surgical light that follows hand movement. Won 1st place of 10 teams and $500 at the Good Bull Pitch.",
    cover: "/projects/iris/prototype-showcase.jpg",
    tags: ["SolidWorks", "GD&T", "DFM", "3D Printing", "Hand Tracking"],
    href: "/projects/iris",
    org: "Aggies Create Incubator",
    date: "2026",
  },
  {
    num: "02",
    title: "Ultrasonic Fatigue Horn Design",
    short: "ORNL",
    blurb:
      "Ti-6Al-4V amplifying horn tuned to 20 kHz, reaching 99.3% of theoretical max gain with 95% FEA agreement.",
    cover: "/projects/ultrasonic-horn/fea-render-1.jpg",
    tags: ["ANSYS", "Modal FEA", "Python", "Ti-6Al-4V"],
    href: "/projects/ultrasonic-horn",
    org: "Oak Ridge National Laboratory",
    date: "Summer 2026",
  },
  {
    num: "03",
    title: "In-Situ Sintering of High-Entropy Alloys",
    short: "ORNL + ANL",
    blurb:
      "Neutron and synchrotron diffraction up to 1200°C showing TiH₂ speeds up diffusion by about 15%.",
    cover: "/projects/hea-sintering/argonne-beamline-hall.jpg",
    tags: ["Neutron Diffraction", "Synchrotron", "Sintering"],
    href: "/projects/hea-sintering",
    org: "Oak Ridge and Argonne",
    date: "Summer 2026",
  },
  {
    num: "04",
    title: "CFRP Durability in Artificial Seawater",
    short: "ACTOR Lab",
    blurb:
      "Hand-layup carbon fiber plates, immersion testing, and tensile data with 10% tighter standard deviation.",
    cover: "/projects/cfrp-seawater/layup.jpg",
    tags: ["Composites", "ASTM", "Profilometry", "Tensile Testing"],
    href: "/projects/cfrp-seawater",
    org: "Texas A&M ACTOR Lab",
    date: "2025 – Present",
  },
  {
    num: "05",
    title: "Additive Manufacturing ML Model",
    short: "NSF FMRG",
    blurb:
      "Probabilistic model predicting DED laser track width in real time at a 90% confidence level.",
    cover: null,
    tags: ["Python", "Machine Learning", "DED", "NSF Data Challenge"],
    href: "/projects/ded-ml-model",
    org: "NSF Future Manufacturing Data Challenge",
    date: "July 2026",
  },
  {
    num: "06",
    title: "Research Internship 2026",
    short: "Poster + Report",
    blurb: "The summer research poster and the full written report from the 2026 internship.",
    cover: "/projects/hea-sintering/ornl-control-room.jpg",
    tags: ["Research", "Poster", "Technical Report"],
    href: "/projects/research-internship-2026",
    org: "National Laboratories",
    date: "2026",
  },
  {
    num: "07",
    title: "Motorcycle Engine Manufacturing",
    short: "Astra Honda",
    blurb: "Saved $16K a year by tracing air waste, plus a jig pin redesign and 10% lower machine noise.",
    cover: "/projects/astra-honda/with-interns.jpg",
    tags: ["Lean", "Root Cause Analysis", "SolidWorks"],
    href: "/projects/astra-honda",
    org: "Astra Honda Motor",
    date: "Summer 2025",
  },
  {
    num: "08",
    title: "3D Printed Onyx Void Quantification",
    short: "Independent",
    blurb: "CT scan void maps comparing dry, wet, and carbon-fiber-reinforced Onyx prints.",
    cover: "/projects/onyx-void/onyx-dry-void-map.jpg",
    tags: ["CT Scanning", "Additive", "Image Analysis"],
    href: "/projects/onyx-void",
    org: "Independent Study",
    date: "2025",
  },
  {
    num: "09",
    title: "Pumpkin Trebuchet",
    short: "Side project",
    blurb: "A seasonal build: design, launch tests, and slow-motion demos.",
    cover: "/projects/pumpkin-trebuchet/trebuchet.jpg",
    tags: ["Mechanisms", "Prototyping"],
    href: "/projects/pumpkin-trebuchet",
    org: "Side project",
    date: "Fall",
  },
];

export const heroStats = [
  { value: 99.3, decimals: 1, suffix: "%", label: "of theoretical max horn gain" },
  { value: 16, prefix: "$", suffix: "K", label: "saved per year at Astra Honda" },
  { value: 100, suffix: "+", label: "composite samples fabricated" },
  { value: 1, prefix: "#", label: "of 10 teams, Good Bull Pitch" },
];

export const roles = [
  "Mechanical Engineering @ Texas A&M",
  "Research Intern · ORNL & Argonne",
  "Composites Researcher · ACTOR Lab",
  "Cadet · Corps of Cadets",
];
