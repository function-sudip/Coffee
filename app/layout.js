
import "./globals.css";
import { WebsiteSchema } from "./components/StructuredData";
import { SITE_URL } from "./lib/site";

export const metadata = {
 metadataBase: new URL(SITE_URL),
  title: {
    default: "Coffee Knowledge | Learn Everything About Coffee",
    template: "%s | Coffee Knowledge",
  },
  description:
    "Explore the world of coffee. Learn about coffee beans, brewing methods, espresso, coffee history, and how to make better coffee.",
  keywords: [
    "coffee information",
    "coffee beans",
    "coffee brewing methods",
    "espresso",
    "coffee guide",
  ],
  openGraph: {
    title: "Coffee Knowledge",
    description: "Explore the world of coffee.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
  <html lang="en">
    <body>
      <WebsiteSchema />
      {children}
    </body>
  </html>
);
}
