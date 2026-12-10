import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plutoSans = localFont({
  src: [
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Thin-BF648692ea85b87.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-ThinItalic-BF648692e98f0ce.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-ExtraLight-BF648692eacd4e2.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-ExtraLightItalic-BF648692e9a4d6d.otf",
      weight: "200",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Light-BF648692ea282f8.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-LightItalic-BF648692ea4a61e.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Regular-BF648692ea6228c.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-RegularItalic-BF648692eaa9a46.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Medium-BF648692ea8ad86.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-MediumItalic-BF648692ea2566f.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Medium-BF648692ea8ad86.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-MediumItalic-BF648692ea2566f.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Bold-BF648692eadc34c.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-BoldItalic-BF648692ead0394.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Heavy-BF648692e9b568e.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-HeavyItalic-BF648692ea4a7ba.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-Black-BF648692eadb087.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../public/fonts/HvDTrial_PlutoSans-BlackItalic-BF648692eaa73d1.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-pluto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karibu - AFCON Visitor's Guide",
  description:
    "Welcome to Karibu. Explore Kenya's destinations, culture, dining, and experiences.",
  icons: {
    icon: "/logos/coloured.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plutoSans.variable} h-full antialiased`}>
      <body
        className="flex min-h-full flex-col font-sans"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
