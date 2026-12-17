import flat from './flat';
import glass from './glass';
import jelly from './jelly';
import matrix from './matrix';
import plush from './plush';
import type { Variant } from './types';

export const VARIANTS: Record<string, Variant> = { flat, plush, glass, jelly, matrix };

export const VARIANT_NAMES = Object.keys(VARIANTS);
