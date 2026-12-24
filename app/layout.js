import localFont from "next/font/local";
import "./globals.css";
import Nav from "../components/Nav";
import ScrollProgress from "../components/ScrollProgress";
import CursorGlow from "../components/CursorGlow";

const display = localFont({ src: "./fonts/comfortaa.woff2", weight: "300 700", variable: "--font-display", display: "swap" });

const body = localFont({ src: "./fonts/nunito.woff2", weight: "200 1000", variable: "--font-body", display: "swap" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portofolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gregorio Rahardjo | Mechanical Engineer",
    template: "%s | Gregorio Rahardjo",
  },
  description:
    "Mechanical engineering student at Texas A&M. Research at Oak Ridge National Laboratory and the ACTOR Lab, satellite structures, composites, manufacturing, and an autonomous surgical light.",
  openGraph: {
    title: "Gregorio Rahardjo | Mechanical Engineer",
    description:
      "Research, composites, satellite structures, and manufacturing. Portfolio of Gregorio Rahardjo, Texas A&M Mechanical Engineering.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Gregorio Rahardjo, Mechanical Engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport = { themeColor: "#f4f7fd" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        {/* use the visitor's saved choice before anything is drawn */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body>
        <ScrollProgress />
        <CursorGlow />
        <Nav />
        <main>{children}</main>
        <noscript>
          <style>{`.reveal,.reveal-stagger>*{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <footer>
          <div className="wrap">
            <span>© {new Date().getFullYear()} Gregorio Rahardjo</span>
            <span>Built with Next.js · Deployed on Vercel</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
