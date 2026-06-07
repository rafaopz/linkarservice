export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/** Toggle switch with neon-gradient on state. */
export function Switch(props: SwitchProps): JSX.Element;
