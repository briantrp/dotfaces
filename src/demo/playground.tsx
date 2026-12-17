import { useRef, useState } from 'react';
import Avatar, { DEFAULT_COLORS } from '../lib';
import type { DotFaceState, DotFaceVariant } from '../lib';
import { AGENT_NAMES } from './names';
import { PALETTES, randomPalette } from './palettes';

const VARIANTS: { id: DotFaceVariant; label: string }[] = [
  { id: 'flat', label: 'Flat' },
  { id: 'plush', label: 'Plush' },
  { id: 'glass', label: 'Glass' },
  { id: 'jelly', label: 'Jelly' },
  { id: 'matrix', label: 'Matrix' },
];

const STATES: { id: DotFaceState; label: string }[] = [
  { id: 'idle', label: 'Idle' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'speaking', label: 'Speaking' },
];

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'avatar';

const randomName = (current: string) => {
  const options = AGENT_NAMES.filter((name) => name !== current);
  return options[Math.floor(Math.random() * options.length)];
};

const CopyButton = ({ text, label }: { text: string | (() => string); label: string }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn"
      onClick={() =>
        navigator.clipboard.writeText(typeof text === 'function' ? text() : text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        })
      }
    >
      {copied ? 'Copied' : label}
    </button>
  );
};

type SegmentedProps<T extends string> = {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
};

const Segmented = <T extends string>({ label, value, options, onChange }: SegmentedProps<T>) => (
  <div className="field">
    <span className="field-label">{label}</span>
    <div className="seg" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  </div>
);

export const Playground = () => {
  const [name, setName] = useState('Nova');
  const [variant, setVariant] = useState<DotFaceVariant>('flat');
  const [state, setState] = useState<DotFaceState>('idle');
  const [animated, setAnimated] = useState(true);
  const [colors, setColors] = useState<string[]>(DEFAULT_COLORS);
  const [background, setBackground] = useState(false);
  const [square, setSquare] = useState(false);
  const [size, setSize] = useState(180);
  const stage = useRef<HTMLDivElement>(null);

  const svgMarkup = () => {
    const svg = stage.current?.querySelector('svg');
    if (!svg) return '';
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('width', String(size));
    clone.setAttribute('height', String(size));
    return new XMLSerializer().serializeToString(clone);
  };

  const downloadSvg = () => {
    const blob = new Blob([svgMarkup()], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug(name)}-${variant}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const isDefaultPalette = colors.join() === DEFAULT_COLORS.join();
  const props = [
    `name="${name}"`,
    variant !== 'flat' && `variant="${variant}"`,
    state !== 'idle' && `state="${state}"`,
    !animated && 'animated={false}',
    background && 'background',
    square && 'square',
    size !== 40 && `size={${size}}`,
    !isDefaultPalette && `colors={${JSON.stringify(colors)}}`,
  ].filter(Boolean);
  const code = `<Avatar ${props.join(' ')} />`;

  const setColor = (index: number, color: string) =>
    setColors(colors.map((current, i) => (i === index ? color : current)));

  return (
    <div className="pg glass">
      <div className="pg-controls">
        <div className="field">
          <label className="field-label" htmlFor="pg-name">
            Name
          </label>
          <div className="row">
            <input
              id="pg-name"
              className="input"
              value={name}
              maxLength={60}
              spellCheck={false}
              onChange={(event) => setName(event.target.value)}
              onFocus={(event) => event.target.select()}
            />
            <button type="button" className="btn" onClick={() => setName(randomName(name))}>
              Shuffle
            </button>
          </div>
        </div>

        <Segmented label="Style" value={variant} options={VARIANTS} onChange={setVariant} />
        <Segmented label="State" value={state} options={STATES} onChange={setState} />

        <div className="field">
          <span className="field-label">Colors</span>
          <div className="chips">
            {PALETTES.map((palette) => (
              <button
                key={palette.id}
                type="button"
                className="chip"
                aria-label={`${palette.label} palette`}
                aria-pressed={palette.colors.join() === colors.join()}
                title={palette.label}
                onClick={() => setColors(palette.colors)}
              >
                {palette.colors.slice(0, 4).map((color) => (
                  <i key={color} style={{ background: color }} />
                ))}
              </button>
            ))}
            <button type="button" className="btn btn-small" onClick={() => setColors(randomPalette())}>
              Random
            </button>
          </div>
          <div className="swatches">
            {colors.map((color, index) => (
              <input
                key={index}
                type="color"
                value={color}
                aria-label={`Color ${index + 1}`}
                onChange={(event) => setColor(index, event.target.value.toUpperCase())}
              />
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="pg-size">
            Size <b>{size}px</b>
          </label>
          <input
            id="pg-size"
            className="range"
            type="range"
            min={48}
            max={320}
            step={4}
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
          />
        </div>

        <div className="toggles">
          <label>
            <input type="checkbox" checked={animated} onChange={(e) => setAnimated(e.target.checked)} />
            Animation
          </label>
          <label>
            <input type="checkbox" checked={background} onChange={(e) => setBackground(e.target.checked)} />
            Background
          </label>
          <label>
            <input
              type="checkbox"
              checked={square}
              disabled={!background}
              onChange={(e) => setSquare(e.target.checked)}
            />
            Square
          </label>
        </div>
      </div>

      <div className="pg-output">
        <div className="stage" ref={stage}>
          <Avatar
            name={name || 'Nova'}
            variant={variant}
            state={state}
            animated={animated ? 'auto' : false}
            colors={colors}
            background={background}
            square={square}
            size={size}
          />
        </div>

        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={downloadSvg}>
            Download SVG
          </button>
          <CopyButton text={svgMarkup} label="Copy SVG" />
        </div>
        <p className="note">
          The SVG includes its animation. Switch animation off for a still image.
        </p>

        <div className="code-line">
          <code>{code}</code>
          <CopyButton text={code} label="Copy code" />
        </div>

        <h3 className="grid-title">Same settings, other names</h3>
        <div className="faces">
          {AGENT_NAMES.map((agent) => (
            <button
              key={agent}
              type="button"
              className="face"
              aria-label={`Use the name ${agent}`}
              aria-pressed={agent === name}
              onClick={() => setName(agent)}
            >
              <Avatar
                name={agent}
                variant={variant}
                state={state}
                animated={animated ? 'auto' : false}
                colors={colors}
                background={background}
                square={square}
                size={64}
              />
              <span>{agent}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
