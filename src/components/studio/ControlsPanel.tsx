"use client";

import { LIMITS } from "@/lib/defaults";
import { Section, Slider, TextField } from "./Fields";
import { ImageDrop } from "./ImageDrop";
import { ImageLibrary } from "./ImageLibrary";
import { MessageField } from "./MessageField";
import { PortraitControls } from "./PortraitControls";
import { toBn, type useStudio } from "./useStudio";

type StudioState = ReturnType<typeof useStudio>;

/** Left column: uploads, text fields and portrait controls. */
export function ControlsPanel({ s }: { s: StudioState }) {
  const { data } = s;
  return (
    <>
      <Section step="১" title="প্রার্থীর ছবি">
        <ImageDrop
          label="আপনার পোর্ট্রেট"
          hint="JPG, WEBP অথবা স্বচ্ছ PNG (কাট-আউট)"
          value={data.portrait}
          onFile={s.uploadPortrait}
          onClear={s.clearPortrait}
        />
        <ImageLibrary selectedName={data.portrait?.fileName} onPick={s.uploadPortrait} />
        <PortraitControls
          adjust={data.adjust}
          cutout={data.cutout}
          disabled={!data.portrait}
          onAdjust={s.setAdjust}
          onCutout={s.setCutout}
        />
      </Section>

      <Section step="২" title="প্রার্থীর তথ্য">
        <TextField
          label="নাম"
          value={data.content.name}
          onChange={s.setContent("name")}
          max={LIMITS.name}
          placeholder="যেমন: মুহা. আমিনুল হক"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <TextField
            label="পদবি"
            value={data.content.designation}
            onChange={s.setContent("designation")}
            max={LIMITS.designation}
          />
          <TextField
            label="নির্বাচনী এলাকা"
            value={data.content.area}
            onChange={s.setContent("area")}
            max={LIMITS.area}
          />
        </div>
      </Section>

      <Section step="৩" title="বার্তা">
        <MessageField
          value={data.content.message}
          onChange={s.setContent("message")}
          max={LIMITS.message}
        />
        <TextField
          label="অতিরিক্ত লেখা (ঐচ্ছিক)"
          value={data.content.extra}
          onChange={s.setContent("extra")}
          max={LIMITS.extra}
          placeholder="যেমন: মার্কা / স্লোগান / তারিখ"
        />
      </Section>

      <Section step="৪" title="প্রেক্ষাপট ছবি (ঐচ্ছিক)">
        <ImageDrop
          label="এলাকা / রাস্তা / জনসভার ছবি"
          hint="হালকা, ঝাপসা ব্যাকগ্রাউন্ড হিসেবে মিশে যাবে"
          value={data.context}
          onFile={s.uploadContext}
          onClear={s.clearContext}
          accent="sky"
        />
        <ImageLibrary selectedName={data.context?.fileName} onPick={s.uploadContext} accent="sky" />
        {data.context ? (
          <Slider
            label="ব্যাকগ্রাউন্ড ছবির দৃশ্যমানতা"
            value={data.contextStrength}
            min={0}
            max={100}
            display={`${toBn(data.contextStrength)}%`}
            onChange={s.setContextStrength}
          />
        ) : (
          <p className="text-xs leading-relaxed text-slate-500">
            ছবি না দিলে প্রতিটি টেমপ্লেটের নিজস্ব সাজানো ব্যাকগ্রাউন্ড ব্যবহার হবে।
          </p>
        )}
      </Section>
    </>
  );
}
