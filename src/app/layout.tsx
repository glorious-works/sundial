import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, League_Gothic } from "next/font/google";
import "@glorious-works/signal-ui/styles.css";
import "./globals.css";

// Self-hosted at build time by next/font, so the page makes no font requests to Google.
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-barlow-condensed" });
const leagueGothic = League_Gothic({ subsets: ["latin"], weight: "400", variable: "--font-league-gothic" });

export const metadata: Metadata = {
  // The site's origin only: Next adds the basePath to the share image's address itself.
  metadataBase: new URL("https://glorious.works"),
  title: "Sundial",
  description: "A time zone board where every row keeps its own date and every strip is coloured by the real sun over that city.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Signal Yellow, as on the site: tints a phone's browser bar to match the brand band.
  themeColor: "#FEC94E",
};

// Page views, counted by GoatCounter's tracking pixel, as on the rest of glorious.works: one
// 1 x 1 image, no cookies, no script. It names only the path, never the hash, so no board
// ever leaves the browser (browsers do not send the hash, not even in the Referer header).
// Production builds only, so `next dev` counts nothing; Playwright blocks the request. Low
// priority, which also stops React hoisting it into the head as a preload ahead of the fonts.
const COUNTER = "https://gloriousworks.goatcounter.com/count?p=%2Fsundial%2F&t=Sundial";

// Before first paint: whether this browser will show a board of cities or a first visit, read
// from the link and the saved board, so the brand band starts at its final size and nothing on
// screen moves when the board mounts after hydration. It reads no clock and writes nothing.
const BOARD_HINT = `(function(){var d=document.documentElement,b=/(^#|&)cities=[a-z]/.test(location.hash);try{var s=JSON.parse(localStorage.getItem("sundial:v1")||"null");b=b||!!(s&&s.entries&&s.entries.length)}catch(e){}d.setAttribute("data-board",b?"full":"first")})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: BOARD_HINT sets data-board on this element before React hydrates.
    <html lang="en-GB" className={`${barlow.variable} ${barlowCondensed.variable} ${leagueGothic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOARD_HINT }} />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === "production" && (
          // eslint-disable-next-line @next/next/no-img-element -- a counting pixel, not an image to optimise
          <img className="counter" src={COUNTER} alt="" width={1} height={1} aria-hidden="true" fetchPriority="low" />
        )}
      </body>
    </html>
  );
}
