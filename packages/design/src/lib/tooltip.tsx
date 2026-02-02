'use client';
import {createContext} from '@lambda-studio/context';
import {cn} from '@lambda-studio/css';
import {merge} from '@lambda-studio/isomorphic-helpers';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import {type HTMLAttributes, type JSX, type ReactNode} from 'react';

import type {Slottable} from './slot';

interface TooltipContextType {
  placement: Tooltip.Placement;
  placementOffset: Tooltip.PlacementOffset;
  onVisibilityChange?: Tooltip.VisibilityEventHandler;
  hasArrow: boolean;
  portalContainer: Element | DocumentFragment | null;
}

const {Provider: BaseTooltipProvider, useContext: useTooltipContext} = createContext<TooltipContextType>({
  displayName: 'Tooltip',
});

/**
 * The default placement offset of the tooltip.
 */
const DEFAULT_PLACEMENT_OFFSET = {side: 0, align: 4} satisfies Tooltip.PlacementOffset;

/**
 * A root component that defines the tooltip's internal context and state,
 * and is responsible for managing the tooltip's visibility and positioning.
 *
 * ## Anatomy
 *
 * This component has two subcomponents which provide very specific functionality,
 * i.e., **Tooltip.Trigger** and **Tooltip.Content**.
 *
 * ```tsx
 * <Tooltip>
 *   <Tooltip.Trigger />
 *   <Tooltip.Content />
 * </Tooltip>
 * ```
 *
 * ## Usage
 *
 * To use the tooltip, you can pass the tooltip's content as a child of the tooltip component.
 *
 * ```tsx
 * <Tooltip>
 *   <Tooltip.Trigger>Hover me</Tooltip.Trigger>
 *   <Tooltip.Content>This is the content of the tooltip.</Tooltip.Content>
 * </Tooltip>
 * ```
 *
 * ## Slots
 *
 * The **Tooltip** component bears the `data-slot="tooltip"` attribute,
 * which is used to identify the tooltip component in the DOM.
 *
 * The **TooltipTrigger** component bears the `data-slot="tooltip-trigger"` attribute,
 * which is used to identify the tooltip trigger component in the DOM.
 *
 * The **TooltipContent** component bears the `data-slot="tooltip-content"` attribute,
 * which is used to identify the tooltip content component in the DOM.
 *
 * @see https://www.radix-ui.com/primitives/docs/components/tooltip
 */
export function Tooltip({
  placement = 'top-center',
  placementOffset = DEFAULT_PLACEMENT_OFFSET,
  onVisibilityChange,
  portalContainer = typeof document !== 'undefined' ? document.body : null,
  hasArrow = true,
  delayDuration = 0,
  skipDelayDuration = 0,
  disableHoverableContent = false,
  children,
}: Tooltip.Props): JSX.Element {
  return (
    <BaseTooltipProvider
      placement={placement}
      placementOffset={placementOffset}
      onVisibilityChange={onVisibilityChange}
      hasArrow={hasArrow}
      portalContainer={portalContainer}
    >
      <TooltipPrimitive.Provider
        delayDuration={delayDuration}
        skipDelayDuration={skipDelayDuration}
        disableHoverableContent={disableHoverableContent}
      >
        <TooltipPrimitive.Root data-slot="tooltip">{children}</TooltipPrimitive.Root>
      </TooltipPrimitive.Provider>
    </BaseTooltipProvider>
  );
}

/**
 * A component which triggers the tooltip, which renders an unstyled,
 * underlying HTML button element.
 *
 * ```tsx
 * <Tooltip.Trigger>Hover me</Tooltip.Trigger>
 * ```
 *
 * It is also possible to pass a React element as a child by providing the `asChild` prop,
 * which forwards the component props to the underlying slottable child element.
 *
 * ```tsx
 * <Tooltip.Trigger asChild={true}>
 *   <Button>Hover me</Button>
 * </Tooltip.Trigger>
 * ```
 *
 * @see https://www.radix-ui.com/primitives/docs/components/tooltip#trigger
 */
