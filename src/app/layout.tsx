import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "নির্বাচনী ফটোকার্ড স্টুডিও | মাধবদী পৌরসভা",
  description:
    "নিজের ছবি, নাম ও বার্তা দিয়ে পেশাদার মানের বাংলা নির্বাচনী ফটোকার্ড তৈরি করুন এবং উচ্চ রেজোলিউশনের PNG ডাউনলোড করুন।",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080b10",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="bn"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      {/* suppressHydrationWarning: browser extensions often inject attributes into <body> */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
