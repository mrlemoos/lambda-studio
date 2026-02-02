import {cn} from '@lambda-studio/css';
import type {HTMLAttributes, JSX, RefAttributes} from 'react';

export function Layout({children, className, ...props}: Layout.Props): JSX.Element {
  return (
    <div data-slot="layout" className={cn('flex flex-col font-sans antialiased', className)} {...props}>
      {children}
    </div>
  );
}

export namespace Layout {
  export interface Props extends HTMLAttributes<HTMLDivElement>, RefAttributes<HTMLDivElement> {}
}
