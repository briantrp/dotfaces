import type { Variant } from './types';

/** Glossy gel ball from gradients only, a lighter way to get a 3D look than plush. */
const jelly: Variant = {
  radius: 29,
  lift: 2,
  eyes: 'gloss',
  eyeColor: () => '#16161A',
  cheeks: true,
  Defs: ({ id, path }) => (
    <>
      <radialGradient id={`${id}lit`} cx={0.34} cy={0.26} r={0.75}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.4} />
        <stop offset={0.6} stopColor="#FFFFFF" stopOpacity={0} />
      </radialGradient>
      <radialGradient id={`${id}shade`} cx={0.4} cy={0.3} r={0.85}>
        <stop offset={0.5} stopColor="#000000" stopOpacity={0} />
        <stop offset={1} stopColor="#000000" stopOpacity={0.32} />
      </radialGradient>
      <linearGradient id={`${id}bounce`} x1={0} y1={0} x2={0} y2={1}>
        <stop offset={0.62} stopColor="#FFFFFF" stopOpacity={0} />
        <stop offset={1} stopColor="#FFFFFF" stopOpacity={0.55} />
      </linearGradient>
      <radialGradient id={`${id}gloss`}>
        <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.9} />
        <stop offset={1} stopColor="#FFFFFF" stopOpacity={0.15} />
      </radialGradient>
      <radialGradient id={`${id}drop`}>
        <stop offset={0} stopColor="#000000" stopOpacity={0.28} />
        <stop offset={1} stopColor="#000000" stopOpacity={0} />
      </radialGradient>
      <clipPath id={`${id}clip`}>
        <path d={path} />
      </clipPath>
    </>
  ),
  Under: ({ id, cx, cy, radius }) => (
    <ellipse cx={cx} cy={cy + radius + 4.5} rx={20} ry={3} fill={`url(#${id}drop)`} />
  ),
  Body: ({ id, path, face, cx, cy, radius }) => (
    <>
      <path d={path} fill={face.color} />
      <path d={path} fill={`url(#${id}shade)`} />
      <path d={path} fill={`url(#${id}lit)`} />
      <path
        d={path}
        fill="none"
        stroke={`url(#${id}bounce)`}
        strokeWidth={5}
        clipPath={`url(#${id}clip)`}
      />
      <ellipse
        cx={cx - radius * 0.34}
        cy={cy - radius * 0.5}
        rx={radius * 0.3}
        ry={radius * 0.16}
        transform={`rotate(-32 ${cx - radius * 0.34} ${cy - radius * 0.5})`}
        fill={`url(#${id}gloss)`}
      />
      <circle
        cx={cx - radius * 0.62}
        cy={cy - radius * 0.14}
        r={radius * 0.05}
        fill="#FFFFFF"
        fillOpacity={0.8}
      />
    </>
  ),
};

export default jelly;
