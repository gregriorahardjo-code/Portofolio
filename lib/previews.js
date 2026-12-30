import { caseStudies } from "./caseStudies";
import { projectsIndex } from "./projectsIndex";

// Two projects have hand-written pages instead of a case-study entry.
const extra = {
  "/projects/ded-ml-model": {
    inShort:
      "I built a small neural network that watches the melt pool and predicts the track's width, along with an honest range for how wrong it could be.",
    stats: [
      { value: "170 µm", label: "average width error", note: "27% better than always guessing the average width" },
      { value: "91%", label: "of measurements in range", note: "The model's 90% ranges held up on unseen tracks" },
      { value: "4", label: "laser powers", note: "Each one tested without being trained on" },
    ],
  },
  "/projects/research-internship-2026": {
    inShort:
      "The summer had two halves: designing horns that shake metal samples 20,000 times a second, and observing how hydrogen changes a metal alloy as it is heated.",
    stats: [],
  },
};

// Everything the preview drawer needs, and nothing more.
export const previews = projectsIndex.map((p) => {
  const study = caseStudies.find((c) => `/projects/${c.slug}` === p.href) || extra[p.href] || {};
  return { ...p, inShort: study.inShort || p.blurb, stats: study.stats || [], learned: study.learned || [] };
});
