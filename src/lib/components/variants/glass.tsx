import { getContrast } from '../../utilities';
import type { Variant } from './types';

/**
 * Glass is built from gradients only: a translucent body, a rim light that is
 * clipped to the inside of the outline, a caustic at the bottom and a specular
 * streak. No filters, so it costs about as much as flat.
 */
const glass: Variant = {
  radius: 31,
  lift: 1,
  eyes: 'inset',
  eyeColor: (face) => getContrast(face.color),
  cheeks: false,
  Defs: ({ id, path }) => (
    <>
      <linearGradient id={`${id}tint`} x1={0.1} y1={0} x2={0.9} y2={1}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.42} />
        <stop offset={0.5} stopColor="#FFFFFF" stopOpacity={0} />
        <stop offset={1} stopColor="#000000" stopOpacity={0.2} />
      </linearGradient>
      <radialGradient id={`${id}caustic`} cx={0.66} cy={0.9} r={0.5}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.6} />
        <stop offset={1} stopColor="#FFFFFF" stopOpacity={0} />
      </radialGradient>
      <linearGradient id={`${id}rim`} x1={0} y1={0} x2={1} y2={1}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.95} />
        <stop offset={0.5} stopColor="#FFFFFF" stopOpacity={0.12} />
        <stop offset={1} stopColor="#FFFFFF" stopOpacity={0.7} />
      </linearGradient>
      <radialGradient id={`${id}streak`}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.95} />
        <stop offset={1} stopColor="#FFFFFF" stopOpacity={0} />
      </radialGradient>
      <radialGradient id={`${id}drop`}>
        <stop offset={0} stopColor="#000000" stopOpacity={0.2} />
        <stop offset={1} stopColor="#000000" stopOpacity={0} />
      </radialGradient>
      <clipPath id={`${id}clip`}>
        <path d={path} />
      </clipPath>
    </>
  ),
  Under: ({ id, cx, cy, radius }) => (
    <ellipse cx={cx} cy={cy + radius + 5} rx={21} ry={3.2} fill={`url(#${id}drop)`} />
  ),
  Body: ({ id, path, face, cx, cy, radius }) => (
    <>
      <path
        d={path}
        fill={face.color}
        fillOpacity={0.74}
        stroke={face.color}
        strokeOpacity={0.5}
        strokeWidth={0.8}
      />
      <path d={path} fill={`url(#${id}tint)`} />
      <path d={path} fill={`url(#${id}caustic)`} />
      <path
        d={path}
        fill="none"
        stroke={`url(#${id}rim)`}
        strokeWidth={2.6}
        clipPath={`url(#${id}clip)`}
      />
      <ellipse
        cx={cx - radius * 0.36}
        cy={cy - radius * 0.52}
        rx={radius * 0.34}
        ry={radius * 0.12}
        transform={`rotate(-36 ${cx - radius * 0.36} ${cy - radius * 0.52})`}
        fill={`url(#${id}streak)`}
      />
    </>
  ),
};

export default glass;
