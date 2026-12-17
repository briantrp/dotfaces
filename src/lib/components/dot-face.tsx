import * as React from 'react';
import { SIZE, generateFace, outlineToPath, type EyeType } from '../generate';
import { getContrast } from '../utilities';
import type { AvatarProps } from './types';

const STYLES = `
.df-a .df-body,.df-a .df-eyes,.df-a .df-mouth{transform-box:fill-box;transform-origin:50% 50%}
.df-a .df-body{transform-origin:50% 100%;animation:df-breathe 4.6s ease-in-out infinite;animation-delay:var(--df-d)}
.df-a .df-eyes{animation:df-blink 5.2s linear infinite;animation-delay:var(--df-d)}
.df-a.df-thinking .df-body{animation:df-sway 2.8s ease-in-out infinite}
.df-a.df-thinking .df-look{animation:df-look 2.8s ease-in-out infinite}
.df-a.df-speaking .df-body{animation:df-talk .52s ease-in-out infinite}
.df-a.df-speaking .df-mouth{animation:df-mouth .26s ease-in-out infinite alternate}
@keyframes df-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.025,.975)}}
@keyframes df-blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}
@keyframes df-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes df-look{0%,100%{transform:translate(-3px,0)}50%{transform:translate(3px,0)}}
@keyframes df-talk{0%,100%{transform:scale(1)}50%{transform:scale(1.04,.95)}}
@keyframes df-mouth{from{transform:scaleY(.35)}to{transform:scaleY(1.25)}}
@media (prefers-reduced-motion:reduce){.df-a *{animation:none!important}}
`;

const PLUSH_FACE = '#16161A';

const Eye = ({ type, x, fill, plush }: { type: EyeType; x: number; fill: string; plush: boolean }) => {
  // Plush eyes are a little larger so the highlights have room.
  const k = plush ? 1.18 : 1;
  return (
    <>
      {type === 'pill' && (
        <rect x={x - 2.3 * k} y={-5.5 * k} width={4.6 * k} height={11 * k} rx={2.3 * k} fill={fill} />
      )}
      {type === 'dot' && <circle cx={x} cy={0} r={3.7 * k} fill={fill} />}
      {type === 'oval' && <ellipse cx={x} cy={0} rx={3.2 * k} ry={4.7 * k} fill={fill} />}
      {plush && (
        <>
          <circle cx={x - 1.1} cy={-2} r={1.25} fill="#FFFFFF" fillOpacity={0.95} />
          <circle cx={x + 1.2} cy={1.9} r={0.6} fill="#FFFFFF" fillOpacity={0.55} />
        </>
      )}
    </>
  );
};

const DotFace = ({
  name,
  colors,
  variant = 'flat',
  state = 'idle',
  animated = 'auto',
  background = false,
  title,
  square,
  size,
  className,
  style,
  ...otherProps
}: AvatarProps) => {
  const id = React.useId();
  const face = generateFace(name, colors);
  const plush = variant === 'plush';

  const center = SIZE / 2;
  const bodyY = plush ? center - 1.5 : center;
  const path = outlineToPath(face.outline, center, bodyY, plush ? 29 : 33);
  const faceColor = plush ? PLUSH_FACE : getContrast(face.color);
  const thinking = state === 'thinking';

  const classes = [
    'df',
    `df-${state}`,
    animated === 'auto' ? 'df-a' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      fill="none"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={classes}
      style={{ '--df-d': `${face.delay.toFixed(2)}s`, ...style } as React.CSSProperties}
      {...otherProps}
    >
      {title && <title>{name}</title>}
      {animated === 'auto' && <style>{STYLES}</style>}
      {plush && (
        <defs>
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
        </defs>
      )}
      {background && (
        <rect
          width={SIZE}
          height={SIZE}
          rx={square ? undefined : SIZE / 2}
          fill={face.color}
          fillOpacity={0.16}
        />
      )}
      {plush && (
        <ellipse
          cx={center}
          cy={72.5}
          rx={19}
          ry={2.4}
          fill="#000000"
          fillOpacity={0.22}
          filter={`url(#${id}blur)`}
        />
      )}
      <g className="df-body">
        {plush ? (
          <g filter={`url(#${id}fur)`}>
            <path d={path} fill={face.color} />
            <path d={path} fill={`url(#${id}sh)`} />
          </g>
        ) : (
          <path d={path} fill={face.color} />
        )}
        <g
          transform={`translate(${(center + face.offsetX + (thinking ? 1.5 : 0)).toFixed(2)} ${(
            bodyY +
            face.offsetY -
            (thinking ? 3 : 0)
          ).toFixed(2)}) rotate(${face.tilt.toFixed(1)}) scale(${face.eyeScale.toFixed(2)})`}
        >
          <g className="df-look">
            {plush && face.cheeks && (
              <>
                <ellipse cx={-face.eyeGap - 4.5} cy={6.5} rx={3} ry={2} fill="#FF5C8A" fillOpacity={0.5} />
                <ellipse cx={face.eyeGap + 4.5} cy={6.5} rx={3} ry={2} fill="#FF5C8A" fillOpacity={0.5} />
              </>
            )}
            <g className="df-eyes">
              <Eye type={face.eyeType} x={-face.eyeGap} fill={faceColor} plush={plush} />
              <Eye type={face.eyeType} x={face.eyeGap} fill={faceColor} plush={plush} />
            </g>
            {state === 'speaking' && (
              <ellipse className="df-mouth" cx={0} cy={9.5} rx={2.7} ry={2.2} fill={faceColor} />
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};

export default DotFace;
