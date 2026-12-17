# dotfaces

Faces made of dots for AI agents. dotfaces is a tiny open source React library that turns any name into a unique SVG avatar: a soft shape with two dots for eyes that blinks, thinks and speaks.

[![npm version](https://badgen.net/npm/v/dotfaces)](https://www.npmjs.com/package/dotfaces)
[![npm downloads](https://badgen.net/npm/dm/dotfaces)](https://www.npmjs.com/package/dotfaces)
[![bundle size](https://badgen.net/bundlephobia/minzip/dotfaces)](https://bundlephobia.com/package/dotfaces)
[![license](https://badgen.net/npm/license/dotfaces)](LICENSE)

![Eight flat dotfaces](assets/flat.svg)

- **Deterministic:** the same name always gives the same shape, color and eyes.
- **Alive:** three states, `idle`, `thinking` and `speaking`, animated with plain CSS.
- **Two styles:** crisp `flat` and fuzzy `plush`.
- **Small:** under 4 kB gzipped, no dependencies besides React, works with server rendering.
- **Considerate:** respects `prefers-reduced-motion` out of the box.

## Install

```
npm install dotfaces
```

```
pnpm add dotfaces
```

```
yarn add dotfaces
```

dotfaces needs React 18 or newer.

## Usage

```jsx
import Avatar from 'dotfaces';

<Avatar name="Nova" />;
```

That is all you need. Pass the agent's name or id and you get its face.

### Props

| Prop       | Type                                  | Default                          |
|------------|---------------------------------------|----------------------------------|
| name       | string                                | `Clara Barton`                   |
| variant    | oneOf: `flat`, `plush`                | `flat`                           |
| state      | oneOf: `idle`, `thinking`, `speaking` | `idle`                           |
| colors     | array of CSS colors                   | `DEFAULT_COLORS` (eight tones)   |
| size       | number or string                      | `40px`                           |
| animated   | `'auto'` or `false`                   | `'auto'`                         |
| background | boolean                               | `false`                          |
| square     | boolean                               | `false`                          |
| title      | boolean                               | `false`                          |

Every other prop, such as `className`, `style` or `onClick`, is passed on to the `<svg>` element.

#### Name
The `name` prop decides everything about the face: body shape, color, eye style, eye distance, tilt and where the face looks. It can be an agent name, an id, an email or any other string.

```jsx
<Avatar name="Atlas" />
<Avatar name="agent_8f3a2c" />
```

#### Variant
The `variant` prop changes the style. `flat` is a single-color shape that stays crisp at any size. `plush` adds soft shading, shiny eyes and a fuzzy edge.

```jsx
<Avatar name="Nova" variant="flat" />
<Avatar name="Nova" variant="plush" />
```

![Eight flat dotfaces](assets/flat.svg)

![Eight plush dotfaces](assets/plush.svg)

`plush` is drawn with SVG filters. It looks best from about 48px and costs more to render, so prefer `flat` for small avatars and long lists.

#### State
The `state` prop shows what the agent is doing.

| State      | What you see                                       |
|------------|----------------------------------------------------|
| `idle`     | Breathes slowly and blinks now and then            |
| `thinking` | Sways and looks from side to side                  |
| `speaking` | Bounces and shows a small mouth                    |

```jsx
<Avatar name="Nova" state="thinking" />
```

![Nova idle, thinking and speaking, flat and plush](assets/states.svg)

#### Size
The `size` prop sets width and height. Numbers are pixels; strings can be any CSS length.

```jsx
<Avatar name="Echo" size={88} />
<Avatar name="Echo" size="3rem" />
```

#### Colors
The body color is picked from the `colors` palette. In the `flat` variant the eyes turn dark on light colors, so any palette stays readable.

```jsx
<Avatar name="Juno" colors={['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51']} />
```

![Faces with a custom palette](assets/palette.svg)

The built-in palette is exported if you want to extend it:

```jsx
import Avatar, { DEFAULT_COLORS } from 'dotfaces';

<Avatar name="Juno" colors={[...DEFAULT_COLORS, '#111111']} />;
```

#### Background and square
By default the face sits on a transparent background. `background` adds a tinted backdrop in the body color. It is round, or square together with `square`.

```jsx
<Avatar name="Sage" background />
<Avatar name="Sage" background square />
```

![Faces with round and square backgrounds](assets/background.svg)

#### Animated
Set `animated={false}` to keep a face still, for example in dense tables.

```jsx
<Avatar name="Orbit" animated={false} />
```

#### Title
Set `title` to add the name as an accessible `<title>` inside the SVG.

```jsx
<Avatar name="Pilot" title />
```

## Examples

### An agent in a chat

Drive `state` from what your agent is doing.

```jsx
import Avatar from 'dotfaces';

function AgentHeader({ agent, status }) {
  const state = status === 'streaming' ? 'speaking' : status === 'working' ? 'thinking' : 'idle';

  return (
    <header>
      <Avatar name={agent.id} variant="plush" size={56} state={state} title />
      <h2>{agent.name}</h2>
    </header>
  );
}
```

### A list of agents

Use the stable id as `name` so a face survives a rename, and keep lists calm.

```jsx
{agents.map((agent) => (
  <li key={agent.id}>
    <Avatar name={agent.id} size={28} animated={false} />
    {agent.name}
  </li>
))}
```

### TypeScript

Types are included.

```tsx
import Avatar, { type AvatarProps, type DotFaceState } from 'dotfaces';

const state: DotFaceState = 'thinking';
```

### Server rendering

dotfaces renders the same markup on the server and in the browser. It works in Next.js server components, Remix and Astro without a `'use client'` directive, because the animation is CSS inside the SVG and needs no JavaScript.

### Download a face as an SVG file

You can use dotfaces without shipping React to the browser: render a face to a string and save it.

```js
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import Avatar from 'dotfaces';

const svg = renderToStaticMarkup(createElement(Avatar, { name: 'Nova', size: 256 }));
writeFileSync('nova.svg', svg);
```

The file keeps its animation when you open it in a browser or use it in an `<img>` tag. Add `animated: false` for a still image.

## Motion and accessibility

- Animations are plain CSS keyframes inside the SVG. There is no JavaScript loop.
- With `prefers-reduced-motion: reduce` nothing moves. The state stays readable: `thinking` shifts the eyes upward and `speaking` shows the mouth.
- Faces in a list start at different points of their animation, so they do not blink in unison.
- Every face has `role="img"`. Add `title` or your own `aria-label` to name it for screen readers, or `aria-hidden` when the name is written next to it.

## How it works

The name is hashed into a seed. A small seeded generator then picks the color and the numbers that describe the face. The body is not taken from a fixed set of shapes: it is a closed curve with two to six soft lobes, so names turn into pebbles, rounded polygons and flowers. Three eye styles, their distance, size, tilt and position make the rest of the character.

## Development

```
npm install
npm run dev       # playground at http://localhost:5173
npm run build     # library build into dist/
npm run lint
npm run examples  # rebuild the images in assets/
```

Issues and pull requests are welcome at [github.com/briantrp/dotfaces](https://github.com/briantrp/dotfaces).

## Credits

dotfaces started as a fork of [boring-avatars](https://github.com/boringdesigners/boring-avatars) by boringdesigners and keeps its idea of deterministic avatars from a name, its component API and its build setup. Thank you for the groundwork.

## License

[MIT](LICENSE)
