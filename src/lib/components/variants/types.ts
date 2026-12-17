import type * as React from 'react';
import type { FaceData } from '../../generate';

export type EyeStyle = 'flat' | 'gloss' | 'inset' | 'dots';

export type VariantContext = {
  /** Unique prefix for gradient, filter and clip ids. */
  id: string;
  face: FaceData;
  /** Body outline as an SVG path. */
  path: string;
  cx: number;
  cy: number;
  radius: number;
};

export type Variant = {
  radius: number;
  /** How far the body sits above the center, to leave room for a shadow. */
  lift: number;
  eyes: EyeStyle;
  eyeColor: (face: FaceData) => string;
  cheeks: boolean;
  Defs?: React.FC<VariantContext>;
  /** Drawn behind the body, does not move with it. */
  Under?: React.FC<VariantContext>;
  Body: React.FC<VariantContext>;
};
