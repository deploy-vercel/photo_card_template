import { toBlob } from "html-to-image";

/** Exported PNG side = card width × EXPORT_PIXEL_RATIO (1080 → 2160 px). */
export const EXPORT_PIXEL_RATIO = 2;

let fontCssCache: Promise<string> | null = null;

/** Reads the @font-face rules (next/font, same origin) and inlines the font files. */
async function buildFontEmbedCss(): Promise<string> {
  const rules: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let cssRules: CSSRuleList;
    try {
      cssRules = sheet.cssRules;
    } catch {
      continue; // cross-origin stylesheet
    }
    for (const rule of Array.from(cssRules)) {
      if (rule instanceof CSSFontFaceRule) {
        rules.push(await inlineFontRule(rule, sheet.href ?? location.href));
      }
    }
  }
  return rules.join("\n");
}

const fileCache = new Map<string, Promise<string>>();

function toDataUrl(url: string): Promise<string> {
  let cached = fileCache.get(url);
  if (!cached) {
    cached = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`font ${res.status}`);
        return res.blob();
      })
      .then(
        (blob) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          }),
      );
    fileCache.set(url, cached);
  }
  return cached;
}

async function inlineFontRule(rule: CSSFontFaceRule, base: string) {
  let css = rule.cssText;
  const urls = Array.from(css.matchAll(/url\((['"]?)([^'")]+)\1\)/g));
  for (const match of urls) {
    const raw = match[2];
    if (raw.startsWith("data:")) continue;
    try {
      const absolute = new URL(raw, base).href;
      const dataUrl = await toDataUrl(absolute);
      css = css.split(match[0]).join(`url("${dataUrl}")`);
    } catch {
      // keep the original URL if fetching fails
    }
  }
  return css;
}

function getFontEmbedCss() {
  if (!fontCssCache) {
    fontCssCache = buildFontEmbedCss().catch((error) => {
      fontCssCache = null;
      throw error;
    });
  }
  return fontCssCache;
}

async function waitForImages(node: HTMLElement) {
  const images = Array.from(node.querySelectorAll("img"));
  await Promise.all(
    images.map((img) =>
      img.complete && img.naturalWidth > 0
        ? img.decode().catch(() => undefined)
        : new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
    ),
  );
}

/**
 * Renders a full-size (un-scaled) card node to a PNG blob.
 * The node must be the card root at its native pixel size.
 */
export async function renderCardToBlob(
  node: HTMLElement,
  width: number,
  height: number,
): Promise<Blob> {
  await document.fonts.ready;
  await waitForImages(node);
  const fontEmbedCSS = await getFontEmbedCss();

  const options = {
    width,
    height,
    canvasWidth: width,
    canvasHeight: height,
    pixelRatio: EXPORT_PIXEL_RATIO,
    fontEmbedCSS,
    cacheBust: false,
    style: { transform: "none", margin: "0" },
  };

  // Safari / some Chromium builds sometimes miss fonts or images on the very
  // first pass – a warm-up render fixes that reliably.
  await toBlob(node, options).catch(() => null);
  const blob = await toBlob(node, options);
  if (!blob) throw new Error("PNG তৈরি করা যায়নি");
  return blob;
}

export function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
