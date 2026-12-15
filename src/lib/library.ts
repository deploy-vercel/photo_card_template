/** Images bundled in /public/image (image_1.jpeg … image_37.jpeg). */
export const LIBRARY_COUNT = 37;

export interface LibraryImage {
  url: string;
  name: string;
}

export const LIBRARY_IMAGES: LibraryImage[] = Array.from({ length: LIBRARY_COUNT }, (_, i) => ({
  url: `/image/image_${i + 1}.jpeg`,
  name: `image_${i + 1}.jpeg`,
}));

/** Fetches a bundled image and wraps it as a File so it can use the upload pipeline. */
export async function libraryImageToFile(image: LibraryImage): Promise<File> {
  const res = await fetch(image.url);
  if (!res.ok) throw new Error("গ্যালারির ছবিটি লোড করা যায়নি");
  const blob = await res.blob();
  return new File([blob], image.name, { type: blob.type || "image/jpeg" });
}
