'use client';
import type {JSX, ReactNode} from 'react';
import {createPortal} from 'react-dom';

export namespace Portal {
  export interface Props {
    /**
     * The container to transport the content to (default: `document.body`).
     * @default document.body
     */
    container?: DocumentFragment | Element;
    /** The content to be transported through the portal. */
    children: ReactNode;
  }
}
/**
 * A portal is a way to transport content from one part of the DOM to another.
 * It is useful for when you want to render content outside of the current component's DOM hierarchy.
 *
 * ```tsx
 * <Portal>
 *   <div>Hello, world!</div>
 * </Portal>
 * ```
 */
export function Portal({
  container = typeof document !== 'undefined' ? document.body : undefined,
  children,
}: Portal.Props): JSX.Element | null {
  return container ? createPortal(children, container) : null;
}
