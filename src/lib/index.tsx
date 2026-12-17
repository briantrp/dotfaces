import DotFace from './components/dot-face';
import type { AvatarProps, DotFaceState, DotFaceVariant } from './components/types';

export const DEFAULT_COLORS = [
  '#F04F4F',
  '#F58A3C',
  '#F2B63D',
  '#3DBE7A',
  '#2FB3A6',
  '#3D8BF5',
  '#8B5CF6',
  '#EC4F9E',
];

const Avatar = ({
  colors = DEFAULT_COLORS,
  name = 'Clara Barton',
  size = '40px',
  ...otherProps
}: Partial<AvatarProps>) => {
  const palette = colors.length > 0 ? colors : DEFAULT_COLORS;
  return <DotFace colors={palette} name={name} size={size} {...otherProps} />;
};

export type { AvatarProps, DotFaceState, DotFaceVariant };
export default Avatar;
