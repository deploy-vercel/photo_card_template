import type { TemplateMeta } from "@/lib/types";
import { CRIMSON_H, CRIMSON_W, CrimsonQuoteCard } from "./CrimsonQuoteCard";
import { BUBBLE_H, BUBBLE_W, GreenBubbleCard } from "./GreenBubbleCard";
import { NAVY_H, NAVY_W, NavySunsetCard } from "./NavySunsetCard";
import { RALLY_H, RALLY_W, RedRallyCard } from "./RedRallyCard";
import { TEAL_H, TEAL_W, TealStageCard } from "./TealStageCard";

export const TEMPLATES: TemplateMeta[] = [
  {
    id: "teal-stage",
    name: "টিল স্টেজ",
    description: "গাঢ় টিল আলো, বৃত্তাকার ফ্রেম ও ডানপাশে বার্তা",
    width: TEAL_W,
    height: TEAL_H,
    ratioLabel: "১:১",
    accent: "#14b8a6",
    supportsCutout: false,
    Component: TealStageCard,
  },
  {
    id: "red-rally",
    name: "লাল জনসভা",
    description: "জনসমুদ্রের আবহে সাহসী লাল পোস্টার",
    width: RALLY_W,
    height: RALLY_H,
    ratioLabel: "১:১",
    accent: "#ef4444",
    supportsCutout: false,
    Component: RedRallyCard,
  },
  {
    id: "navy-sunset",
    name: "নেভি সূর্যাস্ত",
    description: "উপরে ব্যানার ছবি, বাঁকা রেখা ও নেভি বার্তা প্যানেল",
    width: NAVY_W,
    height: NAVY_H,
    ratioLabel: "৪:৫",
    accent: "#818cf8",
    supportsCutout: false,
    Component: NavySunsetCard,
  },
  {
    id: "crimson-quote",
    name: "রক্তিম উক্তি",
    description: "বড় শিরোনাম, হাইলাইট বক্স ও নিচে প্রার্থীর ছবি",
    width: CRIMSON_W,
    height: CRIMSON_H,
    ratioLabel: "৪:৫",
    accent: "#dc2626",
    supportsCutout: true,
    Component: CrimsonQuoteCard,
  },
  {
    id: "green-bubble",
    name: "সবুজ সংলাপ",
    description: "ক্রিম কাগজে সবুজ স্পিচ বাবল ও কাট-আউট ছবি",
    width: BUBBLE_W,
    height: BUBBLE_H,
    ratioLabel: "৪:৫",
    accent: "#22c55e",
    supportsCutout: true,
    Component: GreenBubbleCard,
  },
];
