"use client";

import { useEffect, useState } from "react";
import { TEMPLATES } from "@/components/templates/registry";
import { DEFAULT_DATA } from "@/lib/defaults";
import type { CardData } from "@/lib/types";

const asset = (src: string, w: number, h: number) => ({ src, width: w, height: h, hasAlpha: false, fileName: "t" });

export default function DevTest() {
  const [data, setData] = useState<CardData | null>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setIdx(Number(q.get("t") ?? 0));
    const long = q.get("long") === "1";
    const ctx = q.get("ctx") === "1";
    const nop = q.get("nop") === "1";
    const multi = q.get("multi") !== "0";
    setData({
      ...DEFAULT_DATA,
      content: {
        name: long ? "মোহাম্মদ আব্দুল্লাহ আল মামুন চৌধুরী" : "মুহা. আমিনুল হক",
        designation: "মেয়র প্রার্থী",
        area: "মাধবদী পৌরসভা",
        message: long
          ? "মাধবদীর প্রতিটি *নাগরিকের* নিরাপত্তা, সুপেয় পানি, পরিচ্ছন্ন রাস্তাঘাট, আধুনিক ড্রেনেজ ব্যবস্থা ও সবার জন্য সমান সুযোগ নিশ্চিত করতে আমরা প্রতিশ্রুতিবদ্ধ। দুর্নীতিমুক্ত, স্বচ্ছ ও জবাবদিহিমূলক একটি *নতুন মাধবদী* গড়ে তুলতে আপনাদের দোয়া ও সহযোগিতা চাই, ইনশাআল্লাহ।"
          : multi
            ? "মাধবদীর উন্নয়ন থেমে থাকবে না\nআমরা একটি *পরিচ্ছন্ন ও নিরাপদ* মাধবদী গড়ে তুলব, ইনশাআল্লাহ।"
            : "সবার সহযোগিতা ও অংশগ্রহণে একটি *আধুনিক, পরিচ্ছন্ন ও নিরাপদ* মাধবদী পৌরসভা গড়ে তুলব, ইনশাআল্লাহ।",
        extra: long ? "আপনার একটি ভোট, মাধবদীর উজ্জ্বল ভবিষ্যৎ" : "",
      },
      portrait: nop ? null : asset(q.get("p") === "2" ? "/_t/p2.jpg" : "/_t/p1.jpg", 1150, 1098),
      context: ctx ? asset("/_t/ctx.jpg", 938, 1148) : null,
    });
  }, []);

  if (!data) return null;
  const tpl = TEMPLATES[idx];
  const { Component } = tpl;
  return (
    <div id="stage" style={{ width: tpl.width, height: tpl.height, overflow: "hidden" }}>
      <Component data={data} />
    </div>
  );
}
