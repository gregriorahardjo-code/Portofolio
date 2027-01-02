// Case-study content. Numbers follow the updated resume.
// Section shape: { heading, text: [paragraphs], bullets?, images?: [{src, caption}], videos?: [{src, caption}], tip? }

export const caseStudies = [
  /* ------------------------------------------------------------ 01 */
  {
    slug: "ultrasonic-horn",
    pdfs: [
      { title: "Symposium poster (UT-ORII SMaRT, 2026)", src: "/Poster%202026.pdf", preview: "/previews/poster-2026.jpg" },
      { title: "Symposium slides", src: "/Summer%202026.pdf", preview: "/previews/summer-2026.jpg" },
    ],
    num: "01",
    category: "Oak Ridge National Laboratory · Summer 2026",
    title: "Ultrasonic Fatigue Horn Design",
    tagline: "Redesigned a metal horn so it delivers 46% more vibration to the test sample.",
    inShort:
      "Ultrasonic fatigue machines shake a metal sample about 20,000 times per second so researchers can learn in hours how it would wear out over years. A part called the horn boosts that shaking before it reaches the sample. The old horns weren't delivering enough, so I redesigned them.",
    stats: [
      { value: "+46%", label: "displacement gain", note: "From 2.76× to 4.03× after optimizing the horn shape" },
      { value: "≤ 2%", label: "model cross-check", note: "ANSYS FEA vs. my Python Webster-horn model" },
      { value: "99%", label: "calibration match", note: "FEA material properties tuned against data from a past horn" },
    ],
    sections: [
      {
        heading: "How the machine works",
        text: [
          "A piezoelectric transducer creates the vibration. A booster and then the amplifying horn make the motion bigger, and the sample sits at the end. Everything has to ring at the same pitch, 20 kHz, like a tuning fork, or the energy never makes it to the sample.",
        ],
        images: [
          { src: "fatigue-test-machine.jpg", caption: "The ultrasonic fatigue test machine at Oak Ridge" },
          { src: "horn-iterations.jpg", caption: "Horn shapes I tried in SolidWorks: exponential, conical, and cosine curves" },
        ],
      },
      {
        heading: "Why the old horns didn't work",
        text: [
          "When a horn is slightly off 20 kHz, it stops stretching along its length (the motion we want) and starts bending sideways, so the energy goes the wrong way. The original aluminum and titanium horns each sat too far from 20 kHz (about 1,000 Hz low and 700 Hz high), so they weren't working.",
        ],
        images: [
          { src: "bending-mode.jpg", caption: "Not working: the horn bends sideways at 19,666 Hz" },
          { src: "axial-mode.jpg", caption: "Working: a clean stretch along its length at 19,977 Hz" },
        ],
        videos: [
          { src: "working-design.mp4", caption: "Working design: clean axial motion" },
          { src: "not-working-design.mp4", caption: "Not working: bending motion" },
        ],
      },
      {
        heading: "Two models that check each other",
        text: [
          "I calibrated the ANSYS material properties against data from a past horn. Separately, I wrote a Python program straight from the wave equations to check the ANSYS results independently. It tries different materials (aluminum 6061 and Ti-6Al-4V) and shapes (exponential, catenoidal, cosine) and solves for the lengths that land on 20 kHz. The two models agreed within 2%, so I could trust the results.",
          "A one-dimensional model misses some 3D effects, so for the cosine horns I aimed the Python target about 2.3% high so the ANSYS design lands on 20 kHz.",
          "Using it, I also learned the first idea we tried, moving the point of highest stress to a different spot, couldn't work for these shapes. For this kind of testing, getting more motion to the sample matters more than where the stress peaks.",
        ],
        images: [
          { src: "solver-output-ti.jpg", caption: "Python solver output for the titanium horn" },
          { src: "solver-output-al.jpg", caption: "Python solver output for the aluminum horn" },
        ],
      },
      {
        heading: "Result",
        text: [
          "The best designs use a short cosine-shaped curve between two nearly equal-length cylinders. Tuned to 20 kHz they reach about 4× gain, close to the 4× limit set by the diameters. The original horns managed about 2.8×.",
          "These are simulation results. I started getting the design manufactured before my internship ended, but it was not physically tested.",
        ],
        table: {
          head: ["Horn", "Original", "Optimized"],
          rows: [
            ["Aluminum 6061", "18,967 Hz · 2.76×", "19,998 Hz · 4.03×"],
            ["Ti-6Al-4V", "20,694 Hz · 2.86×", "19,951 Hz · 4.02×"],
            ["Ti-6Al-4V v2 (original already worked)", "19,461 Hz · 4.03×", "20,000 Hz · 3.96×"],
          ],
        },
      },
    ],
    learned: [
      "A part only works if its natural frequency lands on the machine's frequency",
      "Less material means a higher natural frequency, so lengths can be tuned to hit 20 kHz",
      "Two independent models catch mistakes one model alone would miss",
      "A bigger diameter ratio means more gain, but past about 3:1 the horn starts bending sideways instead",
    ],
  },

  /* ------------------------------------------------------------ 02 */
  {
    slug: "cfrp-seawater",
    num: "02",
    category: "Texas A&M ACTOR Lab · ONR-funded · 2025 – Present",
    title: "Carbon Fiber in Seawater",
    tagline: "Testing how 350+ days in simulated seawater changes carbon fiber composites for naval structures.",
    inShort:
      "Naval structures use carbon fiber composites, and salt water slowly changes them. I make the samples by hand, soak them for 350+ days, and measure what changes: weight, size, and stiffness.",
    stats: [
      { value: "100+", label: "samples made by hand", note: "Hand layup, with tensile tests on 2–3 samples from every batch" },
      { value: "350+", label: "days of immersion", note: "Hydrostatic and hydrolytic conditions" },
      { value: "33 → 50 GPa", label: "corrected stiffness", note: "After adding tabs so samples stopped slipping in the grips" },
    ],
    sections: [
      {
        heading: "Making and soaking the samples",
        text: [
          "Plates are made layer by layer by hand, sealed under peel ply and breather cloth, pressed, and cured in an oven. Making them in-house instead of buying panels saved over $700 and let us choose the fiber direction. The samples then sit in a 3.5% salt bath, or in a pressure vessel that mimics deep water, and I weigh and measure them regularly.",
        ],
        images: [
          { src: "layup.jpg", caption: "Laying up carbon fiber plies" },
          { src: "peel-ply.jpg", caption: "Peel ply and breather layers" },
          { src: "racked-for-immersion.jpg", caption: "Samples racked for immersion" },
          { src: "hydrolytic-bath.jpg", caption: "Salt-water bath (3.5% NaCl)" },
          { src: "weighing.jpg", caption: "Weighing on an analytical balance" },
          { src: "measuring-dimensions.jpg", caption: "Measuring dimensions with calipers" },
        ],
        bullets: [
          "After 350+ days, samples showed about 0.8% weight gain and almost no change in size",
        ],
      },
      {
        heading: "Fixing bad data: why I added tabs",
        text: [
          "Early test curves had a strange kink that looked like the material changing behavior. It was really the sample slipping in the machine's grips, which made the material look softer than it is. Adding small tabs to each sample stopped the slipping and corrected the measured stiffness from about 33 GPa to about 50 GPa.",
          "I also tested the same samples on three machines. One machine overestimated stiffness by 20%, so I standardized the method after cross-checking all three.",
        ],
        images: [
          { src: "untabbed-curves.jpg", caption: "Without tabs: the curve bends, which is the sample slipping" },
          { src: "tabbed-curves.jpg", caption: "With tabs: steady climb to failure" },
          { src: "tabbed-specimen.jpg", caption: "A tabbed tensile specimen" },
        ],
      },
      {
        heading: "Early findings",
        text: [
          "After immersion, epoxy samples were about 5% stronger and vinyl ester samples about 3% weaker in tension. This work feeds a journal paper in preparation (see Publications).",
        ],
      },
    ],
    learned: [
      "Samples must be prepared the same way every time, or the data can't be compared",
      "A test machine can quietly give wrong numbers, so cross-check on more than one",
      "Drying every sample the same way (the same number of taps with the same paper towel) before weighing cut the scatter in the weight and stiffness data by about 10%",
    ],
  },

  /* ------------------------------------------------------------ 03 */
  {
    slug: "onyx-void",
    num: "03",
    category: "Texas A&M ACTOR Lab · 2026",
    title: "Hidden Voids in 3D-Printed Onyx",
    tagline: "Using micro-CT scans to measure the tiny air gaps inside 3D prints and link them to strength.",
    inShort:
      "3D-printed parts contain microscopic air pockets called voids. I scanned printed samples with a micro-CT (a 3D X-ray), measured how much of each part is void, and tied that to how the parts behave when crushed.",
    stats: [
      { value: "8.1%", label: "voids in Onyx", note: "Rising 3.5 points after 49 days of immersion" },
      { value: "15.7%", label: "voids in carbon-fiber Onyx", note: "Nearly double the plain Onyx" },
      { value: "3.2 GPa", label: "stiffness at 90°", note: "vs. 0.5–1 GPa at 0° and 45° for carbon-fiber Onyx" },
    ],
    sections: [
      {
        heading: "Scan, clean up, measure",
        text: [
          "A micro-CT scan produces a stack of slices. In 3D Slicer I mark what is void and what is material, then compute: void fraction = void volume ÷ (void volume + material volume). My laptop couldn't open the scans, so I ran the software on Texas A&M's research computing cluster, where each setting change took about five minutes.",
        ],
        images: [
          { src: "scanned-sample.jpg", caption: "A scanned Onyx sample" },
          { src: "void-map-trial1.jpg", caption: "An early 3D void map" },
          { src: "onyx-dry-void-map.jpg", caption: "Final: dry Onyx" },
          { src: "onyx-wet-void-map.jpg", caption: "Final: Onyx after 49 days in water" },
          { src: "onyx-cf-void-map.jpg", caption: "Final: carbon-fiber Onyx" },
        ],
      },
      {
        heading: "My first answer was wrong",
        text: [
          "My first measurement said 21% voids. Scan noise (random speckle) was being counted as air. Applying a median filter and removing tiny specks brought it to 8%, which is in line with published values. That gave me confidence in the cleanup.",
        ],
        images: [
          { src: "segmentation-before.jpg", caption: "Before: noise counted as voids (21%)" },
          { src: "segmentation-after.jpg", caption: "After: cleaned up (8%)" },
        ],
      },
      {
        heading: "Voids and strength",
        text: [
          "I then crushed samples printed in three directions (0°, 45°, 90°). Plain Onyx behaves the same in every direction. Adding carbon fiber changes the story: at 90° it makes the part about three times stiffer, but at 45° it can turn brittle. The scans showed why: plain Onyx splits gradually between printed lines, while carbon-fiber Onyx peels apart at layer boundaries.",
        ],
        images: [
          { src: "compression-charts.jpg", caption: "Strength and stiffness at each print direction" },
          { src: "failed-specimens.jpg", caption: "How the samples failed" },
        ],
      },
    ],
    learned: [
      "Filter settings decide the answer, so always check results against published values",
      "Print direction matters hugely once fibers are added",
      "Micro-CT lets you connect how a part is built to how it breaks",
    ],
  },

  /* ------------------------------------------------------------ 04 */
  {
    slug: "sandwich-panel",
    num: "04",
    category: "AggieSat Laboratory · December 2026 – Present",
    title: "Composite Sandwich Satellite Panel",
    tagline: "A light carbon-fiber panel that survives a rocket launch with a 3.6× stiffness margin.",
    inShort:
      "Satellites fold panels (like solar arrays) against their body for launch. During launch everything shakes violently, so the panel must be stiff enough not to resonate with the rocket. I designed a 300 × 300 mm carbon-fiber and aluminum-honeycomb panel and checked it with ANSYS. This is a computer-only analysis: the panel has not been built or tested.",
    stats: [
      { value: "3.6×", label: "stiffness margin", note: "Panel's first mode is 356 Hz against a 100 Hz requirement" },
      { value: "0.151 kg", label: "panel mass", note: "Hand calculation and ANSYS agree exactly" },
      { value: "14.1 Grms", label: "launch vibration", note: "NASA GEVS random-vibration qualification level" },
    ],
    sections: [
      {
        heading: "What a sandwich panel is",
        text: [
          "Think of an I-beam, but flat: two thin carbon-fiber skins (0.5 mm each) carry the bending, and a 10 mm aluminum honeycomb between them keeps the skins apart and carries the sideways (shear) loads. It is very stiff for almost no weight.",
        ],
        images: [
          { src: "sandwich-layers.jpg", caption: "Skins around a honeycomb core" },
          { src: "honeycomb-core.jpg", caption: "Quarter-inch aluminum honeycomb cells" },
          { src: "panel-drawing.jpg", caption: "Engineering drawing" },
        ],
      },
      {
        heading: "Trust the model before using it",
        text: [
          "Before believing any result, I checked the ANSYS model against a hand calculation. Plate theory with a correction for the soft core predicts a first resonance near 610 Hz. ANSYS gave 546 Hz when the plate edges could slide and 665 Hz when they were held fixed. The hand answer sits between the two, a good sign that the materials, bonding, and mesh are set up right.",
          "Along the way I caught real mistakes: ANSYS had filled in a wrong default for the core's shear stiffness, I once entered the payload as 1.8 kg instead of 1.8 kg per square meter (11× too heavy), and a wrong support caused a fake 0 Hz mode.",
        ],
        bullets: [
          "Mass: 0.151 kg by hand and in ANSYS",
          "Mesh check: halving element size changed the answer by only 0.24%",
          "Support force from ANSYS (242 N) matched a quick formula (Miles' equation, 243 N)",
        ],
        images: [{ src: "ansys-mass-check.jpg", caption: "ANSYS reports 0.1512 kg, matching the hand calculation" }],
      },
      {
        heading: "Surviving launch",
        text: [
          "I shook the virtual panel with NASA's standard launch spectrum (14.1 Grms). The first bending mode carries about 80% of the moving mass, so it controls the response. Faces barely feel the load. The weak spot is the foam-like core right at the bolt inserts, and the fix is standard: fill the core with potting compound there.",
        ],
        images: [
          { src: "launch-mode-1.jpg", caption: "First mode: the panel bows like a dome" },
          { src: "launch-core-shear.jpg", caption: "Core stress concentrates near the supports" },
          { src: "launch-face-stress.jpg", caption: "Skin stress stays low" },
        ],
      },
      {
        heading: "Room to make it lighter",
        text: [
          "The panel is stiffer than needed. A rough scaling estimate suggests thinner skins could save around 40% of the structure's mass, but the inserts need local reinforcement first.",
        ],
      },
    ],
    learned: [
      "Check FEA against hand calculations first; boundary conditions matter most",
      "Model the honeycomb as one solid, since modeling every cell crashed my laptop",
      "Refine the mesh and probe inward to tell real stress from numerical spikes",
    ],
  },

  /* ------------------------------------------------------------ 05 */
  {
    slug: "deployable-hinge",
    num: "05",
    category: "AggieSat Laboratory · December 2026 – Present",
    title: "Deploying the Panel: Hinge and Damper",
    tagline: "A spring hinge that unfolds the panel in orbit, and a damper that cuts the latch-up torque by 93%.",
    inShort:
      "Once in orbit, the panel unfolds on spring hinges and latches open. Left alone, it slams into the latch hard enough to break the hinge. I designed the hinge in SolidWorks, modeled the swing in MATLAB, and sized a damper to soften the landing.",
    stats: [
      { value: "−93%", label: "latch-up torque", note: "15.1 → 1.1 N·m with a rotary damper" },
      { value: "356 Hz", label: "stowed first mode", note: "With hinges attached, still 3.6× the requirement" },
      { value: "0.23 mm", label: "launch deflection", note: "Against a 6 mm gap, so nothing touches" },
    ],
    sections: [
      {
        heading: "The hinge",
        text: [
          "Two spring hinges fold the panel 180°. Aluminum brackets hold a 4 mm steel pin. During launch, hold-downs clamp the panel so only the hinges and hold-downs carry load. My first version swung 270°, so I added a stop tab, and early CAD brackets collided while folding.",
        ],
        images: [
          { src: "panel-with-hinges.jpg", caption: "Panel with two hinges" },
          { src: "folding.jpg", caption: "Folding through 180°" },
          { src: "deployed-flat.jpg", caption: "Deployed flat" },
          { src: "bracket.jpg", caption: "The aluminum hinge bracket" },
        ],
      },
      {
        heading: "Launch with real hinges",
        text: [
          "Adding the hinge brackets lowers the first resonance from 420 to 356 Hz, still 3.6× the requirement. A deflection of 0.23 mm is tiny next to the 6 mm gap. The closest margin is still core shear at the hinge inserts (a +15% margin, which passes). Refining the mesh locally changed no result by more than 10%, and the key stresses went down, so the safety margins are conservative.",
        ],
        images: [
          { src: "stowed-mode-1.jpg", caption: "Stowed mode 1 with hinges: 356 Hz" },
          { src: "stowed-core-shear.jpg", caption: "Core shear peaks at the hinge inserts" },
          { src: "stowed-bracket-stress.jpg", caption: "Stress in a hinge bracket" },
        ],
      },
      {
        heading: "The swing and the slam",
        text: [
          "In MATLAB I modeled the panel as a swinging rigid body driven by the hinge spring. With nothing to slow it, it reaches the latch at about 12 rad/s in under half a second and hits with 15 N·m of torque. Even a hand estimate puts the bracket stress near 370 MPa, above its 276 MPa yield (ANSYS shows a local peak of 1,194 MPa). So latch-up, not launch, would break the hinge.",
          "A rotary damper stretches the deployment to about 1.5 seconds and drops the latch-up torque to 1.1 N·m. With it, every part passes with a healthy margin.",
        ],
        table: {
          head: ["", "No damper", "With damper"],
          rows: [
            ["Time to latch", "0.44 s", "1.5 s"],
            ["Peak latch torque", "15.1 N·m", "1.1 N·m"],
            ["Bracket stress (ultimate)", "1,194 MPa (fails)", "128 MPa (passes)"],
          ],
        },
        images: [
          { src: "latchup-undamped.jpg", caption: "Undamped: stress far above the aluminum's strength" },
          { src: "latchup-damped.jpg", caption: "Damped: comfortably safe" },
        ],
      },
      {
        heading: "How stiff is it once deployed?",
        text: [
          "When open, the panel flaps about its hinge line at 21 Hz. Making the latch stiffer helps only up to about 27 Hz, because the hinge brackets themselves then become the limit. I matched this with a simple two-springs-in-series model that agreed with ANSYS within about 1.5%.",
        ],
        images: [{ src: "deployed-mode.jpg", caption: "Deployed mode: the whole panel flaps about the hinge" }],
      },
    ],
    learned: [
      "In simulation, latch-up was harder on the hinge than launch, so check every phase of the mission",
      "A damper can cut the load about 14× without changing the structure",
      "Next: potted inserts, a fillet on the bracket corner, and real damper hardware",
    ],
  },

  /* ------------------------------------------------------------ 06 */
  {
    slug: "iris",
    num: "06",
    category: "Aggies Create Incubator · January 2026 – Present",
    title: "IRIS: Intelligent Real-Time Illumination System",
    tagline: "A surgical light that follows the surgeon's hand, so no one has to touch or re-aim it.",
    inShort:
      "Operating-room lights have to be moved by hand all through a surgery, which means touching a sterile handle, stopping work, and straining the neck and shoulders. IRIS uses a camera to find the surgeon's hand and a motorized arm to move the light there on its own.",
    stats: [
      { value: "1st", label: "Innovation Expo", note: "$1,000 prize" },
      { value: "1st", label: "Good Bull Pitch", note: "$500 prize, pitching to investors" },
      { value: "28 FPS", label: "live hand tracking", note: "21 points tracked on the hand every frame" },
    ],
    sections: [
      {
        heading: "The problem surgeons told us about",
        text: [
          "We interviewed three surgeons (oncology, orthopaedics, and burn surgery). Their complaints: heads and hands block the beam, the sterile handle is touched again and again, someone has to stop and re-aim, and reaching up strains the body. Studies we cited put the gap between light adjustments at about 7.5 minutes in a typical surgery, and about one in three surgeons report visual fatigue.",
        ],
      },
      {
        heading: "How it works",
        text: [
          "Five steps, over and over: a camera watches the field, software finds 21 points on the hand, a controller works out where the light should aim, motors move the arm, and the light lands on the work area. Nobody touches a handle, and the light stays put until the hand moves.",
        ],
        images: [
          { src: "hand-tracking-28fps.jpg", caption: "Hand tracking running at 28 frames per second" },
          { src: "electronics.jpg", caption: "Early wiring on the desk prototype" },
        ],
      },
      {
        heading: "My part: the arm",
        text: [
          "I designed the arm in SolidWorks: four axes of motion, a parallel-link arm, and a pan-and-tilt head that holds the light and camera, all mounted from the ceiling like a real surgical lamp. I used GD&T and fit tolerances so motors, brackets, and bolts assemble correctly, then manufactured the parts by laser cutting and 3D printing and assembled it with a team of mechanical, biomedical, and electrical engineers.",
        ],
        images: [
          { src: "concept-articulated-arm.jpg", caption: "Early concept: an articulated arm" },
          { src: "robotic-arm-design.jpg", caption: "The final arm design in CAD" },
          { src: "prototype-showcase.jpg", caption: "Prototype at the showcase" },
          { src: "prototype-in-lab.jpg", caption: "Prototype in the lab" },
          { src: "good-bull-pitch-win.jpg", caption: "1st place at the Good Bull Pitch ($500)" },
        ],
      },
      {
        heading: "Two prototypes",
        text: [
          "Spring 2026: wooden arm and hand-wired servos. Its movement stuttered, which I traced to the code, not the mechanical design. Fall 2026: full CAD, laser-cut and printed parts, and a proper power system. Testing taught us the arm needed four axes, a PID controller to stop jitter, and stronger printed joints, which had broken in the first tests.",
        ],
        videos: [
          { src: "assembly-timelapse.mp4", caption: "Timelapse: the team assembling the light" },
          { src: "first-prototype-live-demo.mp4", caption: "Prototype 1: live demo" },
          { src: "first-prototype-camera-tracking.mp4", caption: "Prototype 1: what the camera sees" },
          { src: "second-prototype-live-demo.mp4", caption: "Prototype 2: live demo" },
          { src: "second-prototype-hand-tracking.mp4", caption: "Prototype 2: camera tracking the hand" },
        ],
      },
      {
        heading: "First place at the Innovation Expo",
        text: [
          "IRIS took first place and $1,000 at the Innovation Expo. This is the team at the event with the poster and the desk prototype.",
        ],
        images: [{ src: "innovation-expo-win.jpg", caption: "1st place, Innovation Expo ($1,000)" }],
      },
      {
        heading: "What's next",
        text: [
          "Build 3 is a full-size arm with stronger motors and a real surgical LED head, with a target of May 2027 and a provisional patent filing. After that, three surgeons will test it in a simulated OR. Still untested: draping the arm to keep it sterile and carrying a full-weight surgical light.",
        ],
        bullets: [
          "Also recognized: Meloy Innovators Award ($2,500) and a SendCutSend sponsorship ($1,000)",
        ],
      },
    ],
    pdfs: [{ title: "IRIS presentation: workshop slides", src: "/Copy%20of%20IRIS%20Presentation%20Workshop%20Slides.pdf", preview: "/previews/iris-slides.jpg" }],
    mainVideo: { src: "/Updated%20demo.mp4", caption: "Full IRIS demo" },
    learned: [
      "The first prototype's stutter was a code problem, not a mechanical one",
      "Talking to the people who use a product shows problems you can't guess",
      "Next version: spur and bevel gears for pan and tilt",
    ],
  },

  /* ------------------------------------------------------------ 07 */
  {
    slug: "hea-sintering",
    num: "07",
    category: "Oak Ridge & Argonne National Laboratories · Summer 2026",
    title: "Watching Metal Alloys Form in Real Time",
    tagline: "Using neutrons and X-rays to see how hydrogen changes a high-entropy alloy as it is heated.",
    inShort:
      "Sintering turns metal powder into a solid part by heating it until the grains fuse. During my summer at the national labs I got to see that happen live, up to 1200°C, inside beams of neutrons (Oak Ridge) and X-rays (Argonne). The question: what does adding hydrogen (via titanium hydride, TiH₂) do to a Ti-Nb-Ta-Zr alloy?",
    stats: [
      { value: "850°C", label: "instead of ~1000°C", note: "With TiH₂ added, diffusion happens at a lower temperature (about 15% lower)" },
      { value: "1200°C", label: "top temperature observed", note: "Neutron and X-ray beams while heating" },
      { value: "Denser", label: "final part", note: "TiH₂ improved densification" },
    ],
    sections: [
      {
        heading: "The facilities",
        text: [
          "At Oak Ridge the sample sits in a furnace inside a neutron beam. At Argonne a synchrotron produces extremely bright X-rays. Both let researchers look through the metal while it heats, without stopping the experiment. I was there as an intern to learn from the team and observe the experiments, not to run the instruments myself.",
        ],
        images: [
          { src: "ornl-furnace-view.jpg", caption: "Oak Ridge: furnace view and live data" },
          { src: "ornl-control-room.jpg", caption: "Oak Ridge: control room" },
          { src: "research-team.jpg", caption: "The research team" },
          { src: "argonne-beamline-hall.jpg", caption: "Argonne: beamline hall" },
          { src: "argonne-sample-mount.jpg", caption: "Argonne: sample mount" },
        ],
      },
      {
        heading: "How to read the data: Diffraction rings",
        tip: "The big idea: every crystal structure scatters X-rays in its own pattern, like a fingerprint. Change the structure and the fingerprint changes.",
        text: [
          "When a beam passes through a metal, the crystals bend it at specific angles. Many tiny crystals pointing every which way make complete circles, called Debye rings. Here is what to look for:",
        ],
        bullets: [
          "Smooth, even rings: lots of very small grains. The metal is fine-grained.",
          "Rings turning into scattered bright dots: the grains have grown bigger, so fewer of them line up with the beam. This is what we expect as grains merge during heating.",
          "A new ring appearing, or one disappearing: the crystal structure changed, a phase change. Hydrogen-related rings fading away show hydrogen leaving as the material heats.",
          "Rings moving slightly outward or inward: the crystal is expanding as it gets hot, or shrinking as it cools, like a ruler that changes length.",
          "Sharper rings after cooling: the material has repaired its internal strain.",
        ],
        images: [
          { src: "synchrotron-2.jpg", caption: "Center of the sample at room temperature: smooth rings" },
          { src: "synchrotron-3.jpg", caption: "Center at 1200°C: rings break into spots" },
          { src: "synchrotron-1.jpg", caption: "Edge of the sample at room temperature: smooth rings" },
          { src: "synchrotron-4.jpg", caption: "Edge at 1200°C: rings turn grainy" },
        ],
      },
      {
        heading: "How to read the data: Neutron plots",
        tip: "Think of it as a movie of the fingerprint. Start at the bottom and read up.",
        text: [
          "Neutron data is shown as a map. The horizontal axis is the pattern (the fingerprint), and each row up is a later moment in the experiment. A vertical stripe means a stable structure. A stripe that bends sideways means the crystal is expanding with heat. A stripe that fades or a new one that appears means a phase change.",
        ],
        images: [
          { src: "neutron-2.jpg", caption: "Ti-Zr-Nb-Ta alloy without hydrogen" },
          { src: "neutron-1.jpg", caption: "Same alloy with 10% hydrogen. The blank band has no data" },
        ],
      },
      {
        heading: "How to read the data: Small-angle X-ray scattering",
        tip: "Diffraction looks at atoms. Small-angle scattering looks at things a thousand times larger: tiny pores and particles.",
        text: [
          "This picture is a glow around a central beam stop. Its shape tells you about tiny features such as pores. If the glow gets dimmer, pores are closing up. If it gets brighter, new ones are forming. If it shrinks toward the middle, the features are getting bigger, and if it spreads out, they are getting smaller.",
        ],
        images: [{ src: "saxs.jpg", caption: "Small-angle X-ray scattering pattern" }],
      },
      {
        heading: "What we found",
        bullets: [
          "With TiH₂, the atoms start moving and diffusing at about 850°C instead of about 1000°C, so the powder can fuse at a lower temperature",
          "TiH₂ also improved densification (a more solid final part)",
          "TiH₂ helped grains merge sooner",
          "After cooling, the alloy healed some of its own strain, which can guide heat-treatment choices",
        ],
      },
    ],
    learned: [
      "Real-time measurements reveal what a before-and-after test would miss",
      "Different techniques answer different questions: atoms, grains, and pores",
    ],
  },

  /* ------------------------------------------------------------ 08 */
  {
    slug: "astra-honda",
    num: "08",
    category: "Astra Honda Motor · Jakarta · Summer 2025",
    title: "Motorcycle Engine Manufacturing",
    tagline: "Found about $16,000 a year in wasted compressed air and rebalanced a production line.",
    inShort:
      "As a manufacturing engineering intern I looked for waste on the floor of an engine plant: air leaking from machines, a line with too many people for the work, and tools being sharpened inconsistently.",
    stats: [
      { value: "~$16K", label: "saved per year", note: "Automatic air valves, estimated from a 2-week trial" },
      { value: "10 → 7", label: "operators on a line", note: "Rebalanced after a part design change" },
      { value: "1,200", label: "drills per tool change", note: "A sharpening jig enables a fixed schedule" },
    ],
    sections: [
      {
        heading: "Air waste",
        text: [
          "Compressed air was being wasted across the machines. I recommended automatic air valves, and the savings came from comparing compressed-air tank usage before and after a two-week trial.",
        ],
      },
      {
        heading: "Balancing a line",
        text: [
          "After a part's design changed, the work took less time. A time-motion study (timing each task) showed the line could run with 7 operators instead of 10 without slowing production.",
        ],
      },
      {
        heading: "Sharpening drills consistently",
        text: [
          "Tool sharpening wasn't standardized. I initiated procurement of a drill-sharpening jig so every drill is ground the same way, which makes it possible to change tools on a schedule (every 1,200 drills).",
        ],
        images: [{ src: "with-interns.jpg", caption: "With fellow interns at Astra Honda" }],
      },
    ],
    learned: [
      "Measure before and after, so savings are numbers, not guesses",
      "Standardizing a process makes it predictable and schedulable",
    ],
  },

  /* ------------------------------------------------------------ 09 */
  {
    slug: "ibeam-splice",
    num: "09",
    category: "MEEN 368 Solid Mechanics in Mechanical Design · Fall 2026",
    title: "Repairing a Broken I-Beam",
    tagline: "Which bolted repair brings a snapped beam back closest to new?",
    inShort:
      "Our team of four took an I-beam that was cracked all the way through and compared two ways to bolt it back together. We worked out both by hand, checked them with computer simulation, then 3D-printed the better one and loaded it. My part was the preliminary design (sizing the plates and bolts, and predicting how each repair would fail) and helping with testing.",
    stats: [
      { value: "77%", label: "of original strength", note: "Hand-calculated for the winning flange repair" },
      { value: "7×", label: "less force per bolt", note: "Flange repair compared with the web repair" },
      { value: "472 N", label: "held without failing", note: "The most load we applied in the test" },
    ],
    sections: [
      {
        heading: "Two ways to fix it",
        text: [
          "An I-beam has a tall middle wall (the web) and two flat caps (the flanges). One repair bolts plates onto the web. The other bolts plates over the top and bottom flanges. Nothing else crosses the crack, so the plates and bolts carry all of the load.",
        ],
        images: [
          { src: "web-splice-cad.jpg", caption: "Web repair: plates on the middle wall" },
          { src: "flange-splice-cad.jpg", caption: "Flange repair: plates on the top and bottom" },
        ],
      },
      {
        heading: "My part: how would each one break?",
        tip: "Work out the load that causes each kind of failure. The lowest one decides the strength.",
        text: ["I checked both designs against four kinds of failure:"],
        bullets: [
          "Bolt shear: the bolt is cut across",
          "Bearing: the bolt crushes the plastic around its hole",
          "Plate stress: the plate breaks where the holes make it weakest",
          "Tear-out: the bolt rips through to the edge of the plate",
        ],
        table: {
          head: ["Design", "Predicted failure load", "Share of the original"],
          rows: [
            ["Original beam", "5,075 N", "100%"],
            ["Web repair", "561 N", "11%"],
            ["Flange repair", "3,897 N", "77%"],
          ],
        },
        images: [{ src: "flange-plate-drawing.jpg", caption: "Flange plate, sized for M4 bolts (mm)" }],
      },
      {
        heading: "Why the flanges win",
        text: [
          "It comes down to leverage. The web bolts sit only about 7 mm from the center of their group, so they need a lot of force to resist bending. The flange plates sit at the top and bottom, so they work across the full 42 mm height of the beam, and each bolt carries about seven times less.",
          "Simulation picked the same winner. In the web repair, the highest stress was in the repair plate. In the flange repair, it was in the beam itself, under the load.",
        ],
        images: [
          { src: "web-splice-stress.jpg", caption: "Web repair: stress in simulation" },
          { src: "flange-splice-stress.jpg", caption: "Flange repair: stress in simulation" },
        ],
      },
      {
        heading: "Testing the real thing",
        text: [
          "We printed the beams in PLA plastic, rested them on two supports, and added weight to a bucket hanging from the middle while measuring the bend with calipers. The repaired beam held 472 N without failing, which is well below its predicted limit, so the test did not confirm its full strength.",
          "It also bent more than we predicted. Its stiffness was 146 N/mm, compared with 196 N/mm for the unbroken beam we tested and 434 N/mm from the hand calculation. Likely reasons are bolts slipping in slightly oversized holes, the printed layers, and uncertain plastic properties.",
        ],
        images: [
          { src: "repaired-beam-test.jpg", caption: "The flange repair under load" },
          { src: "test-setup.jpg", caption: "Test setup with the unbroken beam" },
        ],
      },
    ],
    learned: [
      "Where you put the bolts can matter more than how many you use",
      "Real bolted joints slip, so they bend more than an ideal model says",
      "This repair suits steady loads. Repeated loading would need thicker plates",
    ],
  },

  /* ------------------------------------------------------------ 10 */
  {
    slug: "billboard-column",
    num: "10",
    category: "MEEN 305 Solid Mechanics · Spring 2026",
    title: "Billboard Column Design",
    tagline: "Sizing a steel column to hold two billboards through a storm, for as little money as possible.",
    inShort:
      "Two large billboards act like sails on a tall pole. Our team of four wrote a Python program that checks whether a column can survive the wind and the weight, then used it to compare designs by cost. This was a design study, so nothing was built.",
    stats: [
      { value: "$20,986", label: "lowest cost we found", note: "Hollow A36 steel tube, estimated from price per kg" },
      { value: "75%", label: "cheaper than solid", note: "Compared with a solid round column" },
      { value: "49 m/s", label: "design wind speed", note: "About 110 mph, from the ASCE hazard tool" },
    ],
    sections: [
      {
        heading: "The problem",
        text: [
          "The column is 18 m tall and holds two billboards, each weighing about 32 kN. Wind pushes on the signs and bends the column, and the bending is worst at the base. That is why it gets wider toward the ground.",
        ],
        images: [{ src: "column.png", caption: "The final column, drawn to scale" }],
      },
      {
        heading: "What the program checks",
        text: ["You enter a shape, a size and a steel. The program works out the forces all the way down the column and checks two things, with a safety factor of 2:"],
        bullets: [
          "Strength: does the combined stress stay under the limit everywhere?",
          "Buckling: could the column suddenly bow sideways under the weight?",
        ],
        images: [
          { src: "stress-check.png", caption: "Stress along the column stays under the dashed limit" },
          { src: "deflection.png", caption: "Sideways movement along the column, largest at the top" },
        ],
      },
      {
        heading: "Finding the worst case",
        text: [
          "We tried three wind directions and two ways of mounting the signs. The hardest case was wind hitting side-mounted signs head-on, because it bends and twists the column at the same time. A column that passed that case passed all the others.",
        ],
      },
      {
        heading: "Picking the cheapest",
        text: [
          "We compared four shapes and three steels. The hollow tube won easily: bending is resisted mostly by material far from the center, so a tube doesn't pay for steel in the middle that does little. A36 steel was the cheapest choice for every shape.",
          "The final design is 2.0 m wide at the base and 0.55 m at the top, with a 25 mm wall. The cost covers steel only, not shipping or fabrication.",
        ],
        images: [{ src: "cost.png", caption: "The hollow tube costs far less than the other shapes" }],
      },
    ],
    learned: [
      "Find the worst case first, and the other cases follow",
      "Putting material far from the center makes a column strong for less money",
    ],
  },

  /* ------------------------------------------------------------ 12 */
  {
    slug: "pumpkin-trebuchet",
    num: "12",
    category: "ASME · September 2025",
    title: "Pumpkin Trebuchet",
    tagline: "A wooden trebuchet that launches 10 lb pumpkins 50+ ft.",
    inShort: "For ASME in September 2025 I drew up and built a 42\" × 48\" wooden trebuchet that launches 10-pound pumpkins more than 50 feet.",
    stats: [],
    sections: [
      {
        heading: "The build",
        text: ["I built it from my own engineering drawing. Here are the machine and launch day."],
        images: [
          { src: "demo-2.jpg", caption: "The trebuchet" },
          { src: "demo-1.jpg", caption: "Launch day" },
        ],
      },
    ],
    learned: [],
  },
];

export function getCaseStudy(slug) {
  return caseStudies.find((c) => c.slug === slug);
}
