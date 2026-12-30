import { caseStudies } from "../lib/caseStudies";

export default function sitemap() {
  const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portofolio.vercel.app";
  const pages = ["", "/projects", "/contact", "/projects/ded-ml-model"];
  return [...pages, ...caseStudies.map((c) => `/projects/${c.slug}`)].map((p) => ({ url: `${base}${p}` }));
}
