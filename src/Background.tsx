import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {TIMING, s} from './timeline';

/**
 * The blue field.
 *
 * The reference is a wide, soft beam sweeping from the lower left to the upper
 * right, with the middle of the frame kept in deep navy so the type can sit on
 * top of it. It is rebuilt here from a handful of animated radial gradients:
 * cheap to render, and no bitmaps apart from the grain tile.
 */
export const BlueField: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Slow, out-of-phase drifting so the field never visibly loops.
  const dx = (amp: number, speed: number, phase = 0) => Math.sin(t * speed + phase) * amp;

  const topX = 56 + dx(2.6, 0.19);
  const topY = 2 + dx(1.8, 0.15, 0.8);
  const botX = 44 + dx(3.0, 0.13, 2.1);
  const botY = 99 + dx(1.6, 0.17, 1.3);
  const rightY = 24 + dx(3.0, 0.11, 0.4);
  const leftY = 70 + dx(2.4, 0.09, 2.6);

  return (
    <AbsoluteFill style={{backgroundColor: '#010a36', overflow: 'hidden'}}>
      {/* Ambient wash: the middle of the frame is a touch lighter than the top. */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #010a34 0%, #010c3a 22%, #021550 44%, #02134a 56%, #010d3c 78%, #010a34 100%)',
        }}
      />

      {/* Key light entering from the top edge. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(64% 44% at ${topX.toFixed(2)}% ${topY.toFixed(2)}%,
            rgba(42,148,255,1) 0%,
            rgba(18,98,222,0.85) 26%,
            rgba(6,50,152,0.4) 58%,
            rgba(2,18,70,0) 80%),
          radial-gradient(72% 46% at ${(topX - 4).toFixed(2)}% 4%,
            rgba(14,86,192,0.5) 0%,
            rgba(4,30,96,0.2) 55%,
            rgba(2,18,70,0) 78%)`,
        }}
      />

      {/* Second band sweeping in from the bottom left. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(58% 36% at ${botX.toFixed(2)}% ${botY.toFixed(2)}%,
            rgba(40,146,248,1) 0%,
            rgba(18,96,218,0.82) 28%,
            rgba(6,50,152,0.36) 60%,
            rgba(2,18,70,0) 82%),
          radial-gradient(66% 40% at ${botX.toFixed(2)}% 96%,
            rgba(14,86,192,0.45) 0%,
            rgba(4,30,96,0.18) 55%,
            rgba(2,18,70,0) 78%)`,
        }}
      />

      {/* Carry-over on the right shoulder. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(30% 34% at 100% ${rightY.toFixed(2)}%,
            rgba(8,76,190,0.85) 0%,
            rgba(4,40,120,0.34) 55%,
            rgba(2,18,70,0) 78%)`,
        }}
      />

      {/* Soft lift on the left, keeps the dark side from going flat. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(44% 52% at -2% ${leftY.toFixed(2)}%,
            rgba(10,80,196,0.92) 0%,
            rgba(5,44,128,0.38) 55%,
            rgba(2,18,70,0) 80%)`,
        }}
      />

      {/* Corners stay near black, as in the reference. */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(42% 54% at 0% 0%, rgba(0,4,22,0.75) 0%, rgba(0,4,22,0) 72%), radial-gradient(42% 54% at 100% 100%, rgba(0,4,22,0.8) 0%, rgba(0,4,22,0) 72%)',
        }}
      />

      {/* Film grain: a static 256px tile nudged a few px each frame. */}
      <AbsoluteFill
        style={{
          opacity: 0.05,
          mixBlendMode: 'overlay',
          backgroundImage: `url(${staticFile('noise.png')})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
          backgroundPosition: `${(frame * 13) % 256}px ${(frame * 29) % 256}px`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Radial bloom that swells behind the end lock-up. */
export const LogoBloom: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const opacity = interpolate(
    frame,
    [s(TIMING.reblue) - 8, s(TIMING.reblue) + 26],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const pulse = 1 + Math.sin(t * 0.9) * 0.03;

  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'screen'}}>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(44% 46% at 50% 50%, rgba(56,160,240,0.5) 0%, rgba(14,70,160,0.26) 45%, rgba(4,18,60,0) 75%)',
          transform: `scale(${pulse})`,
        }}
      />
    </AbsoluteFill>
  );
};
