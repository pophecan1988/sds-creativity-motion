import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {FONT_STACK, TIMING, s} from '../timeline';

/**
 * End lock-up: three discs (ring / solid / donut) orbit the frame while the
 * picture falls to black, then settle into the SDS mark and the wordmark wipes on.
 */

const LOCK_W = 912;
const LOCK_H = 294;
const LOCK_LEFT = (1920 - LOCK_W) / 2;
const LOCK_TOP = 540 - LOCK_H / 2;

/** Mark geometry, relative to the lock-up box. */
const DOTS = [
  {cx: 74, cy: 76, r: 61, stroke: 13, fill: false}, // ring, top left
  {cx: 248, cy: 68, r: 74, stroke: 0, fill: true}, // solid, top right
  {cx: 154, cy: 219, r: 47, stroke: 47, fill: false}, // donut, bottom
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (from: number, to: number, v: number) => {
  const x = clamp01((v - from) / (to - from));
  return x * x * (3 - 2 * x);
};

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const appear = interpolate(frame, [s(TIMING.dotsIn), s(TIMING.dotsIn) + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const settle = smooth(17.74, 18.16, t);

  // Orbit: three discs on a slowly tightening ring.
  const orbitR = 300 - 52 * smooth(16.4, 17.95, t);
  const angle = (t - TIMING.dotsIn) * 42;

  const wordReveal = interpolate(
    frame,
    [s(TIMING.wordmark), s(TIMING.wordmark) + 20],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const tagReveal = interpolate(
    frame,
    [s(TIMING.tagline), s(TIMING.tagline) + 16],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Gentle push-in over the final hold.
  const push = interpolate(frame, [s(19.2), s(TIMING.end)], [1, 1.028], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const markPop = spring({
    frame: frame - s(18.3),
    fps,
    config: {damping: 14, stiffness: 120, mass: 0.8},
  });

  return (
    <AbsoluteFill>
      {/* Orbits */}
      {DOTS.map((dot, i) => {
        const theta = ((angle + i * 128) * Math.PI) / 180;
        const orbitX = 960 + Math.cos(theta) * orbitR;
        const orbitY = 548 + Math.sin(theta) * orbitR * 0.42;

        const finalX = LOCK_LEFT + dot.cx;
        const finalY = LOCK_TOP + dot.cy;

        const x = orbitX + (finalX - orbitX) * settle;
        const y = orbitY + (finalY - orbitY) * settle;

        const outer = dot.r + dot.stroke / 2;
        const size = outer * 2 * (1 + (1 - settle) * 0.06) * (0.9 + markPop * 0.1);

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - size / 2,
              top: y - size / 2,
              width: size,
              height: size,
              borderRadius: 999,
              boxSizing: 'border-box',
              border: dot.stroke
                ? `${dot.stroke}px solid #ffffff`
                : undefined,
              background: dot.fill ? '#ffffff' : undefined,
              opacity: appear,
              filter: 'drop-shadow(0 0 16px rgba(160,215,255,0.28))',
            }}
          />
        );
      })}

      {/* Wordmark + tagline */}
      <div
        style={{
          position: 'absolute',
          left: LOCK_LEFT,
          top: LOCK_TOP,
          width: LOCK_W,
          height: LOCK_H,
          transform: `scale(${push})`,
          transformOrigin: '50% 50%',
        }}
      >
        <svg
          width={LOCK_W}
          height={LOCK_H}
          viewBox={`0 0 ${LOCK_W} ${LOCK_H}`}
          style={{
            overflow: 'visible',
            position: 'absolute',
            left: 0,
            top: 0,
            clipPath: `inset(-20% ${(1 - wordReveal) * 100}% -20% -2%)`,
          }}
        >
          <text
            x={384}
            y={215}
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth={5}
            strokeLinejoin="round"
            paintOrder="stroke"
            style={{
              fontFamily: FONT_STACK,
              fontSize: 242,
              fontWeight: 700,
              letterSpacing: '0.075em',
            }}
          >
            SDS
          </text>
        </svg>

        <svg
          width={LOCK_W}
          height={LOCK_H}
          viewBox={`0 0 ${LOCK_W} ${LOCK_H}`}
          style={{overflow: 'visible', position: 'absolute', left: 0, top: 0, opacity: tagReveal}}
        >
          <text
            x={384}
            y={256}
            fill="#ffffff"
            textLength={528}
            lengthAdjust="spacing"
            style={{
              fontFamily: FONT_STACK,
              fontSize: 21,
              fontWeight: 500,
              letterSpacing: '0.4em',
              opacity: 0.92,
            }}
          >
            SANDYDESIGNSTUDIO
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
