import type { EyeType } from '../../generate';
import type { EyeStyle } from './types';

const HALF_HEIGHT: Record<EyeType, number> = { pill: 5.5, dot: 3.7, oval: 4.7 };

const Shape = ({ type, x, k, fill, dy = 0 }: { type: EyeType; x: number; k: number; fill: string; dy?: number }) => (
  <>
    {type === 'pill' && (
      <rect x={x - 2.3 * k} y={-5.5 * k + dy} width={4.6 * k} height={11 * k} rx={2.3 * k} fill={fill} />
    )}
    {type === 'dot' && <circle cx={x} cy={dy} r={3.7 * k} fill={fill} />}
    {type === 'oval' && <ellipse cx={x} cy={dy} rx={3.2 * k} ry={4.7 * k} fill={fill} />}
  </>
);

type EyeProps = { type: EyeType; x: number; fill: string; style: EyeStyle };

const Eye = ({ type, x, fill, style }: EyeProps) => {
  if (style === 'dots') {
    return (
      <>
        {type === 'dot' && <circle cx={x} cy={0} r={4.3} fill={fill} />}
        {type === 'pill' && <ellipse cx={x} cy={0} rx={3.4} ry={5.2} fill={fill} />}
        {type === 'oval' && <ellipse cx={x} cy={0} rx={4.6} ry={3.8} fill={fill} />}
        {/* A catch-light keeps the eye readable on light and dark pages. */}
        <circle cx={x - 1.2} cy={-1.6} r={1.2} fill="#FFFFFF" fillOpacity={0.9} />
      </>
    );
  }

  const k = style === 'flat' ? 1 : 1.18;
  return (
    <>
      {style === 'inset' && <Shape type={type} x={x} k={k} fill="#000000" dy={-0.9} />}
      {style === 'inset' && (
        <Shape type={type} x={x} k={k * 1.04} fill="#000000" dy={-0.4} />
      )}
      <Shape type={type} x={x} k={k} fill={fill} />
      {style === 'gloss' && (
        <>
          <circle cx={x - 1.1} cy={-2} r={1.25} fill="#FFFFFF" fillOpacity={0.95} />
          <circle cx={x + 1.2} cy={1.9} r={0.6} fill="#FFFFFF" fillOpacity={0.55} />
        </>
      )}
      {style === 'inset' && (
        <ellipse
          cx={x}
          cy={HALF_HEIGHT[type] * k + 0.9}
          rx={2}
          ry={0.55}
          fill="#FFFFFF"
          fillOpacity={0.45}
        />
      )}
    </>
  );
};

export default Eye;
