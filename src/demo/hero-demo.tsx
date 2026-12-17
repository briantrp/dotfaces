import { useEffect, useState } from 'react';
import Avatar from '../lib';
import type { DotFaceState, DotFaceVariant } from '../lib';
import { PALETTES, randomPalette } from './palettes';

const VARIANTS: DotFaceVariant[] = ['flat', 'plush', 'glass', 'jelly', 'matrix'];
const CYCLE: DotFaceState[] = ['idle', 'thinking', 'speaking'];
type Mode = 'auto' | DotFaceState;
const MODES: Mode[] = ['auto', 'idle', 'thinking', 'speaking'];

const STATUS: Record<DotFaceState, string> = {
  idle: 'Online',
  thinking: 'Thinking…',
  speaking: 'Speaking',
};

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'agent';

export const HeroDemo = () => {
  const [name, setName] = useState('Nova');
  const [variant, setVariant] = useState<DotFaceVariant>('flat');
  const [colors, setColors] = useState(PALETTES[0].colors);
  const [mode, setMode] = useState<Mode>('auto');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (mode !== 'auto') return;
    const timer = setInterval(() => setTick((value) => value + 1), 3400);
    return () => clearInterval(timer);
  }, [mode]);

  const agent = name.trim() || 'Nova';
  const state: DotFaceState = mode === 'auto' ? CYCLE[tick % CYCLE.length] : mode;

  const face = (faceName: string, size: number, extra: { state?: DotFaceState; background?: boolean } = {}) => (
    <Avatar name={faceName} size={size} variant={variant} colors={colors} {...extra} />
  );

  return (
    <div className="demo">
      <div className="demo-bar glass">
        <div className="demo-field">
          <label htmlFor="demo-name">Your agent's name</label>
          <input
            id="demo-name"
            className="input"
            value={name}
            maxLength={40}
            spellCheck={false}
            onChange={(event) => setName(event.target.value)}
            onFocus={(event) => event.target.select()}
          />
        </div>
        <div className="demo-field">
          <span className="field-label">Style</span>
          <div className="seg" role="group" aria-label="Style">
            {VARIANTS.map((item) => (
              <button key={item} type="button" aria-pressed={item === variant} onClick={() => setVariant(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="demo-field">
          <span className="field-label">State</span>
          <div className="seg" role="group" aria-label="State">
            {MODES.map((item) => (
              <button key={item} type="button" aria-pressed={item === mode} onClick={() => setMode(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="demo-field">
          <span className="field-label">Colors</span>
          <div className="chips">
            {PALETTES.slice(0, 3).map((palette) => (
              <button
                key={palette.id}
                type="button"
                className="chip"
                title={palette.label}
                aria-label={`${palette.label} palette`}
                aria-pressed={palette.colors === colors}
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
        </div>
      </div>

      <div className="scenes">
        <article className="scene glass chat" aria-label="Chat interface example">
          <header className="chat-head">
            {face(agent, 40, { state })}
            <div>
              <strong>{agent}</strong>
              <span className={`status status-${state}`}>{STATUS[state]}</span>
            </div>
          </header>
          <div className="chat-body">
            <div className="msg msg-user">
              <p>Can you summarize this week's support tickets?</p>
              {face('Maya', 28)}
            </div>
            <div className="msg msg-agent">
              {face(agent, 28, { state })}
              {state === 'thinking' ? (
                <p className="typing" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </p>
              ) : (
                <p>Sure. 42 tickets came in, most about billing. Want the top three themes?</p>
              )}
            </div>
          </div>
          <div className="chat-input">Message {agent}…</div>
        </article>

        <article className="scene glass profile" aria-label="Profile example">
          {face(agent, 104, { background: true })}
          <h3>{agent}</h3>
          <p className="handle">@{slug(agent)}</p>
          <p className="role">AI research agent</p>
          <div className="tags">
            <span>Search</span>
            <span>Summaries</span>
            <span>Reports</span>
          </div>
        </article>

        <article className="scene glass list" aria-label="Agent list example">
          <h3>Your agents</h3>
          <ul>
            <li>
              {face(agent, 36, { state })}
              <span>{agent}</span>
              <em className={`status status-${state}`}>{STATUS[state]}</em>
            </li>
            <li>
              {face('Atlas', 36, { state: 'thinking' })}
              <span>Atlas</span>
              <em className="status status-thinking">Thinking…</em>
            </li>
            <li>
              {face('Pilot', 36, { state: 'speaking' })}
              <span>Pilot</span>
              <em className="status status-speaking">Speaking</em>
            </li>
            <li>
              {face('Iris', 36)}
              <span>Iris</span>
              <em className="status status-idle">Online</em>
            </li>
          </ul>
          <div className="stack" aria-label="Agents working together">
            {[agent, 'Atlas', 'Sage', 'Pilot', 'Kai'].map((stacked) => (
              <span key={stacked}>{face(stacked, 36)}</span>
            ))}
            <small>5 agents on this team</small>
          </div>
        </article>
      </div>
    </div>
  );
};
