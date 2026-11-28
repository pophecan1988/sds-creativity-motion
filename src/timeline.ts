/**
 * Single source of truth for timing, size and palette.
 *
 * Everything is authored against a 1920x1080 canvas at 30fps, which is the
 * same 16:9 aspect as the reference clip (736x414) scaled up for delivery.
 */
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** 21.13s -> 634 frames, matching the reference duration. */
export const DURATION_IN_FRAMES = 634;

/** Seconds -> frames helper, so the timeline below reads like the video. */
export const s = (seconds: number): number => Math.round(seconds * FPS);

/**
 * Beat sheet taken from the reference (seconds):
 *  0.10 - 1.60  "Creativity is like a game," types in
 *  2.45 - 3.90  letters dissolve into design-tool cursors
 *  5.40 - 7.30  "and yes, we like to play." types in, words drop away
 *  7.55 - 8.00  "to play." slides left, services list opens
 * 12.55 - 16.40 portfolio carousel sweeps through
 * 16.50 - 18.40 three logo dots orbit, picture falls to black
 * 18.70 - 21.13 SDS lock-up reveal and hold
 */
export const TIMING = {
  type1Start: 0.1,
  type1Step: 0.056,
  type1End: 2.4,
  morphStart: 2.42,
  iconsStart: 2.55,
  iconsOut: 5.38,
  type2Start: 5.55,
  type2Step: 0.052,
  type2FadeIn: 5.52,
  slideStart: 7.52,
  slideEnd: 8.02,
  servicesIn: 7.92,
  servicesOut: 12.14,
  carouselIn: 12.6,
  carouselOut: 16.45,
  dotsIn: 16.55,
  blackout: 17.72,
  reblue: 18.6,
  logoMark: 18.0,
  wordmark: 18.72,
  tagline: 19.06,
  end: DURATION_IN_FRAMES / FPS,
} as const;

/** The services list, exactly as it appears in the reference. */
export const SERVICES = [
  'Brand Identity',
  'Brand Strategy',
  'Brand Story',
  'Graphic Design',
  'Video Production',
  'Video Editing',
  'Content Strategy',
  'Platform Branding',
  'Growth Marketing',
] as const;

export const PALETTE = {
  ink: '#01061f',
  navy: '#020b2c',
  deep: '#06307c',
  blue: '#0a4fa8',
  azure: '#1278e0',
  sky: '#38a8ea',
  ice: '#a9dcf7',
  white: '#ffffff',
} as const;

export const FONT_STACK = "'Inter', 'Helvetica Neue', Arial, sans-serif";
