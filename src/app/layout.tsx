import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "নির্বাচনী ফটোকার্ড স্টুডিও | মাধবদী পৌরসভা",
  description:
    "নিজের ছবি, নাম ও বার্তা দিয়ে পেশাদার মানের বাংলা নির্বাচনী ফটোকার্ড তৈরি করুন এবং উচ্চ রেজোলিউশনের PNG ডাউনলোড করুন।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
