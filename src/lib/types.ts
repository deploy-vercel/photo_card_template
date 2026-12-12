import type { ComponentType } from "react";

/** All user editable text that appears on a card. Kept exactly as entered. */
export interface CardContent {
  name: string;
  designation: string;
  area: string;
  message: string;
  extra: string;
}

/** A processed, uploaded image (always a data URL so exports are reliable). */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  hasAlpha: boolean;
  fileName: string;
}

/** Portrait framing controls (shared by all templates). */
export interface PortraitAdjust {
  /** 1 = default fit, up to ~2.5 */
  zoom: number;
  /** focal point in percent (0 – 100) */
  x: number;
  y: number;
}

export interface CardData {
  content: CardContent;
  portrait: ImageAsset | null;
  context: ImageAsset | null;
  adjust: PortraitAdjust;
  /** Treat portrait as transparent PNG cut-out */
  cutout: boolean;
  /** Visibility of the contextual background photo, 0 – 100 */
  contextStrength: number;
}

export interface TemplateProps {
  data: CardData;
}

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  width: number;
  height: number;
  ratioLabel: string;
  accent: string;
  /** Shows a full-figure cut-out when the portrait is a transparent PNG */
  supportsCutout: boolean;
  Component: ComponentType<TemplateProps>;
}
