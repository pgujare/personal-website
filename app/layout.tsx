import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "./navigation";
import EmailContact from "./email-contact";
import { CityProvider } from "./village";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Parth Gujare", template: "%s · Parth Gujare" },
  description: "I work on product at Ramp and live in New York. Lately, I’ve been building AI agents for our sales team.",
  icons: { icon: "/pg.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="site">
          <CityProvider>
            <Navigation />
            <main>{children}</main>
            <footer className="contacts">
              <a href="https://x.com/parthgujare_" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://linkedin.com/in/parthgujare" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <EmailContact />
            </footer>
          </CityProvider>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
