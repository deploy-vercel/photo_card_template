import type { ImageAsset } from "./types";

const MAX_SIDE = 2400;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("ছবিটি পড়া যায়নি"));
    img.src = src;
  });
}

/** Samples the alpha channel to decide whether the image is a cut-out PNG. */
function detectAlpha(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const data = ctx.getImageData(0, 0, w, h).data;
  const total = w * h;
  const step = Math.max(1, Math.floor(total / 40000));
  let transparent = 0;
  let samples = 0;
  for (let i = 0; i < total; i += step) {
    samples += 1;
    if (data[i * 4 + 3] < 200) transparent += 1;
  }
  // at least 3% transparent pixels → treat as a cut-out portrait
  return transparent / samples > 0.03;
}

/**
 * Reads an uploaded file, downsizes very large photos (keeps quality for a
 * 2160 px export) and converts it into a data URL. Data URLs make exports
 * independent of object-URL lifetimes and CORS.
 */
export async function processImageFile(file: File): Promise<ImageAsset> {
  if (file.type && !ACCEPTED.includes(file.type)) {
    throw new Error("শুধু JPG, PNG অথবা WEBP ছবি আপলোড করুন");
  }
  if (file.size > 25 * 1024 * 1024) {
    throw new Error("ছবির আকার ২৫ MB এর কম হতে হবে");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const ratio = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * ratio));
    const height = Math.max(1, Math.round(img.naturalHeight * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("ব্রাউজার ক্যানভাস সাপোর্ট করছে না");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, width, height);

    const mayHaveAlpha = file.type === "image/png" || file.type === "image/webp";
    const hasAlpha = mayHaveAlpha ? detectAlpha(ctx, width, height) : false;
    const src = hasAlpha
      ? canvas.toDataURL("image/png")
      : canvas.toDataURL("image/jpeg", 0.93);

    return { src, width, height, hasAlpha, fileName: file.name };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
