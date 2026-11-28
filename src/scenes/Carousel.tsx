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

// The board artwork is authored in a 216x402 space and scaled to the card.
const ART_W = 216;
const ART_H = 402;
const CARD_W = 344;
const CARD_H = (ART_H * CARD_W) / ART_W;
const GAP = 272;

type CardKind = 'monogram' | 'red' | 'trusted' | 'chart' | 'news' | 'stone';

const Micro: React.FC<{children: React.ReactNode; color?: string; size?: number; spacing?: number}> = ({
  children,
  color = '#fff',
  size = 7,
  spacing = 0.22,
}) => (
  <div
    style={{
      fontFamily: FONT_STACK,
      fontSize: size,
      letterSpacing: `${spacing}em`,
      textTransform: 'uppercase',
      color,
      opacity: 0.85,
      lineHeight: 1.5,
    }}
  >
    {children}
  </div>
);

/** Six small "client boards" standing in for the portfolio in the reference. */
const CardArt: React.FC<{kind: CardKind}> = ({kind}) => {
  if (kind === 'monogram') {
    return (
      <div style={{position: 'absolute', inset: 0, background: '#0b0b0d', color: '#fff'}}>
        <div
          style={{
            position: 'absolute',
            left: 24,
            right: 24,
            top: 26,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Micro size={6}>est. 2019</Micro>
          <Micro size={6}>vol. 04</Micro>
        </div>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '44%',
            width: 118,
            height: 118,
            marginLeft: -59,
            marginTop: -59,
            borderRadius: 999,
            border: '1.5px solid rgba(255,255,255,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 46,
              fontWeight: 300,
              letterSpacing: '-0.04em',
              transform: 'translateY(2px)',
            }}
          >
            G
          </div>
        </div>
        <div style={{position: 'absolute', left: 24, bottom: 30}}>
          <Micro size={6}>granite — identity system</Micro>
        </div>
      </div>
    );
  }

  if (kind === 'red') {
    return (
      <div style={{position: 'absolute', inset: 0, background: '#f0341c', color: '#fff'}}>
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 22,
            fontFamily: FONT_STACK,
            fontSize: 17,
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
          }}
        >
          resilient
          <br />
          high
          <br />
          performance
        </div>
        <div
          style={{
            position: 'absolute',
            left: 20,
            right: 20,
            bottom: 22,
            height: 120,
            borderRadius: 4,
            background:
              'radial-gradient(120% 100% at 20% 10%, #f7c9a0 0%, #c4573a 45%, #59160c 100%)',
            filter: 'saturate(0.9)',
          }}
        />
        <div style={{position: 'absolute', right: 16, bottom: 8}}>
          <Micro size={6}>athletics / 2024</Micro>
        </div>
      </div>
    );
  }

  if (kind === 'trusted') {
    return (
      <div style={{position: 'absolute', inset: 0, background: '#f6f4f1'}}>
        <div
          style={{
            position: 'absolute',
            left: -40,
            right: -40,
            top: 70,
            height: 210,
            background:
              'radial-gradient(60% 60% at 40% 45%, rgba(255,122,40,0.9) 0%, rgba(255,180,120,0.55) 40%, rgba(255,255,255,0) 72%)',
            filter: 'blur(6px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '52%',
            width: 46,
            height: 46,
            marginLeft: -23,
            marginTop: -23,
            borderRadius: 999,
            background: '#fff',
            boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              border: '2px solid #1b1b1b',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 34,
            textAlign: 'center',
          }}
        >
          <Micro color="#2a2a2a" size={6.5}>
            trusted since 1984
          </Micro>
        </div>
      </div>
    );
  }

  if (kind === 'chart') {
    return (
      <div style={{position: 'absolute', inset: 0, background: '#6c7040'}}>
        <div
          style={{
            position: 'absolute',
            left: 26,
            right: 26,
            bottom: 96,
            height: 190,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 6,
          }}
        >
          {[0.28, 0.42, 0.34, 0.55, 0.48, 0.72, 0.64, 0.88].map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h * 100}%`,
                background: 'rgba(245,246,236,0.92)',
                borderRadius: 1,
              }}
            />
          ))}
        </div>
        <div style={{position: 'absolute', left: 26, bottom: 44}}>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 15,
              letterSpacing: '0.06em',
              color: '#f4f5e8',
            }}
          >
            CONSISTENCY
          </div>
          <Micro color="#e9ecd4" size={5.5}>
            growth report 03
          </Micro>
        </div>
      </div>
    );
  }

  if (kind === 'news') {
    return (
      <div style={{position: 'absolute', inset: 0, background: '#e9e1cc'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 26,
            textAlign: 'center',
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 21,
            letterSpacing: '-0.01em',
            color: '#20180f',
            lineHeight: 1,
          }}
        >
          The
          <br />
          Honolulu
        </div>
        <div
          style={{
            position: 'absolute',
            left: 18,
            right: 18,
            top: 82,
            height: 1,
            background: 'rgba(32,24,15,0.4)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 88,
            textAlign: 'center',
            fontFamily: FONT_STACK,
            fontSize: 8,
            letterSpacing: '0.34em',
            color: '#3a2f20',
          }}
        >
          HAWAI&apos;I
        </div>
        <div
          style={{
            position: 'absolute',
            left: 18,
            right: 18,
            top: 116,
            height: 170,
            background:
              'linear-gradient(180deg, rgba(60,45,30,0.15), rgba(60,45,30,0.05))',
            backgroundImage:
              'repeating-linear-gradient(180deg, rgba(40,30,18,0.55) 0 1px, transparent 1px 6px)',
            opacity: 0.55,
          }}
        />
        <div style={{position: 'absolute', left: 18, bottom: 26, right: 18}}>
          <div
            style={{
              height: 26,
              backgroundImage:
                'repeating-linear-gradient(180deg, rgba(40,30,18,0.5) 0 1px, transparent 1px 5px)',
              opacity: 0.5,
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={{position: 'absolute', inset: 0, background: '#8d8b86'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(90% 60% at 30% 20%, #b9b6ae 0%, #7b7873 55%, #4d4b48 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 26,
          top: 34,
          right: 26,
          height: 120,
          backgroundImage:
            'repeating-linear-gradient(135deg, rgba(255,255,255,0.14) 0 2px, transparent 2px 7px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '52%',
          width: 58,
          height: 42,
          marginLeft: -29,
          marginTop: -21,
          borderRadius: '42% 42% 38% 38%',
          background: 'radial-gradient(circle at 40% 30%, #ff7a45 0%, #d8280c 60%, #8f1505 100%)',
          boxShadow: '0 10px 22px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 12,
            right: 12,
            top: 12,
            height: 10,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.55)',
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 22, bottom: 26}}>
        <Micro size={6} color="#e8e6e1">
          object study / no. 12
        </Micro>
      </div>
    </div>
  );
};

const KINDS: CardKind[] = ['monogram', 'red', 'trusted', 'chart', 'news', 'stone'];

/** Three passes of the deck, so cards keep flowing in from the right. */
const DECK: CardKind[] = [...KINDS, ...KINDS, ...KINDS];

export const Carousel: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - s(TIMING.carouselIn),
    fps,
    config: {damping: 20, stiffness: 62, mass: 1.05},
  });

  const exit = interpolate(frame, [s(TIMING.carouselOut), s(TIMING.carouselOut) + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  if (frame < s(TIMING.carouselIn) - 2) return null;

  // One card per ~0.62s, starting in the middle of the tiled deck.
  const progress = interpolate(frame, [s(12.62), s(16.4)], [6.4, 12.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const groupX = (1 - enter) * 1200 - exit * 700;
  const groupRotate = (1 - enter) * 7 + exit * -6;

  return (
    <AbsoluteFill style={{opacity: 1 - exit}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1700,
          perspectiveOrigin: '50% 46%',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
            transform: `translateX(${groupX}px) rotate(${groupRotate}deg) translateY(${Math.sin(frame / 60) * 6}px)`,
          }}
        >
          {DECK.map((kind, i) => {
            const offset = i - progress;
            const abs = Math.abs(offset);
            if (abs > 4.2) return null;

            const x = offset * GAP;
            const rotY = -Math.max(-62, Math.min(62, offset * 26));
            const rotZ = offset * -2.6;
            const z = -abs * 70;
            const scale = 1 - Math.min(0.16, abs * 0.045);
            const opacity = Math.max(0.12, 1 - Math.max(0, abs - 1) * 0.26);

            return (
              <div
                key={`${kind}-${i}`}
                style={{
                  position: 'absolute',
                  left: 960 + x - CARD_W / 2,
                  top: 540 - CARD_H / 2,
                  width: CARD_W,
                  height: CARD_H,
                  transformStyle: 'preserve-3d',
                  transform: `translateZ(${z}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
                  borderRadius: 10,
                  overflow: 'hidden',
                  boxShadow: '0 34px 60px rgba(0,3,18,0.55), 0 2px 0 rgba(255,255,255,0.06)',
                  opacity,
                  zIndex: 200 - Math.round(abs * 10),
                  backgroundColor: '#111',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: ART_W,
                    height: ART_H,
                    transformOrigin: 'top left',
                    transform: `scale(${CARD_W / ART_W})`,
                  }}
                >
                  <CardArt kind={kind} />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(105deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 42%)',
                    mixBlendMode: 'screen',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
