import React from 'react';

export interface IconButtonProps {
  children?: React.ReactNode;
  /** @default "secondary" */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Pill shape instead of rounded square. @default false */
  round?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/** Icon-only button. Pass an SVG or icon element as children. */
export function IconButton(props: IconButtonProps): JSX.Element;
