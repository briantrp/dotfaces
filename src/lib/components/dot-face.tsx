import * as React from 'react';
import { SIZE, generateFace, outlineToPath } from '../generate';
import Eye from './variants/eyes';
import { VARIANTS } from './variants';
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
  const spec = VARIANTS[variant] ?? VARIANTS.flat;

  const cx = SIZE / 2;
  const cy = cx - spec.lift;
  const path = outlineToPath(face.outline, cx, cy, spec.radius);
  const context = { id, face, path, cx, cy, radius: spec.radius };
  const eyeColor = spec.eyeColor(face);
  const thinking = state === 'thinking';
  const { Defs, Under, Body } = spec;

  const classes = ['df', `df-${state}`, animated === 'auto' ? 'df-a' : undefined, className]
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
      {Defs && (
        <defs>
          <Defs {...context} />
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
      {Under && <Under {...context} />}
      <g className="df-body">
        <Body {...context} />
        <g
          transform={`translate(${(cx + face.offsetX + (thinking ? 1.5 : 0)).toFixed(2)} ${(
            cy +
            face.offsetY -
            (thinking ? 3 : 0)
          ).toFixed(2)}) rotate(${face.tilt.toFixed(1)}) scale(${face.eyeScale.toFixed(2)})`}
        >
          <g className="df-look">
            {spec.cheeks && face.cheeks && (
              <>
                <ellipse cx={-face.eyeGap - 4.5} cy={6.5} rx={3} ry={2} fill="#FF5C8A" fillOpacity={0.5} />
                <ellipse cx={face.eyeGap + 4.5} cy={6.5} rx={3} ry={2} fill="#FF5C8A" fillOpacity={0.5} />
              </>
            )}
            <g className="df-eyes">
              <Eye type={face.eyeType} x={-face.eyeGap} fill={eyeColor} style={spec.eyes} />
              <Eye type={face.eyeType} x={face.eyeGap} fill={eyeColor} style={spec.eyes} />
            </g>
            {state === 'speaking' && (
              <ellipse className="df-mouth" cx={0} cy={9.5} rx={2.7} ry={2.2} fill={eyeColor} />
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};

export default DotFace;
