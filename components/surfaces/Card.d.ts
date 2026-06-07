import React from 'react';
export interface CardProps {
  children?: React.ReactNode;
  /** Neon edge + glow for featured cards. @default false */
  glow?: boolean;
  /** Lift + neon border on hover. @default true */
  hover?: boolean;
  padding?: string;
  style?: React.CSSProperties;
}
/**
 * Dark gradient surface container with soft elevation.
 * @startingPoint section="Surfaces" subtitle="Dark gradient card with neon hover" viewport="700x220"
 */
export function Card(props: CardProps): JSX.Element;
