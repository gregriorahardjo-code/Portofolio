export const caseStudies = [
  {
    slug: "ultrasonic-horn",
    category: "Project 03 · Oak Ridge National Laboratory",
    title: "Modal and Harmonic Analysis for Ultrasonic Fatigue Test",
    purpose:
      "Design samples and amplifying horns for ultrasonic fatigue tests, and figure out why past designs failed.",
    stats: [
      { value: "99.3%", label: "of theoretical max gain in FEA", note: "Ti-6Al-4V ultrasonic amplifying horn" },
      { value: "95%", label: "FEA agreement", note: "ANSYS material properties calibrated to past experiments" },
      { value: "20 kHz", label: "horns & samples tuned", note: "Python transfer-matrix solver independently verified the ANSYS results" },
    ],
    gallery: [
      { src: "fatigue-test-machine.jpg", caption: "Ultrasonic fatigue test machine" },
      { src: "horn-iterations.jpg", caption: "Horn geometry iterations in SolidWorks" },
      { src: "fea-render-1.jpg", caption: "Modal FEA: working design, 19,977 Hz" },
      { src: "fea-render-2.jpg", caption: "Modal FEA: a non-working bending mode" },
      { src: "solver-output-ti.jpg", caption: "Ti-6Al-4V transfer-matrix solver output" },
      { src: "solver-output-al.jpg", caption: "Al 6061 transfer-matrix solver output" },
    ],
    videos: [
      { src: "working-design.mp4", caption: "Working design — clean axial mode at 19,977 Hz" },
      { src: "not-working-design.mp4", caption: "Not working — bending mode at 19,666 Hz" },
    ],
    learned: [
      "The designs that worked were the ones whose natural frequencies reached 20,000 Hz",
      "The most optimal designs had a high gain, a cosine curve, and near-identical cylinder lengths",
      "For ultrasonic fatigue tests, maximizing gain matters more than stress location when designing amplifying horns",
      "Stress node location doesn't determine energy transfer — the less material, the higher the natural frequency",
    ],
  },
  {
    slug: "hea-sintering",
    category: "Project 04 · Oak Ridge & Argonne National Laboratories",
    title: "In-Situ Analysis of the Effect of H₂ on High-Entropy Alloys During Sintering",
    purpose: "See the effects of hydrogen on high-entropy alloys during sintering.",
    stats: [
      { value: "~15%", label: "faster diffusion with TiH₂", note: "Ti-Nb-Ta-Zr high-entropy alloy during sintering" },
      { value: "1200°C", label: "in-situ diffraction", note: "Measured while heating at Oak Ridge and Argonne" },
      { value: "Denser", label: "final part", note: "Adding TiH₂ improved densification" },
    ],
    gallery: [
      { src: "ornl-furnace-view.jpg", caption: "Oak Ridge: furnace view & live data" },
      { src: "ornl-control-room.jpg", caption: "Oak Ridge: control room" },
      { src: "research-team.jpg", caption: "Research team" },
      { src: "argonne-beamline-hall.jpg", caption: "Argonne: beamline hall" },
      { src: "argonne-sample-mount.jpg", caption: "Argonne: sample mount" },
      { src: "saxs-pattern.jpg", caption: "Small-angle X-ray scattering" },
      { src: "neutron-diffraction.jpg", caption: "Neutron diffraction, with and without H₂" },
    ],
    learned: [
      "Synchrotron X-ray diffraction: as sintering progresses, rings turn from solid lines into dots — meaning the grains are growing",
      "Neutron diffraction with H₂ shows wider lines, meaning atoms diffused faster and reflected more neutrons",
      "Synchrotron beams (Argonne) are fast and sharp but only probe the surface; neutron beams (Oak Ridge) are slower but reach deeper inside a material",
    ],
  },
  {
    slug: "cfrp-seawater",
    category: "Project 02 · Texas A&M ACTOR Lab",
    title: "CFRP Epoxy and Vinyl Ester Mechanical Properties After Immersion in Artificial Seawater",
    purpose: "Evaluate the effect of seawater (3.5% NaCl) on CFRP mechanical properties.",
    stats: [
      { value: "+5% / −3%", label: "tensile strength after immersion", note: "Epoxy gained 5%, vinyl ester lost 3%" },
      { value: "6.29×10⁻⁷", label: "epoxy diffusion coefficient (mm²/s)", note: "Vinyl ester: 3.13×10⁻⁶ mm²/s, both from Fickian fits and within literature ranges" },
      { value: "150+", label: "samples made by hand layup", note: "Refined drying and tensile methods cut variation in weight-gain and stiffness data by 10%" },
    ],
    gallery: [
      { src: "layup.jpg", caption: "Laying up carbon fiber plies" },
      { src: "peel-ply.jpg", caption: "Peel ply & breather layers" },
      { src: "racked-for-immersion.jpg", caption: "Samples racked for immersion" },
      { src: "hydrolytic-bath.jpg", caption: "Hydrolytic bath (3.5% NaCl)" },
      { src: "weighing.jpg", caption: "Weighing on analytical balance" },
      { src: "measuring-dimensions.jpg", caption: "Measuring dimensions with calipers" },
      { src: "weight-gain-chart.jpg", caption: "Weight gain over 50 days, Fickian fit" },
    ],
    learned: [
      "How to find the diffusion rate and time to maximum saturation",
      "Use sandpaper in compression tests so samples don't slip; tabs are essential to prevent slip in tensile tests",
      "Different machines can give different results — standardizing setup matters as much as the test itself",
    ],
  },
  {
    slug: "onyx-void",
    category: "Project 01 · Independent Study",
    title: "3D Printed Onyx Void Quantification",
    purpose: "Evaluate the relationship between voids and compression mechanical properties.",
    stats: [
      { value: "8.1%", label: "Onyx void fraction, dry", note: "Full specimen; cut region 9.8%" },
      { value: "11.6%", label: "Onyx after 49 days immersed", note: "+3.5 pts (full), +1.9 pts (cut) vs. dry" },
      { value: "15.7%", label: "Onyx CF void fraction, dry", note: "+7.6 pts (full), +2.3 pts (cut) vs. Onyx" },
    ],
    gallery: [
      { src: "scanned-sample.jpg", caption: "Scanned Onyx sample" },
      { src: "void-map-trial1.jpg", caption: "3D void map, trial 1" },
      { src: "onyx-dry-void-map.jpg", caption: "Onyx dry: 3D void map" },
      { src: "onyx-dry-slices.jpg", caption: "Onyx dry: slice views & void volume" },
      { src: "onyx-wet-void-map.jpg", caption: "Onyx wet: 3D void map" },
      { src: "onyx-cf-void-map.jpg", caption: "Onyx carbon fiber dry: 3D void map" },
    ],
    learned: [
      "Image spacing, slice thickness, and cut orientation all change the measured void fraction",
      "Smoothing and island parameters removed noise while keeping real data — void fraction readings moved from 20% down to 8% once verified against literature",
      "Self-taught micro-CT segmentation software; used Texas A&M's High Performance Research Computing servers since local hardware couldn't handle the files",
    ],
  },
  {
    slug: "iris",
    category: "Project 05 · Aggies Create Incubator",
    title: "Autonomous Surgical Light (IRIS)",
    purpose: "Build the first surgical light that follows hand movement.",
    stats: [
      { value: "1st of 10", label: "teams at Aggies Create", note: "Plus $500 from the investor pitch" },
      { value: "Live", label: "hand tracking", note: "The prototype light follows the user's hand movement" },
      { value: "3", label: "disciplines on the team", note: "Mechanical, biomedical, and electrical engineers" },
    ],
    gallery: [
      { src: "concept-articulated-arm.jpg", caption: "Early concept: articulated arm" },
      { src: "robotic-arm-design.jpg", caption: "Robotic arm design" },
      { src: "prototype-showcase.jpg", caption: "Prototype at the showcase" },
      { src: "prototype-in-lab.jpg", caption: "Prototype in the lab" },
      { src: "good-bull-pitch-win.jpg", caption: "1st place, Good Bull Pitch — Spring 2026" },
    ],
    videos: [
      { src: "second-prototype-live-demo.mp4", caption: "Second prototype — live demo" },
      { src: "second-prototype-hand-tracking.mp4", caption: "Second prototype — camera tracking the hand" },
    ],
    learned: [
      "The original design was stuttering due to programming issues, not the mechanical design",
      "Designed the arm in SolidWorks, manufactured by laser cutting and 3D printing, and assembled it",
      "Next design adds a pan-and-tilt mechanism with spur and bevel gears, plus a camera mounted on the light",
    ],
  },
  {
    slug: "astra-honda",
    category: "Project 06 · Astra Honda Motor",
    title: "Astra Honda Motor — Motorcycle Engine Manufacturing",
    purpose: "Manufacturing engineering internship on a motorcycle engine production line.",
    stats: [
      { value: "$16K/yr", label: "saved on compressed air", note: "Air valves so idle machines stop wasting air" },
      { value: "30%", label: "manpower optimized per line", note: "Excel Gantt-based time-motion study" },
      { value: "−10%", label: "noise", note: "Noise dampeners installed with the maintenance team" },
    ],
    gallery: [
      { src: "jig-pin-concept.jpg", caption: "Jig pin concept in SolidWorks (not exact design)" },
      { src: "with-interns.jpg", caption: "With fellow interns at Astra Honda" },
    ],
    learned: [
      "Gantt charts for line balancing, and the motorcycle engine manufacturing process end to end",
      "Time studies to adjust parameters (RPM, cutting speed, tool switch time) and test machining order combinations",
      "Redesigned a jig pin from round to diamond — keeps the product's tolerances while making it easier for operators to load",
    ],
  },
  {
    slug: "pumpkin-trebuchet",
    category: "Side project",
    title: "Pumpkin Trebuchet",
    purpose: "Launch 10 lb pumpkins 50 feet.",
    stats: [],
    gallery: [
      { src: "trebuchet.jpg", caption: "The trebuchet" },
      { src: "demo-1.jpg", caption: "Demo day" },
      { src: "demo-2.jpg", caption: "Demo day" },
    ],
    learned: [],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug);
}
