import type { SVGProps } from 'react';

export type DotFaceVariant = 'flat' | 'plush' | 'glass' | 'jelly' | 'matrix';
export type DotFaceState = 'idle' | 'thinking' | 'speaking';

export type AvatarProps = {
  /** Any string; the same name always gives the same face. */
  name: string;
  /** Palette the body color is picked from. */
  colors: string[];
  variant?: DotFaceVariant;
  /** What the agent is doing; drives the animation. */
  state?: DotFaceState;
  /** `auto` animates unless the user prefers reduced motion; `false` is always still. */
  animated?: 'auto' | false;
  /** Draw a tinted backdrop behind the face (round, or square with `square`). */
  background?: boolean;
  title?: boolean;
  square?: boolean;
  size?: number | string;
} & SVGProps<SVGSVGElement>;
