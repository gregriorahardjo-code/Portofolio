// Copy for the Selected Work grid (hook) and both sides of the preview drawer.
// plain: three short blocks. spec: rows of [label, formula or value, note].
// Every spec row comes from Gregorio's own reports, slides or code. If a project has no
// calculation on record, the sheet says so.

export const drawer = {
  "01": {
    hook: "A metal part that makes a tiny shake 46% bigger than before.",
    plain: {
      problem:
        "Bend a paperclip enough times and it snaps. Metal in planes and engines does this too, just slowly. A machine can find the snapping point fast by shaking a piece 20,000 times a second, but the old part that passes the shake along was too weak.",
      built:
        "I redrew that part, called a horn. It is wide at one end and thin at the other, so a small shake going in comes out bigger. I tried many shapes on the computer until one rang at just the right note.",
      why: "Scientists can learn in hours what would take years of waiting, and find weak metal before it ends up in something people ride in. My design worked on the computer. It has not been made and tested yet.",
    },
    spec: {
      principles: [
        ["Wave speed", "c = √(E / ρ)", "Set by stiffness and density of the alloy"],
        ["Resonant length", "λ/2 = c / 2f", "The horn must be a half or full wavelength long at 20 kHz"],
        ["Resonance condition", "F = 0 at both faces", "Free-free bar, solved with 1-D transfer matrices"],
        ["Gain ceiling", "M ≤ (D₁ / D₂)²", "A 20 mm to 10 mm horn cannot pass 4×"],
        ["Stress at the node", "σ = ρ · c · ω · u_tip", "Highest where motion is zero"],
      ],
      analysis: [
        ["FEA", "Modal and harmonic, ANSYS", "Material properties tuned to data from a past horn, 99% agreement"],
        ["Independent check", "Python transfer-matrix solver", "Matches ANSYS within 2%"],
        ["Aluminum 6061", "18,967 → 19,998 Hz", "Gain 2.76× → 4.03×"],
        ["Ti-6Al-4V", "20,694 → 19,951 Hz", "Gain 2.86× → 4.02×"],
      ],
      tradeoffs: [
        ["Gain vs. bending", "Past about 3:1 in diameter, the horn bends sideways instead of stretching"],
        ["Gain vs. stress location", "Moving the stress peak was not possible with these shapes, so I went for gain"],
        ["1-D vs. 3-D", "The solver ignores 3-D effects at the step, so I aimed it about 2.3% high for cosine horns"],
      ],
    },
  },
  "02": {
    hook: "What a year in salt water does to carbon fiber.",
    plain: {
      problem:
        "Ships sit in salt water for years. Some parts are made of carbon fiber, which is thin black cloth held together by glue. Water slowly sneaks into the glue, and we need to know if that makes the part weaker.",
      built:
        "I made more than 100 small pieces by hand and left them in salt water for over 350 days. I weighed them, measured them, and pulled some apart to see how strong they still were.",
      why: "One kind of glue came out a little stronger and the other a little weaker. Knowing that helps people choose the right one before they build something that lives at sea.",
    },
    spec: {
      principles: [
        ["Water uptake", "Fick's second law", "Diffusion through the laminate thickness"],
        ["Weight gain", "M(t) = (W_t − W₀) / W₀ × 100", "Percent, from an analytical balance"],
        ["Diffusivity", "D = π (h / 4M_m)² [(M₂ − M₁) / (√t₂ − √t₁)]²", "Shen and Springer, 1976"],
        ["Stiffness", "E = σ / ε", "Slope of the tensile curve"],
      ],
      analysis: [
        ["Diffusivity, epoxy", "6.29 × 10⁻⁷ mm²/s", "Fit to the first 50 days, within published ranges"],
        ["Diffusivity, vinyl ester", "3.13 × 10⁻⁶ mm²/s", "About 5 times faster than epoxy"],
        ["Young's modulus", "~33 → ~50 GPa", "Corrected after tabs stopped the samples slipping in the grips"],
        ["Tensile strength", "Epoxy +5%, vinyl ester −3%", "After immersion in 3.5% NaCl"],
      ],
      tradeoffs: [
        ["Tabs vs. time", "Tabbing meant remaking samples, but untabbed curves showed a false second slope"],
        ["Which machine to trust", "One of three testers read 20% too stiff, so I standardized the method after cross-checking"],
        ["Drying method", "Drying every sample the same way before weighing cut scatter by about 10%"],
      ],
    },
  },
  "03": {
    hook: "Finding the tiny air bubbles hiding inside 3D prints.",
    plain: {
      problem:
        "A 3D print looks solid, but it has tiny air bubbles inside, like bread. You can't see them from outside, and they can change how the part breaks.",
      built:
        "I used a 3D X-ray to look inside without cutting anything open. Then I had a computer color every bubble so I could add up how much of the part was air.",
      why: "The print with carbon fiber had almost twice as much air. If you know where the bubbles are, you can guess where a part will break, and print it better.",
    },
    spec: {
      principles: [
        ["Void fraction", "φ = V_void / (V_void + V_solid)", "Counted voxel by voxel"],
        ["Noise removal", "Median filter", "Takes out speckle before air and material are separated"],
        ["Compression", "σ = F / A, E = σ / ε", "Samples printed at 0°, 45° and 90°"],
      ],
      analysis: [
        ["Scan", "Micro-CT, ~10 µm voxels", "Processed in 3D Slicer on Texas A&M's computing cluster"],
        ["Onyx, dry", "18.7 / 230.2 mm³ = 8.1%", "Rises to 11.6% after 49 days in water"],
        ["Carbon-fiber Onyx, dry", "38.1 / 242.1 mm³ = 15.7%", "Nearly double plain Onyx"],
        ["Stiffness, carbon-fiber Onyx", "3.2 GPa at 90°", "Only 0.5–1 GPa at 0° and 45°"],
      ],
      tradeoffs: [
        ["Filter strength", "Unfiltered noise read as 21% air. Filtering gave 8%, in line with published values"],
        ["Region measured", "Carbon-fiber Onyx reads 15.7% over the whole part but 12.1% in a cut region, so I report which"],
        ["Fiber vs. direction", "Fiber adds stiffness one way and makes the part depend on print direction"],
      ],
    },
  },
  "04": {
    hook: "A satellite panel that is stiff as a board and lighter than a can of soup.",
    plain: {
      problem:
        "A rocket ride shakes everything very hard. If a satellite's panel wobbles at the same beat as the rocket, the wobble grows and the panel can break.",
      built:
        "I designed a flat panel like a sandwich: two thin carbon fiber slices with metal honeycomb in the middle. Then I shook it on the computer with the same shake NASA uses to test real parts.",
      why: "It wobbles much faster than the rocket's danger zone, so the two don't match up. Light and stiff is what satellites need, because every bit of weight costs money to launch. It is a computer design so far, not a built one.",
    },
    spec: {
      principles: [
        ["Sandwich stiffness", "D = E_f · t_f · d² / 2(1 − ν²)", "1,320 N·m for 0.5 mm faces, 10.5 mm apart"],
        ["Plate frequency", "ω = (2π² / a²) √(D / ρh)", "Then reduced for core shear"],
        ["Random vibration", "g_rms = √(π/2 · f₁ · Q · PSD)", "Miles' equation, Q = 10"],
        ["Pass criterion", "MS = allowable / (FS × σ₃σ) − 1 > 0", "FS = 1.4 on ultimate"],
      ],
      analysis: [
        ["Hand-calculated mode 1", "680 → 610 Hz", "After the core-shear correction. ANSYS brackets it at 546 and 665 Hz"],
        ["Launch input", "14.1 g rms", "NASA GEVS qualification spectrum"],
        ["Stowed mode 1", "420 Hz, or 356 Hz with hinges", "Requirement: 100 Hz"],
        ["Support reaction", "242 N in ANSYS", "243 N from Miles' equation"],
        ["Governing check", "Core shear at the inserts", "MS +0.47, or +0.15 with hinges"],
      ],
      tradeoffs: [
        ["Stiffness vs. mass", "Faces are 85% of the structure. Half the thickness could save about 42%, by a scaling estimate"],
        ["Honeycomb model", "One orthotropic solid instead of every cell, so cell buckling was checked by hand"],
        ["Bare core", "A local crush peak at the panel edge exceeds its allowable, so the inserts need potting"],
      ],
    },
  },
  "05": {
    hook: "A hinge that opens in space without slamming.",
    plain: {
      problem:
        "Satellites fold up to fit in a rocket, then open in space. In space there is no air to slow a door down, so a spring door swings open and slams. That slam can break the hinge.",
      built:
        "I designed the spring hinge, then added a damper. A damper is like the thing on a screen door that makes it close gently.",
      why: "The panel now takes one and a half seconds to open instead of less than half a second. The hit at the end is 93% softer, so on the computer the hinge survives.",
    },
    spec: {
      principles: [
        ["Rigid-body swing", "T_spring − T_drag = I · α", "Solved in MATLAB over 180°"],
        ["Panel inertia", "I = m [a²/12 + (a/2 + e)²]", "About the hinge line"],
        ["Yield criterion", "von Mises stress", "In the 6061-T6 bracket: 276 MPa yield, 310 MPa ultimate"],
        ["Deployed stiffness", "1/k = 1/k_latch + 1/k_bracket", "Springs in series, within 1.5% of ANSYS"],
      ],
      analysis: [
        ["Latch speed", "11.85 → 0.86 rad/s", "Without and with the damper, c = 0.094 N·m·s/rad"],
        ["Latch torque", "15.1 → 1.1 N·m", "93% lower"],
        ["Bracket stress", "1,194 → 128 MPa", "At ultimate load. Margin goes from −0.74 to +1.42"],
        ["Deployed mode 1", "21.3 Hz", "Panel flapping about the hinge line"],
      ],
      tradeoffs: [
        ["Speed vs. impact", "Opening in 1.5 s instead of 0.44 s buys a hit about 14 times softer"],
        ["Spring torque", "Enough to open with a +0.11 torque margin, but any more would hit the latch harder"],
        ["Latch stiffness", "Stiffer latches stop helping near 27 Hz, because the brackets become the limit"],
      ],
    },
  },
  "06": {
    hook: "A surgery light that follows the doctor's hand by itself.",
    plain: {
      problem:
        "Doctors need bright light exactly where they are working. Today someone has to stop, reach up and move the lamp by hand, over and over, and touching it can spread germs.",
      built:
        "Our team made a lamp with a camera and a robot arm. The camera finds the doctor's hand and the arm points the light at it. I designed the arm, cut and printed its parts, and put it together with the team.",
      why: "The doctor can keep their hands and eyes on the patient. It won first place at two competitions. It is still a prototype and has never been used in a real surgery.",
    },
    spec: {
      principles: [
        ["Control loop", "Camera → hand (x, y) → direction → motor angles", "Repeats every frame"],
        ["Arm mechanism", "4 degrees of freedom", "Parallel links plus a pan-and-tilt head"],
        ["Fits", "GD&T and fit tolerances", "So motors, brackets and bolts line up when assembled"],
      ],
      analysis: [
        ["Tracking", "21 points per hand at 28 FPS", "A new position about every 36 ms"],
        ["Prototype 1", "Wooden arm, hand-wired servos", "Stutter traced to the code, not the mechanism"],
        ["Prototype 2", "Full CAD, laser-cut and 3D-printed", "Added a proper power system"],
      ],
      tradeoffs: [
        ["Printed parts", "Fast to change, but the first printed joints broke and had to be made stronger"],
        ["Response vs. jitter", "Testing showed the arm needs a PID controller to follow the hand without shaking"],
        ["Still open", "Sterile draping and carrying a full-weight surgical light are untested"],
      ],
    },
  },
  "07": {
    hook: "Watching metal powder turn solid, live, with X-rays.",
    plain: {
      problem:
        "You can make a metal part by heating powder until the grains stick together, a bit like snow packing into ice. But it happens inside a very hot oven, so nobody can see how.",
      built:
        "I didn't build this one. I joined scientists at two national labs who shine special beams through the hot metal to watch it change, and I learned to read the pictures.",
      why: "Adding a little hydrogen let the metal start joining at about 850°C instead of 1000°C. Less heat means less energy, and the finished part came out more solid.",
    },
    spec: {
      note: "I observed these experiments as an intern. The beamline teams ran the instruments.",
      principles: [
        ["Diffraction", "nλ = 2d · sin θ", "Bragg's law: ring position gives the spacing between atoms"],
        ["Grain growth", "Smooth rings → spots", "Fewer, larger grains catch the beam"],
        ["Small-angle scattering", "Glow around the beam stop", "Shows pores and clusters, not atoms"],
      ],
      analysis: [
        ["Neutrons, Oak Ridge", "Ti-Zr-Nb-Ta with and without 10% H", "Patterns recorded in sequence through the experiment"],
        ["X-rays, Argonne", "300 K and 1473 K", "Center and edge of the sample"],
        ["Diffusion onset", "~850°C with TiH₂", "~1000°C without it"],
      ],
      tradeoffs: [
        ["Neutrons vs. X-rays", "Neutrons see deeper into the metal. Synchrotron X-rays give finer detail"],
        ["Strain", "Grains strain during sintering, then recover after cooling"],
      ],
    },
  },
  "08": {
    hook: "Saving a motorcycle factory about $16,000 a year in wasted air.",
    plain: {
      problem:
        "A factory was wasting things without noticing. Machines blew air even when they had no work, and one line had more people than jobs.",
      built:
        "I watched, timed and counted. I suggested valves that shut the air off when a machine is resting, worked out how fewer people could share the work, and got a tool started that sharpens every drill the same way.",
      why: "Small waste adds up. The air alone was worth about $16,000 a year, and seven people could do what took ten.",
    },
    spec: {
      principles: [
        ["Before-and-after test", "Air saved = tank usage before − after", "Two-week trial, scaled to a year"],
        ["Line balancing", "Time each task, then regroup", "Time-motion study laid out as a Gantt chart"],
        ["Scheduled tool change", "Fixed drill count", "Only works if every drill is sharpened the same way"],
      ],
      analysis: [
        ["Compressed air", "~$16,000 per year", "Estimated from the trial"],
        ["Operators", "10 → 7", "After a part design change shortened the work"],
        ["Tool life", "Change every 1,200 drills", "Made possible by the sharpening jig"],
      ],
      tradeoffs: [
        ["Short trial", "Two weeks is quick proof, but the yearly figure is an estimate"],
        ["Fixed schedule", "Some drills are swapped early, in exchange for no surprise failures"],
      ],
    },
  },
  "09": {
    hook: "Fixing a snapped beam with plates and bolts, then loading it to check.",
    plain: {
      problem:
        "A beam holds things up, like the ones in a bridge. Ours was cracked all the way through. We had to join it so it could hold weight again.",
      built:
        "Our team of four compared two fixes: plates on the sides, or plates on the top and bottom. My part was sizing the plates and bolts and working out how each fix would break. Then we printed the better one and hung weight on it.",
      why: "Top and bottom won by a lot. When a beam bends, its top and bottom do most of the work, so that is where the help should go. It held everything we hung on it.",
    },
    spec: {
      note: "Team project. My part was the four-mode failure analysis below, plus testing.",
      principles: [
        ["Bending", "σ = M · c / I", "Simply supported beam, load at midspan"],
        ["Bolt group", "F = V/n + M · r / Σr²", "Primary and secondary shear, added as vectors"],
        ["Four failure modes", "Shear, bearing, net section, tear-out", "The lowest failure load governs"],
        ["Fatigue", "σ_a / S_e + σ_m / S_ut = 1 / n", "Goodman, with S_e = 0.2 S_ut for printed PLA"],
        ["FEA check", "von Mises stress", "Peak stress in each repair, scaled to ultimate strength"],
      ],
      analysis: [
        ["Web repair", "561 N, 11% of intact", "Fails in bearing. Worst bolt carries 1.89 P"],
        ["Flange repair", "3,897 N, 77% of intact", "Fails at the net section. Each bolt carries 0.26 P"],
        ["Fatigue safety factor", "Web 4.12, flange ~1.0", "Load cycling from zero to a third of failure"],
        ["Buckling safety factor", "Web 21.5, flange 6.6", "Johnson short columns"],
        ["Test", "472 N, no failure", "146 N/mm measured, 434 N/mm by hand"],
      ],
      tradeoffs: [
        ["Strength vs. fatigue", "The flange repair is far stronger, but needs thicker plates for repeated loads"],
        ["Hole clearance", "0.5 mm of room makes assembly easy and lets the joint slip, which likely cost stiffness"],
        ["Bonded FEA", "Simpler to run, but it ignores bolt slip and reads too stiff"],
      ],
    },
  },
  "10": {
    hook: "The cheapest pole that can hold two giant signs in a storm.",
    plain: {
      problem:
        "A big sign on a pole acts like a sail. When a storm pushes on it, the pole bends, and it bends hardest at the bottom.",
      built:
        "Our team of four wrote a computer program. You tell it the shape, size and metal of a pole, and it tells you if the pole will stand up in the wind and what the metal would cost.",
      why: "A hollow tube cost about a quarter of a solid pole. The metal near the edge does most of the work, so you can leave the middle empty. We designed it on paper and didn't build it.",
    },
    spec: {
      note: "Team project. The program was written in Python.",
      principles: [
        ["Wind load", "F = ½ ρ V² C_d A", "V = 49 m/s from the ASCE hazard tool, C_d = 1.8 for the signs"],
        ["Yield criterion", "von Mises: σ_vm ≤ S_y / 2", "Axial, bending, shear and torsion combined"],
        ["Buckling", "P_cr = π² E I / (K L)²", "Euler, K = 2, using the smallest section"],
      ],
      analysis: [
        ["Worst case", "Side-mounted signs, wind head-on", "Bends and twists the column at once"],
        ["Final section", "2.0 m base, 0.55 m top, 25 mm wall", "Tapered A36 steel tube, 18 m tall"],
        ["Allowable stress", "250 / 2 = 125 MPa", "A36 yield with a safety factor of 2"],
        ["Steel cost", "$20,986", "I-beam $80,426. Solid round $84,505. Solid square $105,458"],
      ],
      tradeoffs: [
        ["Stronger vs. cheaper steel", "A572 and A992 yield at 345 MPa but cost 2 to 3 times more per kilogram, so A36 won"],
        ["Width", "Wider is more efficient, but we capped the base at 2 m to stay practical"],
        ["What cost leaves out", "Material only. Shipping and fabrication are not included"],
      ],
    },
  },
  "11": {
    hook: "Guessing how wide a metal line will be by watching it melt.",
    plain: {
      problem:
        "Some 3D printers draw with melted metal. The line they draw gets wider and thinner by itself, and a bad spot can make a weak part.",
      built:
        "I made a computer model that watches a video of the melting metal and guesses how wide the line will be. It also says how sure it is.",
      why: "Its guesses were 27% closer than always guessing the average. It is good at the overall width, but it can't yet spot the small wiggles along one line.",
    },
    spec: {
      principles: [
        ["Output", "Mean and uncertainty at every x", "A Gaussian prediction along the track"],
        ["Training loss", "Gaussian negative log-likelihood", "Punishes being wrong and being overconfident"],
        ["Validation", "Leave one track out", "The tested laser power is never in the training set"],
      ],
      analysis: [
        ["Network", "CNN-GRU + CNN + MLP, ~200k parameters", "Thermal video, microscope images, machine settings"],
        ["Width error", "170 µm vs. 232 µm baseline", "Mean absolute error over four laser powers"],
        ["Coverage", "90% intervals hold 91%", "After calibration. Before it, only 50%"],
        ["Melt pool vs. width", "r = 0.90 between powers", "Drops to 0.11 or less within one track"],
      ],
      tradeoffs: [
        ["Average vs. detail", "It predicts the level for a new power, not local variation (within-track r ≈ 0)"],
        ["Uneven results", "44% better than baseline at 200 W, but 40% worse at 300 W"],
        ["Avoiding leakage", "The part of each microscope image that shows the answer is masked, so the model cannot peek"],
      ],
    },
  },
  "12": {
    hook: "One summer, two national labs, one poster.",
    plain: {
      problem:
        "Scientists had two questions. How do you shake metal hard enough to test it quickly? And what happens inside metal powder when you heat it?",
      built:
        "I designed the shaking part for the first question and watched experiments for the second. Then I made a poster and slides to explain both.",
      why: "Research only helps if other people can understand it. This is where I practiced explaining it out loud.",
    },
    spec: {
      note: "This page holds the poster and slides. The engineering is in projects 01 and 07.",
      principles: [
        ["Ultrasonic fatigue", "Resonance at 20 kHz", "See project 01"],
        ["Sintering", "Neutron and X-ray diffraction", "See project 07"],
      ],
      analysis: [
        ["Horn result", "20,000 Hz at 3.96× gain", "One of the final titanium designs, from ANSYS"],
        ["Presented at", "UT-ORII SMaRT Symposium 2026", "Poster and slides"],
      ],
      tradeoffs: [["Gain over energy transfer", "In this test the horn is assumed to last, so motion at the sample matters most"]],
    },
  },
  "13": {
    hook: "A wooden machine that throws pumpkins over 50 feet.",
    plain: {
      problem: "How do you throw a 10-pound pumpkin farther than anyone could by hand, without an engine?",
      built:
        "I drew and built a wooden trebuchet, a throwing machine from castle times. One end of a long arm drops, and the other end whips up and lets the pumpkin go.",
      why: "It threw pumpkins more than 50 feet. It is also the best way I know to feel how a lever works.",
    },
    spec: {
      note: "This was a build project. I have no launch calculation on record, so none is shown.",
      principles: [["Lever", "Short arm drops, long arm whips", "Trades force for speed at the pumpkin"]],
      analysis: [
        ["Frame", "42 in × 48 in", "Wood, built from my own drawing"],
        ["Projectile", "10 lb pumpkin", ""],
        ["Range", "Over 50 ft", "Seen at launch"],
      ],
      tradeoffs: [["Proven by throwing", "I tested by launching, not by simulating"]],
    },
  },
};
