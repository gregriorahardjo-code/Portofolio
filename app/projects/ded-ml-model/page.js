import PdfEmbed from "../../../components/PdfEmbed";
import BackLink from "../../../components/BackLink";
import Reveal from "../../../components/Reveal";
import StatRow from "../../../components/StatRow";
import CaseSections from "../../../components/CaseSections";

export const metadata = {
  title: "Additive Manufacturing ML Model",
  description: "Predicting how wide a 3D-printed metal track will be from video of the melt pool.",
};

const stats = [
  { value: "170 µm", label: "average width error", note: "27% better than always guessing the average width" },
  { value: "91%", label: "of measurements in range", note: "The model's 90% ranges held up on unseen tracks" },
  { value: "4", label: "laser powers", note: "Each one tested without being trained on" },
];

const sections = [
  {
    heading: "The problem",
    text: [
      "In laser metal 3D printing, a track is never perfectly even. It gets wider in one spot and narrower in the next, even when every machine setting stays the same. One average number for the whole track hides those weak spots.",
    ],
    images: [{ src: "laser-track.jpg", caption: "Melt-pool thermal video frames and microscope images" }],
  },
  {
    heading: "How the model works",
    text: ["The model looks at the same spot on the track in three ways, then gives a width and how sure it is."],
    bullets: [
      "Thermal video: five frames of the melt pool as the laser passes",
      "Microscope images: the metal surface around the track, with the track itself hidden so the answer cannot leak in",
      "Settings: laser power and position along the track",
    ],
  },
  {
    heading: "How it did",
    tip: "The fair test: train on three laser powers, then predict a fourth the model has never seen.",
    table: {
      head: ["Laser power left out", "Compared with guessing the average"],
      rows: [
        ["400 W", "35% better"],
        ["350 W", "About the same"],
        ["300 W", "40% worse"],
        ["200 W", "44% better"],
      ],
    },
    text: [
      "It is good at telling how wide a track will be at a new laser power. It does not yet catch the small spot-to-spot changes along one track. Melt-pool size explains width between powers, but almost none of the variation within a track.",
    ],
  },
];

export default function DedMlModel() {
  return (
    <section className="detail toned" style={{ "--tone": "#86a2ff" }}>
      <div className="wrap" style={{ maxWidth: "980px" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <BackLink />
        </div>
        <Reveal>
          <p className="eyebrow">Project 11 · NSF Future Manufacturing Data Challenge · July 2026</p>
          <h1>Additive Manufacturing Machine Learning Model</h1>
          <p className="tagline">Predicting how wide a 3D-printed metal track will be from video of the melt pool.</p>
        </Reveal>
        <Reveal className="in-short">
          <b>In short</b>
          <p>
            I built a small neural network that watches the melt pool and predicts the track&apos;s width, along with
            an honest range for how wrong it could be.
          </p>
        </Reveal>
        <StatRow stats={stats} />
        <CaseSections slug="ded-ml-model" sections={sections} />
        <PdfEmbed title="Presentation" src="/NSF%20Challenge.pdf" preview="/previews/nsf-challenge.jpg" />
        <PdfEmbed title="Technical report" src="/Gregorio_Report.pdf" preview="/previews/gregorio-report.jpg" />
      </div>
    </section>
  );
}
