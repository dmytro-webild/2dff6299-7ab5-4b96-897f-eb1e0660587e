import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Power Star Fan | Quality Ceiling Fans - Gujrat, Pakistan',
  description: 'Discover Power Star Fans: premium ceiling fans from Gujrat, Pakistan, featuring 99.9% pure copper motors for superior quality and up to 75% electricity savings. Enhance your home comfort and energy efficiency.',
  keywords: ["Power Star Fan, ceiling fan, Pakistan, Gujrat, pure copper, electricity saving, energy efficient fan, quality fan, Pakistan fan company"],
  openGraph: {
    "title": "Power Star Fan | Quality Ceiling Fans - Gujrat, Pakistan",
    "description": "Discover Power Star Fans: premium ceiling fans from Gujrat, Pakistan, featuring 99.9% pure copper motors for superior quality and up to 75% electricity savings. Enhance your home comfort and energy efficiency.",
    "url": "https://www.powerstarfan.com",
    "siteName": "Power Star Fan",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-attractive-woman-casual-outfit-relaxing-home-leisure-time-having-fun-smiling-listening-music-headphones-dancing-sitting-sofa-cheerful-happy-wearing-stockings-sweater_285396-5065.jpg",
        "alt": "Modern ceiling fan with Power Star Fan logo"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Power Star Fan | Quality Ceiling Fans - Gujrat, Pakistan",
    "description": "Discover Power Star Fans: premium ceiling fans from Gujrat, Pakistan, featuring 99.9% pure copper motors for superior quality and up to 75% electricity savings.",
    "images": [
      "http://img.b2bpic.net/free-photo/young-attractive-woman-casual-outfit-relaxing-home-leisure-time-having-fun-smiling-listening-music-headphones-dancing-sitting-sofa-cheerful-happy-wearing-stockings-sweater_285396-5065.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
