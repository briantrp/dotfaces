import Avatar from '../lib';
import type { DotFaceState, DotFaceVariant } from '../lib';

export type VisualKind = 'names' | 'styles' | 'states' | 'sizes' | 'motion' | 'header' | 'file' | 'states-small';

const STYLES: DotFaceVariant[] = ['flat', 'plush', 'glass', 'jelly', 'matrix'];
const STATES: DotFaceState[] = ['idle', 'thinking', 'speaking'];

const Labeled = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <figure className="vis-item">
    {children}
    <figcaption>{label}</figcaption>
  </figure>
);

export const FeatureVisual = ({ kind }: { kind: VisualKind }) => {
  switch (kind) {
    case 'names':
      return (
        <div className="vis">
          {['Atlas', 'Nova', 'Scout', 'Nova'].map((name, index) => (
            <Labeled key={index} label={name}>
              <Avatar name={name} size={64} />
            </Labeled>
          ))}
        </div>
      );
    case 'styles':
      return (
        <div className="vis">
          {STYLES.map((variant) => (
            <Labeled key={variant} label={variant}>
              <Avatar name="Nova" variant={variant} size={60} />
            </Labeled>
          ))}
        </div>
      );
    case 'states':
      return (
        <div className="vis">
          {STATES.map((state) => (
            <Labeled key={state} label={state}>
              <Avatar name="Nova" state={state} size={64} />
            </Labeled>
          ))}
        </div>
      );
    case 'states-small':
      return (
        <div className="vis">
          {STATES.map((state) => (
            <Labeled key={state} label={state}>
              <Avatar name="Nova" state={state} size={44} />
            </Labeled>
          ))}
        </div>
      );
    case 'sizes':
      return (
        <div className="vis vis-baseline">
          {[16, 24, 32, 48, 72].map((size) => (
            <Labeled key={size} label={`${size}`}>
              <Avatar name="Nova" size={size} />
            </Labeled>
          ))}
        </div>
      );
    case 'motion':
      return (
        <div className="vis">
          <Labeled label="Motion on">
            <Avatar name="Nova" state="thinking" size={64} />
          </Labeled>
          <Labeled label="Reduced motion">
            <Avatar name="Nova" state="thinking" animated={false} size={64} />
          </Labeled>
        </div>
      );
    case 'header':
      return (
        <div className="vis">
          <Avatar name="Research agent" state="thinking" size={56} />
        </div>
      );
    case 'file':
      return (
        <div className="vis">
          <Labeled label="nova.svg">
            <Avatar name="Nova" size={64} animated={false} />
          </Labeled>
        </div>
      );
  }
};
