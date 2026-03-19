import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/global/SmoothScrolling";
import CustomCursor from "@/components/global/CustomCursor";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import Preloader from "@/components/global/Preloader";
import ClientThemeWrapper from "@/components/global/ClientThemeWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dream Home | Interior Design Inspiration",
  description: "A house is not just walls. It is light. It is space. It is emotion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white antialiased selection:bg-white/30`}>
        <SmoothScrolling>
          <ClientThemeWrapper>
            <Preloader />
            <CustomCursor />
            <Navbar />
            <main className="w-full relative">{children}</main>
            <Footer />
          </ClientThemeWrapper>
        </SmoothScrolling>
      </body>
    </html>
  );
}
