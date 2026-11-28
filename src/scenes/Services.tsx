import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {FONT_STACK, PALETTE, SERVICES, TIMING, s} from '../timeline';

const LINE = 152;
const BASE_SIZE = 104;
const ACTIVE_SIZE = 120;
const LIST_X = 752;
const CENTER_Y = 540;

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

/**
 * Vertical service ticker. The stack slides up one row at a time, the row
 * crossing the focal line grows, brightens and picks up a bullet.
 */
export const Services: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const enter = interpolate(frame, [s(TIMING.servicesIn), s(TIMING.servicesIn) + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(frame, [s(TIMING.servicesOut), s(TIMING.servicesOut) + 13], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  // One step every STEP seconds; each step eases in the first 60% then holds.
  const STEP = 0.5;
  const raw = (t - 8.55) / STEP;
  const clamped = Math.max(0, raw);
  const stepIndex = Math.floor(clamped);
  const frac = clamped - stepIndex;
  const eased = easeOutCubic(Math.min(1, frac / 0.6));
  const scroll = clamped <= 0 ? 0 : stepIndex + eased;

  const items = [...SERVICES, ...SERVICES, ...SERVICES];

  return (
    <AbsoluteFill
      style={{
        opacity: enter * (1 - exit),
        transform: `translateY(${(1 - enter) * 40 - exit * 70}px)`,
        filter: exit > 0 ? `blur(${(exit * 8).toFixed(2)}px)` : undefined,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: LIST_X - 64,
          top: 0,
          height: 1080,
          width: 1180,
          maskImage:
            'linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%)',
        }}
      >
        {items.map((label, j) => {
          const y = CENTER_Y + (j - (9 + scroll)) * LINE;
          if (y < -160 || y > 1240) return null;

          const distance = Math.abs(j - (9 + scroll));
          // Focus ramps from 0 at one line away to 1 on the focal line.
          const rawFocus = Math.max(0, 1 - distance);
          const f = Math.min(1, Math.max(0, (rawFocus - 0.35) / 0.65));
          const smooth = f * f * (3 - 2 * f);

          const size = BASE_SIZE + (ACTIVE_SIZE - BASE_SIZE) * smooth;
          const opacity = 0.36 + 0.64 * smooth;
          const x = 26 * smooth;

          return (
            <div
              key={`${label}-${j}`}
              style={{
                position: 'absolute',
                left: 64 + x,
                top: y,
                transform: 'translateY(-50%)',
                whiteSpace: 'nowrap',
                fontFamily: FONT_STACK,
                fontSize: size,
                fontWeight: 500,
                letterSpacing: '-0.021em',
                color: '#eaf5ff',
                opacity,
                filter: smooth > 0.92 ? undefined : `blur(${((1 - smooth) * 1.6).toFixed(2)}px)`,
                textShadow: `0 0 ${(34 * smooth).toFixed(0)}px rgba(140,205,255,${(0.35 * smooth).toFixed(2)})`,
                transition: 'none',
              }}
            >
              {/* bullet */}
              <span
                style={{
                  position: 'absolute',
                  left: -48,
                  top: '50%',
                  width: 13,
                  height: 13,
                  borderRadius: 999,
                  background: PALETTE.white,
                  transform: `translateY(-50%) scale(${smooth.toFixed(3)})`,
                  opacity: smooth * smooth,
                  boxShadow: '0 0 18px rgba(180,225,255,0.7)',
                }}
              />
              {label}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
