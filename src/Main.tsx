import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BlueField, LogoBloom} from './Background';
import {Headline} from './scenes/Headline';
import {Services} from './scenes/Services';
import {Carousel} from './scenes/Carousel';
import {Outro} from './scenes/Outro';
import {TIMING, s} from './timeline';

/**
 * The black-out that bridges the carousel and the logo, plus the fade back
 * into the blue field when the lock-up lands.
 */
const Darkness: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [s(TIMING.blackout), s(TIMING.blackout) + 16, s(TIMING.reblue) - 4, s(TIMING.reblue) + 14],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  if (opacity <= 0) return null;
  return <AbsoluteFill style={{backgroundColor: '#000', opacity}} />;
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#01061f'}}>
      <BlueField />
      <LogoBloom />
      <Headline />
      <Services />
      <Carousel />
      <Darkness />
      <Outro />
    </AbsoluteFill>
  );
};
