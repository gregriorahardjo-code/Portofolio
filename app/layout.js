import { Comfortaa, Nunito } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";

const display = Comfortaa({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const body = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "Gregorio Rahardjo | Mechanical Engineer",
  description: "Mechanical engineering portfolio: research, manufacturing, and design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Nav />
        {children}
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
