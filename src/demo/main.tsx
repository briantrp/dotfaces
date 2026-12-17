import { StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './site.css';
import { FeatureVisual, type VisualKind } from './feature-visuals';
import { HeroDemo } from './hero-demo';
import { HeroFaces } from './hero-faces';
import { Playground } from './playground';

const mount = (id: string, element: ReactNode) => {
  const node = document.getElementById(id);
  if (node) createRoot(node).render(<StrictMode>{element}</StrictMode>);
};

mount('hero-faces', <HeroFaces />);
mount('hero-demo', <HeroDemo />);
mount('playground-root', <Playground />);

document.querySelectorAll<HTMLElement>('[data-visual]').forEach((node) => {
  createRoot(node).render(
    <StrictMode>
      <FeatureVisual kind={node.dataset.visual as VisualKind} />
    </StrictMode>,
  );
});

document.querySelectorAll<HTMLImageElement>('img[data-photo]').forEach((image) => {
  image.src = `${import.meta.env.BASE_URL}${image.dataset.photo}`;
});

document.addEventListener('click', (event) => {
  const button = (event.target as Element).closest<HTMLElement>('[data-copy]');
  if (!button) return;
  navigator.clipboard.writeText(button.dataset.copy ?? '').then(() => {
    const label = button.textContent;
    button.textContent = 'Copied';
    setTimeout(() => (button.textContent = label), 1500);
  });
});

const REPO_API = 'https://api.github.com/repos/briantrp/dotfaces';

const formatCount = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1).replace('.0', '')}k` : String(value);

const showStars = (count: number) => {
  document.querySelectorAll<HTMLElement>('[data-stars]').forEach((node) => {
    node.textContent = formatCount(count);
    node.closest('.star-count')?.removeAttribute('hidden');
  });
};

const cached = Number(sessionStorage.getItem('dotfaces-stars'));
if (cached > 0) showStars(cached);

fetch(REPO_API, { headers: { Accept: 'application/vnd.github+json' } })
  .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
  .then((repo: { stargazers_count?: number }) => {
    if (typeof repo.stargazers_count !== 'number') return;
    sessionStorage.setItem('dotfaces-stars', String(repo.stargazers_count));
    showStars(repo.stargazers_count);
  })
  .catch(() => undefined);
