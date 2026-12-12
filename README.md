# নির্বাচনী ফটোকার্ড স্টুডিও (Bangla Campaign Photo Card Studio)

A Next.js app for building Bangla political campaign photo cards. You upload a portrait, enter a name, designation, area and message, and get five designs to download as high-resolution PNGs. Everything runs in the browser: there are no AI APIs and no uploads to a server.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Features

- **Five templates** based on the reference images in `ref_image/`:
  1. টিল স্টেজ (1:1): dark teal stage, ringed circular portrait, message on the right.
  2. লাল জনসভা (1:1): crimson rally poster, crowd background, yellow signature.
  3. নেভি সূর্যাস্ত (4:5): banner photo on top, curved arc, navy quote panel.
  4. রক্তিম উক্তি (4:5): bold red headline with highlight boxes, halftone texture, arch or cut-out portrait.
  5. সবুজ সংলাপ (4:5): cream grid paper, green speech bubble, lime disc behind the portrait.
- **Pre-filled defaults:** পদবি is set to `মেয়র প্রার্থী` and এলাকা to `মাধবদী পৌরসভা`. Both can be edited.
- **Text is kept exactly as typed.** The only optional markup is `*শব্দ*`, which highlights a word. The highlight button adds it for you.
- **Long text auto-fits.** Each text box shrinks its font until the content fits, so nothing overflows or gets clipped.
- **Portrait controls:** zoom, left/right, up/down, and drag directly on the large preview. Transparent PNGs are detected automatically and switch on cut-out mode.
- **Optional background photo:** it is always darkened, blurred, faded or colour-blended. A visibility slider controls how strong it is. Without one, each template uses its own vector scene (skyline, crowd, sunset, road, town sketch).
- **Export:** 2× PNGs (2160×2160 or 2160×2700). Bengali fonts from `next/font` are inlined, so the PNG matches the preview. You can download one design, a selection, or all five.

## Structure

```
src/
  app/                 layout (Bengali fonts), page, globals.css
  lib/                 types, defaults, fonts, image processing, PNG export, auto-fit hook, rich text
  components/
    templates/         the 5 card components + shared parts, layers, vector scenes, registry
    studio/            Studio UI (controls, live preview, gallery, inputs)
```

To add a template, create a component that takes `TemplateProps`, then register it in `components/templates/registry.ts`.
