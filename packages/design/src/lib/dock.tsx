'use client';
import {cn} from '@lambda-studio/css';
import type {ButtonHTMLAttributes, HTMLAttributes, JSX, RefAttributes} from 'react';

export function Dock({children, className, ...props}: Dock.Props): JSX.Element {
  return (
    <div
      data-slot="dock"
      className={cn(
        'fixed bottom-8 left-1/2 min-h-5 max-w-xl -translate-x-1/2 rounded-full border border-t border-border bg-background/30 p-1.5 text-foreground shadow-lg backdrop-blur-xs',
        className
      )}
      {...props}
    >
      <div className="flex min-w-md items-center justify-between gap-2">{children}</div>
    </div>
  );
}

export namespace Dock {
  export interface Props extends HTMLAttributes<HTMLDivElement>, RefAttributes<HTMLDivElement> {}
  export namespace Item {
    export type Variant = 'active' | 'default';
    export interface Props extends ButtonHTMLAttributes<HTMLButtonElement>, RefAttributes<HTMLButtonElement> {
      /**
       * The variant of the item.
       * @default 'default'
       */
      variant?: Item.Variant;
      /** The keyboard shortcut to display in the item. */
      shortcut?: `⌘+${string}` | `⌥+${string}` | `⇧+${string}` | `⌃+${string}`;
      /**
       * The HTML element to render the item as.
       * @default 'button'
       */
      as?: keyof JSX.IntrinsicElements;
    }
  }
  export function Item({
    children,
    className,
    type = 'button',
    variant = 'default',
    as: UnknownElement = 'button',
    shortcut,
    ...props
  }: Item.Props): JSX.Element {
    const Element = UnknownElement as 'button';
    return (
      <Element
        data-slot="dock-item"
        type={type}
        className={cn(
          'flex cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-background/50 px-3 py-1.5 text-sm font-medium backdrop-blur-sm transition-[colors,border-color] duration-200 hover:border-accent hover:bg-background/70',
          variant === 'active' && 'text-accent',
          className
        )}
        {...props}
      >
        {children}
      </Element>
    );
  }
}
