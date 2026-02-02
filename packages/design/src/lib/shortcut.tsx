import {cn} from '@lambda-studio/css';
import type {HTMLAttributes, JSX, RefAttributes} from 'react';

export namespace Shortcut {
  export interface Props extends HTMLAttributes<HTMLElement>, RefAttributes<HTMLElement> {
    /** The keyboard shortcut to display. */
    children: `⌘+${string}` | `⌥+${string}` | `⇧+${string}` | `⌃+${string}` | (string & {}) | JSX.Element;
  }
}

export function Shortcut({children, className, ...props}: Shortcut.Props): JSX.Element {
  return (
    <kbd className={cn('font-mono text-muted', className)} {...props}>
      {children}
    </kbd>
  );
}
