import { getContrast } from '../../utilities';
import type { Variant } from './types';

const flat: Variant = {
  radius: 33,
  lift: 0,
  eyes: 'flat',
  eyeColor: (face) => getContrast(face.color),
  cheeks: false,
  Body: ({ path, face }) => <path d={path} fill={face.color} />,
};

export default flat;
