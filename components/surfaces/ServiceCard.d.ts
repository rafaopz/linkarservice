import React from 'react';
export interface ServiceCardProps {
  /** Icon element shown in the neon medallion. */
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  /** Optional Badge element, top-right. */
  badge?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Brand product/service tile with neon icon medallion. */
export function ServiceCard(props: ServiceCardProps): JSX.Element;
