import type { CSSProperties } from 'react';
import Avatar from '../lib';
import type { DotFaceState, DotFaceVariant } from '../lib';

type HeroFace = {
  name: string;
  variant: DotFaceVariant;
  size: number;
  left: string;
  top: string;
  rotate: number;
  state?: DotFaceState;
  small?: boolean;
};

const FACES: HeroFace[] = [
  { name: 'Atlas', variant: 'plush', size: 108, left: 'calc(50% + 520px)', top: '4%', rotate: -8, state: 'thinking' },
  { name: 'Scout', variant: 'matrix', size: 88, left: 'calc(50% + 560px)', top: '42%', rotate: 7 },
  { name: 'Juno', variant: 'jelly', size: 92, left: 'calc(50% + 500px)', top: '76%', rotate: 4 },
  { name: 'Sage', variant: 'jelly', size: 104, left: 'calc(50% - 420px)', top: '3%', rotate: 8 },
  { name: 'Orbit', variant: 'flat', size: 74, left: 'calc(50% - 470px)', top: '40%', rotate: -6, state: 'speaking' },
  { name: 'Iris', variant: 'glass', size: 92, left: 'calc(50% - 410px)', top: '74%', rotate: 7 },
];

export const HeroFaces = () => (
  <>
    {FACES.map((face, i) => (
      <div
        key={face.name}
        className={face.small ? 'hero-face hide-sm' : 'hero-face'}
        style={
          {
            left: face.left,
            top: face.top,
            '--r': `${face.rotate}deg`,
            '--d': `${-(i * 1.3).toFixed(1)}s`,
            '--t': `${7 + (i % 4)}s`,
          } as CSSProperties
        }
      >
        <div className="hero-face-float">
          <Avatar name={face.name} variant={face.variant} size={face.size} state={face.state} />
        </div>
      </div>
    ))}
  </>
);
