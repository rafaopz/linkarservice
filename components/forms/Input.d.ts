import React from 'react';
export interface InputProps {
  label?: string;
  hint?: string;
  error?: string;
  iconLeft?: React.ReactNode;
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
  id?: string;
}
/** Text field on dark surface with neon focus ring, optional label/hint/error. */
export function Input(props: InputProps): JSX.Element;
