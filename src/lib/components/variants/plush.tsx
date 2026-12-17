import type { Variant } from './types';

const plush: Variant = {
  radius: 29,
  lift: 1.5,
  eyes: 'gloss',
  eyeColor: () => '#16161A',
  cheeks: true,
  Defs: ({ id, face }) => (
    <>
      <radialGradient id={`${id}sh`} cx={0.42} cy={0.34} r={0.8}>
        <stop offset={0.6} stopColor="#000000" stopOpacity={0} />
        <stop offset={1} stopColor="#000000" stopOpacity={0.18} />
      </radialGradient>
      <filter id={`${id}blur`} x="-30%" y="-100%" width="160%" height="300%">
        <feGaussianBlur stdDeviation={1.6} />
      </filter>
      <filter
        id={`${id}fur`}
        x="-20%"
        y="-20%"
        width="140%"
        height="140%"
        colorInterpolationFilters="sRGB"
      >
        {/* Two layers of noise: tufts bend the outline, fibres fray it. */}
        <feTurbulence
          type="fractalNoise"
          baseFrequency={0.11}
          numOctaves={1}
          seed={face.noiseSeed}
          result="tufts"
        />
        <feTurbulence
          type="fractalNoise"
          baseFrequency={0.85}
          numOctaves={2}
          seed={face.noiseSeed}
          result="fibres"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="tufts"
          scale={3}
          xChannelSelector="R"
          yChannelSelector="G"
          result="bent"
        />
        <feDisplacementMap
          in="bent"
          in2="fibres"
          scale={5}
          xChannelSelector="R"
          yChannelSelector="G"
          result="fuzzy"
        />
        <feGaussianBlur in="fuzzy" stdDeviation={0.3} result="soft" />
        {/* Height map: the blurred silhouette makes a pillow, the fibres add relief. */}
        <feGaussianBlur in="soft" stdDeviation={8} result="pillow" />
        <feComposite
          in="pillow"
          in2="fibres"
          operator="arithmetic"
          k1={0}
          k2={0.72}
          k3={0.14}
          k4={0}
          result="height"
        />
        <feDiffuseLighting
          in="height"
          surfaceScale={6}
          diffuseConstant={1.38}
          lightingColor="#FFFFFF"
          result="diffuse"
        >
          <feDistantLight azimuth={225} elevation={58} />
        </feDiffuseLighting>
        <feComposite in="diffuse" in2="soft" operator="in" result="shade" />
        <feBlend in="shade" in2="soft" mode="multiply" result="lit" />
        <feSpecularLighting
          in="height"
          surfaceScale={6}
          specularConstant={0.3}
          specularExponent={10}
          lightingColor="#FFFFFF"
          result="specular"
        >
          <feDistantLight azimuth={225} elevation={58} />
        </feSpecularLighting>
        <feComposite in="specular" in2="soft" operator="in" result="shine" />
        <feComposite in="lit" in2="shine" operator="arithmetic" k1={0} k2={1} k3={1} k4={0} />
      </filter>
    </>
  ),
  Under: ({ id, cx }) => (
    <ellipse
      cx={cx}
      cy={72.5}
      rx={19}
      ry={2.4}
      fill="#000000"
      fillOpacity={0.22}
      filter={`url(#${id}blur)`}
    />
  ),
  Body: ({ id, path, face }) => (
    <g filter={`url(#${id}fur)`}>
      <path d={path} fill={face.color} />
      <path d={path} fill={`url(#${id}sh)`} />
    </g>
  ),
};

export default plush;
