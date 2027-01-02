import { cutouts } from "../lib/cutouts";

// An image that sits straight on the page. If a cut-out exists, show the one made for the current theme.
/* eslint-disable @next/next/no-img-element */
export default function Pic({ src, alt, className = "", loading = "lazy" }) {
  const pair = cutouts[src];
  if (!pair) return <img className={className} src={src} alt={alt} loading={loading} />;
  const [light, dark] = pair;
  if (light === dark) return <img className={`${className} cut`} src={light} alt={alt} loading={loading} />;
  return (
    <>
      <img className={`${className} cut on-light`} src={light} alt={alt} loading={loading} />
      <img className={`${className} cut on-dark`} src={dark} alt={alt} loading={loading} />
    </>
  );
}
