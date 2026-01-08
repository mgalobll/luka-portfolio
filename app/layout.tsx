import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lukamgaloblishvili.com"),
  title: "Luka Mgaloblishvili — Software & AI Engineer",
  description:
    "Portfolio of Luka Mgaloblishvili — automation, integrations, backend systems, AI agents, and robotics.",
  openGraph: {
    title: "Luka Mgaloblishvili — Software & AI Engineer",
    description:
      "Automation, integrations, backend systems, AI agents, and robotics.",
    url: "https://lukamgaloblishvili.com",
    siteName: "Luka Mgaloblishvili",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Luka Mgaloblishvili" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luka Mgaloblishvili — Software & AI Engineer",
    description:
      "Automation, integrations, backend systems, AI agents, and robotics.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
