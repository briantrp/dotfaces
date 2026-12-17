<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg" />
    <img src="assets/hero-light.svg" alt="dotfaces: animated avatars for AI agents, made of dots, in five styles" width="100%" />
  </picture>
</div>

# dotfaces: animated avatar generator for AI agents

**dotfaces** is an open source React library that generates unique, animated SVG avatars for AI agents, chatbots, assistants and LLM-powered apps. Pass any name or ID and get a friendly face made of soft shapes and dots, in five styles (`flat`, `plush`, `glass`, `jelly` and `matrix`). The same name always produces the same avatar, so every agent keeps its identity across sessions and devices.

Use it as a default profile picture, a chat avatar or a live status indicator: faces show whether an agent is idle, thinking or speaking, with pure CSS animation, no JavaScript runtime and full support for `prefers-reduced-motion`. dotfaces is tiny, fully typed in TypeScript and works with server-side rendering in Next.js, Remix and Astro.

**[Live demo and playground](https://briantrp.github.io/dotfaces/)**

[![license](https://badgen.net/github/license/briantrp/dotfaces)](LICENSE)
[![last commit](https://badgen.net/github/last-commit/briantrp/dotfaces)](https://github.com/briantrp/dotfaces/commits)

- **Deterministic:** the same name always gives the same shape, color and eyes.
- **Alive:** three states, `idle`, `thinking` and `speaking`, animated with plain CSS.
- **Five styles:** crisp `flat`, fuzzy `plush`, translucent `glass`, glossy `jelly` and halftone `matrix`.
- **Small:** a few kilobytes gzipped, no dependencies besides React, works with server rendering.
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
| variant    | oneOf: `flat`, `plush`, `glass`, `jelly`, `matrix` | `flat`              |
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
The `variant` prop changes the style. All five styles share the same shapes, so a name keeps its face when you switch.

| Style    | Look                                                         | Good for                          |
|----------|--------------------------------------------------------------|-----------------------------------|
| `flat`   | single-color shape, crisp at any size                        | small avatars and long lists      |
| `plush`  | soft shading, fuzzy edge and shiny eyes                      | large avatars, profile pages      |
| `glass`  | translucent body with rim light, caustics and a specular streak | chat headers, modern UIs       |
| `jelly`  | glossy gel ball with highlight and soft shadow               | friendly, playful products        |
| `matrix` | halftone grid of dots with two solid eyes                    | technical or retro looks          |

```jsx
<Avatar name="Nova" variant="glass" />
<Avatar name="Nova" variant="matrix" />
```

![Eight flat dotfaces](assets/flat.svg)

![Eight plush dotfaces](assets/plush.svg)

![Eight glass dotfaces](assets/glass.svg)

![Eight jelly dotfaces](assets/jelly.svg)

![Eight matrix dotfaces](assets/matrix.svg)

`flat`, `glass`, `jelly` and `matrix` are drawn with gradients and plain shapes and stay cheap to render. `plush` uses SVG filters for its fur, looks best from about 48px and costs more, so prefer another style for long lists.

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
The body color is picked from the `colors` palette. In `flat`, `glass` and `matrix` the eyes switch between dark and light to stay readable, so any palette stays readable.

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

The name is hashed into a seed. A small seeded generator then picks the color and the numbers that describe the face. The body is not taken from a fixed set of shapes: it is a closed curve with two to six soft lobes, so names turn into pebbles, rounded polygons and flowers. Three eye styles, their distance, size, tilt and position make the rest of the character. Each style then dresses the same silhouette: gradients for `glass` and `jelly`, a lit fur filter for `plush`, a halftone dot grid for `matrix`.

## Development

```
npm install
npm run dev       # playground at http://localhost:5173
npm run build     # library build into dist/
npm run build:demo # landing page and playground for GitHub Pages
npm run lint
npm run examples  # rebuild the images in assets/
```

Issues and pull requests are welcome at [github.com/briantrp/dotfaces](https://github.com/briantrp/dotfaces).

## Credits

dotfaces started as a fork of [boring-avatars](https://github.com/boringdesigners/boring-avatars), built by [Hayk An](https://hayk.design/), [Javi Sánchez-Marín](https://vieron.net/), [Enric Pallerols](https://enric.dev/) and [Josep Martins](https://josepmartins.com/). It keeps its idea of deterministic avatars from a name, its component API and its build setup. Thank you for the groundwork.

## Author

Created and maintained by Brian Trepto. Connect on [LinkedIn](https://www.linkedin.com/in/briantrepto/).

## License

dotfaces is open source software under the [MIT License](LICENSE).

Copyright (c) 2026 Brian Trepto. Portions copyright (c) 2021 boringdesigners (boring-avatars, MIT).

You may use, copy, modify and distribute dotfaces, including in commercial projects, as long as you keep the copyright notices and the license text.
