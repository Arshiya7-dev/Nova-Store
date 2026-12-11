import Header from "@/components/layout/Header";
import {
  Montserrat,
  Inter,
  Roboto,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import WishlistHydration from "@/components/layout/WishlistHydration";
import CartHydration from "@/components/layout/CartHydration";
import HeaderVisibility from '@/components/layout/HeaderVisibility'
import BackToTopButton from '@/components/layout/BackToTopButton'
import ConditionalFooter from '@/components/layout/ConditionalFooter'

// Main headings
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// General text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Product prices and numbers
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// Categories and small labels
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Nova Store | Fashion & Style",
    template: "%s | Nova Store",
  },
  description:
    "Discover the latest fashion trends and shop your favorite styles at Nova Store.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${montserrat.variable}
        ${inter.variable}
        ${roboto.variable}
        ${dmSans.variable}
        h-full antialiased
      `}
    >
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>

      <body className="min-h-full flex flex-col">
        <HeaderVisibility>
          <Header />
        </HeaderVisibility>

        <WishlistHydration />
        <CartHydration />

        {children}
        <ConditionalFooter />
        <BackToTopButton />
      </body>
    </html>
  );
}
