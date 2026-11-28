import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {FONT_STACK, PALETTE, TIMING, s} from '../timeline';
import {ICONS, IconName} from '../components/ToolIcons';

const SIZE = 98;

type WordSpec = {
  text: string;
  /** [start, end] seconds over which the letters dissolve away. */
  fade?: [number, number];
  color?: string;
};

/* ------------------------------------------------------------------ */
/* Characters                                                          */
/* ------------------------------------------------------------------ */

const Char: React.FC<{
  char: string;
  delay: number;
  exitAt?: number;
  showCaret: boolean;
  caretOn: boolean;
}> = ({char, delay, exitAt, showCaret, caretOn}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delay * fps;

  if (char === ' ') {
    return <span style={{display: 'inline-block', width: '0.28em'}} />;
  }

  const enter = spring({
    frame: local,
    fps,
    config: {damping: 18, stiffness: 150, mass: 0.55},
  });
  const exitT =
    exitAt === undefined
      ? 0
      : interpolate(frame - exitAt * fps, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.cubic),
        });

  const y = interpolate(enter, [0, 1], [30, 0]) - exitT * 16;
  const opacity =
    interpolate(enter, [0, 0.6], [0, 1], {extrapolateRight: 'clamp'}) * (1 - exitT);
  const blur = (1 - enter) * 12 + exitT * 9;
  const scale = 0.92 + enter * 0.08 - exitT * 0.06;

  return (
    <span
      style={{
        display: 'inline-block',
        position: 'relative',
        whiteSpace: 'pre',
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        filter: blur > 0.4 ? `blur(${blur.toFixed(2)}px)` : undefined,
      }}
    >
      {char}
      {showCaret ? (
        <span
          style={{
            position: 'absolute',
            left: '0.06em',
            top: '0.08em',
            width: '0.035em',
            height: '0.95em',
            background: '#eaf6ff',
            opacity: caretOn ? 0.95 : 0,
            boxShadow: '0 0 12px rgba(180,225,255,0.55)',
          }}
        />
      ) : null}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Words                                                               */
/* ------------------------------------------------------------------ */

const Word: React.FC<{
  word: WordSpec;
  startIndex: number;
  delayFor: (index: number) => number;
  caretIndex: number | null;
  caretOn: boolean;
  caretActive: boolean;
}> = ({word, startIndex, delayFor, caretIndex, caretOn, caretActive}) => {
  const frame = useCurrentFrame();
  const letters = [...word.text];

  // Once every letter has dissolved the word is scaled down to font-size 0,
  // which collapses its advance width so the survivors re-centre themselves.
  // No text measurement required, and it stays perfectly deterministic.
  const collapseAt = word.fade ? word.fade[1] + 0.06 : undefined;
  const open =
    collapseAt === undefined
      ? 1
      : interpolate(frame, [s(collapseAt), s(collapseAt + 0.16)], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });

  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: `${open.toFixed(4)}em`,
        marginRight: `${(open * 0.28).toFixed(4)}em`,
        whiteSpace: 'pre',
        color: word.color ?? PALETTE.white,
      }}
    >
      {letters.map((char, i) => {
        const globalIndex = startIndex + i;
        const exitAt = word.fade
          ? word.fade[0] + ((word.fade[1] - word.fade[0]) * i) / Math.max(1, letters.length)
          : undefined;
        return (
          <Char
            key={`${char}-${i}`}
            char={char}
            delay={delayFor(globalIndex)}
            exitAt={exitAt}
            showCaret={caretActive && caretIndex === globalIndex}
            caretOn={caretOn}
          />
        );
      })}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Typed line                                                          */
/* ------------------------------------------------------------------ */

type LineProps = {
  words: WordSpec[];
  delayFor: (index: number) => number;
  opacity: number;
  caretWindow?: [number, number];
  fontSize?: number;
  tracking?: number;
};

