import React from 'react';
export interface TagProps {
  children?: React.ReactNode;
  /** Selected (neon) state. @default false */
  selected?: boolean;
  /** Show a remove "x" that calls this. */
  onRemove?: () => void;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent) => void;
}
/** Selectable / removable chip for filters and categories. */
export function Tag(props: TagProps): JSX.Element;
