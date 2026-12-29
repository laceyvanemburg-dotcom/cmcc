import type { Metadata } from "next";
import Header from "@/components/Header";
import { InterestListProvider } from "@/components/InterestForm";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Cow Mountain Cattle Co", template: "%s | Cow Mountain Cattle Co" },
  description: "Thoughtfully bred Mini Highland cattle and exceptional livestock, raised with purpose in the Ozarks.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <InterestListProvider>
        <Header />
        {children}
        <Footer />
        </InterestListProvider>
      </body>
    </html>
  );
}