const TypedLine: React.FC<LineProps> = ({
  words,
  delayFor,
  opacity,
  caretWindow,
  fontSize = SIZE,
  tracking = -0.028,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const total = words.reduce((acc, w) => acc + [...w.text].length, 0);
  let lastTyped = -1;
  for (let i = 0; i < total; i++) {
    if (delayFor(i) <= t) lastTyped = i;
  }

  const caretIndex =
    caretWindow && t >= caretWindow[0] && t <= caretWindow[1] ? lastTyped : null;
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  let cursor = 0;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'baseline',
        fontFamily: FONT_STACK,
        fontWeight: 400,
        fontSize,
        letterSpacing: `${tracking}em`,
        lineHeight: 1.1,
        opacity,
        whiteSpace: 'nowrap',
      }}
    >
      {words.map((word) => {
        const startIndex = cursor;
        cursor += [...word.text].length;
        return (
          <Word
            key={`${word.text}-${startIndex}`}
            word={word}
            startIndex={startIndex}
            delayFor={delayFor}
            caretIndex={caretIndex}
            caretOn={caretOn}
            caretActive={caretWindow !== undefined}
          />
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Tool cursors                                                        */
/* ------------------------------------------------------------------ */

type IconSpec = {
  name: IconName;
  start: [number, number];
  end: [number, number];
  size: number;
  delay: number;
  rot: number;
};

const ICON_LAYOUT: IconSpec[] = [
  {name: 'cursor', start: [-520, 6], end: [-392, -124], size: 54, delay: 0.0, rot: -8},
  {name: 'frame', start: [-360, 0], end: [-262, -142], size: 46, delay: 0.04, rot: 4},
  {name: 'square', start: [-190, -4], end: [-104, -118], size: 42, delay: 0.08, rot: 0},
  {name: 'triangle', start: [30, 2], end: [58, -146], size: 40, delay: 0.12, rot: 0},
  {name: 'search', start: [250, 0], end: [186, -122], size: 50, delay: 0.16, rot: 0},
  {name: 'text', start: [430, 4], end: [316, -128], size: 50, delay: 0.2, rot: 0},
  {name: 'move', start: [-440, 40], end: [-330, 122], size: 48, delay: 0.24, rot: 0},
  {name: 'rotate', start: [-250, 44], end: [-196, 138], size: 46, delay: 0.1, rot: 0},
  {name: 'pencil', start: [-60, 40], end: [-58, 128], size: 44, delay: 0.14, rot: -14},
  {name: 'dot', start: [140, 44], end: [72, 148], size: 34, delay: 0.18, rot: 0},
  {name: 'play', start: [300, 44], end: [190, 136], size: 34, delay: 0.22, rot: 0},
  {name: 'plus', start: [470, 40], end: [310, 142], size: 36, delay: 0.26, rot: 0},
];

const FloatingIcons: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const out = interpolate(frame, [s(TIMING.iconsOut), s(TIMING.iconsOut) + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {ICON_LAYOUT.map((icon, i) => {
        const appear = spring({
          frame: frame - s(TIMING.iconsStart + icon.delay),
          fps,
          config: {damping: 13, stiffness: 120, mass: 0.7},
        });
        if (appear <= 0) return null;
        const Icon = ICONS[icon.name];

        const drift = interpolate(
          frame,
          [s(TIMING.iconsStart + icon.delay), s(TIMING.iconsStart + icon.delay) + 46],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
          },
        );

        const floatX = Math.sin(t * 0.72 + i * 1.7) * 9;
        const floatY = Math.cos(t * 0.58 + i * 2.1) * 12;

        const x = 960 + icon.start[0] + (icon.end[0] - icon.start[0]) * drift + floatX;
        const y = 540 + icon.start[1] + (icon.end[1] - icon.start[1]) * drift + floatY;
        const scale = interpolate(appear, [0, 1], [0.25, 1]) * (1 - out * 0.18);
        const rotate = icon.rot + Math.sin(t * 0.5 + i) * 5 + (i % 2 === 0 ? 6 : -6) * drift;
        const opacity =
          interpolate(appear, [0, 0.7], [0, 1], {extrapolateRight: 'clamp'}) * (1 - out);

        return (
          <div
            key={icon.name + i}
            style={{
              position: 'absolute',
              left: x - icon.size / 2,
              top: y - icon.size / 2,
              width: icon.size,
              height: icon.size,
              color: '#f4fbff',
              opacity,
              transform: `scale(${scale}) rotate(${rotate}deg)`,
              filter: `drop-shadow(0 0 14px rgba(150,215,255,0.55)) blur(${((1 - appear) * 5 + out * 3).toFixed(2)}px)`,
            }}
          >
            <Icon size={icon.size} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

const SENTENCE_ONE: WordSpec[] = [
  {text: 'Creativity', fade: [2.3, 2.4]},
  {text: 'is', fade: [2.8, 2.86]},
  {text: 'like'},
  {text: 'a', fade: [3.38, 3.42]},
  {text: 'game,', fade: [3.1, 3.22], color: '#8ed2f2'},
];

const SENTENCE_TWO: WordSpec[] = [
  {text: 'and', fade: [6.62, 6.7]},
  {text: 'yes,', fade: [6.72, 6.8]},
  {text: 'we', fade: [6.82, 6.9]},
  {text: 'like', fade: [6.96, 7.04]},
  {text: 'to'},
  {text: 'play.'},
];

/** Typing schedule for "Creativity is like a game," (26 chars). */
const S1_DELAYS = (() => {
  const d: number[] = new Array(26).fill(0);
  for (let i = 0; i < 10; i++) d[i] = i * 0.03; // Creativity
  d[10] = 0.33;
  d[11] = 0.42;
  d[12] = 0.5; // is
  d[13] = 0.58;
  for (let i = 0; i < 4; i++) d[14 + i] = 0.66 + i * 0.08; // like
  d[18] = 0.98;
  d[19] = 1.06; // a
  d[20] = 1.14;
  for (let i = 0; i < 5; i++) d[21 + i] = 1.24 + i * 0.08; // game,
  return d;
})();

const S1_DELAY_FOR = (i: number) => S1_DELAYS[Math.min(i, S1_DELAYS.length - 1)];
const S2_DELAY_FOR = (i: number) => TIMING.type2Start + i * 0.034;

export const Headline: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const s1Opacity = interpolate(frame, [s(5.36), s(5.76)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const s2In = interpolate(frame, [s(TIMING.type2FadeIn), s(6.1)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s2Out = interpolate(frame, [s(12.32), s(12.68)], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const slide = spring({
    frame: frame - s(TIMING.slideStart),
    fps,
    config: {damping: 24, stiffness: 70, mass: 0.9},
  });
  const slideX = interpolate(slide, [0, 1], [0, -519]);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{opacity: s1Opacity}}>
          <TypedLine
            words={SENTENCE_ONE}
            delayFor={S1_DELAY_FOR}
            opacity={1}
            caretWindow={[0.9, 2.2]}
          />
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div
          style={{
            opacity: s2In * s2Out,
            transform: `translateX(${slideX}px)`,
            filter: s2Out < 1 ? `blur(${((1 - s2Out) * 6).toFixed(2)}px)` : undefined,
          }}
        >
          <TypedLine words={SENTENCE_TWO} delayFor={S2_DELAY_FOR} opacity={1} />
        </div>
      </AbsoluteFill>

      <FloatingIcons />
    </AbsoluteFill>
  );
};
