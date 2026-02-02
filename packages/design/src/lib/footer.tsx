'use client';
import {cn} from '@lambda-studio/css';
import type {HTMLAttributes, JSX, RefAttributes} from 'react';

export namespace Footer {
  export interface Props extends HTMLAttributes<HTMLElement>, RefAttributes<HTMLElement> {}
}

export function Footer({children, className, ...props}: Footer.Props): JSX.Element {
  return (
    <footer
      data-slot="footer"
      className={cn(
        'flex w-screen items-center border-t border-border bg-background/50 px-4 py-3 backdrop-blur-xl',
        className
      )}
      {...props}
    >
      {children}
    </footer>
  );
}
