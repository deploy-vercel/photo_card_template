import type { CardData, CardContent, PortraitAdjust } from "./types";

export const DEFAULT_DESIGNATION = "মেয়র প্রার্থী";
export const DEFAULT_AREA = "মাধবদী পৌরসভা";

export const DEFAULT_CONTENT: CardContent = {
  name: "মুহা. আমিনুল হক (আমিন)",
  designation: DEFAULT_DESIGNATION,
  area: DEFAULT_AREA,
  message:
    "সবার সহযোগিতা ও অংশগ্রহণে একটি *আধুনিক, পরিচ্ছন্ন ও নিরাপদ* মাধবদী পৌরসভা গড়ে তুলব, ইনশাআল্লাহ।",
  extra: "",
};

export const DEFAULT_ADJUST: PortraitAdjust = { zoom: 1, x: 50, y: 30 };

export const DEFAULT_DATA: CardData = {
  content: DEFAULT_CONTENT,
  portrait: null,
  context: null,
  adjust: DEFAULT_ADJUST,
  cutout: false,
  contextStrength: 60,
};

/** Default focal point per portrait mode. */
export const ADJUST_FOR_PHOTO: PortraitAdjust = { zoom: 1, x: 50, y: 30 };
export const ADJUST_FOR_CUTOUT: PortraitAdjust = { zoom: 1, x: 50, y: 50 };

/** Text shown on cards when a field is left empty (keeps layouts balanced). */
export const FALLBACK_NAME = "আপনার নাম";
export const FALLBACK_MESSAGE = "এখানে আপনার বার্তা লিখুন";

export const LIMITS = {
  name: 40,
  designation: 40,
  area: 40,
  message: 320,
  extra: 90,
} as const;
