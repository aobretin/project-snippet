import { Source } from 'models/connectors';
import { ReactNode } from 'react';

type SourceSwitchProps = {
  children: Partial<Record<Source, ReactNode>>;
  source?: Partial<Source>;
};

export function SourceSwitch({ children, source }: SourceSwitchProps) {
  if (!source || !children[source]) {
    return null;
  }

  return children[source];
}
