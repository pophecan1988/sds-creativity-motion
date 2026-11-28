import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & {size?: number};

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none' as const,
  stroke: 'currentColor' as const,
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

/** Pointer / select tool. */
export const CursorIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path
      d="M5 2.8 18.6 11l-6.2 1.5L9.6 19 5 2.8Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.2}
    />
  </svg>
);

/** Four-way move tool. */
export const MoveIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3v18M3 12h18" />
    <path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
  </svg>
);

/** Frame / crop tool. */
export const FrameIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M6.5 2.5v15h15M2.5 6.5h15v15" />
  </svg>
);

/** Rectangle tool. */
export const SquareIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <rect x="4" y="4" width="16" height="16" fill="currentColor" stroke="none" />
  </svg>
);

/** Pen / polygon tool. */
export const TriangleIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 3.2 21 20H3L12 3.2Z" fill="currentColor" stroke="none" />
  </svg>
);

/** Zoom / search tool. */
export const SearchIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <circle cx="10.5" cy="10.5" r="6.2" />
    <path d="m15.2 15.2 5.4 5.4" />
  </svg>
);

/** Type tool. */
export const TextIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M5 4.6h14M12 4.6V19M9 19h6" />
  </svg>
);

/** Pencil tool. */
export const PencilIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M20.5 3.5 9.8 14.2l-1.6 4.4 4.4-1.6L23 6.5l-2.5-3Z" />
    <path d="m6.5 14.5 3 3" />
  </svg>
);

/** Rotate / transform tool. */
export const RotateIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M20.4 12a8.4 8.4 0 1 1-2.6-6.1" />
    <path d="M20.7 3.4v5h-5" />
  </svg>
);

/** Solid dot. */
export const DotIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <circle cx="12" cy="12" r="5" fill="currentColor" stroke="none" />
  </svg>
);

/** Play tool. */
export const PlayIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M6 3.5 20 12 6 20.5V3.5Z" fill="currentColor" stroke="none" />
  </svg>
);

/** Add / plus. */
export const PlusIcon: React.FC<IconProps> = ({size = 24, ...rest}) => (
  <svg {...base(size)} {...rest}>
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export const ICONS = {
  cursor: CursorIcon,
  move: MoveIcon,
  frame: FrameIcon,
  square: SquareIcon,
  triangle: TriangleIcon,
  search: SearchIcon,
  text: TextIcon,
  pencil: PencilIcon,
  rotate: RotateIcon,
  dot: DotIcon,
  play: PlayIcon,
  plus: PlusIcon,
} as const;

export type IconName = keyof typeof ICONS;
