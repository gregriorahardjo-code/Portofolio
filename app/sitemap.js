import { caseStudies } from "../lib/caseStudies";

export default function sitemap() {
  const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portofolio.vercel.app";
  const pages = ["", "/projects", "/about", "/contact", "/projects/ded-ml-model", "/projects/research-internship-2026"];
  return [...pages, ...caseStudies.map((c) => `/projects/${c.slug}`)].map((p) => ({ url: `${base}${p}` }));
}
