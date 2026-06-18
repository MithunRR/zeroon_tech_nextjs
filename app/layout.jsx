import { Barlow } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-barlow",
});

export const metadata = {
  title: "1TechSpace.in | Innovative Software Solutions",
  description:
    "1TechSpace empowers businesses with innovative software solutions — cloud-based POS systems, e-commerce development, custom software, AI & ML solutions.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={barlow.variable}>
      <head>
        {/* Boxicons — same icon set used by the original site */}
        <link
          href="https://unpkg.com/boxicons@2.1.1/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