export function TooltipTrigger(props: Tooltip.Trigger.Props): JSX.Element {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/**
 * A component which renders the tooltip content.
 * The tooltip content is rendered within a portal at the top of the HTML elements.
 *
 * This component combines `TooltipPrimitive.Portal` and `TooltipPrimitive.Content`,
 * in addition, it also renders `TooltipPrimitive.Arrow` in case the `hasArrow` prop
 * is passed as `true` at the parent `Tooltip` component.
 *
 * ```tsx
 * <Tooltip>
 *   <TooltipTrigger>Hover me</TooltipTrigger>
 *   <TooltipContent>This is the content of the tooltip.</TooltipContent>
 * </Tooltip>
 * ```
 *
 * @see https://www.radix-ui.com/primitives/docs/components/tooltip#content
 */
export function TooltipContent({className, children, ...props}: Tooltip.Content.Props): JSX.Element {
  const {hasArrow, placementOffset, placement, portalContainer} = useTooltipContext();
  const {side, align} = useComputePlacement(placement);
  const {sideOffset, alignOffset} = useComputePlacementOffset(
    typeof placementOffset === 'number' ? placementOffset : merge(DEFAULT_PLACEMENT_OFFSET, placementOffset)
  );
  return (
    <TooltipPrimitive.Portal container={portalContainer}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        side={side}
        align={align}
        className={cn(
          'animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md border border-border/50 bg-primary/70 px-3 py-1.5 text-xs text-pretty text-primary-foreground shadow-lg backdrop-blur-2xl',
          '[&_a]:text-teal-400 dark:[&_a]:text-teal-600',
          className
        )}
        {...props}
      >
        {children}
        {hasArrow && (
          <TooltipPrimitive.Arrow
            height={18}
            width={24}
            className="z-50 translate-y-[calc(-50%+9px)] rounded-[2px] bg-inherit fill-inherit opacity-60"
          />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export namespace Tooltip {
  export type Side = 'left' | 'right' | 'top' | 'bottom';
  export type Align = 'start' | 'center' | 'end';
  export type Placement = `${Side}-${Align}`;

  export type PlacementOffset =
    | number
    | {
        /**
         * The offset of the tooltip from the trigger on the side.
         * @default 0
         */
        side?: number;
        /**
         * The offset of the tooltip from the trigger on the align.
         * @default 4
         */
        align?: number;
      };

  export interface VisibilityEvent {
    /**
     * A string literal of the visibility of the tooltip.
     */
    visibility: 'visible' | 'hidden';
  }
  export interface VisibilityEventHandler {
    (event: VisibilityEvent): void;
  }

  export interface Props extends Pick<
    TooltipPrimitive.TooltipProviderProps,
    'delayDuration' | 'skipDelayDuration' | 'disableHoverableContent'
  > {
    /**
     * The child nodes that will trigger the tooltip in addition to the content itself.
     */
    children: ReactNode;
    /**
     * The placement which outlines, in that order, the side and the align of the tooltip (default: 'top-center').
     * For example, 'top-center' will place the tooltip at the top center of the trigger.
     *
     * @default 'top-center
     */
    placement?: Tooltip.Placement;
    /**
     * The offset of the tooltip from the trigger (default: { side: 0, align: 4 }).
     * In case of a number, it will be used for both the side and the align offset.
     * In case of an object, it will be used for the side and the align offset respectively.
     * @default { side: 0, align: 4 }
     */
    placementOffset?: Tooltip.PlacementOffset;
    /**
     * A function that will be called when the tooltip is shown or hidden.
     *
     * ```tsx
     * <Tooltip
     *   onVisibilityChange={(event) =>
     *     console.log(event.visibility)}
     * >...</Tooltip>
     * ```
     */
    onVisibilityChange?: Tooltip.VisibilityEventHandler;
    /**
     * The container in which the tooltip will be rendered (default: document.body).
     *
     * @default document.body
     */
    portalContainer?: Element | DocumentFragment | null;
    /**
     * A boolean which determines if the tooltip should have an arrow (default: true).
     *
     * @default true
     */
    hasArrow?: boolean;
  }
  export const Trigger = TooltipTrigger;
  export namespace Trigger {
    export interface Props extends TooltipPrimitive.TooltipTriggerProps, Slottable.Element {
      /**
       * The child nodes that will trigger the tooltip.
       *
       * ```tsx
       * <TooltipTrigger>Hover me</TooltipTrigger>
       * ```
       *
       * It is also possible to pass a React element as a child.
       *
       * ```tsx
       * <TooltipTrigger asChild={true}>
       *   <Button>Hover me</Button>
       * </TooltipTrigger>
       * ```
       */
      children: ReactNode;
    }
  }
  export const Content = TooltipContent;
  export namespace Content {
    export interface Props extends HTMLAttributes<HTMLDivElement>, Slottable.Element {
      /**
       * The content of the tooltip.
       * This is the actual content of the tooltip.
       *
       * ```tsx
       * <TooltipContent>
       *   This is the content of the tooltip.
       * </TooltipContent>
       * ```
       *
       * It is also possible to pass a React element as a child.
       *
       * ```tsx
       * <TooltipContent>
       *   <p>This is the content of the tooltip.</p>
       * </TooltipContent>
       * ```
       */
      children: ReactNode;
    }
  }
}

function useComputePlacementOffset(placementOffset: Tooltip.PlacementOffset) {
  const sideOffset = typeof placementOffset === 'number' ? placementOffset : placementOffset.side;
  const alignOffset = typeof placementOffset === 'number' ? placementOffset : placementOffset.align;
  return {sideOffset, alignOffset};
}

function useComputePlacement(placement: Tooltip.Placement) {
  const [side, align] = placement.split('-') as [Tooltip.Side, Tooltip.Align];
  return {side, align};
}
