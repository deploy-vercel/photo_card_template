# নির্বাচনী ফটোকার্ড স্টুডিও (Bangla Campaign Photo Card Studio)

A Next.js app for building Bangla political campaign photo cards. You upload a portrait, enter a name, designation, area and message, and get five designs to download as high-resolution PNGs. Everything runs in the browser: there are no AI APIs and no uploads to a server.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Features

- **Fourteen templates**. Nos. 1 to 5 are based on `ref_image/`, nos. 6 to 14 on `ref_image_2/`:
  - 6. মেরুন গ্লোব (4:5): maroon globe grid, white quote badge, headline band, arch portrait.
  - 7. নীল ঘোষণা (7:8): deep blue, yellow headline, orange disc portrait, green footer.
  - 8. আইভরি উক্তি (4:5): ivory geometric paper, blue quote, large centred portrait.
  - 9. নীল সতর্কবার্তা (4:5): royal blue, yellow quote tab, underlined key phrase, cyan disc portrait.
  - 10. নেভি আদালত (4:5): navy, quote bubble, large left portrait, tilted landmark photo.
  - 11. লাল ষড়ভুজ (4:5): red gradient, hexagon photo frame, white highlight blocks.
  - 12. সবুজ হিসাব (4:5): emerald grid paper, dark label, gold highlight, portrait bottom-right.
  - 13. সাদা-লাল সংবাদ (7:8): white newspaper style, red highlights, slanted red crowd band.
  - 14. সবুজ ফুল (4:5): white-to-green fade, red/black quote, crowd band, flowers.
  - In templates 6 to 14, if the message has more than one line, the first line becomes the headline and the rest the body. A one-line message is used as the body.
- **The first five templates**:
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
- **Export:** 2× PNGs (2160×2160 or 2160×2700). Bengali fonts from `next/font` are inlined, so the PNG matches the preview. You can download one design, a selection, or all fourteen.

## Structure

```
src/
  app/                 layout (Bengali fonts), page, globals.css
  lib/                 types, defaults, fonts, image processing, PNG export, auto-fit hook, rich text
  components/
    templates/         the 14 card components + shared parts, layers, vector scenes, registry
    studio/            Studio UI (controls, live preview, gallery, inputs)
```

To add a template, create a component that takes `TemplateProps`, then register it in `components/templates/registry.ts`.
