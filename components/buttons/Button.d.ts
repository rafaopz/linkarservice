import React from 'react';

export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Primary call-to-action button for Linkar Service. Neon-magenta gradient
 * primary; secondary, outline and ghost variants for lower emphasis.
 *
 * @startingPoint section="Buttons" subtitle="Neon CTA with variants & sizes" viewport="700x150"
 */
export function Button(props: ButtonProps): JSX.Element;
