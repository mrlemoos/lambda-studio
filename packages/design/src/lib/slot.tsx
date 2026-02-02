import * as SlotPrimitive from '@radix-ui/react-slot';
import type {JSX, ReactNode} from 'react';

export namespace Slottable {
  export interface Props {
    /**
     * The child element to be slotted.
     * This must be a valid React valid and the only child of this component.
     */
    children: ReactNode;
  }
  export interface Element {
    /**
     * A boolean which determines if the props should be forwarded to the child element.
     *
     * @default false
     */
    asChild?: boolean;
  }
}

/**
 * A component which forwards the props to the first slottable child element.
 *
 * ```tsx
 * <Slot className="text-red-500">
 *   <Slottable>
 *     <Button>Primary</Button> // <-- The className prop is forwarded to this Button
 *   </Slottable>
 *   <Button variant="secondary">Secondary</Button>
 * </Slot>
 * ```
 */
export function Slottable({children}: Slottable.Props): JSX.Element {
  return <SlotPrimitive.Slottable>{children}</SlotPrimitive.Slottable>;
}

export namespace Slot {
  export type Props = SlotPrimitive.SlotProps;
}

/**
 * A component which forwards the props to the first slottable child element.
 *
 * ```tsx
 * <Slot className="text-red-500">
 *   <Button>Hover me</Button> // <-- The className prop will be forwarded to the Button component
 * </Slot>
 * ```
 */
export function Slot(props: Slot.Props): JSX.Element {
  return <SlotPrimitive.Slot {...props} />;
}
