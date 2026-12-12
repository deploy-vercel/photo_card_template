import {
  Anek_Bangla,
  Baloo_Da_2,
  Galada,
  Hind_Siliguri,
  Noto_Serif_Bengali,
} from "next/font/google";

/**
 * Bengali web fonts – self-hosted by next/font so that html-to-image can
 * fetch (same-origin) and embed them into exported PNGs.
 * Each font exposes a CSS variable which is mapped to a Tailwind
 * `font-*` utility inside globals.css.
 */
export const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--nf-hind",
  display: "swap",
});

export const anekBangla = Anek_Bangla({
  subsets: ["bengali", "latin"],
  variable: "--nf-anek",
  display: "swap",
});

export const balooDa = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  variable: "--nf-baloo",
  display: "swap",
});

export const galada = Galada({
  subsets: ["bengali", "latin"],
  weight: "400",
  variable: "--nf-galada",
  display: "swap",
});

export const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--nf-serif-bn",
  display: "swap",
});

export const fontVariables = [
  hindSiliguri.variable,
  anekBangla.variable,
  balooDa.variable,
  galada.variable,
  notoSerifBengali.variable,
].join(" ");
