import { matrixDots } from '../../matrix';
import { getContrast } from '../../utilities';
import type { Variant } from './types';

/** The body is a halftone grid of dots; the eyes are solid discs that sit on top of it. */
const matrix: Variant = {
  radius: 33,
  lift: 0,
  eyes: 'dots',
  eyeColor: (face) => getContrast(face.color, '#16161A', '#FFFFFF', 70),
  cheeks: false,
  Body: ({ face, cx, cy, radius }) => {
    const tilt = (face.tilt * Math.PI) / 180;
    const holes = [-1, 1].map((side) => {
      const x = side * face.eyeGap * face.eyeScale;
      return {
        x: cx + face.offsetX + x * Math.cos(tilt),
        y: cy + face.offsetY + x * Math.sin(tilt),
        r: 4.6 * face.eyeScale,
      };
    });
    const dots = matrixDots(face.outline, cx, cy, radius, holes);
    return (
      <g fill={face.color}>
        {dots.map((dot) => (
          <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} />
        ))}
      </g>
    );
  },
};

export default matrix;
