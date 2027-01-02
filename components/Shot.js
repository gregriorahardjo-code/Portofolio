import { cutouts } from "../lib/cutouts";
import LoopClip from "./LoopClip";
import Pic from "./Pic";

// One picture or silent clip at its own proportions. No crop, no filler.
export default function Shot({ p }) {
  if (!p.clip) return <Pic src={p.cover} alt={p.title} />;
  const clips = cutouts[p.clip];
  if (!clips) return <LoopClip src={p.clip} poster={p.clipPoster} label={p.title} />;
  return ["on-light", "on-dark"].map((theme, i) => (
    <LoopClip key={theme} className={theme} src={clips[i]} poster={cutouts[p.clipPoster][i]} label={p.title} />
  ));
}
