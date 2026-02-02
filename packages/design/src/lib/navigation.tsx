'use client';
import {cn, variants} from '@lambda-studio/css';
import type {AnchorHTMLAttributes, ComponentType, HTMLAttributes, JSX, RefAttributes} from 'react';

/** The variants for the navigation components. */
export const navigationVariants = {
  anchor: variants(
    'text-sm font-medium px-3 py-1.5 transition-colors hover:text-accent border border-transparent hover:border-border rounded-lg shadow-xl'
  ),
};

/**
 * The root component for the navigation.
 * It is a wrapper for the subcomponents of the navigation.
 *
 * ```tsx
 * <Navigation>
 *   <Navigation.Anchor href="/">Home</Navigation.Anchor>
 *   <Navigation.Anchor href="/about">About</Navigation.Anchor>
 * </Navigation>
 * ```
 */
export function Navigation({children, className, slots = {}, ...props}: Navigation.Props): JSX.Element {
  return (
    <nav data-slot="navigation" className={cn(className)} {...props}>
      <ul data-slot="navigation-list" className={cn('flex items-center gap-2', slots.list?.className)} {...slots.list}>
        {children}
      </ul>
    </nav>
  );
}

/** The default element to render as for the anchor component. */
const DEFAULT_ANCHOR_ELEMENT = 'a' as const;

export namespace Navigation {
  export interface Slots {
    list?: Omit<HTMLAttributes<HTMLUListElement>, 'children'>;
  }
  export interface Props extends HTMLAttributes<HTMLDivElement>, RefAttributes<HTMLDivElement> {
    /** The slots to use for the navigation. */
    slots?: Slots;
  }

  export namespace Anchor {
    export interface Props extends AnchorHTMLAttributes<HTMLAnchorElement>, RefAttributes<HTMLAnchorElement> {
      /**
       * The component to render as (default: `a`).
       * This may be a custom component (e.g. `Link` from `react-router`) or a built-in HTML element (e.g. `a`).
       *
       * Even though the type for the props is any, you should be aware of the attributes passed down to this component
       * as React hydration throws errors when unknown attributes are forwarded to the DOM.
       *
       * @default DEFAULT_ANCHOR_ELEMENT
       */
      as: ComponentType<any> | keyof JSX.IntrinsicElements;
    }
  }
  export function Anchor({
    children,
    className,
    as: UnknownElement = DEFAULT_ANCHOR_ELEMENT,
    ...props
  }: Anchor.Props): JSX.Element {
    const Element = UnknownElement as typeof DEFAULT_ANCHOR_ELEMENT;
    return (
      <Element data-slot="navigation-anchor" className={cn(navigationVariants.anchor(), className)} {...props}>
        {children}
      </Element>
    );
  }
}
