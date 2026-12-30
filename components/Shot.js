import LoopClip from "./LoopClip";

// One picture or silent clip at its own proportions. No crop, no filler.
export default function Shot({ p }) {
  if (p.clip) return <LoopClip src={p.clip} poster={p.clipPoster} label={p.title} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={p.cover} alt={p.title} loading="lazy" />;
}
