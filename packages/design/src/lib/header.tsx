import {cn} from '@lambda-studio/css';
import type {HTMLAttributes, JSX, RefAttributes} from 'react';

export namespace Header {
  export interface Slots {
    container?: Omit<HTMLAttributes<HTMLDivElement>, 'children'>;
  }
  export interface Props extends HTMLAttributes<HTMLElement>, RefAttributes<HTMLElement> {
    /** The slots to use for the header. */
    slots?: Slots;
  }
}

export function Header({children, className, slots = {}, ...props}: Header.Props): JSX.Element {
  return (
    <header
      data-slot="header"
      className={cn('sticky top-0 z-10 border-b border-border bg-background/50 backdrop-blur-sm', className)}
      {...props}
    >
      <div
        {...slots.container}
        className={cn('flex items-center justify-between px-4 py-2', slots.container?.className)}
      >
        {children}
      </div>
    </header>
  );
}
