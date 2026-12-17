import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { SegmentGroup, Segment, Button, BaseStyles, ColorDot } from './ui-system';
import colors from 'nice-color-palettes/1000.json';
import { exampleNames } from './example-names';
import Avatar from '../lib';
import type { DotFaceState, DotFaceVariant } from '../lib';

const paletteColors = colors;

const Header = styled.header`
  display: grid;
  grid-template-columns: auto auto 1fr auto auto auto auto;
  padding: var(--pagePadding);
  align-items: center;
  grid-gap: var(--sp-s);
`;

const ColorsSection = styled.div`
  display: inline-grid;
  grid-template-columns: repeat(5, 1fr);
  max-width: max-content;
  grid-gap: var(--sp-xs);
`;

const Banner = styled.div`
  background: var(--c-body);
  color: var(--c-background);
  padding: var(--sp-l);
`;

const AvatarsGrid = styled.div`
  display: grid;
  grid-gap: var(--sp-l) var(--sp-s);
  grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr));
  padding: var(--pagePadding);
`;

const AvatarContainer = styled.div`
  display: grid;
  grid-gap: var(--sp-s);
  padding: 0 var(--sp-m);
  font-size: 0.8rem;
`;

const AvatarSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Input = styled.input`
  padding: var(--textbox);
  font: inherit;
  color: inherit;
  border: 1px solid transparent;
  transition: 0.5s;
  width: 100%;
  text-align: center;
  border-radius: 100rem;
  background: transparent;

  &:hover {
    border-color: var(--c-fieldHover);
    transition: 0.2s;
  }

  &:focus {
    border-color: var(--c-fieldFocus);
    outline: none;
  }
`;

interface AvatarWrapperProps {
  name: string;
  playgroundColors: string[];
  size: number;
  square: boolean;
  variant: DotFaceVariant;
  state: DotFaceState;
  background: boolean;
}

const AvatarWrapper = ({
  name,
  playgroundColors,
  size,
  square,
  variant,
  state,
  background,
}: AvatarWrapperProps) => {
  const [avatarName, setAvatarName] = useState<string>(name);
  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => event.target.select();
  const ref = useRef<HTMLDivElement>(null);
  const [copyValue, setCopyValue] = useState<string>(name);

  useEffect(() => {
    if (ref.current) {
      const svgNode = ref.current.innerHTML;
      const svgStart = svgNode.indexOf('<svg');
      const svgEnd = svgNode.indexOf('</svg>') + 6;
      const svgResult = svgNode.substring(svgStart, svgEnd).toString();

      setCopyValue(svgResult);
    }
  }, [copyValue, variant, state, background, playgroundColors]);

  return (
    <AvatarContainer>
      <AvatarSection className="Avatar" ref={ref}>
        <Avatar
          name={avatarName}
          colors={playgroundColors}
          size={size}
          variant={variant}
          square={square}
          state={state}
          background={background}
        />
      </AvatarSection>
      <Input
        value={avatarName}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAvatarName(e.target.value)}
        onFocus={handleFocus}
      />
    </AvatarContainer>
  );
};

const getRandomPaletteIndex = (): number => Math.floor(Math.random() * paletteColors.length);

const avatarSizes: Record<string, number> = {
  small: 40,
  medium: 80,
  large: 128,
};

const SizeDotWrapper = styled(Button)<{ $isSelected: boolean }>`
  ${(p) => (p.$isSelected ? `background-color: var(--c-background)` : null)};
  ${(p) => !p.$isSelected && `color: var(--c-fade)`};

  &:hover {
    ${(p) => p.$isSelected && `background-color: var(--c-background)`};
  }
`;

const Dot = styled.div<{ size: number }>`
  width: ${(p) => p.size}px;
  height: ${(p) => p.size}px;
  background-color: currentColor;
  border-radius: 10rem;
`;

const SizeDot = ({
  size,
  isSelected,
  onClick,
}: {
  size: number;
  isSelected: boolean;
  onClick?: () => void;
}) => {
  const getSize = () => {
    switch (size) {
      case avatarSizes.small:
        return 8;
      case avatarSizes.medium:
        return 14;
      case avatarSizes.large:
        return 20;
      default:
        return 0;
    }
  };
  return <SizeDotWrapper $isSelected={isSelected} icon={<Dot size={getSize()} />} onClick={onClick} />;
};

export const Playground = () => {
  const defaultPlaygroundColors = ['#F04F4F', '#F2B63D', '#3DBE7A', '#3D8BF5', '#8B5CF6'];
  const [playgroundColors, setPlaygroundColors] = useState(defaultPlaygroundColors);

  const setColor = (index: number, color: string) =>
    setPlaygroundColors(playgroundColors.map((current, i) => (i === index ? color : current)));

  const handleRandomColors = () => {
    setPlaygroundColors(paletteColors[getRandomPaletteIndex()]);
  };

  const [avatarSize, setAvatarSize] = useState(avatarSizes.medium);
  const [variant, setVariant] = useState<DotFaceVariant>('flat');
  const [state, setState] = useState<DotFaceState>('idle');
  const [hasBackground, setBackground] = useState(false);
  const [isSquare, setSquare] = useState(false);

  return (
    <>
      <BaseStyles />
      <Banner>
        dotfaces playground: faces made of dots for AI agents. Type any name below a face to see
        what it turns into.
      </Banner>
      <Header>
        <SegmentGroup>
          {(['flat', 'plush'] as const).map((variantItem) => (
            <Segment
              key={variantItem}
              onClick={() => setVariant(variantItem)}
              isSelected={variantItem === variant}
            >
              {variantItem}
            </Segment>
          ))}
        </SegmentGroup>
        <SegmentGroup>
          {(['idle', 'thinking', 'speaking'] as const).map((stateItem) => (
            <Segment
              key={stateItem}
              onClick={() => setState(stateItem)}
              isSelected={stateItem === state}
            >
              {stateItem}
            </Segment>
          ))}
        </SegmentGroup>
        <ColorsSection>
          {playgroundColors.map((color, index) => (
            <ColorDot key={index} value={color} onChange={(next) => setColor(index, next)} />
          ))}
        </ColorsSection>

        <Button onClick={() => handleRandomColors()}>Random palette</Button>
        <Button onClick={() => setBackground(!hasBackground)}>
          {hasBackground ? 'No background' : 'Background'}
        </Button>
        <Button onClick={() => setSquare(!isSquare)}>{isSquare ? 'Round' : 'Square'}</Button>
        <SegmentGroup>
          {Object.entries(avatarSizes).map(([, value], index) => (
            <SizeDot
              key={index}
              onClick={() => setAvatarSize(value)}
              isSelected={value === avatarSize}
              size={value}
            />
          ))}
        </SegmentGroup>
      </Header>
      <AvatarsGrid>
        {exampleNames.map((exampleName, name) => (
          <AvatarWrapper
            key={name}
            size={avatarSize}
            square={isSquare}
            name={exampleName}
            playgroundColors={playgroundColors}
            variant={variant}
            state={state}
            background={hasBackground}
          />
        ))}
      </AvatarsGrid>
    </>
  );
};
