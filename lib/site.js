// Home-page content. Follows the updated resume.
export const software = [
  "SolidWorks",
  "ANSYS",
  "Python",
  "MATLAB",
  "3D Slicer",
  "MS Excel",
  "MS Word",
];

export const labFab = [
  "Tensile & Compression Testing",
  "Micro-CT Analysis",
  "Hand Layup",
  "3D Printing",
  "Laser Cutting",
  "GD&T",
];

export const ansysTypes = ["Modal", "Harmonic", "Static Structural", "Random Vibration"];

export const clubs = ["PERMIAS (Treasurer)", "ASME", "Corps Basketball Team", "FOCUS", "PhilSA"];

export const education = {
  school: "Texas A&M University",
  degree: "B.S. in Mechanical Engineering",
  date: "Expected May 2028",
  gpa: "3.62 / 4.00",
};

export const experience = [
  {
    role: "Undergraduate Researcher (ONR-Funded)",
    org: "Texas A&M ACTOR Lab",
    location: "College Station, TX",
    date: "January 2025 – Present",
    bullets: [
      "Fabricate 100+ carbon fiber samples by hand layup and tensile test 2–3 from every batch for quality",
      "Corrected Young's modulus from ~33 to ~50 GPa by adding tabs that stop slipping in the grips",
      "Immersed samples 350+ days: 0.8% weight gain and ~0% size change",
      "Standardized testing across 3 machines, removing a 20% stiffness overestimate",
      "Void analysis of 3D-printed Onyx with micro-CT: 8.1% (Onyx) vs. 15.7% (CF Onyx)",
    ],
    href: "/projects/cfrp-seawater",
  },
  {
    role: "Research Intern",
    org: "Oak Ridge National Laboratory",
    location: "Oak Ridge, TN",
    date: "May 2026 – July 2026",
    bullets: [
      "Optimized a Ti-6Al-4V amplifying horn, raising displacement gain 46% (2.76× to 4.03×)",
      "Modal and harmonic FEA in ANSYS, cross-checked with a Python Webster-horn model within 2%",
      "Calibrated FEA material properties against a past horn for 99% agreement",
    ],
    href: "/projects/ultrasonic-horn",
  },
  {
    role: "Manufacturing Engineering Intern",
    org: "Astra Honda Motor",
    location: "Jakarta, Indonesia",
    date: "May 2025 – August 2025",
    bullets: [
      "Saved ~$16,000 a year with automatic air valves, measured over a 2-week trial",
      "Rebalanced a production line from 10 to 7 operators using a time-motion study",
      "Started procurement of a drill-sharpening jig, allowing tool changes every 1,200 drills",
    ],
    href: "/projects/astra-honda",
  },
];

export const leadership = {
  role: "Scholastics and Athletics Sergeant",
  org: "Corps of Cadets",
  location: "College Station, TX",
  date: "August 2024 – Present",
  bullets: [
    "30+ hours a week with the Corps, alongside a full engineering course load and research",
    "Lead athletic training for 70+ cadets twice weekly, placing 2nd of 40+ units across 4 intramural sports",
    "Run academic mentoring for underclassmen, raising unit GPA from 2.5 to 3.0",
  ],
};

export const publications = [
  {
    authors: "O. El Arwadi, G. Rahardjo, A. Muliana, et al.",
    title: "Mechanical Response of Additively Manufactured Carbon Fiber–Nylon Composites Under Compression and Hydrostatic Loading",
  },
  {
    authors: "O. El Arwadi, G. Rahardjo, A. Muliana",
    title:
      "Hydrolytic and Hydrostatic Degradation of Carbon Fiber/Vinyl Ester and Epoxy Composites in Simulated Seawater: Mechanical Response After Long-Term Immersion",
  },
];

// skill -> projects where it was used: [label, slug]
const horn = ["Horn", "ultrasonic-horn"];
const seawater = ["Seawater", "cfrp-seawater"];
const voids = ["Voids", "onyx-void"];
const panel = ["Panel", "sandwich-panel"];
const hinge = ["Hinge", "deployable-hinge"];
const iris = ["IRIS", "iris"];
const billboard = ["Billboard", "billboard-column"];
const ml = ["ML model", "ded-ml-model"];

export const skillProof = {
  SolidWorks: [horn, panel, hinge, iris],
  ANSYS: [horn, panel, hinge],
  Python: [horn, billboard, ml],
  MATLAB: [hinge],
  "3D Slicer": [voids],
  "Tensile & Compression Testing": [seawater, voids],
  "Micro-CT Analysis": [voids],
  "Hand Layup": [seawater],
  "3D Printing": [iris],
  "Laser Cutting": [iris],
  "GD&T": [iris],
};

// Shown on the publications slide. Quoted with the writer's permission.
export const recommendation = {
  quote:
    "I have been consistently impressed by his exceptional research abilities, work ethics, and leadership in both scholarly and professional settings.",
  name: "Dr. Anastasia Muliana",
  role: "Professor of Mechanical Engineering, Texas A&M University",
  context: "My research advisor in the ACTOR Lab",
};

// Shown on the "Industry and Corps" slide. Quoted with the writer's permission.
export const leadershipQuote = {
  quote: "Gregorio Rahardjo is one of the most capable and dedicated students I have ever met.",
  name: "Paul Simanjuntak",
  role: "Mathematics faculty, Texas A&M University",
  context: "Knows me through the Indonesian student organization",
};

export const links = {
  email: "rahardjo_1207@tamu.edu",
  linkedin: "https://www.linkedin.com/in/gregorio-rahardjo",
  github: "https://github.com/gregriorahardjo-code",
};

// About slide. project = number of the project that backs it up.
export const capabilities = [
  {
    title: "Testing & Characterization",
    what: "Tensile and compression tests, micro-CT scans, and a year of soaking samples in salt water.",
    fact: "3 test machines cross-checked, 20% stiffness error removed",
    project: "02",
  },
  {
    title: "Composites Fabrication",
    what: "Carbon fiber laid up by hand, with tabs added so samples don't slip in the grips.",
    fact: "100+ samples made",
    project: "02",
  },
  {
    title: "Manufacturing Process",
    what: "Timing the work on a factory floor, then finding the waste in people, air, and tools.",
    fact: "10 → 7 operators, ~$16,000 a year in air",
    project: "08",
  },
  {
    title: "Structural Analysis",
    what: "Hand calculations checked against ANSYS: modal, harmonic, static, and random vibration.",
    fact: "Satellite panel, 356 Hz against a 100 Hz requirement",
    project: "04",
  },
];
